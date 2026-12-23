import fs from "fs";
import path from "path";
import { getLosAngelesDateInfo, MANDATORY_DISCLAIMER, PATHS, SITE_URL } from "./config.mjs";
import { sendBatchNotification } from "./notifier.mjs";

const TIME_SENSITIVE_CATEGORIES = new Set([
  "medicare",
  "medicare-advantage",
  "medicare-supplement-insurance",
  "marketplace-health-insurance",
  "open-enrollment",
  "affordable-care-act",
  "medicaid",
  "insurance-industry-news",
  "health-insurance-regulations",
  "state-specific-insurance-information",
]);

async function checkExternalLink(url) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "UltraProOne-LinkChecker/1.0",
      },
    });
    clearTimeout(timer);

    if (res.status === 405 || res.status === 403) {
      // Some .gov servers reject HEAD; retry with lightweight GET
      const ctrl2 = new AbortController();
      const timer2 = setTimeout(() => ctrl2.abort(), 7000);
      const resGet = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: ctrl2.signal,
        headers: { "User-Agent": "UltraProOne-LinkChecker/1.0" },
      });
      clearTimeout(timer2);
      return { ok: resGet.ok, status: resGet.status };
    }

    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, status: err.name === "AbortError" ? "timeout" : "network_error" };
  }
}

function readArticles(includeStaging = false) {
  const dirs = includeStaging
    ? [PATHS.articlesDir, PATHS.stagingDir]
    : [PATHS.articlesDir];
  const articles = [];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".json")) continue;
      try {
        const parsed = JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8"));
        if (parsed?.slug) articles.push({ article: parsed, filePath: path.join(dir, file) });
      } catch {
        // Ignore malformed files
      }
    }
  }
  return articles;
}

/**
 * Audits published articles for:
 * - Outdated plan year or regulatory/enrollment cycle staleness
 * - Broken external links (CMS.gov, Medicare.gov, HealthCare.gov, etc.)
 * - Missing compliance disclaimer or editorial staleness (> 90/180 days)
 * Strictly preserves original URLs (slugs) and records audit reports for verified updates.
 */
export async function runContentRefreshAudit({
  includeStaging = false,
  checkLinks = true,
  notify = false,
} = {}) {
  const laInfo = getLosAngelesDateInfo();
  const currentYear = laInfo.year;
  const nowMs = Date.now();
  const entries = readArticles(includeStaging);

  const items = [];
  let totalBrokenLinks = 0;

  for (const { article } of entries) {
    const reasons = [];
    const brokenLinks = [];

    // 1. Applicable year check
    if (article.applicableYear && article.applicableYear < currentYear) {
      reasons.push(
        `Applicable plan year (${article.applicableYear}) is older than current year (${currentYear}); verify Medicare/ACA/IRS thresholds and enrollment dates.`
      );
    }

    // 2. Age check (stricter for time-sensitive regulatory categories)
    const lastUpdatedMs = new Date(article.updatedAt || article.publishedAt).getTime();
    const ageDays = Math.floor((nowMs - lastUpdatedMs) / (24 * 60 * 60 * 1000));
    const maxAgeDays = TIME_SENSITIVE_CATEGORIES.has(article.category) ? 90 : 180;
    if (ageDays >= maxAgeDays) {
      reasons.push(
        `Article last updated ${ageDays} days ago (exceeds ${maxAgeDays}-day review threshold for ${article.categoryName}).`
      );
    }

    // 3. Disclaimer integrity check
    if ((article.disclaimer || "").trim() !== MANDATORY_DISCLAIMER) {
      reasons.push("Mandatory educational disclaimer requires verification/restoration.");
    }

    // 4. External link integrity check
    if (checkLinks && Array.isArray(article.sources)) {
      for (const source of article.sources) {
        if (!source.url) continue;
        const result = await checkExternalLink(source.url);
        if (!result.ok && result.status !== "network_error") {
          brokenLinks.push({ url: source.url, status: result.status });
          totalBrokenLinks++;
        }
      }
      if (brokenLinks.length > 0) {
        reasons.push(`${brokenLinks.length} authoritative external link(s) returned non-200 HTTP status.`);
      }
    }

    const needsUpdate = reasons.length > 0;
    const priority =
      brokenLinks.length > 0 || (article.applicableYear && article.applicableYear < currentYear)
        ? "high"
        : needsUpdate
        ? "medium"
        : "low";

    items.push({
      slug: article.slug,
      title: article.title,
      url: `${SITE_URL}/blog/${article.slug}`,
      publishedAt: article.publishedAt,
      updatedAt: article.updatedAt,
      applicableYear: article.applicableYear,
      needsUpdate,
      priority,
      reasons,
      brokenLinks,
    });
  }

  const report = {
    auditedAt: new Date().toISOString(),
    batchDateLA: laInfo.dateStr,
    totalArticlesAudited: entries.length,
    articlesNeedingUpdate: items.filter((i) => i.needsUpdate).length,
    brokenLinksFound: totalBrokenLinks,
    preserveOriginalUrlsPolicy: true,
    items,
  };

  fs.mkdirSync(PATHS.refreshDir, { recursive: true });
  const outPath = path.join(PATHS.refreshDir, `${laInfo.dateStr}.json`);
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), "utf-8");

  console.log(
    `[refresh-audit] Audited ${report.totalArticlesAudited} articles: ${report.articlesNeedingUpdate} need refresh, ${report.brokenLinksFound} broken links. Report: ${outPath}`
  );

  if (notify && report.articlesNeedingUpdate > 0) {
    await sendBatchNotification({
      batchDateLA: laInfo.dateStr,
      dayOfWeekLA: laInfo.dayOfWeek,
      mode: "refresh-audit",
      status: "partial",
      targetCount: report.totalArticlesAudited,
      publishedCount: report.totalArticlesAudited - report.articlesNeedingUpdate,
      heldForReviewCount: report.articlesNeedingUpdate,
      failedCount: report.brokenLinksFound,
      sitemapUpdated: false,
      articles: items
        .filter((i) => i.needsUpdate)
        .map((i) => ({
          slug: i.slug,
          title: i.title,
          status: `refresh_${i.priority}`,
          qualityScore: 0,
          wordCount: 0,
          url: i.url,
          reasons: i.reasons,
        })),
      notes: [
        "Preserve original URLs (slugs) when applying verified content updates and record revision dates.",
      ],
    });
  }

  return report;
}

if (process.argv[1] && process.argv[1].endsWith("refresh-audit.mjs")) {
  const includeStaging = process.argv.includes("--include-staging");
  const skipLinks = process.argv.includes("--offline");
  const notify = process.argv.includes("--notify");
  runContentRefreshAudit({ includeStaging, checkLinks: !skipLinks, notify }).catch((err) => {
    console.error("[refresh-audit] Error:", err);
    process.exitCode = 1;
  });
}
