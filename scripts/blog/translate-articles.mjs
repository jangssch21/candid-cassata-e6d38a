import fs from "fs";
import path from "path";
import { PATHS } from "./config.mjs";
import {
  getTokenUsageSummary,
  resetTokenUsage,
  translateArticleToKorean,
} from "./article-generator.mjs";

async function runBackfill() {
  resetTokenUsage();
  const includeStaging = process.argv.includes("--include-staging");
  const force = process.argv.includes("--force");
  const dirs = includeStaging
    ? [PATHS.articlesDir, PATHS.stagingDir]
    : [PATHS.articlesDir];

  let scanned = 0;
  let translated = 0;
  let skipped = 0;
  let failed = 0;

  for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
    for (const file of files) {
      const filePath = path.join(dir, file);
      let article;
      try {
        article = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      } catch {
        continue;
      }
      if (!article || !article.slug || !Array.isArray(article.sections)) continue;
      scanned++;

      if (article.translations?.ko && !force) {
        skipped++;
        continue;
      }

      try {
        console.log(`[translate] Translating "${article.slug}" to Korean...`);
        const ko = await translateArticleToKorean(article);
        if (ko) {
          article.translations = {
            ...(article.translations || {}),
            ko,
          };
          fs.writeFileSync(filePath, JSON.stringify(article, null, 2), "utf-8");
          translated++;
          console.log(`[translate] Saved Korean translation for "${article.slug}"`);
        } else {
          skipped++;
          console.warn(
            `[translate] No AI API key configured and no curated translation available for "${article.slug}"`
          );
        }
      } catch (err) {
        failed++;
        console.error(`[translate] Failed for "${article.slug}": ${err.message}`);
      }
    }
  }

  const usage = getTokenUsageSummary();
  console.log(
    `[translate] Done. scanned=${scanned}, translated=${translated}, skipped=${skipped}, failed=${failed}, tokens=${usage.totalTokens} (${usage.calls} API calls)`
  );
  if (failed > 0) {
    process.exitCode = 1;
  }
}

runBackfill().catch((err) => {
  console.error("[translate] Fatal error:", err);
  process.exitCode = 1;
});
