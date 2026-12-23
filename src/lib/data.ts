export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  href: string;
  badge: string;
  iconName: string;
  features: string[];
  ctaText: string;
}

export const AGENCY_CONFIG = {
  name: "Ultra Pro One Insurance Solutions",
  shortName: "Ultra Pro One",
  phone: "(657) 577-1699",
  rawPhone: "+16575771699",
  email: "contact@ultraproone.com",
  licenseNumber: "CDI #6020496",
  state: "California",
  serviceArea: "All 58 California Counties",
  officeHours: "Monday - Friday: 8:30 AM - 6:00 PM PST | Saturday by Appointment",
  languages: ["English", "한국어"],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "medicare",
    title: "Medicare Solutions",
    badge: "Age 65+ & Eligible Individuals",
    shortDesc: "Demystifying Medicare with clear, side-by-side plan comparisons tailored to your doctors and prescriptions.",
    longDesc: "Navigating Medicare Parts A, B, C, and D can feel overwhelming. We simplify the transition by analyzing your preferred physicians, local hospital networks, and specific medications to find the right Medicare Advantage (Part C) or Medicare Supplement (Medigap) policy with zero advisory fee.",
    href: "/medicare",
    iconName: "ShieldCheck",
    features: [
      "Turning 65 Initial Enrollment (IEP) Guidance",
      "Medicare Advantage (Part C) vs. Medigap (Supplement)",
      "Part D Prescription Drug Formulary Optimization",
      "Annual Enrollment Period (AEP Oct 15 - Dec 7) Reviews",
      "Dental, Vision, and Hearing Supplemental Benefits"
    ],
    ctaText: "Explore Medicare Plans",
  },
  {
    id: "covered-ca",
    title: "Covered California (ACA)",
    badge: "Individuals & Families",
    shortDesc: "Maximize state and federal subsidies to get high-quality health coverage for as low as $0 to $50 per month.",
    longDesc: "As Certified Covered California Insurance Agents, we help individuals, freelancers, and families unlock Advanced Premium Tax Credits (APTC) and California state subsidies. We check eligibility for enhanced Silver 94 plans that dramatically lower doctor copays and deductibles.",
    href: "/covered-california",
    iconName: "HeartPulse",
    features: [
      "Instant Subsidy & Cost-Savings Calculator Assistance",
      "Bronze, Silver, Gold, and Platinum Tier Comparisons",
      "Silver 94 Enhanced Cost-Sharing Subsidies",
      "Special Enrollment Periods (Job Loss, Move, Marriage, Child)",
      "Medi-Cal Transition and Renewal Guidance"
    ],
    ctaText: "Check Covered CA Rates",
  },
  {
    id: "group-health",
    title: "Group Health & Employee Benefits",
    badge: "California Small & Mid-Sized Businesses",
    shortDesc: "Attract and retain top talent with cost-effective group health plans (1-100 employees) with significant tax benefits.",
    longDesc: "Providing healthcare is one of the highest-value benefits a California employer can offer. We help small business owners structure ACA-compliant small group health plans, level-funded designs, and Section 125 POP plans that maximize tax write-offs while keeping premium costs predictable.",
    href: "/group-health",
    iconName: "Building2",
    features: [
      "Small Group Coverage (1 to 100 Employees)",
      "Custom PPO, HMO, and HSA-Qualified HDHP Networks",
      "Section 125 Pre-Tax Payroll Deductions & Tax Credits",
      "Seamless Digital Employee Onboarding & Enrollment Portal",
      "Year-Round Claims and COBRA Administrative Support"
    ],
    ctaText: "Request Group Proposal",
  },
];

export const TRUST_PILLARS = [
  {
    title: "100% Free Consultation",
    description: "Insurance rates are legally regulated by the State of California. You pay the exact same premium whether you enroll through us or direct, but with us you gain a dedicated personal advocate.",
    icon: "BadgePercent",
  },
  {
    title: "Completely Independent",
    description: "We are an independent agency contracted with all leading California carriers. We work for you, not the insurance companies.",
    icon: "Award",
  },
  {
    title: "Doctor & Rx Matching",
    description: "Never lose access to your trusted doctors or essential medications. We verify hospital networks and drug formularies before you choose a plan.",
    icon: "Stethoscope",
  },
  {
    title: "Year-Round Client Advocacy",
    description: "Our job doesn't end when your policy starts. We provide continuous support for billing discrepancies, claims appeals, and annual plan renewals.",
    icon: "Headphones",
  },
];

