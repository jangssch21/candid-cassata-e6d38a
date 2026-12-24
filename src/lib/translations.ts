export type Language = "en" | "ko";

export const TRANSLATIONS = {
  en: {
    // Top Bar
    licenseNotice: "California Licensed Insurance Broker (CDI #6020496)",
    officeHours: "Mon - Fri: 9:00 AM - 5:00 PM PST",
    languagesLabel: "Languages:",
    callDirect: "Call Direct:",

    // Nav
    navHome: "Home",
    navConsulting: "Consulting",
    navWhyUs: "Why Ultra Pro One",
    navBlog: "Blog",
    navFaqs: "FAQs",
    navContact: "Contact",
    btnConsulting: "Book Free Consulting",
    tagline: "Insurance Solutions",

    // Hero
    heroTag: "Independent California Health Insurance Brokerage • Certified Guidance",
    heroTitlePrefix: "California Health Insurance",
    heroTitleHighlight: "Demystified & 100% Free",
    heroDesc:
      "Welcome to Ultra Pro One Insurance Solutions. We provide expert, zero-cost consulting for California seniors, families, and businesses across Medicare, Covered California, and Group Health Plans.",
    heroBullet1: "$0 Consulting Fee (Guaranteed Same Rates)",
    heroBullet2: "Covered California Certified Agency",
    heroBullet3: "Medicare Advantage & Supplements",
    heroBullet4: "Small Business Tax Advantages (1-100 staff)",
    heroCtaPrimary: "Book Free 1-on-1 Consultation",
    heroCtaSecondary: "Find Your Plan",
    heroPhonePref: "Prefer to speak now? Call",
    heroPhoneSub: "• Direct Licensed Agent",

    // Hero Box Preview
    heroBoxTag: "California Specialties",
    heroBoxTitle: "How We Guide You",
    heroBoxZeroCost: "$0 Cost",
    heroBoxMedTitle: "Medicare (Turning 65 & AEP)",
    heroBoxMedDesc: "Medicare Advantage (Part C), Medigap supplements, and Rx Part D plan comparisons.",
    heroBoxCcaTitle: "Covered California & ACA",
    heroBoxCcaDesc: "Individual & family plans with state/federal tax credits and Silver 94 copay reductions.",
    heroBoxGrpTitle: "Group & Small Business Plans",
    heroBoxGrpDesc: "Tailored group benefit designs, tax write-offs, and employee onboarding administration.",
    heroBoxCta: "Request a free custom plan proposal",

    // Stats
    statZeroFee: "$0 Fee",
    statZeroFeeDesc: "Zero Cost Consulting",
    statCarriers: "9+ Major",
    statCarriersDesc: "California Carrier Partners",
    statCounties: "58",
    statCountiesDesc: "California Counties Served",
    statUnbiased: "100%",
    statUnbiasedDesc: "Independent & Unbiased",

    // Pillars Section
    pillarsTag: "Our Consulting Specialties",
    pillarsTitle: "Three Core Healthcare Consulting Pillars",
    pillarsDesc:
      "Whether you are approaching 65, shopping for your family on Covered California, or managing employee benefits for your company, Ultra Pro One Insurance Solutions provides tailored, unbiased guidance at zero advisory cost.",

    pillar1Badge: "Age 65+ & Seniors",
    pillar1Title: "Medicare Solutions",
    pillar1Desc: "Clear side-by-side plan comparisons tailored to your doctors and prescriptions.",
    pillar1Check1: "Medicare Advantage (Part C): All-in-one HMO & PPO plans often with $0 premium, dental, vision & gym.",
    pillar1Check2: "Medicare Supplement (Medigap): Plan G & N freedom to see any doctor in the USA that accepts Medicare.",
    pillar1Check3: "Part D Drug Formulary Optimization: Check exact medication copays to avoid expensive surprises.",
    pillar1Check4: "Turning 65 Initial Enrollment (IEP): Avoid lifetime late enrollment penalties with step-by-step guidance.",
    pillar1Btn: "Compare Medicare Plans",
    pillar1FormBtn: "Medicare Application Form",

    pillar2Badge: "Individuals & Families",
    pillar2Title: "Covered California (ACA)",
    pillar2Desc: "Maximize state and federal subsidies to get top health coverage from Kaiser, Blue Shield, Anthem & Health Net.",
    pillar2Check1: "APTC Premium Subsidies: Save hundreds every month based on household income.",
    pillar2Check2: "Silver 94 Enhanced Plans: $0/low deductibles and $5-$15 doctor copays.",
    pillar2Check3: "Special Enrollment Periods (SEP): Coverage outside open enrollment after moves, job changes, marriage.",
    pillar2Check4: "Medi-Cal Transition Assistance: Smooth transitions between Medi-Cal and Covered CA plans.",
    pillar2Btn: "Calculate Subsidy Savings",
    pillar2FormBtn: "IFP Application Form",

    pillar3Badge: "California Employers (1-100 Staff)",
    pillar3Title: "Group Health & Employee Benefits",
    pillar3Desc: "Design attractive, tax-deductible employee health plans that recruit top talent while staying within budget.",
    pillar3Check1: "Custom Plan Mix: Combine HMO, PPO, and HSA options so employees choose what fits.",
    pillar3Check2: "100% Tax Deductible: Reduce corporate tax liabilities & payroll taxes via Section 125 POP.",
    pillar3Check3: "Small Business Health Tax Credit: Up to 50% premium credit for qualifying small employers.",
    pillar3Check4: "Digital Onboarding & HR Support: Paperless online employee enrollment and renewal advocacy.",
    pillar3Btn: "Request Small Group Proposal",
    pillar3FormBtn: "Group Health Insurance Form",

    // Quote Wizard
    wizardTag: "Instant California Quote & Plan Matcher",
    wizardTitle: "Find the Right California Plan in 60 Seconds",
    wizardStep1Title: "Step 1: Who needs health insurance?",
    wizardStep1Sub: "Select the category that best matches your situation.",
    wizardOpt1Title: "Medicare Coverage",
    wizardOpt1Sub: "Turning 65 or looking to optimize Medicare Advantage / Supplement",
    wizardOpt2Title: "Covered CA (Individual & Family)",
    wizardOpt2Sub: "Affordable Care Act with California state subsidies & tax credits",
    wizardOpt3Title: "Small Business Group Health",
    wizardOpt3Sub: "1 to 100 employees, tax advantages & customized employer plans",
    wizardContinuePri: "Continue to Priorities",
    wizardBack: "Back",
    wizardStep2Title: "Step 2: What matters most for your coverage?",
    wizardStep2Sub: "This helps us identify specific California carrier networks and drug formularies.",
    wizardPri1Title: "Keep My Current Doctors & Hospital",
    wizardPri1Desc: "Verify in-network status with Cedar-Sinai, Kaiser, UCLA, Sutter, etc.",
    wizardPri2Title: "Lowest Monthly Cost / Maximize Subsidies",
    wizardPri2Desc: "Find $0 to low-cost plans through Covered CA or Medicare Advantage.",
    wizardPri3Title: "Prescription Drug (Part D) Coverage",
    wizardPri3Desc: "Match specific medications against tier formularies for lowest co-pays.",
    wizardPri4Title: "Comprehensive Dental, Vision & Hearing",
    wizardPri4Desc: "Include supplemental wellness, gym, and preventative health perks.",
    wizardContinueLoc: "Final Step: Location & Details",
    wizardStep3Title: "Step 3: Where should we send your customized comparison?",
    wizardStep3Sub: "California health plans and subsidies depend on your county and ZIP code.",
    wizardZipLabel: "California ZIP Code *",
    wizardNameLabel: "Your Full Name *",
    wizardPhoneLabel: "Phone Number (For verification) *",
    wizardEmailLabel: "Email Address *",
    wizardSubmit: "Generate Free Quote Comparison",

    // FAQs
    faqTag: "Helpful Answers",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Clear, straightforward answers about California Medicare, Covered California subsidies, and employee group benefits.",

    // CTA
    ctaTag: "California Certified • Zero Cost Service",
    ctaTitle: "Let's Protect What Matters Most to You and Your Family",
    ctaDesc:
      "Get honest, transparent, and personalized California health insurance guidance. We compare all available options to guarantee you receive the maximum benefits at the lowest legal rate.",
    ctaBookBtn: "Schedule Free Consultation",

    // Footer
    footerDesc:
      "A certified, independent California health insurance agency dedicated to helping seniors, individuals, families, and California employers find optimal health coverage with $0 advisory fees.",
    footerDirectContact: "Direct Contact",
    footerTollFree: "Toll-Free Client Line",
    footerRespTime: "Response within 24 hours",
    footerCoverageArea: "State of California (All 58 Counties)",
  },

  ko: {
    // Top Bar
    licenseNotice: "캘리포니아 주정부 공인 건강보험 브로커 (CDI #6020496)",
    officeHours: "월 - 금: 오전 9:00 - 오후 5:00 PST",
    languagesLabel: "언어 선택:",
    callDirect: "직통 상담 전화:",

    // Nav
    navHome: "홈",
    navConsulting: "보험 상담",
    navWhyUs: "왜 울트라 프로 원인가",
    navBlog: "블로그",
    navFaqs: "자주 묻는 질문",
    navContact: "문의하기",
    btnConsulting: "무료 맞춤 상담 예약",
    tagline: "보험 솔루션",

    // Hero
    heroTag: "캘리포니아 공인 독립 건강보험 에이전시 • 100% 무료 맞춤 상담",
    heroTitlePrefix: "캘리포니아 건강보험, ",
    heroTitleHighlight: "이제 쉽고 정직하게 • 100% 무료",
    heroDesc:
      "울트라 프로 원 보험 솔루션(Ultra Pro One Insurance Solutions)에 오신 것을 환영합니다. 시니어 메디케어, 커버드 캘리포니아(오바마케어), 비즈니스 그룹 건강보험까지 — 캘리포니아 주민을 위한 최적의 플랜을 수수료 없이 정직하게 안내해 드립니다.",
    heroBullet1: "상담 수수료 100% 무료 (주정부 법정 보험료 동일 적용)",
    heroBullet2: "커버드 캘리포니아 주정부 공인 에이전시",
    heroBullet3: "메디케어 어드밴티지 & 서플리먼트 전문 비교",
    heroBullet4: "소규모 기업 100% 세금 감면 혜택 (1-100인)",
    heroCtaPrimary: "무료 1:1 맞춤 상담 예약하기",
    heroCtaSecondary: "나에게 맞는 플랜 찾기",
    heroPhonePref: "지금 바로 통화를 원하시나요?",
    heroPhoneSub: "• 공인 에이전트 직접 상담",

    // Hero Box Preview
    heroBoxTag: "전문 상담 분야",
    heroBoxTitle: "주요 서비스 안내",
    heroBoxZeroCost: "100% 무료",
    heroBoxMedTitle: "메디케어 (65세 신규 가입 & 연례 등록)",
    heroBoxMedDesc: "메디케어 어드밴티지(파트 C), 메디갭(서플리먼트 플랜 G/N), 파트 D 처방약 비교 분석.",
    heroBoxCcaTitle: "커버드 캘리포니아 (개인 & 가족)",
    heroBoxCcaDesc: "정부 및 주정부 보조금 최대 혜택과 실버 94 플랜을 통한 코페이/디덕터블 대폭 절감.",
    heroBoxGrpTitle: "소규모 기업 그룹 건강보험",
    heroBoxGrpDesc: "비즈니스 세금 공제, Section 125 절세 플랜, 간편한 직원 온라인 가입 지원.",
    heroBoxCta: "무료 맞춤 비교 견적서 요청하기",

    // Stats
    statZeroFee: "$0 수수료",
    statZeroFeeDesc: "상담 및 가입 100% 무료",
    statCarriers: "9개 이상",
    statCarriersDesc: "캘리포니아 주요 보험사 제휴",
    statCounties: "58개",
    statCountiesDesc: "캘리포니아 전 카운티 서비스",
    statUnbiased: "100%",
    statUnbiasedDesc: "독립 에이전시 객관적 추천",

    // Pillars Section
    pillarsTag: "전문 컨설팅 분야",
    pillarsTitle: "캘리포니아 3대 핵심 건강보험 솔루션",
    pillarsDesc:
      "65세 메디케어 준비, 커버드 캘리포니아 정부 보조금 신청, 직원을 위한 기업 건강보험까지 — 울트라 프로 원 보험 솔루션에서 추가 비용 없이 가장 유리한 플랜을 찾아드립니다.",

    pillar1Badge: "65세 이상 시니어 & 대상자",
    pillar1Title: "메디케어 솔루션 (Medicare)",
    pillar1Desc: "다니시는 병원, 주치의, 복용 중인 처방약에 맞춰 가장 경제적이고 유리한 플랜을 비교해 드립니다.",
    pillar1Check1: "메디케어 어드밴티지 (파트 C): $0 또는 저렴한 보험료로 치과, 안과, 보청기, 피트니스 혜택 포함.",
    pillar1Check2: "메디케어 서플리먼트 (메디갭): 미국 전역 메디케어를 받는 모든 병원과 의사를 자유롭게 이용 (플랜 G/N).",
    pillar1Check3: "파트 D 처방약 최적화: 드시는 약의 처방집(Formulary)을 분석하여 본인 부담 코페이를 최소화.",
    pillar1Check4: "65세 최초 등록 기간 (IEP): 평생 부과되는 벌금을 방지할 수 있도록 시기별 정확한 가이드 제공.",
    pillar1Btn: "메디케어 플랜 비교 상담",
    pillar1FormBtn: "메디케어 신청서 (Medicare Application Form)",

    pillar2Badge: "개인 & 가족 & 자영업자",
    pillar2Title: "커버드 캘리포니아 (Covered CA)",
    pillar2Desc: "연방 및 캘리포니아 주정부 보조금을 최대한 활용하여 카이저, 블루쉴드, 앤섬 등 최고의 플랜에 가입하세요.",
    pillar2Check1: "APTC 보험료 보조금: 소득 기준에 따라 매월 수백 달러의 보험료 지원 혜택.",
    pillar2Check2: "실버 94 특별 우대 플랜: $0/낮은 디덕터블과 $5-$15의 파격적인 의사 진료 코페이.",
    pillar2Check3: "특별 가입 기간 (SEP): 이사, 이직, 결혼, 출산 등 인생의 변화 시 연중 언제든 즉시 가입.",
    pillar2Check4: "메디칼(Medi-Cal) 전환 지원: 소득 변동에 따른 메디칼과 커버드 CA 간의 원활한 플랜 이전.",
    pillar2Btn: "정부 보조금 혜택 계산하기",
    pillar2FormBtn: "개인/가족 신청서 (IFP Application Form)",

    pillar3Badge: "캘리포니아 비즈니스 (1-100인)",
    pillar3Title: "그룹 건강보험 & 기업 복지 (Group Health)",
    pillar3Desc: "회사의 예산에 맞추면서도 우수 인재를 영입하고 유지할 수 있는 100% 세금 공제 단체 건강보험을 설계합니다.",
    pillar3Check1: "맞춤형 플랜 조합: 직원들이 본인에게 맞는 HMO, PPO, HSA 플랜을 자유롭게 선택 가능.",
    pillar3Check2: "100% 사업체 비용 처리: 기업 세금 감면 및 Section 125 POP를 통한 급여세(FICA) 절감.",
    pillar3Check3: "소기업 세금 크레딧 지원: 자격 요건 충족 시 납부한 보험료의 최대 50%까지 세액 공제.",
    pillar3Check4: "간편한 디지털 HR 포털: 신규 입사자 온라인 가입 및 연례 갱신, 청구 업무 전담 대행.",
    pillar3Btn: "소규모 기업 단체보험 제안서 요청",
    pillar3FormBtn: "그룹 건강보험 신청서 (Group Health Insurance Form)",

    // Quote Wizard
    wizardTag: "캘리포니아 실시간 플랜 매칭",
    wizardTitle: "60초 만에 나에게 딱 맞는 건강보험 플랜 찾기",
    wizardStep1Title: "1단계: 어떤 분을 위한 보험인가요?",
    wizardStep1Sub: "해당하는 보험 종류를 선택해 주세요.",
    wizardOpt1Title: "메디케어 (Medicare)",
    wizardOpt1Sub: "65세가 되셨거나 기존 메디케어 플랜을 더 나은 조건으로 변경하고자 하는 분",
    wizardOpt2Title: "커버드 캘리포니아 (개인 및 가족)",
    wizardOpt2Sub: "연방 및 주정부 보조금을 통해 보험료를 대폭 절약하고자 하는 개인/가정",
    wizardOpt3Title: "비즈니스 그룹 건강보험 (단체보험)",
    wizardOpt3Sub: "1인~100인 기업체, 직원 복지 혜택 및 세금 절감 혜택을 원하시는 사업주",
    wizardContinuePri: "우선순위 선택으로 이동",
    wizardBack: "이전 단계",
    wizardStep2Title: "2단계: 보험 선택 시 가장 중요하게 생각하시는 조건은?",
    wizardStep2Sub: "귀하의 의사 네트워크와 약 처방집을 정확히 분석하기 위한 질문입니다.",
    wizardPri1Title: "현재 다니는 병원 및 주치의 유지",
    wizardPri1Desc: "시더스-사이나이, 카이저, UCLA, 서터 등 특정 병원 네트워크 가입 여부 확인.",
    wizardPri2Title: "가장 경제적인 보험료 & 보조금 극대화",
    wizardPri2Desc: "커버드 CA 보조금 또는 메디케어 $0 프리미엄 플랜으로 지출 최소화.",
    wizardPri3Title: "복용 중인 처방약 (파트 D) 보장",
    wizardPri3Desc: "본인이 복용하는 약의 티어(Tier)를 대조하여 약값 본인 부담금 최소화.",
    wizardPri4Title: "치과, 안과, 보청기 등 종합 부가 혜택",
    wizardPri4Desc: "정기 치과 스케일링, 안경/렌즈, 피트니스 헬스장 멤버십 혜택 포함.",
    wizardContinueLoc: "마지막 단계: 지역 및 연락처 입력",
    wizardStep3Title: "3단계: 무료 맞춤 비교 견적서를 어디로 보내드릴까요?",
    wizardStep3Sub: "캘리포니아 건강보험 혜택과 보험료는 거주하시는 카운티 및 우편번호(ZIP code)에 따라 결정됩니다.",
    wizardZipLabel: "캘리포니아 우편번호 (ZIP Code) *",
    wizardNameLabel: "성함 (Full Name) *",
    wizardPhoneLabel: "연락처 (전화번호) *",
    wizardEmailLabel: "이메일 주소 *",
    wizardSubmit: "무료 맞춤 비교 견적서 받기",

    // FAQs
    faqTag: "자주 묻는 질문",
    faqTitle: "건강보험 궁금증을 시원하게 풀어드립니다",
    faqSub: "메디케어, 커버드 캘리포니아 보조금, 비즈니스 단체보험에 대해 가장 많이 주시는 질문들을 모았습니다.",

    // CTA
    ctaTag: "캘리포니아 공인 라이선스 • 100% 무료 상담",
    ctaTitle: "귀하와 가족, 그리고 소중한 직원의 건강을 함께 지킵니다",
    ctaDesc:
      "정직하고 투명한 캘리포니아 건강보험 상담을 경험해 보세요. 주정부 규정에 따라 상담 수수료 없이 가장 유리한 플랜을 정직하게 찾아드립니다.",
    ctaBookBtn: "무료 1:1 맞춤 상담 신청하기",

    // Footer
    footerDesc:
      "캘리포니아 주정부 공인 독립 건강보험 에이전시로서 시니어, 개인, 가족, 기업체를 위한 최적의 건강보험 솔루션을 100% 무료로 상담해 드립니다.",
    footerDirectContact: "직통 연락처",
    footerTollFree: "고객 상담 직통 라인",
    footerRespTime: "24시간 이내 빠른 회신",
    footerCoverageArea: "캘리포니아 전역 (58개 전 카운티 서비스)",
  },
};
