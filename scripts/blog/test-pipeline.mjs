import assert from "assert";
import fs from "fs";
import path from "path";
import { getLosAngelesDateInfo, MANDATORY_DISCLAIMER, PATHS } from "./config.mjs";
import { evaluateArticleQuality } from "./quality-gate.mjs";
import { runDailyBatch } from "./publish-daily-batch.mjs";
import { runContentRefreshAudit } from "./refresh-audit.mjs";
import { syncAnalytics } from "./analytics-sync.mjs";

async function runTests() {
  const results = [];
  const pass = (name, detail) => {
    results.push({ name, status: "PASS", detail });
    console.log(`PASS: ${name} — ${detail}`);
  };

  console.log("=== Phase 13 End-to-End Automated Blog Verification ===\n");

  // 1. Weekday Schedule & Weekend Exclusion Verification (America/Los_Angeles)
  const monPst = getLosAngelesDateInfo(new Date("2026-12-21T14:00:00Z")); // Mon 6:00 AM PST
  const monDelayedPst = getLosAngelesDateInfo(new Date("2026-12-21T15:15:00Z")); // Mon 7:15 AM PST (delayed cron)
  const friPdt = getLosAngelesDateInfo(new Date("2026-07-10T13:00:00Z")); // Fri 6:00 AM PDT
  const satPst = getLosAngelesDateInfo(new Date("2026-12-26T14:00:00Z")); // Sat 6:00 AM PST
  const sunPst = getLosAngelesDateInfo(new Date("2026-12-27T14:00:00Z")); // Sun 6:00 AM PST
  const monTooEarly = getLosAngelesDateInfo(new Date("2026-12-21T13:00:00Z")); // Mon 5:00 AM PST

  assert.strictEqual(monPst.isWeekday, true);
  assert.strictEqual(monPst.isScheduledWindow, true);
  assert.strictEqual(monDelayedPst.isScheduledWindow, true);
  assert.strictEqual(friPdt.isWeekday, true);
  assert.strictEqual(friPdt.isScheduledWindow, true);
  assert.strictEqual(satPst.isWeekend, true);
  assert.strictEqual(satPst.isScheduledWindow, false);
  assert.strictEqual(sunPst.isWeekend, true);
  assert.strictEqual(sunPst.isScheduledWindow, false);
  assert.strictEqual(monTooEarly.isScheduledWindow, false);
  pass(
    "Weekday Schedule & DST Window Guard",
    "Mon 6 AM PST, delayed 7:15 AM PST & Fri 6 AM PDT allowed; 5 AM PST & Sat/Sun strictly excluded"
  );

  // 2. Runtime Weekend Execution Block Test (Saturday & Sunday)
  const satRun = await runDailyBatch({
    staging: true,
    offlineTest: true,
    skipNotify: true,
    forceDate: "2026-12-26", // Saturday
  });
  const sunRun = await runDailyBatch({
    staging: true,
    offlineTest: true,
    skipNotify: true,
    forceDate: "2026-12-27", // Sunday
  });
  assert.strictEqual(satRun.status, "skipped_weekend");
  assert.strictEqual(satRun.publishedCount, 0);
  assert.strictEqual(sunRun.status, "skipped_weekend");
  assert.strictEqual(sunRun.publishedCount, 0);
  pass(
    "Saturday & Sunday Exclusion",
    "Saturday (2026-12-26) & Sunday (2026-12-27) both aborted with skipped_weekend and 0 articles"
  );

  // 3. Clean Staging Reset & Generate 1-Article Weekday Staging Run
  if (fs.existsSync(PATHS.stagingDir)) {
    fs.rmSync(PATHS.stagingDir, { recursive: true, force: true });
  }
  const testRunReportFile = path.join(PATHS.runsDir, "2026-12-22-staging.json");
  if (fs.existsSync(testRunReportFile)) {
    fs.unlinkSync(testRunReportFile);
  }
  if (fs.existsSync(PATHS.registryPath)) {
    const reg = JSON.parse(fs.readFileSync(PATHS.registryPath, "utf-8"));
    reg.stagingSlugs = [];
    fs.writeFileSync(PATHS.registryPath, JSON.stringify(reg, null, 2));
  }

  const batchReport = await runDailyBatch({
    staging: true,
    offlineTest: true,
    skipNotify: true,
    forceDate: "2026-12-22", // Tuesday
  });

  assert.strictEqual(batchReport.status, "completed");
  assert.strictEqual(batchReport.publishedCount, 1);
  assert.strictEqual(batchReport.failedCount, 0);
  assert.strictEqual(batchReport.sitemapUpdated, true);

  const stagingFiles = fs
    .readdirSync(PATHS.stagingDir)
    .filter((f) => f.endsWith(".json"));
  assert.strictEqual(stagingFiles.length, 1);

  const stagingArticles = stagingFiles.map((f) =>
    JSON.parse(fs.readFileSync(path.join(PATHS.stagingDir, f), "utf-8"))
  );

  for (const art of stagingArticles) {
    assert.strictEqual(art.status, "staging", "Staging articles must NOT be marked published publicly");
    assert.strictEqual(art.disclaimer, MANDATORY_DISCLAIMER, "Exact mandatory disclaimer required");
    assert.ok(art.qualityAudit.totalScore >= 90, `Score must be >= 90 (got ${art.qualityAudit.totalScore})`);
    assert.ok(art.wordCount >= 1150, `Substantive word count required (got ${art.wordCount})`);
    assert.ok(art.sources.length >= 3, "At least 3 authoritative sources required");
    assert.ok(art.internalLinks.length >= 2, "At least 2 internal links required");
    assert.ok(art.faqs.length >= 4, "At least 4 FAQs required");
    assert.ok(art.translations?.ko?.title, "Korean translation title must be generated");
    assert.strictEqual(
      art.translations.ko.sections.length,
      art.sections.length,
      "Korean translation must preserve all sections"
    );
    const imgPath = path.join(PATHS.publicDir, art.featuredImage.url.replace(/^\//, ""));
    assert.ok(fs.existsSync(imgPath), `Featured image must exist at ${imgPath}`);
  }
  pass(
    "Weekday 1-Article Staging Quality & Uniqueness",
    `1/1 staging article passed >=90 QA (score: ${stagingArticles[0].qualityAudit.totalScore}; words: ${stagingArticles[0].wordCount})`
  );

  // 4. Verify Staging Isolation from Public Production Sitemap
  const publicSitemap = fs.readFileSync(PATHS.sitemapPath, "utf-8");
  const stagingSitemap = fs.readFileSync(
    path.join(PATHS.stagingDir, "sitemap-staging.xml"),
    "utf-8"
  );
  for (const art of stagingArticles) {
    assert.ok(
      !publicSitemap.includes(`/blog/${art.slug}`),
      `Public sitemap must NOT expose staging article ${art.slug}`
    );
    assert.ok(
      stagingSitemap.includes(`/blog/${art.slug}`),
      `Staging sitemap MUST include staging article ${art.slug}`
    );
  }
  pass(
    "Staging Sitemap Isolation & Public Sitemap Integrity",
    "Staging URLs verified in staging sitemap and strictly excluded from public/sitemap.xml"
  );

  // 5. Retry & Duplicate Prevention Test (Idempotency)
  const duplicateRun = await runDailyBatch({
    staging: true,
    offlineTest: true,
    skipNotify: true,
    forceDate: "2026-12-22", // Re-run same weekday date
  });
  assert.strictEqual(duplicateRun.status, "skipped_already_published");
  assert.strictEqual(duplicateRun.publishedCount, 0);
  pass(
    "Retry & Duplicate Prevention (Idempotency)",
    "Re-running 2026-12-22 cleanly skipped with 0 duplicate articles created"
  );

  // 6. Quality Gate Rejection Test (Missing Disclaimer & Low Word Count)
  const badArticle = {
    ...stagingArticles[0],
    slug: "test-invalid-article",
    title: "Short Draft",
    introduction: "TODO fill in later.",
    disclaimer: "Wrong disclaimer",
    sections: [],
    faqs: [],
    sources: [],
    internalLinks: [],
  };
  const badAudit = evaluateArticleQuality(badArticle, { existingArticles: stagingArticles });
  assert.strictEqual(badAudit.passed, false);
  assert.ok(badAudit.totalScore < 90);
  pass(
    "Quality Gate Blocking (< 90 / Compliance Violations)",
    `Invalid draft properly rejected (score ${badAudit.totalScore}/100, ${badAudit.failureReasons.length} violations)`
  );

  // 7. Content Refresh Audit Test (with staging article)
  const refreshReport = await runContentRefreshAudit({
    includeStaging: true,
    checkLinks: false,
    notify: false,
  });
  assert.strictEqual(refreshReport.totalArticlesAudited, 1);
  assert.strictEqual(refreshReport.preserveOriginalUrlsPolicy, true);
  pass(
    "Automated Content Refresh Audit",
    `Scanned ${refreshReport.totalArticlesAudited} articles with preserveOriginalUrlsPolicy=true`
  );

  // 8. Honest Analytics Sync Test (Never Fabricates Metrics)
  const analyticsSnap = await syncAnalytics();
  assert.strictEqual(analyticsSnap.ga4.status, "not_configured");
  assert.strictEqual(analyticsSnap.ga4.organicSessions30d, null);
  assert.strictEqual(analyticsSnap.gsc.organicClicks30d, null);
  pass(
    "Analytics Integration (Zero Fabricated Metrics)",
    "GA4 & GSC report truthful not_configured state with null metrics until credentials are provided"
  );

  console.log(`\nALL ${results.length}/${results.length} AUTOMATED PIPELINE TESTS PASSED.`);
}

runTests().catch((err) => {
  console.error("TEST FAILED:", err);
  process.exitCode = 1;
});
