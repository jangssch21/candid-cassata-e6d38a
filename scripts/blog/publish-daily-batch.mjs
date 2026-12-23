import fs from "fs";
import path from "path";
import {
  BATCH_SIZE,
  CATEGORY_BY_SLUG,
  getLosAngelesDateInfo,
  PATHS,
  SITE_URL,
} from "./config.mjs";
import { loadRegistry, saveRegistry, selectDailyTopics } from "./topic-planner.mjs";
import { researchTopic } from "./researcher.mjs";
import {
  generateArticleFromResearch,
  getTokenUsageSummary,
  resetTokenUsage,
  runFactCheckOnArticle,
  translateArticleToKorean,
} from "./article-generator.mjs";
import { generateFeaturedImage } from "./image-generator.mjs";
import { evaluateArticleQuality } from "./quality-gate.mjs";
import { updateSitemapsAndFeeds } from "./sitemap-generator.mjs";
import { sendBatchNotification } from "./notifier.mjs";

function parseCliArgs(argv) {
  const args = {
    staging: argv.includes("--staging"),
    enforceWindow: argv.includes("--enforce-window"),
    offlineTest: argv.includes("--offline"),
    skipNotify: argv.includes("--no-notify"),
    promoteStaging: argv.includes("--promote-staging"),
    forceDate: null,
    count: BATCH_SIZE,
  };

  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--date" && argv[i + 1]) {
      args.forceDate = argv[i + 1];
      i++;
    } else if (argv[i] === "--count" && argv[i + 1]) {
      args.count = Math.max(1, Math.min(5, Number(argv[i + 1]) || BATCH_SIZE));
      i++;
    }
  }
  return args;
}

function readExistingArticles(includeStaging = false) {
  const dirs = includeStaging
    ? [PATHS.articlesDir, PATHS.stagingDir]
    : [PATHS.articlesDir];
  const all = [];
  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".json")) continue;
      try {
        all.push(JSON.parse(fs.readFileSync(path.join(dir, file), "utf-8")));
      } catch {
        // Ignore corrupted JSON
      }
    }
  }
  return all;
}

function saveRunReport(report) {
  fs.mkdirSync(PATHS.runsDir, { recursive: true });
  const suffix = report.mode === "staging" ? "-staging" : "";
  const filePath = path.join(PATHS.runsDir, `${report.batchDateLA}${suffix}.json`);
  fs.writeFileSync(filePath, JSON.stringify(report, null, 2), "utf-8");
  return filePath;
}

function promoteStagingArticles() {
  if (!fs.existsSync(PATHS.stagingDir)) {
    console.log("[promote] No staging directory found.");
    return;
  }
  fs.mkdirSync(PATHS.articlesDir, { recursive: true });
  const registry = loadRegistry();
  const files = fs.readdirSync(PATHS.stagingDir).filter((f) => f.endsWith(".json"));
  let promoted = 0;

  for (const file of files) {
    const src = path.join(PATHS.stagingDir, file);
    const article = JSON.parse(fs.readFileSync(src, "utf-8"));
    if (!article.slug || article.qualityAudit?.passed !== true) continue;
    article.status = "published";
    article.updatedAt = new Date().toISOString();
    const dest = path.join(PATHS.articlesDir, `${article.slug}.json`);
    if (!fs.existsSync(dest)) {
      fs.writeFileSync(dest, JSON.stringify(article, null, 2), "utf-8");
      if (!registry.publishedSlugs.includes(article.slug)) {
        registry.publishedSlugs.push(article.slug);
      }
      if (!registry.publishedTitles.includes(article.title)) {
        registry.publishedTitles.push(article.title);
      }
      registry.categoryLastUsed[article.category] = article.publishedAt;
      promoted++;
    }
    fs.unlinkSync(src);
  }

  registry.stagingSlugs = [];
  saveRegistry(registry);
  const sitemapResult = updateSitemapsAndFeeds({ staging: false });
  console.log(`[promote] Promoted ${promoted} verified articles to production.`, sitemapResult);
}

