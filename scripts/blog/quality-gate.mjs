import { MANDATORY_DISCLAIMER, MIN_QUALITY_SCORE } from "./config.mjs";
import { isAuthoritativeUrl } from "./researcher.mjs";
import { titleSimilarity } from "./topic-planner.mjs";

const PROHIBITED_PLACEHOLDERS = [
  /\bTODO\b/i,
  /\bTBD\b/i,
  /\[insert\b/i,
  /\blorem ipsum\b/i,
  /\bplaceholder\b/i,
  /as an ai language model/i,
];

const PROHIBITED_ADVICE_PATTERNS = [
  /guaranteed approval/i,
  /you must buy this plan/i,
  /we guarantee you will save/i,
  /my personal experience as a doctor/i,
  /dr\.\s+[a-z]+\s+endorses/i,
];

const HIGH_IMPACT_REVIEW_PATTERNS = [
  { pattern: /\bERISA preemption\b/i, reason: "Contains ERISA preemption legal interpretation" },
  { pattern: /\blegal counsel\b|\blawsuit\b|\blitigation\b/i, reason: "References legal proceedings or legal interpretation" },
  { pattern: /\bpenalty waiver\b|\bequitable relief\b/i, reason: "References CMS equitable relief or penalty waiver exception" },
  { pattern: /\bunverified\b|\buncertain\b/i, reason: "Explicit uncertainty marker flagged in text" },
];

export function extractArticlePlainText(article) {
  const chunks = [
    article.title || "",
    article.introduction || "",
    article.conclusion || "",
  ];
  for (const sec of article.sections || []) {
    chunks.push(sec.heading || "");
    chunks.push(...(sec.body || []));
    chunks.push(...(sec.bullets || []));
    for (const sub of sec.subsections || []) {
      chunks.push(sub.heading || "");
      chunks.push(...(sub.body || []));
      chunks.push(...(sub.bullets || []));
    }
    if (sec.practicalExample) {
      chunks.push(sec.practicalExample.title, sec.practicalExample.scenario, sec.practicalExample.takeaway);
    }
    if (sec.callout) {
      chunks.push(sec.callout.title, sec.callout.text);
    }
  }
  for (const faq of article.faqs || []) {
    chunks.push(faq.question || "", faq.answer || "");
  }
  return chunks.join(" ").replace(/\s+/g, " ").trim();
}

export function countWords(text) {
  return String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function buildShingles(text, size = 5) {
  const words = String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const shingles = new Set();
  for (let i = 0; i <= words.length - size; i++) {
    shingles.add(words.slice(i, i + size).join(" "));
  }
  return shingles;
}

function shingleOverlap(textA, textB) {
  const a = buildShingles(textA);
  const b = buildShingles(textB);
  if (a.size === 0 || b.size === 0) return 0;
  let overlap = 0;
  for (const s of a) {
    if (b.has(s)) overlap++;
  }
  return overlap / Math.min(a.size, b.size);
}

/**
 * Evaluates an article across all 11 editorial & SEO quality dimensions (0-100).
 * Minimum score for publication: 90.
 */
export function evaluateArticleQuality(article, { existingArticles = [], batchSiblings = [] } = {}) {
  const plainText = extractArticlePlainText(article);
  const wordCount = countWords(plainText);
  const lowerText = plainText.toLowerCase();
  const reasons = [];
  const humanReviewReasons = [];
  let hardBlock = false;

  // 1. Originality (10 pts)
  let originality = 10;
  const comparePool = [...existingArticles, ...batchSiblings].filter(
    (other) => other && other.slug !== article.slug
  );
  for (const other of comparePool) {
    const tSim = titleSimilarity(article.title, other.title);
    if (tSim >= 0.7) {
      originality = Math.min(originality, 2);
      reasons.push(`High title similarity (${Math.round(tSim * 100)}%) with existing article "${other.slug}"`);
      hardBlock = true;
    }
    const otherText = other._plainText || extractArticlePlainText(other);
    const bodySim = shingleOverlap(plainText, otherText);
    if (bodySim >= 0.22) {
      originality = Math.min(originality, 3);
      reasons.push(`Duplicate phrasing detected (${Math.round(bodySim * 100)}% overlap) with "${other.slug}"`);
      hardBlock = true;
    }
  }

  // 2. Accuracy (12 pts)
  let accuracy = 12;
  if (!article.applicableYear || article.applicableYear < 2025) {
    accuracy -= 3;
    reasons.push("Missing or outdated applicableYear");
  }
  if (!plainText.includes(String(article.applicableYear))) {
    accuracy -= 2;
    reasons.push("Applicable plan year not referenced in body text");
  }
  for (const pattern of PROHIBITED_ADVICE_PATTERNS) {
    if (pattern.test(plainText)) {
      accuracy -= 6;
      reasons.push(`Prohibited advice or unverified credential language matched: ${pattern}`);
      hardBlock = true;
    }
  }
  if (article.factCheckIssues && article.factCheckIssues.length > 0) {
    accuracy -= Math.min(8, article.factCheckIssues.length * 4);
    reasons.push(...article.factCheckIssues);
    humanReviewReasons.push(...article.factCheckIssues);
  }

  // 3. Source Credibility (10 pts)
  const sources = Array.isArray(article.sources) ? article.sources : [];
  const authSources = sources.filter((s) => s.url && isAuthoritativeUrl(s.url));
  const govSources = authSources.filter((s) => /\.gov\b/i.test(s.url));
  let sourceCredibility = 10;
  if (sources.length < 3) {
    sourceCredibility -= 4;
    reasons.push(`Only ${sources.length} external sources (minimum 3 required)`);
  }
  if (authSources.length < sources.length) {
    sourceCredibility -= 4;
    reasons.push("One or more external references are not on the authoritative domain allowlist");
    hardBlock = true;
  }
  if (govSources.length < 2) {
    sourceCredibility -= 3;
    reasons.push(`Only ${govSources.length} .gov sources (minimum 2 official government sources required)`);
  }

  // 4. Reader Usefulness (10 pts)
  let readerUsefulness = 10;
  const examplesCount = (article.sections || []).filter((s) => s.practicalExample).length;
  const bulletsCount = (article.sections || []).reduce(
    (sum, s) =>
      sum +
      (s.bullets?.length || 0) +
      (s.subsections || []).reduce((ss, sub) => ss + (sub.bullets?.length || 0), 0),
    0
  );
  const faqsCount = (article.faqs || []).length;
  if (examplesCount < 1) {
    readerUsefulness -= 3;
    reasons.push("Missing practical consumer example");
  }
  if (bulletsCount < 4) {
    readerUsefulness -= 2;
    reasons.push("Too few actionable checklists/bullet points");
  }
  if (faqsCount < 4) {
    readerUsefulness -= 3;
    reasons.push(`Only ${faqsCount} FAQs (minimum 4 required)`);
  }

  // 5. Search Intent (8 pts)
  let searchIntent = 8;
  if (!article.searchIntent) {
    searchIntent -= 4;
    reasons.push("Missing searchIntent classification");
  }
  if (!article.introduction || countWords(article.introduction) < 70) {
    searchIntent -= 3;
    reasons.push("Introduction is too short to clearly answer reader search intent");
  }
  if (!article.conclusion || countWords(article.conclusion) < 55) {
    searchIntent -= 2;
    reasons.push("Conclusion is too brief");
  }

  // 6. Grammar & Cleanliness (8 pts)
  let grammar = 8;
  for (const pattern of PROHIBITED_PLACEHOLDERS) {
    if (pattern.test(plainText)) {
      grammar = 0;
      reasons.push(`Placeholder or draft artifact found: ${pattern}`);
      hardBlock = true;
    }
  }
  const sentences = plainText.split(/(?<=[.!?])\s+/).filter((s) => s.length > 40);
  const uniqueSentences = new Set(sentences.map((s) => s.toLowerCase()));
  if (sentences.length > 10 && uniqueSentences.size / sentences.length < 0.92) {
    grammar -= 4;
    reasons.push("Repeated/redundant sentences detected");
  }

  // 7. Readability & Substantive Depth (8 pts)
  let readability = 8;
  const sectionCount = (article.sections || []).length;
  const subCount = (article.sections || []).reduce((sum, s) => sum + (s.subsections?.length || 0), 0);
  if (wordCount < 1150) {
    readability -= 5;
    reasons.push(`Word count (${wordCount}) below target substantive threshold (1,200–2,000 words)`);
  } else if (wordCount > 2400) {
    readability -= 2;
    reasons.push(`Word count (${wordCount}) exceeds concise upper bound`);
  }
  if (sectionCount < 4) {
    readability -= 3;
    reasons.push(`Only ${sectionCount} H2 sections (minimum 4 required)`);
  }
  if (subCount < 2) {
    readability -= 1;
    reasons.push("Needs H3 subsections for scannability");
  }

  // 8. SEO Optimization (10 pts)
  let seoOptimization = 10;
  const seoTitleLen = (article.seoTitle || "").length;
  const metaDescLen = (article.metaDescription || "").length;
  if (seoTitleLen < 35 || seoTitleLen > 68) {
    seoOptimization -= 2;
    reasons.push(`SEO title length (${seoTitleLen}) outside optimal 35–68 character window`);
  }
  if (metaDescLen < 120 || metaDescLen > 168) {
    seoOptimization -= 2;
    reasons.push(`Meta description length (${metaDescLen}) outside optimal 120–168 character window`);
  }
  if (!article.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    seoOptimization -= 3;
    reasons.push("Invalid or unclean URL slug");
    hardBlock = true;
  }
  if (!article.featuredImage?.url || !article.featuredImage?.alt || article.featuredImage.alt.length < 20) {
    seoOptimization -= 2;
    reasons.push("Missing featured image or descriptive alt text");
  }
  // Check keyword stuffing
  const primaryKw = (article.primaryKeyword || "").toLowerCase().trim();
  if (primaryKw) {
    const escaped = primaryKw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matches = (lowerText.match(new RegExp(escaped, "g")) || []).length;
    const kwWordCount = countWords(primaryKw);
    const density = wordCount > 0 ? ((matches * kwWordCount) / wordCount) * 100 : 0;
    if (matches === 0) {
      seoOptimization -= 2;
      reasons.push("Primary keyword not naturally present in body text");
    } else if (density > 3.0) {
      seoOptimization -= 4;
      reasons.push(`Primary keyword density too high (${density.toFixed(2)}%) — possible keyword stuffing`);
    }
  } else {
    seoOptimization -= 3;
    reasons.push("Missing primaryKeyword");
  }

  // 9. Topic Uniqueness (8 pts)
  let topicUniqueness = 8;
  const sameCategorySibling = batchSiblings.some(
    (s) => s && s.slug !== article.slug && s.category === article.category
  );
  if (sameCategorySibling) {
    topicUniqueness -= 5;
    reasons.push(`Duplicate category "${article.category}" within the same daily batch`);
    hardBlock = true;
  }
  const duplicateSlug = existingArticles.some((e) => e.slug === article.slug);
  if (duplicateSlug) {
    topicUniqueness = 0;
    reasons.push(`Duplicate slug "${article.slug}" already exists`);
    hardBlock = true;
  }

  // 10. Regulatory Accuracy (8 pts)
  let regulatoryAccuracy = 8;
  const hasExactDisclaimer = (article.disclaimer || "").trim() === MANDATORY_DISCLAIMER;
  if (!hasExactDisclaimer) {
    regulatoryAccuracy -= 5;
    reasons.push("Missing exact verbatim mandatory educational disclaimer");
    hardBlock = true;
  }
  const hasFederalStateDistinction =
    /\b(federal|state|california|medicare\.gov|healthcare\.gov|cms|covered california|state insurance)\b/i.test(
      plainText
    );
  if (!hasFederalStateDistinction) {
    regulatoryAccuracy -= 2;
    reasons.push("Does not distinguish federal vs. state insurance requirements");
  }

  // Check high-impact claims requiring human review
  for (const check of HIGH_IMPACT_REVIEW_PATTERNS) {
    if (check.pattern.test(plainText)) {
      humanReviewReasons.push(check.reason);
    }
  }

  // 11. Internal Linking (8 pts)
  let internalLinking = 8;
  const internalLinks = Array.isArray(article.internalLinks) ? article.internalLinks : [];
  const validInternalLinks = internalLinks.filter(
    (l) => l && typeof l.href === "string" && l.href.startsWith("/")
  );
  if (validInternalLinks.length < 2) {
    internalLinking -= 4;
    reasons.push(`Only ${validInternalLinks.length} valid internal links (minimum 2 required)`);
  }

  const clamp = (val, max) => Math.max(0, Math.min(max, val));
  const breakdown = {
    originality: clamp(originality, 10),
    accuracy: clamp(accuracy, 12),
    sourceCredibility: clamp(sourceCredibility, 10),
    readerUsefulness: clamp(readerUsefulness, 10),
    searchIntent: clamp(searchIntent, 8),
    grammar: clamp(grammar, 8),
    readability: clamp(readability, 8),
    seoOptimization: clamp(seoOptimization, 10),
    topicUniqueness: clamp(topicUniqueness, 8),
    regulatoryAccuracy: clamp(regulatoryAccuracy, 8),
    internalLinking: clamp(internalLinking, 8),
  };

  const totalScore = Object.values(breakdown).reduce((sum, n) => sum + n, 0);
  const requiresHumanReview = humanReviewReasons.length > 0;
  const passed = !hardBlock && totalScore >= MIN_QUALITY_SCORE;

  return {
    totalScore,
    passed,
    requiresHumanReview,
    humanReviewReasons: [...new Set(humanReviewReasons)],
    failureReasons: reasons,
    wordCount,
    evaluatedAt: new Date().toISOString(),
    breakdown,
  };
}
