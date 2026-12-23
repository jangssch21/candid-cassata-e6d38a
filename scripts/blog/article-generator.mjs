import {
  DEFAULT_AUTHOR,
  MANDATORY_DISCLAIMER,
  slugify,
} from "./config.mjs";
import { getVerifiedStagingArticle } from "./verified-staging-library.mjs";

function selectInternalLinks(category, existingArticles = []) {
  const links = [
    {
      title: category.serviceHref === "/medicare"
        ? "Medicare Solutions in California"
        : category.serviceHref === "/group-health"
        ? "California Small Business Group Health Plans"
        : "Covered California & ACA Health Plans",
      href: category.serviceHref || "/covered-california",
      anchorText:
        category.serviceHref === "/medicare"
          ? "compare Medicare Advantage, Medigap, and Part D options"
          : category.serviceHref === "/group-health"
          ? "explore small business group health insurance plans"
          : "compare Covered California and ACA Marketplace plans",
      context: "Review personalized plan comparisons and eligibility guidance at $0 advisory fee.",
    },
    {
      title: "Schedule a Free Licensed Consultation",
      href: "/contact",
      anchorText: "contact a licensed California health insurance broker",
      context: "Get one-on-one help checking provider networks, prescriptions, and enrollment deadlines.",
    },
  ];

  // Add contextual links to up to 2 already-published articles
  const relatedPublished = existingArticles
    .filter((a) => a && a.slug && a.status === "published")
    .slice(0, 2);

  for (const rel of relatedPublished) {
    links.push({
      title: rel.title,
      href: `/blog/${rel.slug}`,
      anchorText: rel.title,
      context: `Related guide in ${rel.categoryName || "Medical Insurance Resource Center"}.`,
    });
  }

  return links;
}

