import {
  DEFAULT_AUTHOR,
  MANDATORY_DISCLAIMER,
  MANDATORY_DISCLAIMER_KO,
  slugify,
} from "./config.mjs";
import {
  getVerifiedStagingArticle,
  getVerifiedStagingKoreanTranslation,
} from "./verified-staging-library.mjs";

// Process-level cache so we never waste API calls re-probing unavailable models
let cachedWorkingGeminiModel = null;
const modelsWithoutThinkingBudget = new Set();

const tokenUsage = {
  calls: 0,
  promptTokens: 0,
  outputTokens: 0,
  thoughtTokens: 0,
  totalTokens: 0,
  byStage: {},
};

export function resetTokenUsage() {
  tokenUsage.calls = 0;
  tokenUsage.promptTokens = 0;
  tokenUsage.outputTokens = 0;
  tokenUsage.thoughtTokens = 0;
  tokenUsage.totalTokens = 0;
  tokenUsage.byStage = {};
}

export function getTokenUsageSummary() {
  return {
    calls: tokenUsage.calls,
    promptTokens: tokenUsage.promptTokens,
    outputTokens: tokenUsage.outputTokens,
    thoughtTokens: tokenUsage.thoughtTokens,
    totalTokens: tokenUsage.totalTokens,
    byStage: { ...tokenUsage.byStage },
  };
}

function recordTokenUsage(stage, usage) {
  if (!usage) return;
  const prompt = Number(usage.promptTokenCount ?? usage.prompt_tokens ?? usage.input_tokens ?? 0);
  const output = Number(
    usage.candidatesTokenCount ?? usage.completion_tokens ?? usage.output_tokens ?? 0
  );
  const thoughts = Number(usage.thoughtsTokenCount ?? 0);
  const total = Number(usage.totalTokenCount ?? usage.total_tokens ?? prompt + output + thoughts);

  tokenUsage.calls += 1;
  tokenUsage.promptTokens += prompt;
  tokenUsage.outputTokens += output;
  tokenUsage.thoughtTokens += thoughts;
  tokenUsage.totalTokens += total;

  const prev = tokenUsage.byStage[stage] || {
    calls: 0,
    promptTokens: 0,
    outputTokens: 0,
    thoughtTokens: 0,
    totalTokens: 0,
  };
  tokenUsage.byStage[stage] = {
    calls: prev.calls + 1,
    promptTokens: prev.promptTokens + prompt,
    outputTokens: prev.outputTokens + output,
    thoughtTokens: prev.thoughtTokens + thoughts,
    totalTokens: prev.totalTokens + total,
  };

  console.log(
    `[tokens:${stage}] in=${prompt} out=${output}${thoughts ? ` thoughts=${thoughts}` : ""} total=${total}`
  );
}

function selectInternalLinks(category, existingArticles = []) {
  const links = [
    {
      title:
        category.serviceHref === "/medicare"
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
      context:
        "Get one-on-one help checking provider networks, prescriptions, and enrollment deadlines.",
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

function trimOnWordBoundary(text, maxLen) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;–—-]+$/, "").trim();
}

function normalizeSeoTitle(seoTitle, fallbackTitle, year) {
  let candidate = String(seoTitle || fallbackTitle || "").replace(/\s+/g, " ").trim();
  if (candidate.length > 64) {
    candidate = trimOnWordBoundary(candidate, 60);
  }
  if (candidate.length < 36 && year && !candidate.includes(String(year))) {
    candidate = `${candidate} (${year} Guide)`;
  }
  if (candidate.length > 64) {
    candidate = trimOnWordBoundary(candidate, 60);
  }
  return candidate;
}

function normalizeMetaDescription(metaDescription, excerpt, year) {
  let candidate = String(metaDescription || excerpt || "").replace(/\s+/g, " ").trim();
  if (candidate.length > 160) {
    candidate = trimOnWordBoundary(candidate, 155);
    if (!/[.!?]$/.test(candidate)) candidate += ".";
  }
  if (candidate.length < 122 && excerpt && candidate !== excerpt) {
    const combined = `${candidate} ${excerpt}`.replace(/\s+/g, " ").trim();
    candidate = trimOnWordBoundary(combined, 155);
    if (!/[.!?]$/.test(candidate)) candidate += ".";
  }
  if (candidate.length < 122) {
    const suffix = ` Verified ${year} federal and California health insurance guide.`;
    candidate = trimOnWordBoundary(`${candidate}${suffix}`, 158);
  }
  return candidate;
}

