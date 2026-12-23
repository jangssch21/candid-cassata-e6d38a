import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, "..", "..");

export const PATHS = {
  contentRoot: path.join(ROOT_DIR, "content", "blog"),
  articlesDir: path.join(ROOT_DIR, "content", "blog", "articles"),
  stagingDir: path.join(ROOT_DIR, "content", "blog", "staging"),
  draftsDir: path.join(ROOT_DIR, "content", "blog", "drafts"),
  runsDir: path.join(ROOT_DIR, "content", "blog", "runs"),
  refreshDir: path.join(ROOT_DIR, "content", "blog", "refresh-reports"),
  analyticsDir: path.join(ROOT_DIR, "content", "blog", "analytics"),
  registryPath: path.join(ROOT_DIR, "content", "blog", "registry.json"),
  indexPath: path.join(ROOT_DIR, "content", "blog", "index.json"),
  publicDir: path.join(ROOT_DIR, "public"),
  blogImagesDir: path.join(ROOT_DIR, "public", "blog-images"),
  sitemapPath: path.join(ROOT_DIR, "public", "sitemap.xml"),
  robotsPath: path.join(ROOT_DIR, "public", "robots.txt"),
  rssPath: path.join(ROOT_DIR, "public", "rss.xml"),
};

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "https://ultraproone.com"
).replace(/\/+$/, "");

export const TIMEZONE = "America/Los_Angeles";
export const BATCH_SIZE = 1;
export const MIN_QUALITY_SCORE = 90;

export const MANDATORY_DISCLAIMER =
  "This article is for general informational and educational purposes only. Insurance coverage, eligibility, benefits, and costs vary by plan, location, and individual circumstances. Consult official plan documents or a qualified insurance professional for guidance about your situation.";

export const MANDATORY_DISCLAIMER_KO =
  "본 글은 일반적인 정보 제공 및 교육 목적으로 작성되었습니다. 건강보험 보장 내용, 가입 자격, 혜택 및 비용은 플랜, 거주 지역 및 개인 상황에 따라 달라질 수 있습니다. 구체적인 사항은 공식 플랜 문서 또는 공인 보험 전문가와 상담하시기 바랍니다.";

export const DEFAULT_AUTHOR = {
  name: "Ultra Pro One Editorial Research Team",
  role: "Health Insurance Research & Compliance Desk (CA License CDI #6020496)",
  bio: "Our editorial team researches federal and state health insurance regulations using primary sources including CMS.gov, Medicare.gov, HealthCare.gov, Medicaid.gov, IRS.gov, and state insurance departments to deliver accurate, plain-English guides for consumers and small employers.",
  editorialStandardsNote:
    "Every article is verified against official government or plan documentation and reviewed against our 100-point editorial accuracy rubric prior to publication.",
};

export const AUTHORITATIVE_DOMAINS = [
  "cms.gov",
  "medicare.gov",
  "healthcare.gov",
  "medicaid.gov",
  "hhs.gov",
  "irs.gov",
  "dol.gov",
  "ssa.gov",
  "cdc.gov",
  "coveredca.com",
  "insurance.ca.gov",
  "dmhc.ca.gov",
  "dhcs.ca.gov",
  "ecfr.gov",
  "federalregister.gov",
  "uspreventiveservicestaskforce.org",
  "naic.org",
  "kff.org",
];

