export type SearchIntent =
  | "informational"
  | "commercial"
  | "transactional"
  | "navigational"
  | "comparison";

export type ArticleStatus = "published" | "staging" | "draft" | "needs_review";

export type AuthorityTier =
  | "government"
  | "regulator"
  | "official_plan"
  | "nonprofit_research";

export type CategoryGroup =
  | "Medicare & Seniors"
  | "ACA & Individual Coverage"
  | "Costs, Plans & Benefits"
  | "Employers & Life Transitions"
  | "Claims, Rules & Guides";

export interface BlogCategory {
  slug: string;
  name: string;
  group: CategoryGroup;
  description: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  primaryServiceContext: string;
}

export interface ArticleSubsection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface ArticlePracticalExample {
  title: string;
  scenario: string;
  takeaway: string;
}

export interface ArticleCallout {
  type: "tip" | "important" | "california" | "federal";
  title: string;
  text: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  level: 2;
  body: string[];
  bullets?: string[];
  subsections?: ArticleSubsection[];
  practicalExample?: ArticlePracticalExample;
  callout?: ArticleCallout;
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleInternalLink {
  title: string;
  href: string;
  anchorText: string;
  context: string;
}

export interface ArticleSource {
  title: string;
  publisher: string;
  url: string;
  authorityTier: AuthorityTier;
  verifiedAt: string;
  note?: string;
}

export interface QualityScoreBreakdown {
  originality: number;
  accuracy: number;
  sourceCredibility: number;
  readerUsefulness: number;
  searchIntent: number;
  grammar: number;
  readability: number;
  seoOptimization: number;
  topicUniqueness: number;
  regulatoryAccuracy: number;
  internalLinking: number;
}

export interface ArticleQualityAudit {
  totalScore: number;
  passed: boolean;
  requiresHumanReview: boolean;
  humanReviewReasons: string[];
  evaluatedAt: string;
  breakdown: QualityScoreBreakdown;
}

export interface ArticleRevision {
  date: string;
  summary: string;
  verifiedBy: string;
}

export interface ArticleTranslation {
  title: string;
  excerpt: string;
  tags?: string[];
  introduction: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  conclusion: string;
  cta?: {
    heading: string;
    description: string;
    primaryLabel: string;
  };
  disclaimer?: string;
  translatedAt?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  categoryName: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: SearchIntent;
  tags: string[];
  author: {
    name: string;
    role: string;
    bio: string;
    editorialStandardsNote: string;
  };
  publishedAt: string;
  updatedAt: string;
  applicableYear: number;
  jurisdiction: "federal" | "california" | "federal-and-state";
  readingTimeMinutes: number;
  wordCount: number;
  featured: boolean;
  editorialPriority: number;
  status: ArticleStatus;
  batchId: string;
  featuredImage: {
    url: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
  };
  introduction: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  conclusion: string;
  cta: {
    heading: string;
    description: string;
    primaryLabel: string;
    primaryAction: "consultation" | "quote" | "contact";
    serviceContext: string;
  };
  disclaimer: string;
  internalLinks: ArticleInternalLink[];
  sources: ArticleSource[];
  qualityAudit: ArticleQualityAudit;
  revisionHistory: ArticleRevision[];
  translations?: {
    ko?: ArticleTranslation;
  };
}

export interface BlogArticleSummary {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  categoryName: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: SearchIntent;
  tags: string[];
  authorName: string;
  authorRole: string;
  publishedAt: string;
  updatedAt: string;
  applicableYear: number;
  jurisdiction: "federal" | "california" | "federal-and-state";
  readingTimeMinutes: number;
  wordCount: number;
  featured: boolean;
  editorialPriority: number;
  status: ArticleStatus;
  batchId: string;
  featuredImage: BlogArticle["featuredImage"];
  qualityScore: number;
  requiresHumanReview: boolean;
  ko?: {
    title: string;
    excerpt: string;
    tags?: string[];
  };
}

export interface BatchArticleOutcome {
  slug: string;
  title: string;
  category: string;
  status: "published" | "staging" | "held_for_review" | "failed_validation" | "skipped_duplicate";
  qualityScore: number;
  wordCount: number;
  url?: string;
  reasons?: string[];
}

export interface BatchRunReport {
  runId: string;
  batchDateLA: string;
  dayOfWeekLA: string;
  startedAt: string;
  completedAt: string;
  mode: "production" | "staging";
  status: "completed" | "partial" | "skipped_weekend" | "skipped_already_published" | "failed";
  targetCount: number;
  publishedCount: number;
  heldForReviewCount: number;
  failedCount: number;
  articles: BatchArticleOutcome[];
  sitemapUpdated: boolean;
  publishedUrls: string[];
  notes: string[];
  tokenUsage?: {
    calls: number;
    promptTokens: number;
    outputTokens: number;
    thoughtTokens: number;
    totalTokens: number;
  };
}

export interface RefreshAuditItem {
  slug: string;
  title: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
  applicableYear: number;
  needsUpdate: boolean;
  priority: "high" | "medium" | "low";
  reasons: string[];
  brokenLinks: Array<{ url: string; status: number | string }>;
}

export interface RefreshAuditReport {
  auditedAt: string;
  totalArticlesAudited: number;
  articlesNeedingUpdate: number;
  brokenLinksFound: number;
  items: RefreshAuditItem[];
}

export interface AnalyticsSnapshot {
  generatedAt: string;
  ga4Configured: boolean;
  gscConfigured: boolean;
  publishing: {
    totalPublished: number;
    publishedThisWeek: number;
    stagingCount: number;
    heldForReviewCount: number;
    averageQualityScore: number;
    categoriesCovered: number;
    totalCategories: number;
    lastBatchDateLA: string | null;
  };
  ga4: {
    status: "connected" | "not_configured" | "error";
    lastSyncedAt: string | null;
    organicSessions30d: number | null;
    leadConversions30d: number | null;
    topArticles: Array<{ slug: string; title: string; views: number; avgEngagementSeconds?: number }>;
  };
  gsc: {
    status: "connected" | "not_configured" | "error";
    lastSyncedAt: string | null;
    organicImpressions30d: number | null;
    organicClicks30d: number | null;
    indexedArticlesCount: number | null;
    topQueries: Array<{ query: string; clicks: number; impressions: number; ctr: number; position: number }>;
  };
}