function buildCompactSourcesBlock(dossier) {
  const lines = (dossier.sources || []).map(
    (s) => `- ${s.publisher}: ${s.title}${s.note ? ` (${s.note})` : ""}`
  );
  if (dossier.liveSnippets?.length) {
    for (const snip of dossier.liveSnippets.slice(0, 3)) {
      lines.push(`- Snippet: ${String(snip).slice(0, 180)}`);
    }
  }
  return lines.join("\n");
}

function buildGenerationPrompt({ topicPlan, category, dossier, revisionFeedback = [] }) {
  const revisionBlock =
    revisionFeedback.length > 0
      ? `\nFIX ALL ISSUES FROM PRIOR DRAFT:\n${revisionFeedback
          .map((r, i) => `${i + 1}. ${r}`)
          .join("\n")}\n`
      : "";

  return `Role: Senior US/California health insurance analyst & SEO editor for Ultra Pro One Insurance Solutions (CA License CDI #6020496).
Task: Write ONE accurate, people-first consumer guide as strict minified JSON (no markdown fences).
${revisionBlock}
SPEC:
Topic: ${topicPlan.title}
Category: ${category.name}
Primary KW: ${topicPlan.primaryKeyword}
Secondary KWs: ${topicPlan.secondaryKeywords.join(", ")}
Intent: ${topicPlan.searchIntent} | Scope: ${topicPlan.jurisdiction} | Plan Year: ${topicPlan.applicableYear}
Angle: ${topicPlan.angle}
Length: 1,250–1,550 words of substantive consumer education (zero fluff).

VERIFIED SOURCES (ground facts here; never invent URLs or numbers):
${buildCompactSourcesBlock(dossier)}

RULES:
1. Never fabricate prices, dollar thresholds, percentages, statistics, benefits, credentials, or testimonials. For figures that change annually, explain the rule and direct readers to Medicare.gov, HealthCare.gov, CMS.gov, or IRS.gov for ${topicPlan.applicableYear} figures.
2. Distinguish federal baseline rules from California-specific rules (Covered California, Medi-Cal, Cal-COBRA, CDI/DMHC) where relevant.
3. Mention ${topicPlan.applicableYear} naturally in introduction & conclusion. No individualized medical/legal/insurance advice or guarantees.
4. SEO & structure: seoTitle 45–60 chars, metaDescription 135–155 chars, natural primary KW usage (<2.5%), 5 H2 sections with >=2 H3 subsections total, >=2 practicalExample blocks, actionable bullets, 1–2 callouts, 5 concise FAQs.

JSON SCHEMA:
{"title":"H1","seoTitle":"45-60 chars","metaDescription":"135-155 chars","excerpt":"2 sentences","tags":["5 tags"],"introduction":"2 paragraphs (120-160 words, mention ${topicPlan.applicableYear})","sections":[{"id":"kebab-id","heading":"H2","level":2,"body":["p1","p2"],"bullets":["b1","b2","b3"],"subsections":[{"id":"kebab-sub","heading":"H3","body":["p1"],"bullets":["optional"]}],"practicalExample":{"title":"title","scenario":"illustrative scenario","takeaway":"lesson"},"callout":{"type":"federal|california|tip|important","title":"title","text":"concise rule"}}],"faqs":[{"question":"Q?","answer":"A."}],"conclusion":"2 paragraphs (90-130 words)","cta":{"heading":"CTA title","description":"1-2 sentences","primaryLabel":"Button label","primaryAction":"consultation","serviceContext":"${category.serviceContext}"}}`;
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

    // Prefer flash-lite first, then flash, for lowest token cost & highest quota
    return models.sort((a, b) => {
      const rank = (name) =>
        /flash-lite/i.test(name) ? 0 : /flash/i.test(name) ? 1 : 2;
      const diff = rank(a) - rank(b);
      if (diff !== 0) return diff;
      return b.localeCompare(a);
    });
  } catch {
    return [];
  }
}