export const CATEGORIES = [
  { slug: "health-insurance-basics", name: "Health Insurance Basics", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "individual-and-family-health-insurance", name: "Individual & Family Health Insurance", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "employer-sponsored-health-insurance", name: "Employer-Sponsored Health Insurance", serviceHref: "/group-health", serviceContext: "Group Health (Small Business)" },
  { slug: "medicare", name: "Medicare", serviceHref: "/medicare", serviceContext: "Medicare Solutions" },
  { slug: "medicare-advantage", name: "Medicare Advantage", serviceHref: "/medicare", serviceContext: "Medicare Solutions" },
  { slug: "medicare-supplement-insurance", name: "Medicare Supplement Insurance", serviceHref: "/medicare", serviceContext: "Medicare Solutions" },
  { slug: "medicaid", name: "Medicaid", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "affordable-care-act", name: "Affordable Care Act", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "marketplace-health-insurance", name: "Marketplace Health Insurance", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "open-enrollment", name: "Open Enrollment", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "special-enrollment-periods", name: "Special Enrollment Periods", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "health-insurance-deductibles", name: "Health Insurance Deductibles", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "copayments-and-coinsurance", name: "Copayments & Coinsurance", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "out-of-pocket-maximums", name: "Out-of-Pocket Maximums", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "ppo-hmo-epo-pos-plans", name: "PPO, HMO, EPO & POS Plans", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "prescription-drug-coverage", name: "Prescription Drug Coverage", serviceHref: "/medicare", serviceContext: "Medicare Solutions" },
  { slug: "dental-and-vision-coverage", name: "Dental & Vision Coverage", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "preventive-care", name: "Preventive Care", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "hospital-coverage", name: "Hospital Coverage", serviceHref: "/medicare", serviceContext: "Medicare Solutions" },
  { slug: "emergency-coverage", name: "Emergency Coverage", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "mental-health-coverage", name: "Mental Health Coverage", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "maternity-coverage", name: "Maternity Coverage", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "self-employed-health-insurance", name: "Self-Employed Health Insurance", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "small-business-health-insurance", name: "Small Business Health Insurance", serviceHref: "/group-health", serviceContext: "Group Health (Small Business)" },
  { slug: "senior-health-insurance", name: "Senior Health Insurance", serviceHref: "/medicare", serviceContext: "Medicare Solutions" },
  { slug: "health-insurance-after-changing-jobs", name: "Health Insurance After Changing Jobs", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "insurance-claims-and-denials", name: "Insurance Claims & Denials", serviceHref: "/contact", serviceContext: "General Insurance Question" },
  { slug: "explanation-of-benefits", name: "Explanation of Benefits Statements", serviceHref: "/contact", serviceContext: "General Insurance Question" },
  { slug: "in-network-vs-out-of-network", name: "In-Network vs. Out-of-Network Providers", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "healthcare-costs", name: "Healthcare Costs", serviceHref: "/covered-california", serviceContext: "General Insurance Question" },
  { slug: "insurance-industry-news", name: "Insurance Industry News", serviceHref: "/contact", serviceContext: "General Insurance Question" },
  { slug: "health-insurance-regulations", name: "Health Insurance Regulations", serviceHref: "/contact", serviceContext: "General Insurance Question" },
  { slug: "state-specific-insurance-information", name: "State-Specific Insurance Information", serviceHref: "/covered-california", serviceContext: "Covered California (ACA)" },
  { slug: "understanding-insurance-terminology", name: "Understanding Insurance Terminology", serviceHref: "/contact", serviceContext: "General Insurance Question" },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));

/**
 * Returns authoritative date/time components in America/Los_Angeles.
 * Strictly identifies Monday-Friday vs Saturday/Sunday regardless of server UTC offset or DST.
 */
export function getLosAngelesDateInfo(dateInput = new Date()) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = Object.fromEntries(
    formatter.formatToParts(date).map((part) => [part.type, part.value])
  );

  const dayMap = {
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
    Sunday: 7,
  };

  const dayOfWeek = parts.weekday;
  const isoWeekday = dayMap[dayOfWeek] || 0;
  const year = Number(parts.year);
  const month = Number(parts.month);
  const day = Number(parts.day);
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const dateStr = `${parts.year}-${parts.month}-${parts.day}`;
  const isWeekend = isoWeekday === 6 || isoWeekday === 7;
  const isWeekday = isoWeekday >= 1 && isoWeekday <= 5;

  return {
    dateStr,
    year,
    month,
    day,
    dayOfWeek,
    isoWeekday,
    hour,
    minute,
    isWeekend,
    isWeekday,
    isScheduledWindow: isWeekday && hour >= 6,
    timezone: TIMEZONE,
  };
}

export function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 75);
}
