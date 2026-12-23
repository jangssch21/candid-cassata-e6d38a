import { MANDATORY_DISCLAIMER, MANDATORY_DISCLAIMER_KO } from "./config.mjs";

/**
 * High-accuracy, deeply researched staging test articles covering 5 distinct medical
 * insurance categories (Medicare, ACA Marketplace, Deductibles, Small Business, Job Change).
 * Zero fabricated dollar amounts, zero fabricated testimonials, grounded strictly in
 * Medicare.gov, CMS.gov, HealthCare.gov, IRS.gov, DOL.gov, CoveredCA.com, and California CDI/DMHC.
 */
export function getVerifiedStagingArticle({ categorySlug, applicableYear }) {
  const year = applicableYear || new Date().getFullYear();

  const library = {
    medicare: {
      title: "Turning 65 and Enrolling in Medicare: Initial Enrollment Rules, Deadlines, and Penalty Prevention",
      seoTitle: `Turning 65 Medicare Enrollment Rules & Deadlines (${year})`,
      metaDescription: `Understand the 7-month Medicare Initial Enrollment Period, employer coverage exceptions, and Part B/Part D penalty rules for ${year} using Medicare.gov guidance.`,
      excerpt: `Approaching age 65 introduces strict federal Medicare enrollment windows. Learn how the Initial Enrollment Period works, when you can safely delay Part B with employer coverage, and how to avoid lifetime penalties in ${year}.`,
      tags: ["Medicare", "Turning 65", "Initial Enrollment Period", "Part B Penalty", "California Medicare"],
      introduction: `Turning 65 is one of the most consequential healthcare milestones in the United States, and understanding turning 65 Medicare enrollment rules before your birthday month can save you from both coverage gaps and permanent late enrollment penalties. Under federal Centers for Medicare & Medicaid Services (CMS) regulations in ${year}, most eligible individuals do not automatically receive Medicare unless they are already collecting Social Security or Railroad Retirement Board benefits at least four months prior to turning 65. Everyone else must take deliberate action through Social Security to start Original Medicare (Part A and Part B) and evaluate supplemental options.\n\nBecause federal rules interact closely with workplace health plans, Health Savings Accounts (HSAs), and state-regulated Medicare Supplement (Medigap) protections, rushing an enrollment decision—or missing a key deadline—can create avoidable expenses. This guide breaks down official Medicare.gov enrollment periods, creditable employer coverage rules, and the exact steps consumers should complete in the months leading up to age 65.`,
      sections: [
        {
          id: "initial-enrollment-period-timeline",
          heading: "How the 7-Month Medicare Initial Enrollment Period (IEP) Works",
          level: 2,
          body: [
            `Your Initial Enrollment Period (IEP) is a federal seven-month window anchored around the month you turn 65. It opens three full calendar months before your birthday month, includes your birthday month itself, and closes three full calendar months afterward. Under CMS rules published on Medicare.gov, if your birthday falls on the very first day of a month, your IEP shifts forward by one full calendar month—treating you as though you turned 65 in the preceding month.`,
            `When your coverage starts depends on which portion of the seven-month window you use to submit your application. Enrolling during the three months before your birthday month sets your coverage start date to the first day of your birth month (or the prior month if your birthday is on the first). If you enroll during your birth month or during the three months afterward, federal rules make your Part B coverage effective on the first day of the month following the month you sign up.`,
          ],
          bullets: [
            "Months 1–3 before age 65: Best window to enroll if you want coverage to begin smoothly on the first day of your birthday month.",
            "Birthday month (Month 4): Coverage starts the first day of the following month.",
            "Months 5–7 after age 65: Coverage starts the first day of the month after enrollment; waiting past Month 7 triggers the General Enrollment Period.",
            "Automatic enrollment applies only if you already receive Social Security or Railroad Retirement Board retirement or disability benefits.",
          ],
          subsections: [
            {
              id: "what-parts-a-and-b-cover",
              heading: "Distinguishing Original Medicare Part A and Part B",
              body: [
                "Original Medicare consists of two federal components administered by CMS. Part A (Hospital Insurance) helps cover inpatient hospital stays, skilled nursing facility care following a qualifying inpatient stay, hospice care, and certain home health services. Most people who worked and paid Medicare payroll taxes for at least 40 calendar quarters (typically 10 years)—or whose spouse met that threshold—qualify for premium-free Part A.",
                "Part B (Medical Insurance) covers outpatient doctor visits, preventive screenings, lab work, durable medical equipment, and outpatient hospital services. Unlike premium-free Part A, Part B carries a standard monthly federal premium that CMS adjusts annually, plus an Income-Related Monthly Adjustment Amount (IRMAA) for higher-income beneficiaries based on IRS tax returns from two years prior. Always verify current year Part A deductibles and Part B premiums directly on Medicare.gov.",
              ],
            },
          ],
          callout: {
            type: "federal",
            title: "Federal CMS Rule on Birthday Timing",
            text: "If you were born on the first day of the month (for example, June 1), Medicare treats you as eligible on May 1. Your 7-month IEP therefore runs from February through August rather than March through September.",
          },
        },
        {
          id: "working-past-65-and-employer-coverage",
          heading: "Working Past 65: When You Can Safely Delay Part B Without Penalties",
          level: 2,
          body: [
            "Many Americans continue working past age 65 or remain covered under a working spouse's employer health plan. Whether you should enroll in Part B at 65 or delay it depends primarily on employer size and whether the coverage is based on active current employment—not retirement or COBRA.",
            "Under federal Medicare Secondary Payer rules, if you or your spouse are actively employed at a company with 20 or more employees, the group health plan generally pays primary and Medicare pays secondary. In that situation, you may delay Part B without incurring a late enrollment penalty and later use an eight-month Medicare Special Enrollment Period (SEP) when active employment or employer coverage ends, whichever happens first. By contrast, if the employer has fewer than 20 employees, Medicare typically becomes the primary payer at age 65, meaning delaying Part B can leave major medical claims unpaid.",
          ],
          bullets: [
            "Active employment at an employer with 20+ employees: You can usually delay Part B penalty-free and keep contributing to an HSA if you also delay Part A.",
            "Active employment at an employer with fewer than 20 employees: Check with your benefits administrator immediately; most employees must enroll in both Part A and Part B at 65.",
            "COBRA and retiree health plans do NOT count as active employer coverage for delaying Medicare Part B.",
            "IRS HSA rules require stopping Health Savings Account contributions before Part A becomes effective—remembering that Part A can apply retroactively up to six months once you enroll past age 65.",
          ],
          practicalExample: {
            title: "Comparing an Active Large-Employer Plan vs. COBRA at Age 65",
            scenario: "Consider two illustrative 65-year-old workers leaving jobs in California. Worker A remains actively employed full time at a 150-employee firm with creditable drug coverage and delays both Part A and Part B while continuing HSA contributions. Worker B retires at 65 and elects 18 months of COBRA instead of enrolling in Part B during the Initial Enrollment Period.",
            takeaway: "Worker A qualifies for a penalty-free Medicare Special Enrollment Period upon later retirement. Worker B, however, does not earn a Part B SEP from COBRA—potentially facing a coverage gap and a permanent Part B late enrollment penalty if they wait until COBRA ends.",
          },
        },
        {
          id: "late-enrollment-penalties-explained",
          heading: "Understanding Part B and Part D Late Enrollment Penalties",
          level: 2,
          body: [
            "Federal law imposes ongoing late enrollment penalties when eligible beneficiaries go without required Medicare coverage and lack creditable alternative coverage. These penalties are not one-time administrative fees; in most cases, they are added to your monthly premium for as long as you remain enrolled in Medicare.",
            "For Part B, CMS calculates a 10% surcharge added to the standard monthly Part B premium for every full 12-month period you were eligible to enroll but did not have qualifying active employer coverage. For Part D (prescription drug coverage), going 63 or more consecutive days without creditable prescription drug coverage after your IEP triggers a monthly surcharge calculated by CMS based on a percentage of the national base beneficiary premium multiplied by the number of uncovered months.",
          ],
          subsections: [
            {
              id: "verifying-creditable-drug-coverage",
              heading: "Confirming Creditable Prescription Drug Coverage",
              body: [
                "Employers and union plans offering prescription benefits are federally required to send an annual written notice stating whether their drug coverage is 'creditable'—meaning it is expected to pay, on average, at least as much as standard Medicare Part D coverage. Keep copies of every annual creditable coverage notice in your records, because Part D plan sponsors may request proof if you enroll years after turning 65.",
              ],
            },
          ],
        },
        {
          id: "choosing-medicare-pathways",
          heading: "Evaluating Your Coverage Structure: Medigap + Part D vs. Medicare Advantage",
          level: 2,
          body: [
            "Once you enroll in Original Medicare Parts A and B, you must decide how to address the out-of-pocket costs that Original Medicare leaves uncovered—including Part A inpatient deductibles, the standard 20% Part B coinsurance with no annual federal out-of-pocket maximum, and outpatient retail prescriptions.",
            "Beneficiaries generally choose between two distinct structural pathways. The first pathway pairs Original Medicare with a standardized Medicare Supplement (Medigap) policy plus a standalone Part D prescription drug plan. The second pathway replaces day-to-day administration of Original Medicare with a private Medicare Advantage (Part C) plan, which bundles Parts A and B—and usually Part D—into a single managed-care network (typically an HMO or PPO) with an annual out-of-pocket maximum.",
          ],
          bullets: [
            "Medigap + Standalone Part D: Broad nationwide access to any doctor or hospital that accepts Original Medicare; standardized plan letters (such as Plan G or Plan N) regulated by federal and state law; typically higher monthly premiums with predictable out-of-pocket medical costs.",
            "Medicare Advantage (Part C): Often lower monthly premiums (in addition to your Part B premium) and potential extra benefits such as routine dental, vision, or hearing; requires using local provider networks and following plan prior-authorization rules.",
            "You cannot legally hold both a Medicare Advantage plan and a Medigap policy at the same time.",
          ],
          callout: {
            type: "california",
            title: "Federal vs. State Rules: Medigap Open Enrollment & California's Birthday Rule",
            text: "Federally, your one-time 6-month Medigap Open Enrollment Period begins the month you are both 65 or older and enrolled in Part B—during which insurers cannot deny you or charge more for pre-existing conditions. In addition, California law provides an annual 'Birthday Rule' allowing existing Medigap policyholders a 60-day window starting on their birthday to switch to an equal or lesser-benefit Medigap plan from another carrier without medical underwriting.",
          },
        },
        {
          id: "turning-65-action-checklist",
          heading: "Step-by-Step Turning 65 Enrollment Checklist",
          level: 2,
          body: [
            "Starting your preparation six months before your 65th birthday removes time pressure and allows you to coordinate employer HR paperwork, Social Security enrollment, and doctor network checks cleanly.",
          ],
          bullets: [
            "6 months before age 65: Confirm whether your current employer has 20+ employees and request written confirmation of creditable prescription drug coverage.",
            "4 months before age 65: Compile a complete list of your primary care doctors, specialists, preferred hospitals, and exact prescription medications with dosages.",
            "3 months before age 65: Submit your Medicare Part A and/or Part B application via SSA.gov (if not automatically enrolled) and stop HSA contributions early if enrolling in Part A.",
            "2 months before age 65: Compare Medigap plus Part D against local Medicare Advantage options using Medicare.gov Plan Finder or a licensed independent Medicare broker.",
            "1 month before age 65: Verify your Medicare ID card, confirm coverage effective dates, and cancel Marketplace (HealthCare.gov or Covered California) coverage only after your Medicare start date is confirmed so you never double-pay subsidies or experience a gap.",
          ],
          practicalExample: {
            title: "Transitioning From an ACA Marketplace Plan to Medicare at 65",
            scenario: "An individual enrolled in Covered California with Premium Tax Credits turns 65 in October. Once they become eligible for premium-free Medicare Part A, federal IRS rules end eligibility for ACA Marketplace subsidies.",
            takeaway: "Enrolling in Medicare during the three months before October and scheduling termination of the Marketplace plan for September 30 prevents overlapping coverage and avoids repaying ineligible ACA tax credits at tax time.",
          },
        },
      ],
      faqs: [
        {
          question: "Am I automatically enrolled in Medicare when I turn 65?",
          answer: "You are automatically enrolled in Original Medicare Parts A and B only if you are already receiving Social Security or Railroad Retirement Board benefits at least four months before your 65th birthday. If you are delaying Social Security benefits until full retirement age or age 70, you must actively apply for Medicare through Social Security (SSA.gov).",
        },
        {
          question: "What happens if I miss my 7-month Initial Enrollment Period without employer coverage?",
          answer: "If you miss your IEP and do not qualify for a Special Enrollment Period, you must wait for the Medicare General Enrollment Period (January 1 through March 31 each year). Coverage then begins the first day of the month after you enroll, and you may owe a permanent Part B and/or Part D late enrollment penalty.",
        },
        {
          question: "Does COBRA count as creditable employer coverage to delay Medicare Part B?",
          answer: "No. Under federal Medicare rules, COBRA continuation coverage is not considered coverage based on active current employment. Delaying Part B while on COBRA past your Initial Enrollment Period can trigger late enrollment penalties and coverage gaps.",
        },
        {
          question: "Can I keep contributing to my Health Savings Account (HSA) after enrolling in Medicare Part A?",
          answer: "No. Under IRS Publication 969 rules, once you are enrolled in any part of Medicare—including premium-free Part A—you can no longer contribute pre-tax funds to an HSA, although you may still withdraw existing HSA funds tax-free for qualified medical expenses.",
        },
        {
          question: "How does California differ from other states for Medicare Supplement (Medigap) rules?",
          answer: "While federal law guarantees a one-time 6-month Medigap Open Enrollment Period when you are 65+ and first enroll in Part B, California adds the annual Birthday Rule, giving existing Medigap enrollees a 60-day window starting on their birthday each year to move to an equal or lesser standardized plan with guaranteed issue.",
        },
      ],
      conclusion: `Preparing for Medicare at age 65 comes down to understanding three fundamentals: respecting your 7-month Initial Enrollment Period, verifying whether active employer coverage allows you to delay Part B penalty-free, and matching your doctors and prescriptions to either a Medigap plus Part D structure or a Medicare Advantage plan. Always verify current ${year} premiums, deductibles, and formularies against official Medicare.gov documentation before finalizing your selection.\n\nIf you want help comparing local carrier networks, verifying Part D medication tiers, or coordinating your transition off employer or Covered California coverage, an independent licensed Medicare broker can walk through your options step by step at zero advisory fee.`,
      cta: {
        heading: "Get Free, Unbiased Help With Your Turning 65 Medicare Plan",
        description: "Our licensed California Medicare brokers verify your doctors, hospital networks, and Part D prescriptions across multiple carriers at $0 consulting cost.",
        primaryLabel: "Schedule a Free Medicare Review",
        primaryAction: "consultation",
        serviceContext: "Medicare Solutions",
      },
      disclaimer: MANDATORY_DISCLAIMER,
    },

    "marketplace-health-insurance": {
      title: "How ACA Marketplace Subsidies and Cost-Sharing Reductions Lower Your Monthly Health Insurance Costs",
      seoTitle: `ACA Marketplace Subsidies & CSR Savings Guide (${year})`,
      metaDescription: `Learn how ACA Premium Tax Credits (APTC), Silver Cost-Sharing Reductions, and Covered California subsidies lower health insurance costs in ${year}.`,
      excerpt: `Millions of households qualify for federal and state financial help on HealthCare.gov and Covered California. Here is how ACA Marketplace subsidies and cost-sharing reductions work, how MAGI is calculated, and how to avoid tax-time surprises in ${year}.`,
      tags: ["ACA Subsidies", "Marketplace Health Insurance", "Covered California", "Silver CSR", "Premium Tax Credit"],
      introduction: `Shopping for individual or family coverage on HealthCare.gov or a state-based exchange like Covered California can feel intimidating until you understand how ACA Marketplace subsidies and cost-sharing reductions work together. Under the Affordable Care Act, financial assistance is divided into two distinct mechanisms: Premium Tax Credits (often taken in advance as APTC to reduce your monthly bill) and Cost-Sharing Reductions (CSR), which lower deductibles, copayments, and annual out-of-pocket maximums exclusively on Silver-tier plans.\n\nBecause eligibility in ${year} depends on your projected household Modified Adjusted Gross Income (MAGI), family size, local benchmark plan pricing, and whether you have an affordable employer health offer, small errors on an application can cost hundreds of dollars—or trigger a surprise balance on IRS Form 8962. This guide explains federal Marketplace rules, state-level enhancements in California, and practical steps to estimate your income accurately.`,
      sections: [
        {
          id: "how-premium-tax-credits-work",
          heading: "How Advance Premium Tax Credits (APTC) Lower Your Monthly Premium",
          level: 2,
          body: [
            "The federal Premium Tax Credit (PTC) is a refundable tax credit established by the Affordable Care Act and administered jointly through HealthCare.gov (or your state exchange) and the Internal Revenue Service. Rather than waiting until you file your annual federal tax return to claim the full credit, eligible households can apply Advance Premium Tax Credits (APTC) directly to their insurance carrier every month to lower upfront premiums.",
            "The size of your tax credit is anchored to the cost of the second-lowest-cost Silver plan (known as the 'benchmark plan') available to your household in your local rating area, compared against the percentage of household income federal law expects you to contribute toward health coverage. Once your credit amount is calculated, you may apply it toward any Bronze, Silver, Gold, or Platinum ACA Marketplace plan (though not Catastrophic plans).",
          ],
          bullets: [
            "Eligibility requires enrolling through HealthCare.gov or an official state Marketplace such as Covered California—off-exchange plans do not qualify for federal APTC.",
            "Your household must not be eligible for affordable minimum-value employer coverage, Medicare, or full-scope Medicaid/CHIP.",
            "Married couples generally must file a joint federal income tax return to claim the Premium Tax Credit (with narrow IRS exceptions for domestic abuse or spousal abandonment).",
            "You can choose to take all, part, or none of your estimated credit in advance and reconcile the final amount when filing taxes.",
          ],
          subsections: [
            {
              id: "understanding-magi",
              heading: "What Counts Toward Modified Adjusted Gross Income (MAGI)",
              body: [
                "Marketplace subsidy applications use Modified Adjusted Gross Income (MAGI), not gross paychecks or taxable income after the standard deduction. Under HealthCare.gov and IRS guidelines, MAGI starts with your federal Adjusted Gross Income (Form 1040) and adds back untaxed foreign income, non-taxable Social Security benefits, and tax-exempt interest. Importantly, pre-tax deductions such as traditional 401(k) contributions, traditional IRA deductions, and HSA contributions lower AGI and therefore can reduce MAGI.",
              ],
            },
          ],
        },
        {
          id: "cost-sharing-reductions-silver-plans",
          heading: "Cost-Sharing Reductions (CSR): Why Silver Plans Often Beat Bronze and Gold",
          level: 2,
          body: [
            "Many shoppers automatically pick the lowest-premium Bronze plan without realizing they qualify for Cost-Sharing Reductions (CSR). Under the ACA, households whose income falls within federal CSR eligibility ranges receive automatic upgrades to their plan's benefits—lowering deductibles, doctor visit copays, coinsurance, and out-of-pocket maximums—only if they enroll in a Silver-tier plan.",
            "Standard Silver plans are designed with an actuarial value of roughly 70% (meaning the plan pays about 70% of average covered medical expenses). With CSR enhancements, a Silver plan can jump to 73%, 87%, or even 94% actuarial value—delivering Gold- or Platinum-level protection at a Silver monthly premium.",
          ],
          bullets: [
            "CSR benefits are available ONLY on Silver plans—selecting Bronze, Gold, or Platinum forfeits federal CSR upgrades.",
            "Enhanced Silver plans reduce annual out-of-pocket maximum caps substantially below standard ACA statutory limits.",
            "Unlike Advance Premium Tax Credits, federal CSR benefits received during the year are NOT subject to repayment on IRS Form 8962 if your income rises modestly—though you should still report income changes promptly to keep your plan tier accurate.",
          ],
          callout: {
            type: "california",
            title: "California Enhancement: Covered California Silver 94, 87, and 73 Plans",
            text: "California operates a state-based exchange (Covered California) with standardized patient-centered benefit designs across carriers and state-funded cost-sharing enhancements. Eligible California residents in Enhanced Silver tiers frequently see reduced or eliminated deductibles alongside lower primary care and generic drug copays compared with standard Silver plans—check CoveredCA.com for current plan-year grids.",
          },
        },
        {
          id: "reconciling-subsidies-irs-form-8962",
          heading: "Reporting Income Changes and Reconciling With IRS Form 8962",
          level: 2,
          body: [
            "Because APTC is calculated from your projected income for the coverage year, the IRS requires every household that received advance credits to file Form 8962 (Premium Tax Credit) with their federal tax return. Early the following year, your Marketplace sends Form 1095-A listing your monthly enrollment premiums, the local benchmark plan premium, and the advance credits paid on your behalf.",
            "If your actual MAGI turns out lower than you projected, you may receive an additional refundable credit at tax time. Conversely, if your actual income is higher than estimated, you may owe back part or all of the excess advance credit depending on IRS statutory repayment rules in effect for that tax year. Failing to file Form 8962 can also cause the Marketplace to discontinue advance subsidies for future years.",
          ],
          practicalExample: {
            title: "How Reporting a Mid-Year Raise Prevents a Tax-Time Surprise",
            scenario: "Suppose a single freelance graphic designer projects moderate annual income during Open Enrollment and takes full APTC monthly. In July, they land a major contract that significantly increases projected annual MAGI.",
            takeaway: "Updating projected income in HealthCare.gov or Covered California within 30 days adjusts remaining monthly APTC downward right away, smoothing out cash flow and reducing the likelihood of owing excess credit back on Form 8962.",
          },
        },
        {
          id: "employer-offer-and-family-glitch-rules",
          heading: "How Employer Offers and the ACA 'Family Glitch' Fix Affect Eligibility",
          level: 2,
          body: [
            "Having an offer of health insurance from your own employer or a spouse's employer does not automatically disqualify your entire family from Marketplace subsidies. Under federal ACA affordability rules, employer coverage must both meet 'minimum value' standards and cost less than an IRS-indexed percentage of household income (updated annually by IRS Revenue Procedure).",
            "Under federal regulations finalized by the IRS and Treasury Department to address the former 'family glitch,' affordability for a spouse and dependents is now evaluated based on the employee's required contribution for family coverage—not just self-only coverage. If self-only coverage is affordable for the worker, but adding a spouse and children exceeds the federal affordability threshold, the spouse and children may qualify for Marketplace Premium Tax Credits even while the employee stays on the workplace plan.",
          ],
          subsections: [
            {
              id: "checking-medicaid-chip-coordination",
              heading: "Coordinating Mixed-Eligibility Households (Medicaid, CHIP, and Marketplace)",
              body: [
                "Because income thresholds for children's coverage under Medicaid and CHIP (or Medi-Cal in California) are higher than adult Marketplace thresholds, it is common for parents to enroll in a subsidized Marketplace plan while children qualify for Medicaid/CHIP. Submitting a single household application automatically routes each family member to the appropriate program.",
              ],
            },
          ],
        },
        {
          id: "maximizing-marketplace-value-checklist",
          heading: "Practical Checklist Before Enrolling in a Marketplace Plan",
          level: 2,
          body: [
            "Evaluating total expected healthcare spending—not just the headline monthly premium—ensures your subsidy stretches as far as possible across the entire plan year.",
          ],
          bullets: [
            "Gather recent pay stubs, prior Form 1040, and any 1099 business profit projections to build a realistic MAGI estimate.",
            "Always compare Silver CSR plans side by side against Bronze and Gold before enrolling if your income qualifies for cost-sharing reductions.",
            "Confirm your primary doctors, preferred hospital systems, and prescription medications are listed in-network for the exact exchange plan ID (carrier networks on the Marketplace can differ from employer PPO networks).",
            "Review state-specific deadlines: HealthCare.gov and state exchanges like Covered California can maintain different Open Enrollment end dates and state individual mandate rules.",
          ],
          practicalExample: {
            title: "Why a Slightly Higher Monthly Silver Plan Can Cost Less Over a Year",
            scenario: "An illustrative household eligible for Silver CSR compares a low-premium Bronze plan with a high annual deductible against an enhanced Silver plan with a modestly higher monthly premium, low copays, and a drastically reduced out-of-pocket maximum.",
            takeaway: "If anyone in the household visits specialists regularly, fills ongoing prescriptions, or experiences an unexpected urgent care or hospital visit, the enhanced Silver plan typically produces far lower total annual out-of-pocket costs than Bronze.",
          },
        },
      ],
      faqs: [
        {
          question: "Do I have to buy a plan through HealthCare.gov or Covered California to get subsidies?",
          answer: "Yes. Federal Premium Tax Credits and Cost-Sharing Reductions are available exclusively when you enroll through the official federal Marketplace (HealthCare.gov) or your state's official exchange (such as Covered California). Plans purchased directly from an insurer off-exchange do not receive federal APTC.",
        },
        {
          question: "What happens if my actual income is different from what I estimated?",
          answer: "When you file your federal tax return, you reconcile estimated advance credits against your actual MAGI using Form 1095-A and IRS Form 8962. Reporting income changes to the Marketplace promptly during the year helps keep your monthly credit accurate.",
        },
        {
          question: "Why can I only get Cost-Sharing Reductions on a Silver plan?",
          answer: "Federal ACA statute restricts CSR benefits—lower deductibles, copays, and out-of-pocket maximums—exclusively to Silver-tier Marketplace plans. Choosing Bronze, Gold, or Platinum forfeits CSR enhancements even if your income qualifies.",
        },
        {
          question: "Can self-employed people qualify for ACA Marketplace subsidies?",
          answer: "Yes. Self-employed workers estimate net self-employment profit (after business deductions) as part of MAGI. Keep quarterly profit-and-loss records and update your Marketplace account if business income shifts significantly.",
        },
        {
          question: "Does working with a certified Covered California or ACA agent increase my premium?",
          answer: "No. ACA health plan rates are strictly regulated by federal and state regulators. You pay the exact same monthly premium whether you enroll on your own or receive free assistance from a licensed, certified agent.",
        },
      ],
      conclusion: `Understanding how ACA Marketplace subsidies and cost-sharing reductions interact empowers you to look beyond monthly premiums and choose coverage that genuinely protects your household budget. Always confirm current ${year} federal poverty guidelines, IRS affordability percentages, and state exchange enhancements through HealthCare.gov, IRS.gov, or CoveredCA.com before enrolling.\n\nIf you live in California and want a clear breakdown of your subsidy eligibility, Enhanced Silver plan options, and doctor network verification, Ultra Pro One Insurance Solutions offers zero-cost guidance from certified agents.`,
      cta: {
        heading: "Check Your Covered California & ACA Subsidy Eligibility",
        description: "Compare Enhanced Silver, Bronze, Gold, and Platinum plans side by side—and verify your doctors and prescriptions—at $0 advisory fee.",
        primaryLabel: "Calculate Your Subsidy Options",
        primaryAction: "consultation",
        serviceContext: "Covered California (ACA)",
      },
      disclaimer: MANDATORY_DISCLAIMER,
    },

    "health-insurance-deductibles": {
      title: "Health Insurance Deductibles Explained: Embedded vs. Aggregate Rules and What Counts Toward Your Limit",
      seoTitle: `Health Insurance Deductibles Explained: Rules & Limits (${year})`,
      metaDescription: `Understand how individual and family health insurance deductibles work in ${year}, including embedded vs. aggregate rules, preventive care, and out-of-pocket caps.`,
      excerpt: `A deductible is one of the most misunderstood parts of any medical insurance policy. Learn how individual and family deductibles work, which services apply before you meet your deductible, and how to compare plans accurately in ${year}.`,
      tags: ["Health Insurance Deductibles", "Embedded Deductible", "Out-of-Pocket Costs", "HDHP", "Plan Comparison"],
      introduction: `When comparing health plans, most consumers look straight at two numbers: the monthly premium and the annual deductible. Yet having health insurance deductibles explained clearly requires looking past the headline dollar figure on a plan brochure. According to HealthCare.gov, a deductible is the amount you pay for covered healthcare services before your insurance plan begins sharing costs through coinsurance or post-deductible copays—but not every service waits for the deductible, and family plans can calculate deductibles in two completely different ways.\n\nIn ${year}, understanding whether a policy uses an embedded or aggregate family deductible, whether prescription drugs share the medical deductible or carry a separate drug deductible, and how preventive care is protected under federal law can easily save a household thousands of dollars in unexpected bills. This guide translates official federal definitions and plan structures into practical consumer math.`,
      sections: [
        {
          id: "how-deductibles-work-step-by-step",
          heading: "How a Health Insurance Deductible Works Across the Plan Year",
          level: 2,
          body: [
            "Every ACA-compliant health plan resets your deductible accumulator once per plan year—most commonly on January 1 for individual Marketplace plans and many calendar-year employer plans (though some employer plans reset on a non-calendar renewal date). Before you meet your deductible, you generally pay the plan's negotiated in-network 'allowed amount'—not the hospital or clinic's full sticker charge—for covered services that are subject to the deductible.",
            "That distinction is vital: even before your deductible is satisfied, staying in-network still gives you access to the insurer's contractually discounted rates. Once your cumulative spending on covered, deductible-applicable services reaches the deductible amount, you transition into the cost-sharing phase (coinsurance or copayments) until you reach the plan's annual out-of-pocket maximum.",
          ],
          bullets: [
            "Monthly premiums NEVER count toward your annual deductible or out-of-pocket maximum.",
            "In-network preventive care mandated under the ACA is covered at $0 without waiting to meet your deductible.",
            "Many non-HDHP plans (especially Silver, Gold, and Platinum tiers) waive the deductible for primary care visits, urgent care, or generic prescriptions—charging only a flat copay from day one.",
            "In-network and out-of-network deductibles are almost always tracked in completely separate buckets; paying toward one rarely reduces the other.",
          ],
        },
        {
          id: "embedded-vs-aggregate-family-deductibles",
          heading: "Embedded vs. Aggregate Family Deductibles: A Crucial Distinction",
          level: 2,
          body: [
            "If you insure two or more family members on a single policy, your Summary of Benefits and Coverage (SBC) lists both an 'individual' and a 'family' deductible—or a single combined family deductible. Knowing whether that deductible is embedded or aggregate determines when the plan starts paying for an individual family member who has a high-cost medical year.",
            "With an embedded deductible, each covered person has their own individual deductible nested inside the larger family deductible. As soon as one family member meets their individual deductible, the insurer begins paying coinsurance for that person's care immediately—even if the rest of the family has spent nothing. By contrast, an aggregate (non-embedded) family deductible—common on many HSA-qualified High-Deductible Health Plans (HDHPs)—requires the entire combined family deductible to be met by one person or a combination of family members before the plan begins paying non-preventive claims for anyone.",
          ],
          subsections: [
            {
              id: "embedded-out-of-pocket-max-rule",
              heading: "Federal ACA Embedded Out-of-Pocket Maximum Protection",
              body: [
                "Even if an ACA-compliant family plan uses an aggregate deductible, federal HHS regulations require an embedded individual out-of-pocket maximum on non-grandfathered family plans. No single individual on a family plan can be required to pay more than the federal individual out-of-pocket limit set by CMS for that plan year before the plan covers 100% of that person's remaining covered in-network essential health benefits.",
              ],
            },
          ],
          practicalExample: {
            title: "How Embedded vs. Aggregate Changes Out-of-Pocket Timing for a Family of Three",
            scenario: "Imagine an illustrative family of three where one child requires outpatient surgery early in the year while both parents stay completely healthy. Under Plan A (embedded deductible), the child triggers plan coinsurance as soon as they reach the lower individual threshold. Under Plan B (aggregate family deductible), the family must pay the entire combined family deductible out of pocket before coinsurance begins for the child's surgery.",
            takeaway: "Before choosing a family HDHP or PPO, check page 1 of the official Summary of Benefits and Coverage (SBC) under 'Overall Deductible' to confirm whether individual limits are embedded.",
          },
        },
        {
          id: "what-counts-and-does-not-count",
          heading: "What Counts Toward Your Deductible—and What Does Not",
          level: 2,
          body: [
            "Policyholders are often surprised when a medical expense does not reduce their deductible balance on their Explanation of Benefits (EOB). Health plans credit only covered, medically necessary services billed at the insurer's allowed network rate—and specific plan categories follow distinct rules.",
          ],
          bullets: [
            "Usually counts: Covered in-network hospital stays, outpatient surgery, MRIs/CT scans, lab work, emergency room visits, and specialist care subject to the deductible.",
            "Sometimes separate: Prescription drug deductibles—some plans have an integrated medical+Rx deductible, while others maintain a separate Rx deductible before drug copays apply.",
            "Does NOT count: Monthly premiums, non-covered elective services, out-of-network balance bills above allowed amounts, and services from unapproved out-of-network providers on HMO/EPO plans.",
            "Copays paid before the deductible may count toward your annual out-of-pocket maximum on ACA plans, even if the policy states those flat copays do not count toward the deductible itself.",
          ],
          callout: {
            type: "important",
            title: "Preventive vs. Diagnostic Billing Warning",
            text: "Under federal ACA guidelines, in-network preventive visits (such as an annual physical or routine screening) are covered at $0 before your deductible. However, if you bring up a new symptom or chronic condition that requires separate evaluation or diagnostic labs during that same visit, the clinic may bill a diagnostic code—which IS subject to your deductible.",
          },
        },
        {
          id: "medical-vs-drug-and-hdhp-rules",
          heading: "Special Deductible Structures: High-Deductible Health Plans (HDHPs) and Separate Drug Deductibles",
          level: 2,
          body: [
            "If you want to contribute to a tax-advantaged Health Savings Account (HSA), IRS Publication 969 requires enrollment in a qualifying High-Deductible Health Plan (HDHP). Under federal IRS rules, an HSA-qualified HDHP must meet a minimum statutory deductible and cap out-of-pocket spending below an annual IRS maximum—both indexed each year for inflation. In addition, an HSA-qualified HDHP generally cannot pay benefits (other than qualifying preventive care) before the minimum statutory deductible is met.",
            "Outside of HSA-qualified HDHPs, many ACA Marketplace and employer plans separate medical and pharmacy deductibles. For example, Covered California standardized Silver plans often have a much smaller separate prescription drug deductible—or $0 drug deductible on Enhanced Silver tiers—so consumers can fill routine medications without meeting a large medical deductible first.",
          ],
          callout: {
            type: "california",
            title: "California Standardized Benefit Designs",
            text: "Unlike many states where every insurer invents unique deductible rules, Covered California standardizes deductibles, copays, and pre-deductible office visits across every carrier in each metal tier—making side-by-side comparison significantly easier for California residents.",
          },
        },
        {
          id: "comparing-high-vs-low-deductible-plans",
          heading: "How to Decide Between a Higher Deductible and a Lower Deductible Plan",
          level: 2,
          body: [
            "A lower deductible is not automatically the better financial deal, because lower-deductible policies usually carry higher guaranteed monthly premiums. The smartest way to compare two policies is to calculate both your 'best-case annual cost' (12 months of premiums plus expected routine visits/prescriptions) and your 'worst-case annual cost' (12 months of premiums plus the annual out-of-pocket maximum, minus any employer HSA contribution).",
          ],
          practicalExample: {
            title: "Evaluating Total Annual Cost Instead of Deductible Alone",
            scenario: "A healthy adult compares a high-deductible HSA-eligible plan with a lower monthly premium against a low-deductible Gold plan with a higher monthly premium. If the annual premium savings on the high-deductible plan are substantial—and the consumer sets aside those savings in a tax-deductible HSA—the higher-deductible plan may cost less in a low-utilization year, whereas someone anticipating planned surgery or frequent specialist visits may come out ahead with a lower deductible.",
            takeaway: "Always compare annual premiums + expected care + out-of-pocket cap together, and confirm you have liquid savings (or HSA funds) to comfortably cover the deductible if an emergency arises.",
          },
          bullets: [
            "Download the official 8-page Summary of Benefits and Coverage (SBC) for every plan you compare.",
            "Check the 'What You Will Pay' column for primary care, specialists, generic/preferred drugs, ER visits, and outpatient surgery—specifically looking for the phrase 'deductible does not apply.'",
            "Confirm whether the family deductible is embedded or aggregate if covering a spouse or dependents.",
            "Verify current IRS HDHP/HSA statutory thresholds for the plan year on IRS.gov before assuming a plan is HSA-eligible.",
          ],
        },
      ],
      faqs: [
        {
          question: "Do I have to pay my entire deductible upfront before seeing a doctor?",
          answer: "No. You do not pay a deductible to your insurer in advance. Instead, you pay providers over time as you receive covered care (at the insurer's negotiated network rate), and many plans cover preventive care at $0 and primary care visits for a flat copay even before the deductible is met.",
        },
        {
          question: "Do my monthly health insurance premiums count toward my deductible?",
          answer: "No. Monthly premiums keep your policy active, but they never count toward your annual deductible or your annual out-of-pocket maximum.",
        },
        {
          question: "What is the difference between a deductible and an out-of-pocket maximum?",
          answer: "Your deductible is what you pay before your plan starts sharing costs through coinsurance. Your out-of-pocket maximum is the higher annual ceiling on total covered in-network cost-sharing (deductible + copays + coinsurance); once you hit it, your plan pays 100% of covered in-network essential health benefits for the rest of the plan year.",
        },
        {
          question: "What happens to my deductible if I switch health insurance plans mid-year?",
          answer: "In most cases, switching to a new insurance carrier resets your deductible accumulator to zero for the remainder of the year. Always verify credit transfer rules with your employer HR team or new carrier before changing plans mid-year.",
        },
        {
          question: "Are preventive screenings and vaccines subject to my deductible?",
          answer: "Under the ACA, in-network preventive services recommended by the U.S. Preventive Services Task Force (USPSTF), ACIP, and HRSA must be covered at $0 without applying your deductible on non-grandfathered plans.",
        },
      ],
      conclusion: `Mastering how health insurance deductibles work—including embedded versus aggregate family rules, pre-deductible copays, and separate pharmacy deductibles—protects you from comparing plans on monthly premium alone. Review the official Summary of Benefits and Coverage (SBC) and verify current ${year} federal limits on HealthCare.gov and IRS.gov before making your choice.\n\nIf you want an unbiased comparison of deductibles, networks, and total annual costs across California carriers, Ultra Pro One Insurance Solutions is available for a free one-on-one review.`,
      cta: {
        heading: "Compare Plan Deductibles and Total Annual Costs",
        description: "Get a clear, side-by-side comparison of California health plans tailored to your doctors, medications, and household budget at $0 consulting cost.",
        primaryLabel: "Speak With a Licensed Insurance Advisor",
        primaryAction: "consultation",
        serviceContext: "General Insurance Question",
      },
      disclaimer: MANDATORY_DISCLAIMER,
    },

    "small-business-health-insurance": {
      title: "Small Business Health Insurance Guide: Eligibility, Tax Advantages, and Group Plan Design for 1–100 Employees",
      seoTitle: `Small Business Health Insurance Guide (1–100 Staff, ${year})`,
      metaDescription: `Practical ${year} guide to small business health insurance eligibility, employer contribution rules, Section 125 tax savings, ICHRA, and California group options.`,
      excerpt: `Offering group medical benefits helps small businesses attract and retain talent while unlocking meaningful federal tax deductions. Learn small group eligibility rules, California 1–100 employee standards, and tax-advantaged plan structures for ${year}.`,
      tags: ["Small Business Health Insurance", "Group Health", "Section 125 POP", "ICHRA", "California Employers"],
      introduction: `For owners of growing companies, building a sustainable employee benefits package starts with a clear small business health insurance guide grounded in federal IRS, Department of Labor (DOL), and state insurance rules. Health coverage remains one of the most decisive factors in recruiting and retaining experienced staff, yet small employers often hesitate because they assume group plans require large headcounts or rigid one-size-fits-all budgets.\n\nIn ${year}, small businesses have more flexibility than ever—from traditional ACA-compliant small group PPO and HMO offerings to multi-tier carrier packages, Section 125 Premium Only Plans (POP), and Individual Coverage Health Reimbursement Arrangements (ICHRA). Because employer size thresholds and participation standards vary between federal guidelines and state laws—such as California's expanded 1–100 employee small group market—understanding both frameworks is essential before requesting quotes.`,
      sections: [
        {
          id: "small-group-eligibility-federal-vs-state",
          heading: "Small Group Eligibility: Federal ACA Standards vs. California Rules",
          level: 2,
          body: [
            "Under the federal Affordable Care Act, most states define the small group market as employers with 1 to 50 full-time equivalent (FTE) employees. However, federal law allows states to expand that threshold to 100 employees—and California, New York, Colorado, and Vermont define small group health insurance as businesses with 1 to 100 eligible employees.",
            "In California, small group plans are guaranteed-issue year-round for qualifying businesses with at least one common-law W-2 employee who is not the business owner or the owner's spouse. Carriers cannot reject a small business or adjust group premiums based on employees' pre-existing health conditions; rates are instead community-rated using age, geographic rating region, family composition, and tobacco status (note that California prohibits tobacco surcharges on ACA small group plans).",
          ],
          bullets: [
            "Active business entity with an IRS Employer Identification Number (EIN) and qualifying state payroll documentation (such as California DE-9C quarterly wage reports).",
            "At least one eligible non-owner W-2 employee enrolling in coverage (sole proprietors with zero W-2 employees generally shop the individual Marketplace instead).",
            "Minimum employer contribution rules (commonly at least 50% of the employee-only rate of a reference plan) and minimum employee participation ratios set by each carrier.",
            "Special annual federal enrollment window (typically November 15 through December 15) during which ACA rules allow small employers to enroll in small group coverage even without meeting standard carrier participation or minimum contribution thresholds.",
          ],
          callout: {
            type: "california",
            title: "California Small Group Market Distinction (1–100 Employees)",
            text: "California employers with 1–100 FTEs enjoy guaranteed-issue small group protections under California Department of Insurance (CDI) and DMHC oversight, zero tobacco rating surcharges, and access to both direct carrier packages and Covered California for Small Business (CCSB).",
          },
        },
        {
          id: "tax-advantages-for-small-employers",
          heading: "Federal Tax Advantages: Deductions, Section 125 POP, and Small Business Tax Credits",
          level: 2,
          body: [
            "Employer-sponsored health insurance creates significant tax efficiencies for both the company and its workers. Under IRS rules, employer contributions toward qualifying group health insurance premiums are generally deductible as an ordinary and necessary business expense and are excluded from employees' federal taxable wages—meaning neither the employer nor the employee pays federal income tax or FICA payroll taxes on the employer-paid portion.",
            "Adding a formal Section 125 Premium Only Plan (POP) document lets employees pay their own share of group health premiums using pre-tax payroll dollars. That reduces employees' federal taxable income while lowering the employer's matching Social Security and Medicare (FICA) payroll tax obligation.",
          ],
          subsections: [
            {
              id: "small-business-health-care-tax-credit",
              heading: "IRS Small Business Health Care Tax Credit (Form 8941)",
              body: [
                "Very small employers with fewer than 25 full-time equivalent employees, average annual wages below the IRS inflation-adjusted threshold, and an employer contribution of at least 50% of employee-only premiums may qualify for the federal Small Business Health Care Tax Credit (up to 50% of employer-paid premiums for for-profit employers, or up to 35% for tax-exempt organizations) for two consecutive tax years when purchasing coverage through a SHOP Marketplace such as Covered California for Small Business. Verify current annual wage caps and rules on IRS.gov and consult your CPA.",
              ],
            },
          ],
        },
        {
          id: "comparing-group-plan-designs",
          heading: "Comparing Plan Structures: Traditional Group, Multi-Plan Choice, and ICHRA",
          level: 2,
          body: [
            "Modern small group benefits no longer force every employee onto a single rigid policy. Employers can set a predictable monthly budget—known as a 'defined contribution'—and let staff choose across multiple metal tiers or carrier networks, paying the difference via pre-tax payroll deduction if they upgrade to a richer PPO.",
            "Alternatively, businesses with geographically dispersed teams or wide budget differences can evaluate an Individual Coverage Health Reimbursement Arrangement (ICHRA) or Qualified Small Employer HRA (QSEHRA). Under federal HHS, DOL, and Treasury rules, an ICHRA allows employers of any size to reimburse employees tax-free for individually purchased ACA-compliant health plans and qualified medical expenses, subject to strict class-based fairness and notice rules.",
          ],
          bullets: [
            "Traditional Single-Carrier Package: Simple administration with multiple Bronze/Silver/Gold/Platinum options from one insurer.",
            "Multi-Carrier / Exchange Model (e.g., Covered California for Small Business or private exchanges): Gives employees choice across multiple insurers (such as Kaiser, Blue Shield, and Health Net in California) on one consolidated monthly bill.",
            "ICHRA / QSEHRA: Fixed tax-free monthly allowance model well-suited for remote teams or businesses unable to meet traditional group participation rules.",
            "Level-Funded Plans: Alternative arrangements available to certain qualifying employers; carefully review ERISA compliance, stop-loss terms, and state regulations before selecting.",
          ],
          practicalExample: {
            title: "Using a Defined-Contribution Strategy for a 12-Employee California Company",
            scenario: "An illustrative 12-person engineering firm wants to offer competitive benefits while keeping monthly expenses predictable. Instead of paying 100% of an expensive Platinum PPO, the employer contributes a fixed percentage tied to a benchmark Silver plan and adopts a Section 125 POP.",
            takeaway: "Employees who prefer a low-cost HMO pay minimal payroll deductions, employees who want a broad Gold PPO pay the incremental buy-up pre-tax, and the company locks in a predictable, tax-deductible benefits budget.",
          },
        },
        {
          id: "erisa-cobra-and-compliance-basics",
          heading: "Core Employer Compliance Responsibilities Under Federal and State Law",
          level: 2,
          body: [
            "Sponsoring a group health plan brings straightforward but mandatory administrative duties enforced by the U.S. Department of Labor (DOL) and state agencies. Working with a licensed group benefits broker helps ensure required notices and plan documents stay current every renewal cycle.",
          ],
          bullets: [
            "ERISA Plan Document & Summary Plan Description (SPD): Written disclosures outlining plan eligibility, benefits, and claims appeal rights distributed to covered employees.",
            "Summary of Benefits and Coverage (SBC): Standardized federal benefit summaries provided at initial enrollment and annual renewal.",
            "COBRA / State Continuation: Federal COBRA generally applies to employers with 20 or more employees, while state mini-COBRA laws (such as Cal-COBRA for 2–19 employee firms in California) protect smaller employers' departing staff.",
            "Applicable Large Employer (ALE) Threshold: Companies reaching 50 or more full-time equivalent employees trigger federal ACA Employer Shared Responsibility reporting (Forms 1094-C and 1095-C).",
          ],
        },
        {
          id: "launching-small-business-plan-checklist",
          heading: "Step-by-Step Checklist to Launch or Renew a Small Group Health Plan",
          level: 2,
          body: [
            "Starting the quoting process 45 to 60 days ahead of your desired effective date ensures clean underwriting, payroll integration, and smooth employee onboarding.",
          ],
          bullets: [
            "Build an anonymous employee census (ZIP codes, dates of birth, and coverage tier: employee-only, spouse, child, or family) without collecting private medical history.",
            "Set a realistic monthly employer contribution budget with your accountant or CFO.",
            "Compare direct carrier quotes alongside multi-carrier exchanges (such as CCSB in California) and ICHRA options.",
            "Verify key hospital systems and medical groups used by your workforce before finalizing networks.",
            "Establish a Section 125 POP document before deducting employee premiums pre-tax.",
          ],
          practicalExample: {
            title: "Avoiding Participation Surprises During Renewal",
            scenario: "A 6-employee small business loses one enrolled employee mid-year and discovers at renewal that several remaining workers have spousal coverage. Valid waivers for employees with other qualifying group coverage normally exclude those workers from carrier participation denominators.",
            takeaway: "Collecting signed coverage waiver forms from every declining employee at open enrollment protects your group from failing carrier participation checks.",
          },
        },
      ],
      faqs: [
        {
          question: "How many employees do I need to qualify for small business health insurance?",
          answer: "Under federal ACA rules and California state law, a business generally needs at least one eligible common-law W-2 employee (other than the business owner and spouse) to qualify for small group health insurance. California's small group market covers businesses with 1 to 100 eligible employees.",
        },
        {
          question: "Are employer health insurance contributions tax-deductible?",
          answer: "Generally, yes. Under IRS rules, employer contributions toward qualifying group health coverage are deductible as a business expense and are excluded from employee taxable wages. Always confirm entity-specific treatment (such as >2% S-Corp shareholders) with a qualified CPA.",
        },
        {
          question: "Can an insurance carrier deny my small business due to an employee's pre-existing condition?",
          answer: "No. ACA-compliant small group health plans are guaranteed-issue and cannot deny coverage or charge higher premiums based on employee health histories.",
        },
        {
          question: "When can a small business start a group health insurance plan?",
          answer: "Small employers can start a group health plan on the first day of any month throughout the year, provided they meet carrier eligibility, contribution, and participation guidelines—or during the annual November 15 to December 15 special open enrollment window.",
        },
        {
          question: "What is the difference between federal COBRA and Cal-COBRA for small businesses?",
          answer: "Federal COBRA applies to private employers with 20 or more employees. In California, Cal-COBRA extends continuation rights to eligible employees at smaller businesses with 2 to 19 employees insured under state-regulated group plans.",
        },
      ],
      conclusion: `Designing a small business health insurance program does not require sacrificing budget predictability. By pairing the right group structure—whether a defined-contribution multi-carrier plan or an ICHRA—with Section 125 pre-tax payroll savings and timely compliance documentation, small employers can deliver high-value coverage that strengthens retention across ${year} and beyond.\n\nUltra Pro One Insurance Solutions helps California employers with 1 to 100 staff compare carrier proposals, structure employer contributions, and streamline digital employee onboarding at zero broker fee.`,
      cta: {
        heading: "Request a Customized California Small Group Health Proposal",
        description: "Compare top California carriers, multi-plan choice designs, and Section 125 tax savings for your 1–100 employee business at $0 consulting fee.",
        primaryLabel: "Request Small Group Proposal",
        primaryAction: "consultation",
        serviceContext: "Group Health (Small Business)",
      },
      disclaimer: MANDATORY_DISCLAIMER,
    },

    "health-insurance-after-changing-jobs": {
      title: "Health Insurance After Changing or Leaving a Job: Comparing COBRA, Marketplace SEP, and Spousal Plans",
      seoTitle: `Health Insurance After Changing Jobs: COBRA vs. ACA (${year})`,
      metaDescription: `Compare COBRA, ACA Marketplace 60-day Special Enrollment Periods, spousal coverage, and Cal-COBRA to avoid coverage gaps after changing jobs in ${year}.`,
      excerpt: `Leaving an employer or starting a new role triggers strict 30- and 60-day insurance deadlines. Compare COBRA continuation, Marketplace Special Enrollment Periods, and spousal plan transitions so you never risk an uninsured gap in ${year}.`,
      tags: ["Job Change Health Insurance", "COBRA vs Marketplace", "Special Enrollment Period", "Cal-COBRA", "Employer Waiting Period"],
      introduction: `Navigating health insurance after changing jobs is one of the most time-sensitive consumer decisions you can face, because federal and state enrollment windows start ticking the moment your employer coverage ends. Whether you resigned voluntarily, were laid off, transitioned to consulting, or accepted a new position with a 30- to 90-day benefits waiting period, choosing the wrong bridge option can mean paying full unsubsidized group premiums unnecessarily—or missing a statutory deadline that locks you out of coverage until the next Open Enrollment.\n\nIn ${year}, departing employees typically evaluate four main pathways: federal COBRA (or state mini-COBRA such as Cal-COBRA), an ACA Marketplace plan via a Special Enrollment Period (SEP), joining a spouse's or parent's plan, or Medicaid/Medi-Cal if household income drops sharply. This guide compares official U.S. Department of Labor (DOL) and HealthCare.gov rules side by side so you can protect both your medical care and your wallet.`,
      sections: [
        {
          id: "when-old-employer-coverage-ends",
          heading: "First Step: Confirm Your Exact Coverage Termination Date and New Waiting Period",
          level: 2,
          body: [
            "Before comparing replacement plans, ask your departing employer's HR department one specific question in writing: does your existing health insurance terminate on your final day of employment, or does it remain active through the last day of that calendar month? Many group policies run through the end of the month, giving you critical breathing room, while others terminate at midnight on your final day worked.",
            "At the same time, verify when your new employer's health benefits begin. Under the Affordable Care Act, employer health plans cannot impose a waiting period longer than 90 calendar days for eligible full-time hires. Knowing the exact start and end dates tells you whether you need a short bridge or a multi-month solution.",
          ],
          bullets: [
            "Request written confirmation of your exact coverage end date and a Certificate of Creditable Coverage or termination letter (helpful for Special Enrollment verification).",
            "Check how much you have already paid toward your current plan's annual deductible and out-of-pocket maximum—switching to a new insurer resets those accumulators.",
            "Refill essential maintenance prescriptions and complete already-scheduled in-network follow-ups before your termination date if practical.",
            "Remember that Health Care FSA balances typically forfeit at job termination unless you elect COBRA for the FSA (whereas HSA funds belong to you permanently).",
          ],
        },
        {
          id: "cobra-and-state-continuation-rules",
          heading: "Option 1: Federal COBRA and State Continuation (Such as Cal-COBRA)",
          level: 2,
          body: [
            "Under the Consolidated Omnibus Budget Reconciliation Act (COBRA) overseen by the U.S. Department of Labor, employees leaving a private-sector employer with 20 or more workers generally have the right to continue their exact same group health plan—keeping the exact same doctors, networks, and year-to-date deductible progress—for up to 18 months following job loss or a reduction in hours (and up to 36 months for certain secondary qualifying events).",
            "The primary drawback of COBRA is cost. While employed, your company typically subsidizes a large share of your monthly premium. On COBRA, you can be charged up to 102% of the entire combined employer-plus-employee premium (the full rate plus a 2% administrative fee). However, COBRA has a unique federal feature: a 60-day election window from the later of your coverage loss date or the date you receive your COBRA election notice, with coverage applying retroactively back to your loss date if you elect and pay required premiums on time.",
          ],
          subsections: [
            {
              id: "cal-cobra-small-employers",
              heading: "State Continuation Rules for Smaller Employers",
              body: [
                "If your former employer had fewer than 20 employees, federal COBRA does not apply—but many states operate 'mini-COBRA' laws. In California, Cal-COBRA applies to fully insured group plans at businesses with 2 to 19 employees, and also allows eligible individuals who exhaust 18 months of federal COBRA on California-regulated plans to extend continuation coverage up to a combined total of 36 months under state law.",
              ],
            },
          ],
          callout: {
            type: "important",
            title: "Critical Rule on Dropping COBRA Voluntarily",
            text: "Under federal HealthCare.gov regulations, voluntarily canceling COBRA mid-year simply because it feels too expensive does NOT qualify you for a Marketplace Special Enrollment Period. You only earn a new SEP when you exhaust full COBRA eligibility, when an employer stops contributing toward COBRA subsidies, or during annual Open Enrollment.",
          },
        },
        {
          id: "aca-marketplace-special-enrollment",
          heading: "Option 2: ACA Marketplace Plan Through a 60-Day Special Enrollment Period (SEP)",
          level: 2,
          body: [
            "Losing job-based minimum essential coverage—whether due to a layoff, resignation, or reduction in hours—automatically triggers a federal Special Enrollment Period on HealthCare.gov and state exchanges like Covered California. You may apply up to 60 days BEFORE your employer coverage is scheduled to end (for seamless next-month continuity) or up to 60 days AFTER your coverage ends.",
            "For many departing workers, an ACA Marketplace plan is dramatically more affordable than COBRA because your monthly premium may be lowered by federal Premium Tax Credits (APTC) and Silver Cost-Sharing Reductions based on your projected annual household income for the entire calendar year. If you are stepping into lower income for the rest of the year—or into self-employment—Marketplace subsidies can cut monthly costs substantially.",
          ],
          bullets: [
            "Applying before your job-based coverage ends lets your Marketplace plan start on the first day of the month immediately after your employer plan terminates.",
            "You can choose a Marketplace plan even if COBRA was offered—simply decline COBRA and enroll within your 60-day loss-of-coverage SEP window.",
            "Verify your preferred physicians and prescriptions against the Marketplace carrier's specific exchange network directory before enrolling.",
          ],
          practicalExample: {
            title: "COBRA vs. Covered California After a Mid-Year Job Transition",
            scenario: "An illustrative California worker leaves a job in June with a 60-day waiting period before new employer benefits begin in September. Option A is electing COBRA at the full combined group rate; Option B is using the 60-day loss-of-coverage SEP to enroll in a Covered California plan for July and August.",
            takeaway: "If the worker has minimal year-to-date deductible spending and qualifies for ACA subsidies, the Marketplace plan often costs far less for the two-month bridge. Conversely, if the worker already met their entire annual deductible or is in active treatment with a specialist unique to the old PPO network, COBRA may provide better continuity.",
          },
        },
        {
          id: "spousal-plan-and-medicaid-options",
          heading: "Option 3 & 4: Joining a Spouse's Plan or Applying for Medicaid / Medi-Cal",
          level: 2,
          body: [
            "If you are married (or in a qualifying domestic partnership under plan rules) and your spouse has employer-sponsored health insurance, losing your own workplace coverage is a HIPAA special enrollment qualifying life event. Federal law gives you at least 30 days from your loss of coverage to enroll in your spouse's employer plan—shorter than the 60-day Marketplace window, so notify your spouse's HR department immediately.",
            "If your household experiences a steep drop in monthly income following a layoff, you may qualify for Medicaid (Medi-Cal in California). Unlike Marketplace subsidies—which are evaluated on annual income—Medicaid eligibility is determined primarily on current monthly MAGI, and enrollment is open year-round with no 60-day limit.",
          ],
          callout: {
            type: "federal",
            title: "Remember the Shorter 30-Day HIPAA Spousal Deadline",
            text: "Marketplace SEPs give you 60 days after losing job-based coverage, and COBRA gives you 60 days to elect—but enrolling in a spouse's employer health plan under federal HIPAA special enrollment rules generally requires action within just 30 days.",
          },
        },
        {
          id: "decision-matrix-after-job-change",
          heading: "How to Choose the Right Bridge Option Without Creating a Gap",
          level: 2,
          body: [
            "Comparing your exact dates, deductible progress, network needs, and subsidy eligibility side by side turns an anxious transition into a clear financial decision.",
          ],
          bullets: [
            "Choose a spouse's employer plan if it offers affordable dependent rates and you submit your HIPAA special enrollment request within 30 days.",
            "Choose an ACA Marketplace plan (HealthCare.gov / Covered California) if you need multi-month coverage, qualify for Premium Tax Credits, and have not already met most of your old deductible.",
            "Choose COBRA if you are mid-treatment with specialists not available on local Marketplace networks, have already met a large share of your annual deductible, or only need a very short bridge.",
            "Consider Medicaid / Medi-Cal if your current monthly household income drops within state eligibility guidelines while job searching.",
          ],
          practicalExample: {
            title: "Understanding the COBRA 60-Day Retroactive Bridge Concept Carefully",
            scenario: "Some workers facing a short gap of less than 60 days between two employer plans review the federal COBRA 60-day election timeline carefully. While COBRA can be elected retroactively within 60 days if a sudden medical event occurs, missing the deadline—or assuming your gap is under 60 days when payroll delays push your new plan start date—can leave you completely uninsured.",
            takeaway: "Never gamble with an uninsured gap without verifying every calendar date in writing, confirming your exact COBRA election notice deadline, and understanding state individual mandate rules (such as California's mandate).",
          },
        },
      ],
      faqs: [
        {
          question: "How long do I have to get health insurance after losing my job?",
          answer: "You generally have 30 days to join a spouse's employer plan under HIPAA rules, 60 days to elect COBRA from the later of coverage loss or your election notice, and 60 days before or after coverage loss to enroll in an ACA Marketplace plan via a Special Enrollment Period. Medicaid/Medi-Cal accepts applications year-round.",
        },
        {
          question: "Do I still qualify for a Marketplace Special Enrollment Period if I quit my job voluntarily?",
          answer: "Yes. Under HealthCare.gov rules, losing qualifying job-based coverage triggers a 60-day Special Enrollment Period regardless of whether you resigned voluntarily or were laid off (though losing coverage due to failure to pay premiums does not qualify).",
        },
        {
          question: "If I choose COBRA now, can I switch to an ACA Marketplace plan next month?",
          answer: "No—unless you are within your original 60-day loss-of-coverage window, your employer stops paying a COBRA subsidy, or it is annual Open Enrollment. Voluntarily dropping unsubsidized COBRA later in the year does not create a new Special Enrollment Period.",
        },
        {
          question: "Does California have a state penalty if I go uninsured between jobs?",
          answer: "California enforces a state individual health insurance mandate administered by the Franchise Tax Board, though a short coverage gap exemption generally applies for gaps of three consecutive months or fewer. Verify current exemption rules on CoveredCA.com or FTB.ca.gov.",
        },
        {
          question: "What happens to my HSA or FSA when I leave my job?",
          answer: "Your Health Savings Account (HSA) belongs to you permanently and moves with you from job to job. By contrast, a Health Care Flexible Spending Account (FSA) is employer-owned and typically terminates on your last day of employment unless you elect COBRA continuation for the FSA.",
        },
      ],
      conclusion: `A job transition does not have to jeopardize your medical coverage or drain your savings. By confirming your exact termination date, comparing COBRA against an ACA Marketplace Special Enrollment Period and spousal coverage within federal 30- and 60-day windows, and double-checking your doctors and deductible progress, you can choose the most cost-effective path for ${year}.\n\nIf you are in California and want side-by-side numbers comparing COBRA against Covered California plans—including subsidy calculations and doctor network checks—Ultra Pro One Insurance Solutions can help at zero cost.`,
      cta: {
        heading: "Compare COBRA vs. Covered California After a Job Change",
        description: "Speak with a licensed California insurance broker to compare COBRA continuation against subsidized ACA Marketplace plans within your 60-day SEP window.",
        primaryLabel: "Get Free Job-Transition Help",
        primaryAction: "consultation",
        serviceContext: "Covered California (ACA)",
      },
      disclaimer: MANDATORY_DISCLAIMER,
    },
  };

  return library[categorySlug] || null;
}