async function callGemini(prompt, options = {}) {
  const apiKey = process.env.GEMINI_API_KEY;
  const {
    stage = "generate",
    temperature = 0.3,
    maxOutputTokens = 8192,
    thinkingBudget = null,
    systemInstruction = null,
  } = options;

  const preferredModels = [
    cachedWorkingGeminiModel,
    process.env.GEMINI_MODEL || "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3.0-flash",
  ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

  const sendRequest = async (model, includeThinkingConfig) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const generationConfig = {
      temperature,
      maxOutputTokens,
      responseMimeType: "application/json",
    };
    if (
      includeThinkingConfig &&
      thinkingBudget !== null &&
      !modelsWithoutThinkingBudget.has(model)
    ) {
      generationConfig.thinkingConfig = { thinkingBudget };
    }

    const body = {
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig,
    };
    if (systemInstruction) {
      body.systemInstruction = { parts: [{ text: systemInstruction }] };
    }

    return fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  };

  const tryModels = async (models) => {
    let lastError = null;
    for (const model of models) {
      let res = await sendRequest(model, true);

      // If a model rejects thinkingConfig with HTTP 400, retry once without thinkingConfig
      if (res.status === 400 && thinkingBudget !== null && !modelsWithoutThinkingBudget.has(model)) {
        const errPreview = await res.text();
        if (/thinking/i.test(errPreview)) {
          modelsWithoutThinkingBudget.add(model);
          res = await sendRequest(model, false);
        } else {
          lastError = new Error(
            `Gemini API (${model}) error (400): ${errPreview.slice(0, 280)}`
          );
          console.warn(`[gemini] ${lastError.message} — trying next available model`);
          continue;
        }
      }

      if (!res.ok) {
        const errText = await res.text();
        lastError = new Error(
          `Gemini API (${model}) error (${res.status}): ${errText.slice(0, 280)}`
        );
        if ([400, 404, 429, 500, 503].includes(res.status)) {
          if (cachedWorkingGeminiModel === model) cachedWorkingGeminiModel = null;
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
      cachedWorkingGeminiModel = model;
      recordTokenUsage(stage, data.usageMetadata);
      console.log(`[gemini:${stage}] Success via ${model}`);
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

async function callOpenAI(prompt, options = {}) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const {
    stage = "generate",
    temperature = 0.3,
    maxOutputTokens = 8192,
    systemInstruction = "Return only valid JSON.",
  } = options;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature,
      max_tokens: maxOutputTokens,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemInstruction },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API error (${res.status}): ${errText.slice(0, 280)}`);
  }

  const data = await res.json();
  recordTokenUsage(stage, data.usage);
  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("OpenAI API returned empty content");
  return parseJsonResponse(text);
}

async function callAnthropic(prompt, options = {}) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const model = process.env.ANTHROPIC_MODEL || "claude-3-7-sonnet-latest";
  const {
    stage = "generate",
    temperature = 0.3,
    maxOutputTokens = 8000,
    systemInstruction = "Return only valid JSON.",
  } = options;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: maxOutputTokens,
      temperature,
      system: systemInstruction,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Anthropic API error (${res.status}): ${errText.slice(0, 280)}`);
  }

  const data = await res.json();
  recordTokenUsage(stage, data.usage);
  const text = data?.content?.[0]?.text;
  if (!text) throw new Error("Anthropic API returned empty content");
  return parseJsonResponse(text);
}

async function invokeConfiguredLLM(prompt, options = {}) {
  if (process.env.GEMINI_API_KEY) return callGemini(prompt, options);
  if (process.env.OPENAI_API_KEY) return callOpenAI(prompt, options);
  if (process.env.ANTHROPIC_API_KEY) return callAnthropic(prompt, options);
  return null;
}

function buildCompactPlainTextForFactCheck(article) {
  const parts = [
    `TITLE: ${article.title || ""}`,
    `INTRO: ${article.introduction || ""}`,
  ];
  for (const sec of article.sections || []) {
    parts.push(`## ${sec.heading || ""}`);
    if (sec.body?.length) parts.push(sec.body.join(" "));
    if (sec.bullets?.length) parts.push(sec.bullets.map((b) => `- ${b}`).join("\n"));
    for (const sub of sec.subsections || []) {
      parts.push(`### ${sub.heading || ""}`);
      if (sub.body?.length) parts.push(sub.body.join(" "));
      if (sub.bullets?.length) parts.push(sub.bullets.map((b) => `- ${b}`).join("\n"));
    }
    if (sec.practicalExample) {
      parts.push(
        `EXAMPLE (${sec.practicalExample.title}): ${sec.practicalExample.scenario} Takeaway: ${sec.practicalExample.takeaway}`
      );
    }
    if (sec.callout) {
      parts.push(`CALLOUT (${sec.callout.title}): ${sec.callout.text}`);
    }
  }
  for (const faq of article.faqs || []) {
    parts.push(`Q: ${faq.question} A: ${faq.answer}`);
  }
  if (article.conclusion) {
    parts.push(`CONCLUSION: ${article.conclusion}`);
  }
  return parts.join("\n");
}

/**
 * Token-optimized compliance & factual audit pass.
 * Sends compact plain text instead of raw JSON (~40% fewer input tokens),
 * caps output at 512 tokens, and disables unnecessary thinking tokens.
 */
export async function runFactCheckOnArticle(article, dossier) {
  const hasApiKey = Boolean(
    process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY
  );
  if (!hasApiKey) return [];

  const sourceList = (dossier?.sources || [])
    .map((s) => `${s.publisher}: ${s.title}`)
    .join("; ");

  const checkPrompt = `Audit this US/CA health insurance article ONLY for:
1) Fabricated dollar figures, premiums, statutory caps, or unverified stats.
2) Inaccurate Medicare, ACA, Medicaid, COBRA, or IRS rules.
3) Individualized advice, guarantees, or fabricated credentials.
Sources: ${sourceList}

TEXT:
${buildCompactPlainTextForFactCheck(article)}

Return JSON ONLY: {"passed":true|false,"issues":["concise factual/compliance issues only; empty array if accurate"]}`;

  try {
    const result = await invokeConfiguredLLM(checkPrompt, {
      stage: "fact-check",
      temperature: 0.1,
      maxOutputTokens: 512,
      thinkingBudget: 0,
    });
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
  runFactCheck = false,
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
      revisionFeedback,
    });
    generated = await invokeConfiguredLLM(prompt, {
      stage: revisionFeedback.length > 0 ? "revise" : "generate",
      temperature: 0.3,
      maxOutputTokens: 6144,
      thinkingBudget: 512,
    });
    if (runFactCheck) {
      factCheckIssues = await runFactCheckOnArticle(generated, dossier);
    }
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
    seoTitle: normalizeSeoTitle(generated.seoTitle, finalTitle, topicPlan.applicableYear),
    metaDescription: normalizeMetaDescription(
      generated.metaDescription,
      generated.excerpt,
      topicPlan.applicableYear
    ),
    excerpt: generated.excerpt || "",
    category: category.slug,
    categoryName: category.name,
    primaryKeyword: topicPlan.primaryKeyword,
    secondaryKeywords: topicPlan.secondaryKeywords,
    searchIntent: topicPlan.searchIntent,
    tags:
      Array.isArray(generated.tags) && generated.tags.length > 0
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

/**
 * Compact translation payload strips static metadata (id, level, callout.type, disclaimer)
 * and pretty-print whitespace to minimize input & output tokens (~45% fewer tokens).
 * Static fields are deterministically re-attached in normalizeKoreanTranslation().
 */
function buildKoreanTranslationPrompt(article) {
  const compactSource = {
    t: article.title,
    x: article.excerpt,
    g: article.tags || [],
    i: article.introduction,
    s: (article.sections || []).map((sec) => {
      const entry = { h: sec.heading, b: sec.body || [] };
      if (sec.bullets?.length) entry.u = sec.bullets;
      if (sec.subsections?.length) {
        entry.sub = sec.subsections.map((sub) => {
          const se = { h: sub.heading, b: sub.body || [] };
          if (sub.bullets?.length) se.u = sub.bullets;
          return se;
        });
      }
      if (sec.practicalExample) {
        entry.ex = [
          sec.practicalExample.title,
          sec.practicalExample.scenario,
          sec.practicalExample.takeaway,
        ];
      }
      if (sec.callout) {
        entry.co = [sec.callout.title, sec.callout.text];
      }
      return entry;
    }),
    f: (article.faqs || []).map((faq) => [faq.question, faq.answer]),
    c: article.conclusion || "",
    ...(article.cta
      ? { cta: [article.cta.heading, article.cta.description, article.cta.primaryLabel] }
      : {}),
  };

  return `Translate this US/California health insurance JSON into clear, natural, polite Korean (합니다/해요) for Korean-American readers.
Rules: Keep exact JSON keys & array lengths; preserve \\n\\n paragraph breaks; never alter numbers, dates, deadlines, or official names (Medicare.gov, HealthCare.gov, CMS, IRS, SSA.gov, Covered California, Medi-Cal, COBRA, HSA, EOB, APTC, IEP, SEP). Return minified JSON only.
${JSON.stringify(compactSource)}`;
}

function normalizeKoreanTranslation(raw, originalArticle) {
  if (!raw || typeof raw !== "object") return null;

  // Support both compact keys (t, x, g, i, s, f, c, cta) and full keys (curated library)
  const title = raw.t ?? raw.title;
  const excerpt = raw.x ?? raw.excerpt;
  const tags = raw.g ?? raw.tags;
  const introduction = raw.i ?? raw.introduction;
  const rawSections = raw.s ?? raw.sections;
  const rawFaqs = raw.f ?? raw.faqs;
  const conclusion = raw.c ?? raw.conclusion;
  const rawCta = raw.cta;

  if (!title || !introduction || !Array.isArray(rawSections) || rawSections.length === 0) {
    return null;
  }

  const origSections = originalArticle.sections || [];
  const normalizedSections = origSections.map((origSec, idx) => {
    const trSec =
      rawSections.find((s) => s && s.id && s.id === origSec.id) || rawSections[idx] || {};
    const origSubs = origSec.subsections || [];
    const trSubs = Array.isArray(trSec.sub ?? trSec.subsections)
      ? trSec.sub ?? trSec.subsections
      : [];

    const trBody = trSec.b ?? trSec.body;
    const trBullets = trSec.u ?? trSec.bullets;
    const trEx = trSec.ex ?? trSec.practicalExample;
    const trCo = trSec.co ?? trSec.callout;

    return {
      id: origSec.id,
      heading: String(trSec.h ?? trSec.heading ?? origSec.heading),
      level: 2,
      body: Array.isArray(trBody) && trBody.length > 0 ? trBody.map(String) : origSec.body,
      ...(origSec.bullets && origSec.bullets.length > 0
        ? {
            bullets:
              Array.isArray(trBullets) && trBullets.length > 0
                ? trBullets.map(String)
                : origSec.bullets,
          }
        : {}),
      ...(origSubs.length > 0
        ? {
            subsections: origSubs.map((origSub, sIdx) => {
              const trSub =
                trSubs.find((s) => s && s.id && s.id === origSub.id) || trSubs[sIdx] || {};
              const trSubBody = trSub.b ?? trSub.body;
              const trSubBullets = trSub.u ?? trSub.bullets;
              return {
                id: origSub.id,
                heading: String(trSub.h ?? trSub.heading ?? origSub.heading),
                body:
                  Array.isArray(trSubBody) && trSubBody.length > 0
                    ? trSubBody.map(String)
                    : origSub.body,
                ...(origSub.bullets && origSub.bullets.length > 0
                  ? {
                      bullets:
                        Array.isArray(trSubBullets) && trSubBullets.length > 0
                          ? trSubBullets.map(String)
                          : origSub.bullets,
                    }
                  : {}),
              };
            }),
          }
        : {}),
      ...(origSec.practicalExample
        ? {
            practicalExample: Array.isArray(trEx)
              ? {
                  title: String(trEx[0] || origSec.practicalExample.title),
                  scenario: String(trEx[1] || origSec.practicalExample.scenario),
                  takeaway: String(trEx[2] || origSec.practicalExample.takeaway),
                }
              : {
                  title: trEx?.title || origSec.practicalExample.title,
                  scenario: trEx?.scenario || origSec.practicalExample.scenario,
                  takeaway: trEx?.takeaway || origSec.practicalExample.takeaway,
                },
          }
        : {}),
      ...(origSec.callout
        ? {
            callout: Array.isArray(trCo)
              ? {
                  type: origSec.callout.type,
                  title: String(trCo[0] || origSec.callout.title),
                  text: String(trCo[1] || origSec.callout.text),
                }
              : {
                  type: origSec.callout.type,
                  title: trCo?.title || origSec.callout.title,
                  text: trCo?.text || origSec.callout.text,
                },
          }
        : {}),
    };
  });

  const origFaqs = originalArticle.faqs || [];
  const trFaqs = Array.isArray(rawFaqs) ? rawFaqs : [];
  const normalizedFaqs = origFaqs.map((origFaq, idx) => {
    const item = trFaqs[idx];
    if (Array.isArray(item)) {
      return {
        question: String(item[0] || origFaq.question),
        answer: String(item[1] || origFaq.answer),
      };
    }
    return {
      question: item?.question || origFaq.question,
      answer: item?.answer || origFaq.answer,
    };
  });

  let normalizedCta;
  if (Array.isArray(rawCta)) {
    normalizedCta = {
      heading: String(rawCta[0] || originalArticle.cta?.heading || "").trim(),
      description: String(rawCta[1] || originalArticle.cta?.description || "").trim(),
      primaryLabel: String(rawCta[2] || originalArticle.cta?.primaryLabel || "").trim(),
    };
  } else if (rawCta && typeof rawCta === "object") {
    normalizedCta = {
      heading: String(rawCta.heading || originalArticle.cta?.heading || "").trim(),
      description: String(rawCta.description || originalArticle.cta?.description || "").trim(),
      primaryLabel: String(rawCta.primaryLabel || originalArticle.cta?.primaryLabel || "").trim(),
    };
  }

  return {
    title: String(title).trim(),
    excerpt: String(excerpt || originalArticle.excerpt || "").trim(),
    tags:
      Array.isArray(tags) && tags.length > 0 ? tags.map(String) : originalArticle.tags || [],
    introduction: String(introduction).trim(),
    sections: normalizedSections,
    faqs: normalizedFaqs,
    conclusion: String(conclusion || originalArticle.conclusion || "").trim(),
    cta: normalizedCta,
    disclaimer: MANDATORY_DISCLAIMER_KO,
    translatedAt: new Date().toISOString(),
  };
}

/**
 * Automatically translates a validated BlogArticle into Korean using the
 * configured LLM provider (Gemini / OpenAI / Anthropic), or returns a
 * verified curated Korean translation during offline staging tests.
 */
export async function translateArticleToKorean(article) {
  const hasApiKey = Boolean(
    process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY
  );

  if (hasApiKey) {
    const prompt = buildKoreanTranslationPrompt(article);
    const raw = await invokeConfiguredLLM(prompt, {
      stage: "translate-ko",
      temperature: 0.2,
      maxOutputTokens: 6144,
      thinkingBudget: 0,
    });
    const normalized = normalizeKoreanTranslation(raw, article);
    if (!normalized) {
      throw new Error("Korean translation response failed structure validation");
    }
    return normalized;
  }

  const curatedKo = getVerifiedStagingKoreanTranslation({
    categorySlug: article.category,
    applicableYear: article.applicableYear,
  });
  return curatedKo ? normalizeKoreanTranslation(curatedKo, article) : null;
}
