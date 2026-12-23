import fs from "fs";
import path from "path";
import { BATCH_SIZE, CATEGORIES, PATHS, slugify } from "./config.mjs";

/**
 * Curated consumer-intent topic blueprints covering all 34 medical insurance categories.
 * The planner rotates through all 34 categories, blends in real GSC search queries
 * when connected, and guarantees 5 distinct categories & search intents per weekday batch.
 */
export const TOPIC_BLUEPRINTS = [
  {
    category: "medicare",
    title: "Turning 65 and Enrolling in Medicare: Initial Enrollment Rules, Deadlines, and Penalty Prevention",
    primaryKeyword: "turning 65 Medicare enrollment rules",
    secondaryKeywords: ["Medicare Initial Enrollment Period", "Part B late enrollment penalty", "Original Medicare Parts A and B", "creditable employer coverage"],
    searchIntent: "navigational",
    jurisdiction: "federal-and-state",
    angle: "Step-by-step guide to the 7-month Initial Enrollment Period, delaying Part B with employer coverage, and coordinating with California options.",
  },
  {
    category: "marketplace-health-insurance",
    title: "How ACA Marketplace Subsidies and Cost-Sharing Reductions Lower Your Monthly Health Insurance Costs",
    primaryKeyword: "ACA Marketplace subsidies and cost-sharing reductions",
    secondaryKeywords: ["Premium Tax Credit eligibility", "Silver plan CSR", "HealthCare.gov and Covered California", "Modified Adjusted Gross Income health insurance"],
    searchIntent: "commercial",
    jurisdiction: "federal-and-state",
    angle: "Clear breakdown of Premium Tax Credits (APTC), CSR Silver tiers including Covered California Silver 94/87/73, and IRS Form 8962 reconciliation.",
  },
  {
    category: "health-insurance-deductibles",
    title: "Health Insurance Deductibles Explained: Embedded vs. Aggregate Rules and What Counts Toward Your Limit",
    primaryKeyword: "health insurance deductibles explained",
    secondaryKeywords: ["embedded vs aggregate deductible", "family health insurance deductible", "what counts toward deductible", "preventive care before deductible"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Practical consumer explanation of how individual and family deductibles work alongside copays, coinsurance, and out-of-pocket maximums.",
  },
  {
    category: "small-business-health-insurance",
    title: "Small Business Health Insurance Guide: Eligibility, Tax Advantages, and Group Plan Design for 1–100 Employees",
    primaryKeyword: "small business health insurance guide",
    secondaryKeywords: ["small group health insurance eligibility", "Section 125 POP tax savings", "Small Business Health Care Tax Credit", "ICHRA vs traditional group health"],
    searchIntent: "transactional",
    jurisdiction: "federal-and-state",
    angle: "Employer-focused guide covering ACA small group rules, California 1–100 employee definition, IRS tax deductions, and employee participation requirements.",
  },
  {
    category: "health-insurance-after-changing-jobs",
    title: "Health Insurance After Changing or Leaving a Job: Comparing COBRA, Marketplace SEP, and Spousal Plans",
    primaryKeyword: "health insurance after changing jobs",
    secondaryKeywords: ["COBRA vs Marketplace health insurance", "60 day Special Enrollment Period job loss", "avoiding health insurance gap", "employer coverage termination rules"],
    searchIntent: "comparison",
    jurisdiction: "federal-and-state",
    angle: "Actionable side-by-side comparison of federal COBRA, Cal-COBRA, ACA 60-day Special Enrollment Periods, and employer waiting periods.",
  },
  {
    category: "medicare-advantage",
    title: "Medicare Advantage (Part C) Explained: Networks, Out-of-Pocket Caps, and Annual Plan Changes",
    primaryKeyword: "Medicare Advantage Part C explained",
    secondaryKeywords: ["Medicare Advantage HMO vs PPO", "Annual Notice of Change ANOC", "Medicare Advantage out-of-pocket maximum", "Part C supplemental benefits"],
    searchIntent: "comparison",
    jurisdiction: "federal-and-state",
    angle: "How Medicare Advantage plans combine Parts A, B, and usually D, how prior authorization and provider networks work, and how to review annual ANOC notices.",
  },
  {
    category: "medicare-supplement-insurance",
    title: "Medicare Supplement (Medigap) Plans Compared: Plan G, Plan N, and Guaranteed-Issue Enrollment Rights",
    primaryKeyword: "Medicare Supplement Medigap Plan G vs Plan N",
    secondaryKeywords: ["Medigap Open Enrollment Period", "standardized Medigap benefits", "California Medigap Birthday Rule", "Part B excess charges"],
    searchIntent: "comparison",
    jurisdiction: "federal-and-state",
    angle: "Standardized federal Medigap chart explained alongside federal guaranteed-issue protections and state-specific rules such as California's Birthday Rule.",
  },
  {
    category: "ppo-hmo-epo-pos-plans",
    title: "PPO vs. HMO vs. EPO vs. POS Health Plans: How Provider Networks and Referrals Affect Your Care",
    primaryKeyword: "PPO vs HMO vs EPO vs POS health plans",
    secondaryKeywords: ["primary care physician referral rules", "out-of-network health coverage", "choosing a health plan network", "health insurance plan types compared"],
    searchIntent: "comparison",
    jurisdiction: "federal",
    angle: "Clear consumer comparison of network flexibility, PCP referral requirements, specialist access, and total cost trade-offs across all four plan designs.",
  },
  {
    category: "prescription-drug-coverage",
    title: "How Prescription Drug Formularies, Drug Tiers, and Prior Authorization Work in Health Insurance",
    primaryKeyword: "prescription drug formulary and tiers explained",
    secondaryKeywords: ["Medicare Part D out-of-pocket cap", "step therapy health insurance", "formulary exception request", "generic vs brand name drug copay"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "How to verify medication coverage before enrolling, understand formulary tiers and utilization management, and request exceptions when medically necessary.",
  },
  {
    category: "insurance-claims-and-denials",
    title: "What to Do When a Health Insurance Claim Is Denied: Internal Appeals and External Review Rights",
    primaryKeyword: "health insurance claim denied how to appeal",
    secondaryKeywords: ["ACA internal appeal process", "external independent medical review", "California DMHC IMR", "medical necessity claim denial"],
    searchIntent: "transactional",
    jurisdiction: "federal-and-state",
    angle: "Step-by-step consumer rights under federal ACA appeal rules and state external review processes including California DMHC Independent Medical Review.",
  },
  {
    category: "explanation-of-benefits",
    title: "How to Read Your Explanation of Benefits (EOB) Statement and Spot Medical Billing Errors",
    primaryKeyword: "how to read an Explanation of Benefits EOB",
    secondaryKeywords: ["EOB vs medical bill", "allowed amount vs billed amount", "patient responsibility health insurance", "disputing medical billing errors"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Line-by-line walkthrough of an EOB statement explaining billed charges, network adjustments, plan payments, and how to reconcile provider invoices.",
  },
  {
    category: "in-network-vs-out-of-network",
    title: "In-Network vs. Out-of-Network Providers: Balance Billing Risks and No Surprises Act Protections",
    primaryKeyword: "in-network vs out-of-network providers balance billing",
    secondaryKeywords: ["No Surprises Act protections", "surprise medical bill rights", "good faith estimate uninsured", "checking provider directories"],
    searchIntent: "informational",
    jurisdiction: "federal-and-state",
    angle: "How provider contracts govern allowed amounts, federal No Surprises Act protections for emergency and ancillary care, and verifying network status.",
  },
  {
    category: "out-of-pocket-maximums",
    title: "Health Insurance Out-of-Pocket Maximums: How Annual Cost-Sharing Limits Protect Your Household",
    primaryKeyword: "health insurance out-of-pocket maximum explained",
    secondaryKeywords: ["ACA out-of-pocket limit", "what does not count toward out-of-pocket max", "family out-of-pocket maximum embedded rule", "worst-case medical spending cap"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Explains annual ACA statutory caps on in-network essential health benefits, what counts toward the cap, and which expenses remain outside the limit.",
  },
  {
    category: "copayments-and-coinsurance",
    title: "Copayments vs. Coinsurance: Understanding How You Share Medical Costs With Your Health Plan",
    primaryKeyword: "copayments vs coinsurance health insurance",
    secondaryKeywords: ["how coinsurance percentages work", "copay before or after deductible", "estimating annual healthcare costs", "cost sharing health insurance"],
    searchIntent: "comparison",
    jurisdiction: "federal",
    angle: "Side-by-side math examples showing how flat copays and percentage coinsurance interact with deductibles and out-of-pocket caps.",
  },
  {
    category: "open-enrollment",
    title: "Health Insurance Open Enrollment Calendar: Key Dates for ACA Marketplace, Medicare, and Employer Plans",
    primaryKeyword: "health insurance Open Enrollment dates and deadlines",
    secondaryKeywords: ["Medicare Annual Enrollment Period AEP", "Covered California Open Enrollment", "auto-renewal health plan checklist", "when coverage starts after enrollment"],
    searchIntent: "navigational",
    jurisdiction: "federal-and-state",
    angle: "Master enrollment calendar differentiating HealthCare.gov, Covered California, Medicare AEP/MA OEP, and workplace open enrollment windows.",
  },
  {
    category: "special-enrollment-periods",
    title: "Special Enrollment Periods (SEP): Qualifying Life Events, 60-Day Deadlines, and Required Proof",
    primaryKeyword: "Special Enrollment Period qualifying life events",
    secondaryKeywords: ["60 day SEP deadline", "loss of health coverage SEP", "moving to a new ZIP code health insurance", "Medicare Special Enrollment Period"],
    searchIntent: "informational",
    jurisdiction: "federal-and-state",
    angle: "Complete guide to qualifying life events for ACA Marketplace plans and Medicare SEPs, documentation rules, and effective date timing.",
  },
  {
    category: "medicaid",
    title: "Medicaid and Medi-Cal Eligibility Explained: MAGI Income Rules, Renewals, and Transitioning to ACA Plans",
    primaryKeyword: "Medicaid and Medi-Cal eligibility rules",
    secondaryKeywords: ["MAGI Medicaid income guidelines", "Medicaid renewal redetermination", "transitioning from Medi-Cal to Covered California", "CHIP children health coverage"],
    searchIntent: "informational",
    jurisdiction: "federal-and-state",
    angle: "Explains federal Medicaid baseline rules, state expansion differences, California Medi-Cal specifics, and seamless transition to Marketplace plans.",
  },
  {
    category: "affordable-care-act",
    title: "Affordable Care Act Consumer Protections: Essential Health Benefits, Pre-Existing Conditions, and Age 26 Rules",
    primaryKeyword: "Affordable Care Act consumer protections",
    secondaryKeywords: ["ten essential health benefits ACA", "pre-existing condition coverage law", "staying on parents health insurance until 26", "ACA metal tiers actuarial value"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Overview of core federal ACA statutory rights, minimum essential coverage standards, and how metal tiers divide costs between insurer and consumer.",
  },
  {
    category: "preventive-care",
    title: "Free Preventive Care Under the ACA and Medicare: What Is Covered at $0 and When Diagnostic Billing Applies",
    primaryKeyword: "free preventive care under ACA and Medicare",
    secondaryKeywords: ["preventive vs diagnostic visit billing", "USPSTF recommended screenings", "Medicare Annual Wellness Visit vs physical", "in-network preventive vaccines"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Clarifies which screenings and immunizations qualify for $0 in-network cost-sharing and why adding symptom evaluation can trigger diagnostic charges.",
  },
  {
    category: "self-employed-health-insurance",
    title: "Health Insurance for Self-Employed Workers and Freelancers: Marketplace Subsidies, HSAs, and Tax Deductions",
    primaryKeyword: "health insurance for self-employed workers",
    secondaryKeywords: ["IRS self-employed health insurance deduction", "freelancer ACA health plan", "HSA contribution rules self-employed", "estimating variable income for subsidies"],
    searchIntent: "commercial",
    jurisdiction: "federal-and-state",
    angle: "Practical blueprint for sole proprietors, 1099 contractors, and gig workers covering income estimation, IRS Form 7206 deductions, and HSA pairings.",
  },
  {
    category: "hospital-coverage",
    title: "Hospital Coverage Explained: Inpatient Admission vs. Observation Status and How Insurance Bills Each",
    primaryKeyword: "hospital inpatient admission vs observation status",
    secondaryKeywords: ["Medicare Part A benefit period", "skilled nursing facility 3-day inpatient rule", "hospital facility fee vs doctor bill", "inpatient hospital coinsurance"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Critical consumer guide on why hospital observation status is billed as outpatient care under Medicare Part B and private plans, and questions to ask at admission.",
  },
  {
    category: "emergency-coverage",
    title: "Emergency Room vs. Urgent Care Coverage: How Insurance Covers Emergency Services and Ambulance Bills",
    primaryKeyword: "emergency room health insurance coverage rules",
    secondaryKeywords: ["prudent layperson standard ER coverage", "out-of-network ER No Surprises Act", "ground vs air ambulance insurance coverage", "urgent care copay vs ER copay"],
    searchIntent: "informational",
    jurisdiction: "federal-and-state",
    angle: "Explains federal emergency stabilization protections, prudent layperson standard, air vs. ground ambulance billing nuances, and state ground-ambulance protections.",
  },
  {
    category: "mental-health-coverage",
    title: "Mental Health and Behavioral Health Insurance Coverage: Parity Laws, Therapy Access, and Telehealth Rules",
    primaryKeyword: "mental health insurance coverage parity laws",
    secondaryKeywords: ["Mental Health Parity and Addiction Equity Act", "therapy and counseling insurance coverage", "substance use disorder essential health benefit", "Medicare mental health providers"],
    searchIntent: "informational",
    jurisdiction: "federal-and-state",
    angle: "Explains federal MHPAEA parity rules, California SB 855 behavioral health standards, finding in-network therapists, and out-of-network reimbursement basics.",
  },
  {
    category: "maternity-coverage",
    title: "Maternity and Newborn Health Insurance Coverage: Prenatal Benefits, Delivery Costs, and Enrollment Deadlines",
    primaryKeyword: "maternity and newborn health insurance coverage",
    secondaryKeywords: ["ACA maternity essential health benefit", "adding a newborn to health insurance 30 or 60 days", "prenatal preventive screenings coverage", "pregnancy Special Enrollment Period state rules"],
    searchIntent: "informational",
    jurisdiction: "federal-and-state",
    angle: "Covers prenatal preventive visits, hospital delivery cost-sharing, adding a newborn within strict deadlines, and state pregnancy SEP rules such as California's.",
  },
  {
    category: "dental-and-vision-coverage",
    title: "Dental and Vision Insurance Explained: Pediatric ACA Rules, Standalone Adult Plans, and Medicare Add-Ons",
    primaryKeyword: "dental and vision insurance coverage explained",
    secondaryKeywords: ["pediatric dental essential health benefit", "adult standalone dental waiting periods", "Medicare Advantage dental and vision benefits", "dental annual maximum vs health out-of-pocket max"],
    searchIntent: "comparison",
    jurisdiction: "federal-and-state",
    angle: "Explains why adult dental and vision work differently from medical insurance, annual maximums vs. out-of-pocket caps, and Medicare coverage pathways.",
  },
  {
    category: "health-insurance-basics",
    title: "Health Insurance 101: How Premiums, Networks, Cost-Sharing, and Plan Tiers Work Together",
    primaryKeyword: "how health insurance works beginners guide",
    secondaryKeywords: ["health insurance premiums vs out-of-pocket costs", "ACA metal tiers Bronze Silver Gold Platinum", "Summary of Benefits and Coverage SBC", "choosing your first health plan"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Complete beginner's guide to reading a Summary of Benefits and Coverage (SBC) and evaluating total annual medical cost instead of premium alone.",
  },
  {
    category: "individual-and-family-health-insurance",
    title: "Individual vs. Family Health Insurance Plans: Comparing Metal Tiers, Subsidies, and Household Budgets",
    primaryKeyword: "individual and family health insurance comparison",
    secondaryKeywords: ["on-exchange vs off-exchange health plans", "family plan metal tier strategy", "ACA affordability family glitch fix", "Covered California family health plans"],
    searchIntent: "commercial",
    jurisdiction: "federal-and-state",
    angle: "How households compare Bronze, Silver, Gold, and Platinum coverage, evaluate mixed-eligibility families (CHIP/Medicaid + Marketplace), and use the family glitch fix.",
  },
  {
    category: "employer-sponsored-health-insurance",
    title: "Employer-Sponsored Health Insurance Explained: Eligibility, Affordability Rules, and Dependent Coverage",
    primaryKeyword: "employer-sponsored health insurance rules",
    secondaryKeywords: ["ACA employer affordability threshold", "open enrollment workplace benefits", "HDHP with HSA vs traditional PPO", "qualifying for Marketplace with employer offer"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Helps employees evaluate workplace plans, understand the IRS annual affordability threshold, and decide between HDHP/HSA and lower-deductible options.",
  },
  {
    category: "senior-health-insurance",
    title: "Health Insurance Options Before Age 65: Bridging Early Retirement Until Medicare Eligibility",
    primaryKeyword: "health insurance for early retirees before age 65",
    secondaryKeywords: ["retiring before 65 health coverage", "COBRA vs ACA Marketplace for early retirees", "managing MAGI in early retirement", "transitioning from ACA to Medicare at 65"],
    searchIntent: "comparison",
    jurisdiction: "federal-and-state",
    angle: "Practical guide for adults retiring between 55 and 64 covering retiree coverage, COBRA bridges, ACA subsidies, and cleanly ending Marketplace plans when Medicare starts.",
  },
  {
    category: "healthcare-costs",
    title: "How to Lower Your Annual Healthcare Costs Legally Using HSAs, FSAs, and Price Transparency Tools",
    primaryKeyword: "how to lower healthcare costs with HSA and FSA",
    secondaryKeywords: ["HSA triple tax advantage", "healthcare FSA carryover rules", "hospital price transparency tools", "generic drug savings and mail order"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Explains IRS HSA vs. FSA rules, federal hospital price transparency rights, in-network lab/imaging choices, and prescription cost comparisons.",
  },
  {
    category: "health-insurance-regulations",
    title: "Federal vs. State Health Insurance Regulations: Understanding ACA, ERISA, HIPAA, and State Regulators",
    primaryKeyword: "federal vs state health insurance regulations",
    secondaryKeywords: ["ERISA self-funded vs fully insured plans", "HIPAA privacy and portability rights", "California CDI vs DMHC oversight", "state mandated health benefits"],
    searchIntent: "informational",
    jurisdiction: "federal-and-state",
    angle: "Clarifies which agency regulates your plan—federal DOL for ERISA self-funded plans versus state departments like California CDI and DMHC for fully insured plans.",
  },
  {
    category: "state-specific-insurance-information",
    title: "State-Based Health Marketplaces vs. HealthCare.gov: What California Residents Should Know About Covered California",
    primaryKeyword: "state health insurance marketplace Covered California",
    secondaryKeywords: ["Covered California state subsidies", "California individual health insurance mandate", "Covered California standardized benefit designs", "state-based ACA exchanges"],
    searchIntent: "informational",
    jurisdiction: "california",
    angle: "Highlights how state-based exchanges differ from HealthCare.gov, including California's standardized metal-tier benefits, state cost-sharing subsidies, and individual mandate reporting.",
  },
  {
    category: "insurance-industry-news",
    title: "Annual Medicare and ACA Marketplace Policy Updates: Key Changes Consumers Should Review Before Renewal",
    primaryKeyword: "annual Medicare and ACA Marketplace policy updates",
    secondaryKeywords: ["CMS annual Medicare Part B and Part D updates", "ACA Marketplace renewal checklist", "Medicare Prescription Payment Plan", "reviewing health plan changes each year"],
    searchIntent: "informational",
    jurisdiction: "federal-and-state",
    angle: "Fact-checked overview of recurring annual CMS and Marketplace policy checkpoints consumers should verify every plan year before auto-renewing.",
  },
  {
    category: "understanding-insurance-terminology",
    title: "Essential Health Insurance Glossary: 20 Plain-English Terms Every Policyholder Should Know",
    primaryKeyword: "health insurance terminology glossary explained",
    secondaryKeywords: ["allowed amount vs billed amount", "actuarial value health insurance", "prior authorization definition", "creditable prescription drug coverage"],
    searchIntent: "informational",
    jurisdiction: "federal",
    angle: "Clear, practical definitions of the 20 most misunderstood medical insurance terms from official HealthCare.gov and Medicare.gov glossaries.",
  },
];

export function loadRegistry() {
  if (!fs.existsSync(PATHS.registryPath)) {
    return {
      version: 1,
      updatedAt: null,
      publishedSlugs: [],
      stagingSlugs: [],
      publishedTitles: [],
      categoryLastUsed: {},
      completedBatchDates: [],
    };
  }
  try {
    return JSON.parse(fs.readFileSync(PATHS.registryPath, "utf-8"));
  } catch {
    return {
      version: 1,
      updatedAt: null,
      publishedSlugs: [],
      stagingSlugs: [],
      publishedTitles: [],
      categoryLastUsed: {},
      completedBatchDates: [],
    };
  }
}

export function saveRegistry(registry) {
  fs.mkdirSync(path.dirname(PATHS.registryPath), { recursive: true });
  registry.updatedAt = new Date().toISOString();
  fs.writeFileSync(PATHS.registryPath, JSON.stringify(registry, null, 2), "utf-8");
}

function loadGscOpportunityQueries() {
  const snapshotPath = path.join(PATHS.analyticsDir, "snapshot.json");
  if (!fs.existsSync(snapshotPath)) return [];
  try {
    const snap = JSON.parse(fs.readFileSync(snapshotPath, "utf-8"));
    return Array.isArray(snap?.gsc?.topQueries) ? snap.gsc.topQueries : [];
  } catch {
    return [];
  }
}

function tokenize(str) {
  return new Set(
    String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3)
  );
}

export function titleSimilarity(a, b) {
  const setA = tokenize(a);
  const setB = tokenize(b);
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const w of setA) {
    if (setB.has(w)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Selects BATCH_SIZE (default 1) completely distinct topic(s) per weekday,
 * rotating across all 34 categories and preventing duplicates against all existing articles.
 */
export function selectDailyTopics({
  count = BATCH_SIZE,
  registry = loadRegistry(),
  year = new Date().getFullYear(),
  mode = "production",
  existingArticles = [],
} = {}) {
  const existingSlugs = new Set([
    ...(registry.publishedSlugs || []),
    ...(mode === "staging" ? registry.stagingSlugs || [] : []),
    ...existingArticles.map((a) => a?.slug).filter(Boolean),
  ]);
  const existingTitles = [
    ...(registry.publishedTitles || []),
    ...existingArticles.map((a) => a?.title).filter(Boolean),
  ];
  const categoryLastUsed = registry.categoryLastUsed || {};
  const gscQueries = loadGscOpportunityQueries();

  const scoreCategoryRecency = (catSlug) => {
    const last = categoryLastUsed[catSlug];
    if (!last) return 0;
    return new Date(last).getTime();
  };

  // Sort blueprints by least-recently-used category so all 34 categories rotate cleanly
  const availableBlueprints = TOPIC_BLUEPRINTS.filter((bp) => {
    const candidateSlug = slugify(bp.title);
    if (existingSlugs.has(candidateSlug)) return false;
    for (const prevTitle of existingTitles) {
      if (titleSimilarity(bp.title, prevTitle) > 0.65) return false;
    }
    return true;
  }).sort((a, b) => scoreCategoryRecency(a.category) - scoreCategoryRecency(b.category));

  const chosen = [];
  const usedCategories = new Set();
  const usedIntents = new Set();

  // Pass 1: maximize both category and search intent diversity
  for (const bp of availableBlueprints) {
    if (chosen.length >= count) break;
    if (usedCategories.has(bp.category)) continue;
    if (usedIntents.has(bp.searchIntent) && availableBlueprints.length > count * 2) continue;

    chosen.push({
      ...bp,
      slug: slugify(bp.title),
      applicableYear: year,
    });
    usedCategories.add(bp.category);
    usedIntents.add(bp.searchIntent);
  }

  // Pass 2: fill remaining slots with distinct categories if intents overlapped
  for (const bp of availableBlueprints) {
    if (chosen.length >= count) break;
    if (usedCategories.has(bp.category)) continue;
    chosen.push({
      ...bp,
      slug: slugify(bp.title),
      applicableYear: year,
    });
    usedCategories.add(bp.category);
  }

  // Pass 3: dynamic expansion when all initial blueprints are exhausted (after week 7+)
  if (chosen.length < count) {
    const sortedCats = [...CATEGORIES]
      .filter((c) => !usedCategories.has(c.slug))
      .sort((a, b) => scoreCategoryRecency(a.slug) - scoreCategoryRecency(b.slug));

    const dynamicAngles = [
      { intent: "informational", prefix: "Complete Consumer Guide to", suffix: `in ${year}: Eligibility, Costs, and Coverage Rules` },
      { intent: "comparison", prefix: "How to Compare", suffix: `Options in ${year}: Networks, Cost-Sharing, and Trade-Offs` },
      { intent: "commercial", prefix: "Choosing the Right", suffix: `Plan for ${year}: A Practical Checklist` },
      { intent: "transactional", prefix: "Step-by-Step Checklist for", suffix: `Enrollment and Coverage Verification (${year})` },
      { intent: "informational", prefix: "Common Mistakes to Avoid With", suffix: `and How to Verify Official Plan Rules (${year})` },
    ];

    for (let i = 0; i < sortedCats.length && chosen.length < count; i++) {
      const cat = sortedCats[i];
      const angle = dynamicAngles[i % dynamicAngles.length];
      const gscHint = gscQueries[i]?.query;
      const title = gscHint
        ? `${cat.name} (${year}): Answering "${gscHint}" and Official Coverage Rules`
        : `${angle.prefix} ${cat.name} ${angle.suffix}`;
      const slug = slugify(title);
      if (existingSlugs.has(slug)) continue;

      chosen.push({
        category: cat.slug,
        title,
        slug,
        primaryKeyword: gscHint || `${cat.name.toLowerCase()} ${year}`,
        secondaryKeywords: [
          `${cat.name.toLowerCase()} rules`,
          `${cat.name.toLowerCase()} eligibility`,
          "health insurance consumer guide",
          "federal and state health insurance",
        ],
        searchIntent: angle.intent,
        jurisdiction: "federal-and-state",
        applicableYear: year,
        angle: `Fresh consumer-intent article addressing ${cat.name} rules, eligibility, costs, and official government guidance for ${year}.`,
      });
      usedCategories.add(cat.slug);
    }
  }

  return chosen.slice(0, count);
}
