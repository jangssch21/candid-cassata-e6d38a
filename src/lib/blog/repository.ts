import fs from "fs";
import path from "path";
import {
  AnalyticsSnapshot,
  BatchRunReport,
  BlogArticle,
  BlogArticleSummary,
  RefreshAuditReport,
} from "./types";
import { BLOG_CATEGORIES } from "./categories";

const CONTENT_ROOT = path.join(process.cwd(), "content", "blog");
const ARTICLES_DIR = path.join(CONTENT_ROOT, "articles");
const STAGING_DIR = path.join(CONTENT_ROOT, "staging");
const DRAFTS_DIR = path.join(CONTENT_ROOT, "drafts");
const RUNS_DIR = path.join(CONTENT_ROOT, "runs");
const REFRESH_DIR = path.join(CONTENT_ROOT, "refresh-reports");
const ANALYTICS_SNAPSHOT_PATH = path.join(CONTENT_ROOT, "analytics", "snapshot.json");

function readJsonFilesFromDir<T>(dirPath: string): T[] {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath);
  const results: T[] = [];
  for (const file of entries) {
    if (!file.endsWith(".json")) continue;
    try {
      const raw = fs.readFileSync(path.join(dirPath, file), "utf-8");
      results.push(JSON.parse(raw) as T);
    } catch {
      // Skip malformed files safely so a corrupted file never crashes builds
    }
  }
  return results;
}

export function includeStagingInBuild(): boolean {
  return process.env.BLOG_INCLUDE_STAGING === "true";
}

export function toArticleSummary(article: BlogArticle): BlogArticleSummary {
  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    seoTitle: article.seoTitle,
    metaDescription: article.metaDescription,
    excerpt: article.excerpt,
    category: article.category,
    categoryName: article.categoryName,
    primaryKeyword: article.primaryKeyword,
    secondaryKeywords: article.secondaryKeywords,
    searchIntent: article.searchIntent,
    tags: article.tags,
    authorName: article.author.name,
    authorRole: article.author.role,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    applicableYear: article.applicableYear,
    jurisdiction: article.jurisdiction,
    readingTimeMinutes: article.readingTimeMinutes,
    wordCount: article.wordCount,
    featured: article.featured,
    editorialPriority: article.editorialPriority,
    status: article.status,
    batchId: article.batchId,
    featuredImage: article.featuredImage,
    qualityScore: article.qualityAudit?.totalScore ?? 0,
    requiresHumanReview: article.qualityAudit?.requiresHumanReview ?? false,
    ko: article.translations?.ko
      ? {
          title: article.translations.ko.title,
          excerpt: article.translations.ko.excerpt,
          tags: article.translations.ko.tags,
        }
      : undefined,
  };
}

export function getAllPublishedArticles(): BlogArticle[] {
  const published = readJsonFilesFromDir<BlogArticle>(ARTICLES_DIR).filter(
    (a) => a.status === "published" && a.qualityAudit?.passed !== false
  );

  const combined = [...published];

  if (includeStagingInBuild()) {
    const staging = readJsonFilesFromDir<BlogArticle>(STAGING_DIR).filter(
      (a) => a.status === "staging" || a.status === "published"
    );
    const existingSlugs = new Set(combined.map((a) => a.slug));
    for (const item of staging) {
      if (!existingSlugs.has(item.slug)) {
        combined.push(item);
      }
    }
  }

  return combined.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getAllPublishedSummaries(): BlogArticleSummary[] {
  return getAllPublishedArticles().map(toArticleSummary);
}

export function getArticleBySlug(slug: string): BlogArticle | null {
  const all = getAllPublishedArticles();
  return all.find((article) => article.slug === slug) ?? null;
}

export function getFeaturedArticles(limit = 3): BlogArticleSummary[] {
  const summaries = getAllPublishedSummaries();
  const explicitFeatured = summaries.filter((a) => a.featured);
  if (explicitFeatured.length >= limit) {
    return explicitFeatured.slice(0, limit);
  }
  const rest = summaries.filter((a) => !a.featured);
  return [...explicitFeatured, ...rest].slice(0, limit);
}

export function getRecentArticles(limit = 10): BlogArticleSummary[] {
  return getAllPublishedSummaries().slice(0, limit);
}

export function getPopularArticles(limit = 5): BlogArticleSummary[] {
  const summaries = getAllPublishedSummaries();
  const snapshot = getAnalyticsSnapshot();

  // If real GA4 data is connected, rank by verified views first
  if (snapshot.ga4.status === "connected" && snapshot.ga4.topArticles.length > 0) {
    const viewMap = new Map(snapshot.ga4.topArticles.map((item) => [item.slug, item.views]));
    return [...summaries]
      .sort((a, b) => {
        const va = viewMap.get(a.slug) ?? 0;
        const vb = viewMap.get(b.slug) ?? 0;
        if (vb !== va) return vb - va;
        return b.editorialPriority - a.editorialPriority || b.qualityScore - a.qualityScore;
      })
      .slice(0, limit);
  }

  return [...summaries]
    .sort((a, b) => {
      if (b.editorialPriority !== a.editorialPriority) {
        return b.editorialPriority - a.editorialPriority;
      }
      if (b.qualityScore !== a.qualityScore) {
        return b.qualityScore - a.qualityScore;
      }
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    })
    .slice(0, limit);
}

export function getArticlesByCategory(categorySlug: string): BlogArticleSummary[] {
  return getAllPublishedSummaries().filter((a) => a.category === categorySlug);
}

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const cat of BLOG_CATEGORIES) {
    counts[cat.slug] = 0;
  }
  for (const article of getAllPublishedSummaries()) {
    counts[article.category] = (counts[article.category] ?? 0) + 1;
  }
  return counts;
}

