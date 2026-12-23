import fs from "fs";
import path from "path";
import { CATEGORIES, PATHS, SITE_URL } from "./config.mjs";

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function readArticlesFrom(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith(".json"));
  const items = [];
  for (const file of files) {
    try {
      const parsed = JSON.parse(fs.readFileSync(path.join(dirPath, file), "utf-8"));
      if (parsed && parsed.slug) items.push(parsed);
    } catch {
      // Ignore malformed file
    }
  }
  return items.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

/**
 * Generates XML sitemap, robots.txt, and RSS 2.0 feed.
 * In staging mode, writes staging sitemap to content/blog/staging/sitemap-staging.xml
 * without exposing test URLs in public/sitemap.xml.
 */
export function updateSitemapsAndFeeds({ staging = false } = {}) {
  const today = new Date().toISOString().slice(0, 10);
  const publishedArticles = readArticlesFrom(PATHS.articlesDir).filter(
    (a) => a.status === "published"
  );
  const stagingArticles = staging ? readArticlesFrom(PATHS.stagingDir) : [];

  const staticRoutes = [
    { loc: `${SITE_URL}/`, lastmod: today, changefreq: "weekly", priority: "1.0" },
    { loc: `${SITE_URL}/medicare`, lastmod: today, changefreq: "monthly", priority: "0.9" },
    { loc: `${SITE_URL}/covered-california`, lastmod: today, changefreq: "monthly", priority: "0.9" },
    { loc: `${SITE_URL}/group-health`, lastmod: today, changefreq: "monthly", priority: "0.9" },
    { loc: `${SITE_URL}/contact`, lastmod: today, changefreq: "monthly", priority: "0.8" },
    { loc: `${SITE_URL}/blog`, lastmod: today, changefreq: "daily", priority: "0.95" },
  ];

  const categoryRoutes = CATEGORIES.map((cat) => ({
    loc: `${SITE_URL}/blog/category/${cat.slug}`,
    lastmod: today,
    changefreq: "weekly",
    priority: "0.75",
  }));

  const buildSitemapXml = (articlesList) => {
    const articleRoutes = articlesList.map((a) => ({
      loc: `${SITE_URL}/blog/${a.slug}`,
      lastmod: (a.updatedAt || a.publishedAt || today).slice(0, 10),
      changefreq: "monthly",
      priority: a.featured ? "0.85" : "0.80",
    }));

    const allUrls = [...staticRoutes, ...categoryRoutes, ...articleRoutes];
    const urlEntries = allUrls
      .map(
        (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
      )
      .join("\n");

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
  };

  // Always keep public/sitemap.xml & public/robots.txt & public/rss.xml strictly production-clean
  fs.mkdirSync(PATHS.publicDir, { recursive: true });
  fs.writeFileSync(PATHS.sitemapPath, buildSitemapXml(publishedArticles), "utf-8");

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /blog/analytics
Disallow: /__forms.html

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(PATHS.robotsPath, robotsTxt, "utf-8");

  const rssItems = publishedArticles
    .slice(0, 30)
    .map(
      (a) => `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${escapeXml(`${SITE_URL}/blog/${a.slug}`)}</link>
      <guid isPermaLink="true">${escapeXml(`${SITE_URL}/blog/${a.slug}`)}</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <category>${escapeXml(a.categoryName)}</category>
      <description>${escapeXml(a.metaDescription || a.excerpt)}</description>
    </item>`
    )
    .join("\n");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Ultra Pro One Medical Insurance Resource Center</title>
    <link>${escapeXml(`${SITE_URL}/blog`)}</link>
    <atom:link href="${escapeXml(`${SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml"/>
    <description>Fact-checked health insurance guides covering Medicare, Covered California, ACA Marketplace plans, deductibles, claims, and small business benefits.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
  fs.writeFileSync(PATHS.rssPath, rssXml, "utf-8");

  // Also rebuild content/blog/index.json for fast tooling lookups
  fs.mkdirSync(PATHS.contentRoot, { recursive: true });
  fs.writeFileSync(
    PATHS.indexPath,
    JSON.stringify(
      {
        updatedAt: new Date().toISOString(),
        totalPublished: publishedArticles.length,
        articles: publishedArticles.map((a) => ({
          slug: a.slug,
          title: a.title,
          category: a.category,
          publishedAt: a.publishedAt,
          updatedAt: a.updatedAt,
          qualityScore: a.qualityAudit?.totalScore ?? 0,
        })),
      },
      null,
      2
    ),
    "utf-8"
  );

  let stagingSitemapPath = null;
  if (staging) {
    fs.mkdirSync(PATHS.stagingDir, { recursive: true });
    stagingSitemapPath = path.join(PATHS.stagingDir, "sitemap-staging.xml");
    fs.writeFileSync(
      stagingSitemapPath,
      buildSitemapXml([...publishedArticles, ...stagingArticles]),
      "utf-8"
    );
  }

  return {
    sitemapPath: PATHS.sitemapPath,
    robotsPath: PATHS.robotsPath,
    rssPath: PATHS.rssPath,
    stagingSitemapPath,
    publishedArticleCount: publishedArticles.length,
    stagingArticleCount: stagingArticles.length,
  };
}

// Allow direct CLI invocation: node scripts/blog/sitemap-generator.mjs
if (process.argv[1] && process.argv[1].endsWith("sitemap-generator.mjs")) {
  const staging = process.argv.includes("--staging");
  const result = updateSitemapsAndFeeds({ staging });
  console.log("[sitemap-generator] Updated:", JSON.stringify(result, null, 2));
}