async function withSafeRetries(fn, { attempts = 3, label = "operation" } = {}) {
  let lastError = null;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
      console.warn(`[retry] ${label} failed (attempt ${attempt}/${attempts}): ${err.message}`);
      if (attempt < attempts) {
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
  throw lastError;
}

export async function runDailyBatch(options = {}) {
  resetTokenUsage();
  const startedAt = new Date().toISOString();
  const mode = options.staging ? "staging" : "production";
  const targetCount = options.count || BATCH_SIZE;

  // Evaluate date in America/Los_Angeles
  const referenceDate = options.forceDate
    ? new Date(`${options.forceDate}T14:00:00Z`) // 6:00 AM PST / 7:00 AM PDT
    : new Date();
  const laInfo = getLosAngelesDateInfo(referenceDate);

  const report = {
    runId: `${laInfo.dateStr}-${mode}-${Date.now()}`,
    batchDateLA: laInfo.dateStr,
    dayOfWeekLA: laInfo.dayOfWeek,
    startedAt,
    completedAt: startedAt,
    mode,
    status: "completed",
    targetCount,
    publishedCount: 0,
    heldForReviewCount: 0,
    failedCount: 0,
    articles: [],
    sitemapUpdated: false,
    publishedUrls: [],
    notes: [],
  };

  // STRICT WEEKEND EXCLUSION (Saturday & Sunday NEVER publish)
  if (laInfo.isWeekend) {
    report.status = "skipped_weekend";
    report.completedAt = new Date().toISOString();
    report.notes.push(
      `Weekend guard triggered: ${laInfo.dateStr} is ${laInfo.dayOfWeek} in America/Los_Angeles. No article generation or publication runs on Saturday or Sunday.`
    );
    console.log(`[daily-batch] ${report.notes[0]}`);
    return report;
  }

  // DST-safe 6:00 AM America/Los_Angeles window guard for scheduled GitHub Actions triggers
  if (options.enforceWindow && !laInfo.isScheduledWindow) {
    report.status = "skipped_already_published";
    report.completedAt = new Date().toISOString();
    report.notes.push(
      `DST window guard: Current America/Los_Angeles hour is ${laInfo.hour}:00 (before 06:00 AM PT). Exiting cleanly without generating.`
    );
    console.log(`[daily-batch] ${report.notes[0]}`);
    return report;
  }

  const registry = loadRegistry();

  // Duplicate/Idempotency protection: check if today's batch already published full targetCount
  const existingRunFile = path.join(
    PATHS.runsDir,
    `${laInfo.dateStr}${mode === "staging" ? "-staging" : ""}.json`
  );
  if (fs.existsSync(existingRunFile)) {
    try {
      const prevRun = JSON.parse(fs.readFileSync(existingRunFile, "utf-8"));
      if (prevRun.status === "completed" && prevRun.publishedCount >= targetCount) {
        report.status = "skipped_already_published";
        report.completedAt = new Date().toISOString();
        report.notes.push(
          `Idempotency guard: ${laInfo.dateStr} (${mode}) already published ${prevRun.publishedCount}/${targetCount} articles. Skipping to prevent duplicates.`
        );
        console.log(`[daily-batch] ${report.notes[0]}`);
        return report;
      }
      // If a previous attempt partially failed, calculate remaining slots safely without duplicating
      if (prevRun.publishedCount > 0 && prevRun.publishedCount < targetCount) {
        report.notes.push(
          `Safe retry recovery: previous run published ${prevRun.publishedCount}/${targetCount}; generating only the remaining ${
            targetCount - prevRun.publishedCount
          } unique article(s).`
        );
      }
    } catch {
      // Proceed cautiously if prior run file unreadable
    }
  }

  // In production mode, check only live published articles so old staging test files never block production publishing
  const existingArticles = readExistingArticles(mode === "staging");
  const alreadyPublishedToday = existingArticles.filter(
    (a) => a.batchId === laInfo.dateStr && a.status === (mode === "staging" ? "staging" : "published")
  );
  const remainingNeeded = Math.max(0, targetCount - alreadyPublishedToday.length);

  if (remainingNeeded === 0) {
    report.status = "skipped_already_published";
    report.publishedCount = alreadyPublishedToday.length;
    report.completedAt = new Date().toISOString();
    report.notes.push(
      `Idempotency guard: ${alreadyPublishedToday.length} articles already exist for batch ${laInfo.dateStr} (${mode}).`
    );
    console.log(`[daily-batch] ${report.notes[0]}`);
    return report;
  }

  console.log(
    `[daily-batch] Starting ${mode} batch for ${laInfo.dateStr} (${laInfo.dayOfWeek}) — target: ${remainingNeeded} articles`
  );

  // Plan daily unique topic(s) (default: 1 article per weekday)
  const plannedTopics = selectDailyTopics({
    count: remainingNeeded,
    registry,
    year: laInfo.year,
    mode,
    existingArticles,
  });

  const targetDir = mode === "staging" ? PATHS.stagingDir : PATHS.articlesDir;
  fs.mkdirSync(targetDir, { recursive: true });
  fs.mkdirSync(PATHS.draftsDir, { recursive: true });

  const preparedArticles = [];
  const batchSiblings = [...alreadyPublishedToday];

  // Phase A: Research, Generate, Fact-Check, Create Image, and Validate before publishing
  for (let idx = 0; idx < plannedTopics.length; idx++) {
    const topicPlan = plannedTopics[idx];
    const catInfo = CATEGORY_BY_SLUG[topicPlan.category] || {
      slug: topicPlan.category,
      name: topicPlan.category,
      serviceHref: "/contact",
      serviceContext: "General Insurance Question",
    };

    console.log(
      `[daily-batch] (${idx + 1}/${plannedTopics.length}) Researching & drafting: "${topicPlan.title}" [${catInfo.name}]`
    );

    try {
      const dossier = await withSafeRetries(
        () => researchTopic(topicPlan, { liveCheck: !options.offlineTest }),
        { attempts: 2, label: `research:${topicPlan.slug}` }
      );

      let draftArticle = await withSafeRetries(
        () =>
          generateArticleFromResearch({
            topicPlan,
            category: catInfo,
            dossier,
            existingArticles: [...existingArticles, ...batchSiblings],
            batchDateLA: laInfo.dateStr,
            featured: idx === 0,
            editorialPriority: 95 - idx * 4,
          }),
        { attempts: 3, label: `generate:${topicPlan.slug}` }
      );

      // Generate lightweight branded featured image
      draftArticle.featuredImage = generateFeaturedImage({
        slug: draftArticle.slug,
        title: draftArticle.title,
        categoryName: catInfo.name,
        categorySlug: catInfo.slug,
        applicableYear: draftArticle.applicableYear,
      });

      // Evaluate deterministic editorial & SEO rubric BEFORE spending tokens on AI fact-checking
      let audit = evaluateArticleQuality(draftArticle, {
        existingArticles,
        batchSiblings,
      });

      // If AI draft falls just short of 90 (e.g. minor word count or structure miss), run 1 targeted revision pass first
      const hasAiKey = Boolean(
        process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY
      );
      if (!audit.passed && hasAiKey && audit.failureReasons.length > 0) {
        console.warn(
          `[daily-batch] First draft scored ${audit.totalScore}/100 — running 1 targeted editorial revision pass (${audit.failureReasons.join("; ")})`
        );
        const revised = await withSafeRetries(
          () =>
            generateArticleFromResearch({
              topicPlan,
              category: catInfo,
              dossier,
              existingArticles: [...existingArticles, ...batchSiblings],
              batchDateLA: laInfo.dateStr,
              featured: idx === 0,
              editorialPriority: 95 - idx * 4,
              revisionFeedback: audit.failureReasons,
            }),
          { attempts: 2, label: `revise:${topicPlan.slug}` }
        );
        revised.featuredImage = draftArticle.featuredImage;
        const revisedAudit = evaluateArticleQuality(revised, {
          existingArticles,
          batchSiblings,
        });
        if (revisedAudit.totalScore > audit.totalScore) {
          draftArticle = revised;
          audit = revisedAudit;
        }
      }

      // Run token-optimized AI fact-check pass ONCE only on drafts that passed deterministic quality checks
      if (audit.passed && hasAiKey) {
        const factCheckIssues = await runFactCheckOnArticle(draftArticle, dossier);
        if (factCheckIssues.length > 0) {
          draftArticle.factCheckIssues = factCheckIssues;
          audit = evaluateArticleQuality(draftArticle, {
            existingArticles,
            batchSiblings,
          });
        }
      }

      draftArticle.wordCount = audit.wordCount;
      draftArticle.readingTimeMinutes = Math.max(4, Math.ceil(audit.wordCount / 220));
      draftArticle.qualityAudit = {
        totalScore: audit.totalScore,
        passed: audit.passed,
        requiresHumanReview: audit.requiresHumanReview,
        humanReviewReasons: audit.humanReviewReasons,
        evaluatedAt: audit.evaluatedAt,
        breakdown: audit.breakdown,
      };

      if (!audit.passed) {
        draftArticle.status = "draft";
        const draftPath = path.join(PATHS.draftsDir, `${draftArticle.slug}.json`);
        fs.writeFileSync(
          draftPath,
          JSON.stringify({ ...draftArticle, failureReasons: audit.failureReasons }, null, 2),
          "utf-8"
        );
        report.failedCount++;
        report.articles.push({
          slug: draftArticle.slug,
          title: draftArticle.title,
          category: draftArticle.category,
          status: "failed_validation",
          qualityScore: audit.totalScore,
          wordCount: audit.wordCount,
          reasons: audit.failureReasons,
        });
        console.warn(
          `[daily-batch] BLOCKED "${draftArticle.slug}" (score ${audit.totalScore}/100): ${audit.failureReasons.join("; ")}`
        );
        continue;
      }

      if (audit.requiresHumanReview && process.env.HOLD_HUMAN_REVIEW_CLAIMS !== "false") {
        draftArticle.status = "needs_review";
        const draftPath = path.join(PATHS.draftsDir, `${draftArticle.slug}.json`);
        fs.writeFileSync(draftPath, JSON.stringify(draftArticle, null, 2), "utf-8");
        report.heldForReviewCount++;
        report.articles.push({
          slug: draftArticle.slug,
          title: draftArticle.title,
          category: draftArticle.category,
          status: "held_for_review",
          qualityScore: audit.totalScore,
          wordCount: audit.wordCount,
          reasons: audit.humanReviewReasons,
        });
        console.warn(
          `[daily-batch] HELD FOR HUMAN REVIEW "${draftArticle.slug}": ${audit.humanReviewReasons.join("; ")}`
        );
        continue;
      }

      // Automatically translate validated article into Korean
      if (process.env.BLOG_SKIP_KOREAN_TRANSLATION !== "true") {
        try {
          const koTranslation = await withSafeRetries(
            () => translateArticleToKorean(draftArticle),
            { attempts: 2, label: `translate-ko:${draftArticle.slug}` }
          );
          if (koTranslation) {
            draftArticle.translations = {
              ...(draftArticle.translations || {}),
              ko: koTranslation,
            };
            console.log(`[daily-batch] Korean translation ready for "${draftArticle.slug}"`);
          }
        } catch (err) {
          console.warn(
            `[daily-batch] Korean translation skipped for "${draftArticle.slug}" (English will still publish): ${err.message}`
          );
        }
      }

      draftArticle.status = mode === "staging" ? "staging" : "published";
      preparedArticles.push(draftArticle);
      batchSiblings.push(draftArticle);
    } catch (err) {
      report.failedCount++;
      report.articles.push({
        slug: topicPlan.slug,
        title: topicPlan.title,
        category: topicPlan.category,
        status: "failed_validation",
        qualityScore: 0,
        wordCount: 0,
        reasons: [err.message],
      });
      console.error(`[daily-batch] Error processing "${topicPlan.slug}":`, err.message);
    }
  }

  // Phase B: Atomic single-batch publication of all passing articles together
  const batchPublishedAt = new Date().toISOString();
  for (const article of preparedArticles) {
    article.publishedAt = batchPublishedAt;
    article.updatedAt = batchPublishedAt;
    const outPath = path.join(targetDir, `${article.slug}.json`);
    fs.writeFileSync(outPath, JSON.stringify(article, null, 2), "utf-8");

    const articleUrl = `${SITE_URL}/blog/${article.slug}`;
    report.publishedCount++;
    report.publishedUrls.push(articleUrl);
    report.articles.push({
      slug: article.slug,
      title: article.title,
      category: article.category,
      status: mode === "staging" ? "staging" : "published",
      qualityScore: article.qualityAudit.totalScore,
      wordCount: article.wordCount,
      url: articleUrl,
    });

    if (mode === "staging") {
      if (!registry.stagingSlugs.includes(article.slug)) {
        registry.stagingSlugs.push(article.slug);
      }
    } else {
      if (!registry.publishedSlugs.includes(article.slug)) {
        registry.publishedSlugs.push(article.slug);
      }
      if (!registry.publishedTitles.includes(article.title)) {
        registry.publishedTitles.push(article.title);
      }
      registry.categoryLastUsed[article.category] = batchPublishedAt;
    }
  }

  const totalToday = alreadyPublishedToday.length + report.publishedCount;
  if (totalToday >= targetCount && report.failedCount === 0 && report.heldForReviewCount === 0) {
    report.status = "completed";
    if (mode === "production" && !registry.completedBatchDates.includes(laInfo.dateStr)) {
      registry.completedBatchDates.push(laInfo.dateStr);
    }
  } else if (report.publishedCount > 0) {
    report.status = "partial";
  } else {
    report.status = "failed";
  }

  saveRegistry(registry);

  // Phase C: Update XML Sitemap, robots.txt, and RSS feed in one shot
  if (report.publishedCount > 0) {
    updateSitemapsAndFeeds({ staging: mode === "staging" });
    report.sitemapUpdated = true;
  }

  report.tokenUsage = getTokenUsageSummary();
  report.completedAt = new Date().toISOString();
  const reportPath = saveRunReport(report);
  console.log(
    `[daily-batch] Batch complete (${report.status}): ${report.publishedCount}/${targetCount} published. Tokens: ${report.tokenUsage.totalTokens} (${report.tokenUsage.calls} API calls). Report: ${reportPath}`
  );

  if (!options.skipNotify) {
    await sendBatchNotification(report);
  }

  return report;
}

// CLI entry point
if (process.argv[1] && process.argv[1].endsWith("publish-daily-batch.mjs")) {
  const args = parseCliArgs(process.argv.slice(2));
  if (args.promoteStaging) {
    promoteStagingArticles();
  } else {
    runDailyBatch(args)
      .then((report) => {
        if (report.status === "failed") {
          process.exitCode = 1;
        }
      })
      .catch((err) => {
        console.error("[daily-batch] Fatal error:", err);
        process.exitCode = 1;
      });
  }
}