export const CARRIERS = [
  { name: "Kaiser Permanente", category: "Covered CA, Medicare, Group" },
  { name: "Blue Shield of California", category: "Covered CA, Medicare, Group" },
  { name: "Anthem Blue Cross", category: "Covered CA, Medicare, Group" },
  { name: "Health Net", category: "Covered CA, Medicare, Group" },
  { name: "UnitedHealthcare", category: "Medicare, Group" },
  { name: "Aetna / CVS Health", category: "Medicare, Group" },
  { name: "Humana", category: "Medicare Solutions" },
  { name: "SCAN Health Plan", category: "California Medicare Specialist" },
  { name: "Alignment Health", category: "Medicare Advantage" },
];

export const TESTIMONIALS = [
  {
    quote: "Turning 65 was a nightmare of confusing mail and phone calls. Ultra Pro One Insurance Solutions sat down with me, checked all my prescriptions, and saved me over $1,200 a year on my medications with zero stress.",
    author: "Robert & Elena M.",
    location: "Pasadena, CA",
    category: "Medicare Advantage Client",
    rating: 5,
  },
  {
    quote: "I thought health insurance was out of reach as an independent contractor. They showed me how to qualify for Covered California subsidies, getting my family full Blue Shield coverage for less than $45 a month!",
    author: "David K.",
    location: "Irvine, CA",
    category: "Covered California Family",
    rating: 5,
  },
  {
    quote: "Setting up healthcare for our 18 employees seemed impossible until we met Ultra Pro One. They handled the paperwork, answered every employee's questions, and cut our company health expenditure by 18%.",
    author: "Sophia L., CEO",
    location: "San Jose, CA",
    category: "Small Business Group Plan",
    rating: 5,
  },
];

export const FAQS = [
  {
    question: "How much does it cost to use Ultra Pro One Insurance Solutions?",
    answer: "Our consulting and enrollment services are 100% free to you. In California, health insurance rates are strictly regulated by the California Department of Insurance (CDI) and the Department of Managed Health Care (DMHC). You never pay an extra fee, markup, or surcharge by using our certified agency.",
  },
  {
    question: "When can I enroll in Medicare if I am turning 65?",
    answer: "Your Initial Enrollment Period (IEP) lasts for a total of 7 months: it begins 3 months before the month you turn 65, includes your birth month, and ends 3 months after. If you missed this window or are transitioning off employer coverage, we can help you apply under a Special Enrollment Period (SEP).",
  },
  {
    question: "What is the difference between Medicare Advantage and a Medicare Supplement (Medigap)?",
    answer: "Medicare Advantage (Part C) combines hospital (Part A), medical (Part B), and usually prescription drug (Part D) into one private network plan (HMO or PPO), often with low or $0 monthly premiums and added perks like vision and dental. A Medicare Supplement (Medigap) works alongside Original Medicare, allowing you to see any doctor in the nation who accepts Medicare with little to no out-of-pocket costs, in exchange for a higher monthly premium. We help you choose the ideal fit for your budget and medical needs.",
  },
  {
    question: "How do Covered California subsidies work?",
    answer: "Covered California offers Advanced Premium Tax Credits (APTC) based on household income and family size to lower your monthly premium. Many households also qualify for Enhanced Cost-Sharing Subsidies (Silver 94 plans), which drop deductibles to $0/low and doctor copays to as low as $5. We calculate your exact savings in minutes.",
  },
  {
    question: "What are the requirements for California Small Business Group Health Insurance?",
    answer: "To qualify for small group health coverage in California, you generally need at least 1 to 100 full-time equivalent employees, an active business license or tax ID (EIN), and a minimum percentage of employee participation. Group health plans allow businesses to deduct 100% of premiums as a business expense, and eligible small businesses may qualify for the Small Business Health Care Tax Credit.",
  },
  {
    question: "Can I keep my current doctors and specialists?",
    answer: "Yes, this is one of our top priorities. Before recommending any policy, we cross-reference your primary physicians, preferred hospitals, and ongoing prescriptions directly with the insurer's provider directories to ensure seamless continuity of care.",
  },
];

export const CMS_TPMO_DISCLAIMER =
  "CMS Compliance Notice: We do not offer every plan available in your area. Currently we represent 9 organizations which offer over 65 products in California. Please contact Medicare.gov, 1-800-MEDICARE (TTY users should call 1-877-486-2048), 24 hours a day/7 days a week, or your local State Health Insurance Program (SHIP) to get information on all of your options.";

export const COVERED_CA_DISCLAIMER =
  "Covered California Disclosure: Ultra Pro One Insurance Solutions is a certified insurance agency authorized to enroll consumers in Covered California health plans. Covered California and the Covered California logo are registered trademarks of the State of California.";