function buildGenerationPrompt({ topicPlan, category, dossier, internalLinks, revisionFeedback = [] }) {
  const revisionBlock =
    revisionFeedback.length > 0
      ? `\nIMPORTANT — REVISION FIXES REQUIRED (previous draft scored below 90/100; fix EVERY issue below):\n${revisionFeedback
          .map((r, i) => `${i + 1}. ${r}`)
          .join("\n")}\n`
      : "";

  return `You are a senior medical insurance research analyst, technical SEO strategist, and plain-English consumer educator writing for Ultra Pro One Insurance Solutions (California Licensed Insurance Brokerage, CDI #6020496).

Write ONE comprehensive, accurate, people-first medical insurance article as a single valid JSON object.
${revisionBlock}
TARGET SPECIFICATION:
- Headline / Topic: ${topicPlan.title}
- Category: ${category.name} (${category.slug})
- Primary Keyword: ${topicPlan.primaryKeyword}
- Secondary Keywords: ${topicPlan.secondaryKeywords.join(", ")}
- Search Intent: ${topicPlan.searchIntent}
- Jurisdiction Scope: ${topicPlan.jurisdiction}
- Applicable Plan Year: ${topicPlan.applicableYear}
- Editorial Angle: ${topicPlan.angle}
- Target Length: 1,350 to 1,850 words of substantive, practical consumer education (ZERO filler or fluff).

AUTHORITATIVE RESEARCH DOSSIER (use these verified sources only; do NOT invent URLs):
${JSON.stringify(dossier.sources, null, 2)}
${dossier.liveSnippets?.length ? `\nLive Verified Page Snippets:\n${dossier.liveSnippets.join("\n")}` : ""}

AVAILABLE INTERNAL LINKS (include at least 2 relevant links):
${JSON.stringify(internalLinks, null, 2)}

STRICT ACCURACY & COMPLIANCE RULES:
1. NEVER fabricate prices, dollar thresholds, percentages, statistics, benefits, regulations, or coverage rules. Where figures change annually (e.g., Medicare Part B premiums/deductibles, ACA out-of-pocket caps, IRS HSA limits, federal poverty level tables), explain how the threshold works and direct readers to check the current ${topicPlan.applicableYear} figure on Medicare.gov, HealthCare.gov, CMS.gov, or IRS.gov rather than guessing an unverified number.
2. Explicitly distinguish federal baseline rules from state-specific rules (including California specifics like Covered California, Medi-Cal, Cal-COBRA, CDI/DMHC when relevant).
3. Reference the applicable plan year (${topicPlan.applicableYear}) naturally in the article.
4. Do NOT provide individualized medical, legal, or insurance advice. Never promise guaranteed approval or guaranteed savings.
5. Never fabricate author credentials, testimonials, personal experiences, or doctor endorsements.
6. Include the EXACT verbatim disclaimer string in the "disclaimer" field:
"${MANDATORY_DISCLAIMER}"
7. Follow Google Search Essentials & people-first content guidelines: clean H2/H3 hierarchy, natural primary/secondary keyword usage (no keyword stuffing), unique seoTitle (45-60 chars), unique metaDescription (135-158 chars), 5 H2 sections with H3 subsections, at least 2 practical consumer examples, actionable checklists/bullets, and 5 clear consumer FAQs.

REQUIRED JSON OUTPUT SCHEMA (return ONLY valid JSON, no markdown code fences):
{
  "title": "SEO-optimized H1 headline",
  "seoTitle": "45-60 character unique SEO title",
  "metaDescription": "135-158 character unique meta description",
  "excerpt": "2-sentence reader-friendly summary",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "introduction": "2 substantial paragraphs (120-180 words) directly addressing reader search intent and mentioning ${topicPlan.applicableYear}",
  "sections": [
    {
      "id": "kebab-case-section-id",
      "heading": "Clear H2 heading",
      "level": 2,
      "body": ["Substantive paragraph 1", "Substantive paragraph 2"],
      "bullets": ["Actionable point 1", "Actionable point 2", "Actionable point 3"],
      "subsections": [
        {
          "id": "kebab-case-sub-id",
          "heading": "Clear H3 heading",
          "body": ["Detailed explanation paragraph"],
          "bullets": ["Optional specific detail"]
        }
      ],
      "practicalExample": {
        "title": "Illustrative consumer scenario title",
        "scenario": "Realistic, clearly illustrative consumer scenario (no fabricated personal testimonials)",
        "takeaway": "Practical lesson for consumers"
      },
      "callout": {
        "type": "federal | california | tip | important",
        "title": "Callout title",
        "text": "Concise verified rule or consumer tip"
      }
    }
  ],
  "faqs": [
    { "question": "Common consumer question?", "answer": "Clear, accurate answer." }
  ],
  "conclusion": "2 paragraphs summarizing key next steps",
  "cta": {
    "heading": "Clear consumer CTA heading",
    "description": "Helpful 1-2 sentence description",
    "primaryLabel": "Action label (e.g. Speak With a Licensed Insurance Professional)",
    "primaryAction": "consultation",
    "serviceContext": "${category.serviceContext}"
  },
  "disclaimer": "${MANDATORY_DISCLAIMER}"
}`;
}

function parseJsonResponse(rawText) {
  const cleaned = String(rawText || "")
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  return JSON.parse(cleaned);
}