export function getRelatedArticles(
  current: BlogArticle,
  limit = 3
): BlogArticleSummary[] {
  const all = getAllPublishedSummaries().filter((a) => a.slug !== current.slug);
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()));
  const currentKeywords = new Set(
    [current.primaryKeyword, ...current.secondaryKeywords].map((k) => k.toLowerCase())
  );

  const scored = all.map((candidate) => {
    let score = 0;
    if (candidate.category === current.category) score += 5;
    for (const tag of candidate.tags) {
      if (currentTags.has(tag.toLowerCase())) score += 2;
    }
    if (currentKeywords.has(candidate.primaryKeyword.toLowerCase())) score += 3;
    for (const kw of candidate.secondaryKeywords) {
      if (currentKeywords.has(kw.toLowerCase())) score += 1;
    }
    return { candidate, score };
  });

  return scored
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (
        new Date(b.candidate.publishedAt).getTime() -
        new Date(a.candidate.publishedAt).getTime()
      );
    })
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function getLatestRunReports(limit = 10): BatchRunReport[] {
  const reports = readJsonFilesFromDir<BatchRunReport>(RUNS_DIR);
  return reports
    .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())
    .slice(0, limit);
}

export function getLatestRefreshReport(): RefreshAuditReport | null {
  const reports = readJsonFilesFromDir<RefreshAuditReport>(REFRESH_DIR);
  if (reports.length === 0) return null;
  return reports.sort(
    (a, b) => new Date(b.auditedAt).getTime() - new Date(a.auditedAt).getTime()
  )[0];
}

export function getAnalyticsSnapshot(): AnalyticsSnapshot {
  const published = readJsonFilesFromDir<BlogArticle>(ARTICLES_DIR).filter(
    (a) => a.status === "published"
  );
  const staging = readJsonFilesFromDir<BlogArticle>(STAGING_DIR);
  const drafts = readJsonFilesFromDir<BlogArticle>(DRAFTS_DIR);

  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const publishedThisWeek = published.filter(
    (a) => new Date(a.publishedAt).getTime() >= sevenDaysAgo.getTime()
  ).length;

  const avgScore =
    published.length > 0
      ? Math.round(
          (published.reduce((sum, a) => sum + (a.qualityAudit?.totalScore ?? 0), 0) /
            published.length) *
            10
        ) / 10
      : 0;

  const uniqueCategories = new Set(published.map((a) => a.category));
  const runs = getLatestRunReports(1);

  let persistedSnapshot: Partial<AnalyticsSnapshot> | null = null;
  if (fs.existsSync(ANALYTICS_SNAPSHOT_PATH)) {
    try {
      persistedSnapshot = JSON.parse(
        fs.readFileSync(ANALYTICS_SNAPSHOT_PATH, "utf-8")
      ) as Partial<AnalyticsSnapshot>;
    } catch {
      persistedSnapshot = null;
    }
  }

  const ga4Configured = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
  const gscConfigured = Boolean(
    process.env.NEXT_PUBLIC_GSC_VERIFICATION || process.env.GSC_SITE_URL
  );

  return {
    generatedAt: new Date().toISOString(),
    ga4Configured,
    gscConfigured,
    publishing: {
      totalPublished: published.length,
      publishedThisWeek,
      stagingCount: staging.length,
      heldForReviewCount: drafts.length,
      averageQualityScore: avgScore,
      categoriesCovered: uniqueCategories.size,
      totalCategories: BLOG_CATEGORIES.length,
      lastBatchDateLA: runs[0]?.batchDateLA ?? null,
    },
    ga4: persistedSnapshot?.ga4 ?? {
      status: "not_configured",
      lastSyncedAt: null,
      organicSessions30d: null,
      leadConversions30d: null,
      topArticles: [],
    },
    gsc: persistedSnapshot?.gsc ?? {
      status: "not_configured",
      lastSyncedAt: null,
      organicImpressions30d: null,
      organicClicks30d: null,
      indexedArticlesCount: null,
      topQueries: [],
    },
  };
}