export function getVerifiedStagingKoreanTranslation({ categorySlug, applicableYear }) {
  const year = applicableYear || new Date().getFullYear();

  if (categorySlug === "medicare") {
    return {
      title: "65세 메디케어(Medicare) 최초 가입 가이드: 등록 기간, 마감일 및 벌금 예방법",
      excerpt: `만 65세를 앞두고 계신다면 연방 메디케어 최초 가입 기간(IEP)을 반드시 확인해야 합니다. ${year}년 기준 7개월 등록 기간, 직장 보험 유지 시 파트 B 연기 조건, 그리고 평생 부과되는 지연 벌금을 피하는 방법을 안내합니다.`,
      tags: ["메디케어", "65세 가입", "최초 가입 기간(IEP)", "파트 B 벌금", "캘리포니아 메디케어"],
      introduction: `만 65세가 되는 시기는 미국에서 건강보험을 준비하는 데 있어 가장 중요한 전환점입니다. 생일 달이 오기 전에 65세 메디케어 가입 규정을 미리 이해해 두면 보험 공백과 영구적인 지연 가입 벌금을 모두 피할 수 있습니다. ${year}년 미국 연방 메디케어·메디케이드 서비스 센터(CMS) 규정에 따르면, 65세 생일 최소 4개월 전부터 소셜 시큐리티(Social Security) 또는 철도 은퇴 연금을 이미 수령 중인 분만 메디케어에 자동 가입됩니다. 그 외 대부분의 대상자는 소셜 시큐리티(SSA.gov)를 통해 직접 오리지널 메디케어(파트 A 및 파트 B)를 신청하고 추가 보완 플랜을 검토해야 합니다.\n\n연방 메디케어 규정은 직장 단체 건강보험, 건강저축계좌(HSA), 그리고 캘리포니아 주법이 보장하는 메디갭(Medigap) 보호 규정과 밀접하게 연결되어 있습니다. 마감일을 놓치거나 서둘러 결정하면 불필요한 비용이 발생할 수 있으므로, 이 가이드에서는 공식 Medicare.gov 기준 가입 기간과 직장 보험 예외 규정, 그리고 65세 전에 준비해야 할 단계별 체크리스트를 정리해 드립니다.`,
      sections: [
        {
          id: "initial-enrollment-period-timeline",
          heading: "7개월 메디케어 최초 가입 기간(IEP)은 어떻게 적용되나요?",
          level: 2,
          body: [
            "최초 가입 기간(Initial Enrollment Period, IEP)은 만 65세 생일이 속한 달을 기준으로 총 7개월간 주어지는 연방 등록 기간입니다. 생일 달 직전 3개월부터 시작해 생일 달 본인을 포함하고, 생일 달 이후 3개월까지 이어집니다. Medicare.gov에 명시된 CMS 규정에 따라 생일이 매월 1일인 경우에는 전체 일정이 한 달 앞당겨져 이전 달에 65세가 되는 것으로 간주됩니다.",
            "보험 효력 시작일은 7개월 중 어느 시점에 신청하느냐에 따라 달라집니다. 생일 달 이전 3개월 내에 신청하면 생일 달 1일(생일이 1일이면 전달 1일)부터 보장이 시작됩니다. 반면 생일 달이나 생일 달 이후 3개월 내에 신청하면 신청한 달의 다음 달 1일부터 파트 B 보장이 시작됩니다.",
          ],
          bullets: [
            "65세 생일 1~3개월 전: 생일 달 1일부터 공백 없이 보장을 시작할 수 있는 가장 이상적인 신청 시기입니다.",
            "생일 달(4번째 달): 신청 다음 달 1일부터 보장이 시작됩니다.",
            "생일 후 1~3개월(5~7번째 달): 신청 다음 달 1일부터 보장이 시작되며, 7개월을 넘기면 일반 가입 기간(GEP)까지 기다려야 합니다.",
            "자동 가입은 이미 소셜 시큐리티 연금 또는 철도 은퇴 연금을 수령 중인 경우에만 적용됩니다.",
          ],
          subsections: [
            {
              id: "what-parts-a-and-b-cover",
              heading: "오리지널 메디케어 파트 A와 파트 B의 차이",
              body: [
                "오리지널 메디케어는 연방 CMS가 운영하는 두 가지 기본 보장으로 구성됩니다. 파트 A(병원 보험)는 입원 치료, 입원 후 전문 요양 시설(SNF) 치료, 호스피스 및 일부 가정 간호 서비스를 보장합니다. 본인 또는 배우자가 최소 40분기(통상 10년) 이상 메디케어 세금을 납부했다면 대부분 보험료 무료(Premium-Free)로 파트 A에 가입됩니다.",
                "파트 B(의료 보험)는 외래 의사 진료, 예방 검진, 혈액·영상 검사, 의료 기기 및 외래 병원 진료를 보장합니다. 파트 A와 달리 파트 B에는 CMS가 매년 조정하는 연방 표준 월 보험료가 부과되며, 2년 전 IRS 세금 보고 기준 고소득자에게는 소득 연동 추가 보험료(IRMAA)가 적용될 수 있습니다. 최신 연도 파트 A 디덕터블과 파트 B 보험료는 반드시 Medicare.gov에서 확인하세요.",
              ],
            },
          ],
          callout: {
            type: "federal",
            title: "연방 CMS 규정: 매월 1일 출생자 특례",
            text: "생일이 매월 1일(예: 6월 1일)인 경우 메디케어 자격 시작일이 5월 1일로 앞당겨집니다. 따라서 7개월 최초 가입 기간(IEP)도 3월~9월이 아니라 2월~8월로 적용됩니다.",
          },
        },
        {
          id: "working-past-65-and-employer-coverage",
          heading: "65세 이후 계속 근무하는 경우: 벌금 없이 파트 B를 연기할 수 있는 조건",
          level: 2,
          body: [
            "많은 분들이 65세 이후에도 계속 일하거나 근무 중인 배우자의 직장 보험을 유지합니다. 65세에 파트 B를 바로 가입할지 연기할지는 '회사 규모'와 '현재 실제 근무(Active Employment) 기반 보험인지 여부'에 따라 결정됩니다.",
            "연방 메디케어 2차 지불자(Secondary Payer) 규정에 따라 본인 또는 배우자가 직원 20명 이상인 기업에 현재 재직 중이라면 직장 단체 보험이 1차, 메디케어가 2차 지불자가 됩니다. 이 경우 벌금 없이 파트 B 가입을 연기하고, 향후 퇴직하거나 직장 보험이 종료될 때(먼저 도래하는 시점 기준) 8개월간의 메디케어 특별 가입 기간(SEP)을 이용할 수 있습니다. 반면 직원 20명 미만 소규모 사업장에서는 65세에 메디케어가 1차 지불자가 되므로 파트 B를 연기하면 고액 의료비 청구가 거절될 수 있습니다.",
          ],
          bullets: [
            "직원 20명 이상 회사에 현재 재직 중: 벌금 없이 파트 B를 연기할 수 있으며, 파트 A도 함께 연기하면 HSA 적립을 계속할 수 있습니다.",
            "직원 20명 미만 소규모 회사 재직 중: 인사 담당자에게 즉시 확인해야 하며, 대부분 65세에 파트 A와 파트 B 모두 가입해야 합니다.",
            "COBRA 및 은퇴자(Retiree) 보험은 파트 B 연기를 위한 '현직 직장 보험'으로 인정되지 않습니다.",
            "IRS 규정에 따라 파트 A 효력이 시작되기 전에 HSA 적립을 중단해야 하며, 65세 이후 늦게 파트 A를 신청하면 최대 6개월 소급 적용될 수 있음을 유의해야 합니다.",
          ],
          practicalExample: {
            title: "실제 사례 비교: 65세 대기업 현직 직장 보험 vs. COBRA",
            scenario: "캘리포니아에서 65세를 맞이한 두 근로자를 비교해 보겠습니다. 근로자 A는 직원 150명 규모 회사에 계속 풀타임으로 재직하며 적격 처방약 보장을 유지하고 있어 파트 A·B를 모두 연기하고 HSA 적립을 이어갑니다. 반면 근로자 B는 65세에 퇴직하면서 최초 가입 기간에 파트 B를 신청하지 않고 18개월 COBRA를 선택했습니다.",
            takeaway: "근로자 A는 추후 은퇴 시 벌금 없는 8개월 특별 가입 기간(SEP)을 받을 수 있습니다. 그러나 근로자 B는 COBRA가 파트 B 특별 가입 기간을 부여하지 않기 때문에, COBRA 종료 후까지 기다리면 보험 공백과 영구적인 파트 B 지연 벌금이 발생할 수 있습니다.",
          },
        },
        {
          id: "late-enrollment-penalties-explained",
          heading: "파트 B 및 파트 D 지연 가입 벌금 이해하기",
          level: 2,
          body: [
            "적격 대체 보험 없이 필수 메디케어 가입 시기를 놓치면 연방법에 따라 지연 가입 벌금이 부과됩니다. 이 벌금은 1회성 수수료가 아니라 대부분의 경우 메디케어에 가입되어 있는 평생 동안 매월 보험료에 합산됩니다.",
            "파트 B의 경우 적격 현직 직장 보험 없이 가입을 미룬 만 12개월마다 표준 월 파트 B 보험료의 10%가 가산됩니다. 파트 D(처방약 보험)는 최초 가입 기간 이후 적격 처방약 보장 없이 63일 이상 연속 공백이 생기면 미가입 개월 수에 연방 기준 보험료 비율을 곱한 월간 벌금이 추가됩니다.",
          ],
          subsections: [
            {
              id: "verifying-creditable-drug-coverage",
              heading: "적격 처방약 보장(Creditable Coverage) 확인 방법",
              body: [
                "처방약 혜택을 제공하는 회사와 노조는 매년 해당 플랜이 메디케어 파트 D 표준 보장 수준 이상인지 여부를 알리는 '적격 보장 통지서(Creditable Coverage Notice)'를 서면으로 발송할 의무가 있습니다. 65세 이후 몇 년 뒤 파트 D에 가입할 때 증빙을 요구받을 수 있으므로 매년 받은 통지서를 꼭 보관해 두세요.",
              ],
            },
          ],
        },
        {
          id: "choosing-medicare-pathways",
          heading: "나에게 맞는 메디케어 구조 선택: 메디갭 + 파트 D vs. 메디케어 어드밴티지",
          level: 2,
          body: [
            "오리지널 메디케어 파트 A와 파트 B에 가입한 뒤에는 오리지널 메디케어가 보장하지 않는 본인부담금(파트 A 입원 디덕터블, 연간 상한선이 없는 파트 B 20% 공동부담금, 외래 처방약 비용)을 어떻게 보완할지 결정해야 합니다.",
            "일반적으로 두 가지 방식 중 하나를 선택합니다. 첫 번째는 오리지널 메디케어에 표준화된 메디케어 서플리먼트(Medigap) 보험과 단독 파트 D 처방약 플랜을 조합하는 방식입니다. 두 번째는 민간 보험사의 메디케어 어드밴티지(파트 C) 플랜으로, 파트 A·B와 대부분 파트 D를 하나의 HMO/PPO 네트워크 플랜으로 묶어 연간 본인부담 상한액을 제공합니다.",
          ],
          bullets: [
            "메디갭(Medigap) + 단독 파트 D: 미국 전역 메디케어를 받는 모든 병원·의사를 자유롭게 이용할 수 있으며 플랜 G·N 등 표준화된 보장을 제공합니다. 월 보험료는 상대적으로 높지만 의료비 예측이 매우 안정적입니다.",
            "메디케어 어드밴티지(파트 C): 파트 B 보험료 외 추가 월 보험료가 $0이거나 저렴한 경우가 많고 치과·안과·보청기 등 부가 혜택이 포함되기도 합니다. 다만 지정 네트워크와 사전 승인 절차를 따라야 합니다.",
            "법적으로 메디케어 어드밴티지 플랜과 메디갭 보험을 동시에 보유할 수는 없습니다.",
          ],
          callout: {
            type: "california",
            title: "연방 vs. 캘리포니아 주법: 메디갭 오픈 등록 & 캘리포니아 생일 규정(Birthday Rule)",
            text: "연방법상 65세 이상이면서 파트 B에 처음 가입한 달부터 6개월간 '메디갭 오픈 등록 기간'이 주어져 기저질환 여부와 관계없이 가입 거절이나 할증 없이 가입할 수 있습니다. 여기에 더해 캘리포니아 주법은 매년 생일부터 60일간 기존 메디갭 가입자가 건강 심사 없이 타 보험사의 동등하거나 하위 플랜으로 변경할 수 있는 '생일 규정(Birthday Rule)'을 제공합니다.",
          },
        },
        {
          id: "turning-65-action-checklist",
          heading: "65세 메디케어 단계별 준비 체크리스트",
          level: 2,
          body: [
            "65세 생일 6개월 전부터 차근차근 준비하면 직장 인사팀 서류, 소셜 시큐리티 신청, 주치의 네트워크 확인을 여유롭고 정확하게 마무리할 수 있습니다.",
          ],
          bullets: [
            "65세 6개월 전: 현재 직장 직원 수가 20명 이상인지 확인하고 적격 처방약 보장 확인서를 서면으로 요청하세요.",
            "65세 4개월 전: 주치의, 전문의, 선호 병원 및 복용 중인 모든 처방약(용량 포함) 목록을 정리하세요.",
            "65세 3개월 전: 자동 가입 대상이 아니라면 SSA.gov에서 파트 A·B를 신청하고, 파트 A 가입 시 HSA 적립을 미리 중단하세요.",
            "65세 2개월 전: Medicare.gov 플랜 파인더 또는 캘리포니아 공인 독립 메디케어 브로커를 통해 메디갭+파트 D와 어드밴티지 플랜을 비교하세요.",
            "65세 1개월 전: 메디케어 카드와 보장 개시일을 확인한 뒤, 기존 오바마케어/커버드 캘리포니아 플랜 해지를 맞춰 이중 납부나 보조금 환수를 예방하세요.",
          ],
          practicalExample: {
            title: "실제 사례: 65세에 커버드 캘리포니아(ACA)에서 메디케어로 전환하기",
            scenario: "커버드 캘리포니아에서 정부 보조금(APTC)을 받고 있는 가입자가 10월에 65세가 됩니다. 연방 IRS 규정에 따라 무료 파트 A 자격이 생기는 시점부터는 ACA 마켓플레이스 보조금 자격이 종료됩니다.",
            takeaway: "10월 생일 3개월 전에 미리 메디케어를 신청하고 커버드 캘리포니아 플랜 종료일을 9월 30일로 맞추면 보장 공백 없이 안전하게 전환되며, 세금 보고 시 부적격 보조금을 반환해야 하는 문제를 예방할 수 있습니다.",
          },
        },
      ],
      faqs: [
        {
          question: "만 65세가 되면 메디케어에 자동으로 가입되나요?",
          answer: "65세 생일 최소 4개월 전부터 이미 소셜 시큐리티 연금이나 철도 은퇴 연금을 받고 있는 경우에만 오리지널 메디케어 파트 A·B에 자동 가입됩니다. 연금 수령을 만기 은퇴 연령이나 70세로 미루고 계신다면 SSA.gov를 통해 직접 신청하셔야 합니다.",
        },
        {
          question: "직장 보험 없이 7개월 최초 가입 기간(IEP)을 놓치면 어떻게 되나요?",
          answer: "특별 가입 기간(SEP) 자격이 없다면 매년 1월 1일부터 3월 31일까지 열리는 일반 가입 기간(GEP)을 기다려야 합니다. 이 경우 신청 다음 달 1일부터 보장이 시작되며, 평생 적용되는 파트 B 또는 파트 D 지연 가입 벌금이 부과될 수 있습니다.",
        },
        {
          question: "COBRA 보험이 있으면 메디케어 파트 B 가입을 연기해도 되나요?",
          answer: "아니요. 연방 메디케어 규정상 COBRA는 '현재 재직 중인 직장 보험'으로 인정되지 않습니다. COBRA를 유지하면서 최초 가입 기간 이후까지 파트 B 가입을 미루면 보험 공백과 영구적인 지연 벌금이 발생할 수 있습니다.",
        },
        {
          question: "메디케어 파트 A에 가입한 후에도 HSA에 계속 적립할 수 있나요?",
          answer: "아니요. IRS Publication 969 규정에 따라 무료 파트 A를 포함해 메디케어 어느 파트에든 가입되면 더 이상 HSA에 세전 금액을 적립할 수 없습니다. 다만 이미 적립된 HSA 잔액은 적격 의료비 결제에 계속 비과세로 사용할 수 있습니다.",
        },
        {
          question: "캘리포니아의 메디갭(Medigap) 규정은 다른 주와 어떻게 다른가요?",
          answer: "연방법이 보장하는 65세 파트 B 최초 가입 후 6개월 오픈 등록 기간에 더해, 캘리포니아는 매년 생일부터 60일간 기존 메디갭 가입자가 건강 심사 없이 타 보험사의 동등하거나 하위 플랜으로 갈아탈 수 있는 '캘리포니아 생일 규정(Birthday Rule)'을 추가로 보장합니다.",
        },
      ],
      conclusion: `65세 메디케어 준비의 핵심은 세 가지입니다. 7개월 최초 가입 기간(IEP)을 정확히 지키는 것, 현직 직장 보험이 파트 B 연기 조건(20인 이상)에 해당하는지 확인하는 것, 그리고 본인의 주치의와 처방약에 맞춰 '메디갭 + 파트 D' 또는 '메디케어 어드밴티지' 중 유리한 구조를 선택하는 것입니다. 최종 결정 전에는 반드시 ${year}년 공식 Medicare.gov 기준 보험료와 디덕터블을 확인하세요.\n\n캘리포니아 지역별 병원 네트워크 확인, 파트 D 약값 비교, 또는 직장 보험 및 커버드 캘리포니아 전환 절차에 도움이 필요하시다면 울트라 프로 원 보험 솔루션의 공인 독립 브로커와 $0 수수료로 무료 한국어 상담을 받아보세요.`,
      cta: {
        heading: "65세 메디케어 플랜 비교, 무료 한국어 맞춤 상담 받기",
        description: "캘리포니아 공인 메디케어 브로커가 주치의, 병원 네트워크, 파트 D 처방약을 여러 보험사 기준으로 $0 상담 수수료로 비교해 드립니다.",
        primaryLabel: "무료 메디케어 상담 예약하기",
      },
      disclaimer: MANDATORY_DISCLAIMER_KO,
      translatedAt: new Date().toISOString(),
    };
  }

  return null;
}