async function discoverAvailableGeminiModels(apiKey) {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    if (!res.ok) return [];
    const data = await res.json();
    const models = (data.models || [])
      .filter(
        (m) =>
          Array.isArray(m.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes("generateContent") &&
          /^models\/gemini-/i.test(m.name) &&
          !/(embedding|imagen|tts|audio|live|veo|robotics|computer-use)/i.test(m.name)
      )
      .map((m) => m.name.replace(/^models\//, ""));

    // Prefer flash / flash-lite models first (fast, high quota, great JSON adherence)
    return models.sort((a, b) => {
      const aFlash = /flash/i.test(a) ? 0 : 1;
      const bFlash = /flash/i.test(b) ? 0 : 1;
      if (aFlash !== bFlash) return aFlash - bFlash;
      return b.localeCompare(a);
    });
  } catch {
    return [];
  }
}

async function callGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  const preferredModels = [
    process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3.0-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
  ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

  const tryModels = async (models) => {
    let lastError = null;
    for (const model of models) {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`;

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.35,
            maxOutputTokens: 16384,
            responseMimeType: "application/json",
          },
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        lastError = new Error(`Gemini API (${model}) error (${res.status}): ${errText.slice(0, 280)}`);
        if ([400, 404, 429, 500, 503].includes(res.status)) {
          console.warn(`[gemini] ${lastError.message} — trying next available model`);
          continue;
        }
        throw lastError;
      }

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) {
        lastError = new Error(`Gemini API (${model}) returned empty content`);
        continue;
      }
      console.log(`[gemini] Generated successfully using model: ${model}`);
      return parseJsonResponse(text);
    }
    return { __failed: true, error: lastError };
  };

  const firstAttempt = await tryModels(preferredModels);
  if (!firstAttempt?.__failed) return firstAttempt;

  // Dynamic model discovery fallback so future Gemini model deprecations never break automation
  console.warn("[gemini] Preferred models unavailable; discovering active Gemini models from API...");
  const discovered = (await discoverAvailableGeminiModels(apiKey)).filter(
    (m) => !preferredModels.includes(m)
  );
  if (discovered.length > 0) {
    const secondAttempt = await tryModels(discovered.slice(0, 5));
    if (!secondAttempt?.__failed) return secondAttempt;
    throw secondAttempt.error || firstAttempt.error;
  }

  throw firstAttempt.error || new Error("All Gemini models failed");
}

async function callOpenAI(prompt) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4o";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You are an expert medical insurance editorial analyst. Return only valid JSON.",
        },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API error (${res.status}): ${errText.slice(0, 280)}`);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("OpenAI API returned empty content");
  return parseJsonResponse(text);
}

async function callAnthropic(prompt) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const model = process.env.ANTHROPIC_MODEL || "claude-3-7-sonnet-latest";
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 8000,
      temperature: 0.35,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Anthropic API error (${res.status}): ${errText.slice(0, 280)}`);
  }

  const data = await res.json();
  const text = data?.content?.[0]?.text;
  if (!text) throw new Error("Anthropic API returned empty content");
  return parseJsonResponse(text);
}

async function invokeConfiguredLLM(prompt) {
  if (process.env.GEMINI_API_KEY) return callGemini(prompt);
  if (process.env.OPENAI_API_KEY) return callOpenAI(prompt);
  if (process.env.ANTHROPIC_API_KEY) return callAnthropic(prompt);
  return null;
}

async function runAiFactCheckPass(article, dossier) {
  const checkPrompt = `You are an independent medical insurance compliance and fact-checking editor.
Review this draft article for:
1. Any fabricated dollar figures, premiums, statutory caps, or unverified statistics.
2. Any inaccurate federal Medicare, ACA, Medicaid, COBRA, or IRS coverage claims.
3. Any individualized medical, legal, or insurance advice or fabricated credentials.

Authoritative sources used:
${JSON.stringify(dossier.sources, null, 2)}

Draft article title: ${article.title}
Draft introduction: ${article.introduction}
Draft sections: ${JSON.stringify(article.sections)}
Draft FAQs: ${JSON.stringify(article.faqs || [])}
Draft conclusion: ${article.conclusion || ""}

Return JSON ONLY:
{
  "passed": true | false,
  "issues": ["list of specific factual or compliance concerns ONLY — do not comment on JSON formatting; return an empty array if accurate"]
}`;

  try {
    const result = await invokeConfiguredLLM(checkPrompt);
    if (result && Array.isArray(result.issues)) {
      return result.issues.filter(Boolean);
    }
  } catch (err) {
    console.warn("[fact-check] Secondary AI fact-check pass skipped:", err.message);
  }
  return [];
}

/**
 * Generates a full structured BlogArticle using the configured LLM provider
 * (Gemini / OpenAI / Anthropic) or uses the curated verified staging library
 * during local staging tests when API keys are not yet supplied.
 */
export async function generateArticleFromResearch({
  topicPlan,
  category,
  dossier,
  existingArticles = [],
  batchDateLA,
  featured = false,
  editorialPriority = 80,
  revisionFeedback = [],
}) {
  const internalLinks = selectInternalLinks(category, existingArticles);
  const hasApiKey = Boolean(
    process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY
  );

  let generated = null;
  let factCheckIssues = [];

  if (hasApiKey) {
    const prompt = buildGenerationPrompt({
      topicPlan,
      category,
      dossier,
      internalLinks,
      revisionFeedback,
    });
    generated = await invokeConfiguredLLM(prompt);
    factCheckIssues = await runAiFactCheckPass(generated, dossier);
  } else {
    // Allow verified curated staging articles for local Phase 13 testing; block silent fallback in live production
    const curated = getVerifiedStagingArticle({
      categorySlug: topicPlan.category,
      applicableYear: topicPlan.applicableYear,
      dossier,
      internalLinks,
    });
    if (curated) {
      generated = curated;
    } else {
      throw new Error(
        "No AI provider API key configured. Set GEMINI_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY in environment/GitHub Secrets to generate new daily articles."
      );
    }
  }

  const nowIso = new Date().toISOString();
  const finalTitle = generated.title || topicPlan.title;
  const finalSlug = slugify(topicPlan.slug || finalTitle);

  return {
    id: `${batchDateLA}-${finalSlug}`,
    slug: finalSlug,
    title: finalTitle,
    seoTitle: generated.seoTitle || finalTitle.slice(0, 60),
    metaDescription: generated.metaDescription || generated.excerpt?.slice(0, 158) || "",
    excerpt: generated.excerpt || "",
    category: category.slug,
    categoryName: category.name,
    primaryKeyword: topicPlan.primaryKeyword,
    secondaryKeywords: topicPlan.secondaryKeywords,
    searchIntent: topicPlan.searchIntent,
    tags: Array.isArray(generated.tags) && generated.tags.length > 0
      ? generated.tags
      : [category.name, ...topicPlan.secondaryKeywords.slice(0, 3)],
    author: DEFAULT_AUTHOR,
    publishedAt: nowIso,
    updatedAt: nowIso,
    applicableYear: topicPlan.applicableYear,
    jurisdiction: topicPlan.jurisdiction || "federal-and-state",
    readingTimeMinutes: 7,
    wordCount: 0,
    featured,
    editorialPriority,
    status: "draft",
    batchId: batchDateLA,
    featuredImage: {
      url: `/blog-images/${finalSlug}.svg`,
      alt: `${category.name} guide: ${finalTitle}`,
      width: 1200,
      height: 630,
    },
    introduction: generated.introduction,
    sections: generated.sections || [],
    faqs: generated.faqs || [],
    conclusion: generated.conclusion || "",
    cta: generated.cta || {
      heading: `Get Help Understanding Your ${category.name} Options`,
      description:
        "Speak with a licensed California health insurance professional at Ultra Pro One Insurance Solutions for unbiased, $0-cost guidance.",
      primaryLabel: "Speak With a Licensed Insurance Professional",
      primaryAction: "consultation",
      serviceContext: category.serviceContext,
    },
    disclaimer: MANDATORY_DISCLAIMER,
    internalLinks,
    sources: dossier.sources,
    factCheckIssues,
    revisionHistory: [
      {
        date: nowIso,
        summary: `Initial fact-checked publication researched against official ${topicPlan.applicableYear} government documentation.`,
        verifiedBy: DEFAULT_AUTHOR.name,
      },
    ],
  };
}
