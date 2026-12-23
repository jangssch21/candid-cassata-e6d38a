import { Language } from "@/lib/translations";
import { CategoryGroup } from "./types";

export const CATEGORY_GROUP_LABELS_KO: Record<CategoryGroup, string> = {
  "Medicare & Seniors": "메디케어 & 시니어",
  "ACA & Individual Coverage": "ACA & 개인/가족 보험",
  "Costs, Plans & Benefits": "보험료, 플랜 & 혜택",
  "Employers & Life Transitions": "기업 & 인생 전환기",
  "Claims, Rules & Guides": "청구, 규정 & 가이드",
};

export const CATEGORY_NAME_LABELS_KO: Record<string, string> = {
  "health-insurance-basics": "건강보험 기초",
  "individual-and-family-health-insurance": "개인 및 가족 건강보험",
  "employer-sponsored-health-insurance": "직장 제공 건강보험",
  medicare: "메디케어 (Medicare)",
  "medicare-advantage": "메디케어 어드밴티지 (Part C)",
  "medicare-supplement-insurance": "메디케어 서플리먼트 (Medigap)",
  medicaid: "메디케이드 / 메디칼 (Medicaid)",
  "affordable-care-act": "오바마케어 (ACA)",
  "marketplace-health-insurance": "마켓플레이스 / 커버드 캘리포니아",
  "open-enrollment": "정기 가입 기간 (Open Enrollment)",
  "special-enrollment-periods": "특별 가입 기간 (SEP)",
  "health-insurance-deductibles": "건강보험 디덕터블 (공제액)",
  "copayments-and-coinsurance": "코페이 & 공동부담금",
  "out-of-pocket-maximums": "연간 본인부담 상한액",
  "ppo-hmo-epo-pos-plans": "PPO, HMO, EPO & POS 플랜 비교",
  "prescription-drug-coverage": "처방약 보험 (Part D)",
  "dental-and-vision-coverage": "치과 및 안과 보험",
  "preventive-care": "예방 진료 혜택",
  "hospital-coverage": "입원 및 병원 보장",
  "emergency-coverage": "응급실 보장",
  "mental-health-coverage": "정신건강 치료 보장",
  "maternity-coverage": "임신 및 출산 보장",
  "self-employed-health-insurance": "자영업자 건강보험",
  "small-business-health-insurance": "소규모 기업 단체 건강보험",
  "senior-health-insurance": "시니어 건강보험",
  "health-insurance-after-changing-jobs": "이직/퇴사 후 건강보험 (COBRA)",
  "insurance-claims-and-denials": "보험금 청구 및 거절 이의제기",
  "explanation-of-benefits": "급여명세서 (EOB) 읽는 법",
  "in-network-vs-out-of-network": "네트워크 내 vs. 외부 병원",
  "healthcare-costs": "의료비 절감 및 HSA/FSA",
  "insurance-industry-news": "건강보험 정책 및 업계 소식",
  "health-insurance-regulations": "건강보험 법규 및 소비자 보호",
  "state-specific-insurance-information": "캘리포니아 주별 보험 규정",
  "understanding-insurance-terminology": "건강보험 핵심 용어 정리",
};

export function getLocalizedCategoryGroup(group: CategoryGroup, lang: Language): string {
  if (lang === "ko") {
    return CATEGORY_GROUP_LABELS_KO[group] ?? group;
  }
  return group;
}

export function getLocalizedCategoryName(slug: string, fallbackName: string, lang: Language): string {
  if (lang === "ko") {
    return CATEGORY_NAME_LABELS_KO[slug] ?? fallbackName;
  }
  return fallbackName;
}

export const BLOG_UI_TRANSLATIONS = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbBlog: "Blog",
    breadcrumbResourceCenter: "Medical Insurance Resource Center",
    heroBadge: "Fact-Checked Against CMS, Medicare.gov & HealthCare.gov",
    stagingPreviewBadge: "Staging Preview Active",
    heroTitlePrefix: "Medical Insurance",
    heroTitleHighlight: "Resource Center",
    heroDesc:
      "Clear, source-verified guides on Medicare, Affordable Care Act Marketplace plans, Covered California subsidies, deductibles, claims, and small business group benefits—written for consumers, updated every weekday.",
    searchPlaceholder: "Search Medicare Part D, deductibles, COBRA, Covered California, EOB...",
    searchAriaLabel: "Search medical insurance articles",
    clearSearch: "Clear search",
    allTopics: "All Topics",
    emptyTitle: "Daily Medical Insurance Guides Launching Soon",
    emptyDesc:
      "Our automated weekday publishing schedule (Monday through Friday at 6:00 AM PT) delivers a new fact-checked health insurance guide every weekday. Have an urgent question about Medicare, Covered California, or Group Health?",
    emptyPrimaryBtn: "Book Free 1-on-1 Consultation",
    emptySecondaryBtn: "Contact Our Agency",
    featuredEyebrow: "Editorially Verified Highlights",
    featuredTitle: "Featured Guides",
    matchingArticles: "Matching Articles",
    recentlyPublished: "Recently Published Articles",
    resetFilters: "Reset Filters",
    noMatchesTitle: "No articles match your current filter",
    noMatchesDesc:
      "Try a broader search term or browse all 34 medical insurance categories below.",
    showAllArticles: "Show All Articles",
    loadMore: "Load More Articles",
    remaining: "remaining",
    popularTitle: "Popular Guides",
    sidebarCtaHeading: "Need Help Comparing Plans?",
    sidebarCtaDesc:
      "Get unbiased, $0-cost guidance from a California-licensed independent insurance broker for Medicare, Covered California, or Small Group plans.",
    sidebarCtaBtn: "Request Free Consultation",
    exploreCoverageTitle: "Explore Coverage Options",
    exploreMedicare: "Medicare Solutions (Age 65+)",
    exploreCoveredCa: "Covered California & ACA",
    exploreGroupHealth: "Small Business Group Plans",
    topicsEyebrow: "Comprehensive Health Insurance Library",
    topicsTitle: "Browse All 34 Insurance Topics",
    topicsDesc:
      "Our editorial pipeline rotates across all core medical insurance topics every weekday to cover federal rules, state guidelines, and real-world consumer questions.",
    bottomCtaHeading: "Still Have Questions About Your Coverage?",
    bottomCtaDesc:
      "Navigating Medicare enrollment windows, Covered California income subsidies, or employer group options does not have to be confusing. Speak with a licensed broker at Ultra Pro One Insurance Solutions for personalized, zero-fee guidance.",
    bottomCtaBtn: "Speak With a Licensed Insurance Professional",
    // ArticleCard
    stagingBadge: "Staging Preview",
    minRead: "min read",
    factChecked: "Fact-Checked",
    byPrefix: "By",
    readGuide: "Read Guide",
    // CategoryPage
    allCategories: "All Categories",
    upcomingCategoryPrefix: "Upcoming Guides in",
    upcomingCategoryDesc:
      "New fact-checked articles rotate into this category during our Monday–Friday 6:00 AM PT publishing schedule. Need personalized answers right now?",
    speakWithAdvisor: "Speak With a Licensed Advisor",
    moreTopicsIn: "More Topics in",
    categoryCtaHeadingPrefix: "Need Personalized Help With",
    categoryCtaHeadingSuffix: "?",
    categoryCtaDesc:
      "Talk to a licensed California independent insurance broker for $0-cost plan comparisons tailored to your doctors, medications, and budget.",
    bookFreeConsultation: "Book Free Consultation",
    // ArticleDetail
    stagingBanner:
      "STAGING PREVIEW: This sample article is in staging (noindex) and has not been published publicly.",
    jurisdictionCalifornia: "California-Specific Guidance",
    jurisdictionFederal: "Federal U.S. Guidance",
    jurisdictionBoth: "Federal & State Guidance",
    planYear: "Plan Year",
    publishedLabel: "Published:",
    updatedLabel: "Updated:",
    wordsLabel: "words",
    inThisGuide: "In This Guide",
    tableOfContents: "Table of Contents",
    faqsHeading: "Frequently Asked Questions",
    faqsEyebrow: "Consumer Q&A",
    sourcesHeading: "Official Sources & References",
    sourcesSidebarLabel: "Authoritative Sources",
    editorialNoticeTitle: "Editorial Verification Notice",
    editorialNoticeBody:
      "This guide discusses high-impact regulatory or coverage provisions. Confirm plan-specific rules directly with official plan documents or a licensed insurance broker.",
    practicalExampleLabel: "Practical Consumer Example",
    keyTakeawayLabel: "Key Takeaway:",
    conclusionHeading: "Key Takeaways & Next Steps",
    relatedResourcesHeading: "Related Resources on Ultra Pro One",
    authoritativeSourcesHeading: "Authoritative Sources & Official References",
    verifiedLabel: "Verified",
    disclaimerHeading: "Important Educational & Compliance Disclaimer",
    revisionLogHeading: "Editorial Revision Log",
    backToBlog: "Back to Medical Insurance Resource Center",
    topicsCovered: "Topics Covered",
    continueReading: "Continue Reading",
    relatedGuidesHeading: "Related Health Insurance Guides",
    viewAllArticles: "View All Articles",
    articleBottomCtaHeading: "Ready to Compare Your Health Insurance Options?",
    articleBottomCtaDesc:
      "Let a licensed California broker review your doctors, prescriptions, and subsidy eligibility at $0 advisory fee.",
    articleBottomCtaBtn: "Schedule Free Consultation",
    englishArticleNoticeTitle: "",
    englishArticleNoticeBody: "",
    // Lead CTA
    ctaZeroCostBadge: "$0 Cost Licensed Guidance",
    ctaCallPrefix: "Call",
    ctaConfidentialNote:
      "Inquiries are routed directly to licensed California insurance brokers (CDI #6020496). Your contact information is kept confidential and never sold.",
    ctaLicensedBadge: "Licensed Independent Guidance • CDI #6020496",
    ctaPrivateNote:
      "Private, obligation-free consultation routed to authorized licensed professionals.",
    ctaQuoteLink: "Request a Health Insurance Quote",
    // Share Bar
    shareLabel: "Share:",
    shareEmail: "Email",
    shareCopy: "Copy Link",
    shareCopied: "Copied",
  },
  ko: {
    breadcrumbHome: "홈",
    breadcrumbBlog: "블로그",
    breadcrumbResourceCenter: "건강보험 블로그 & 리소스 센터",
    heroBadge: "CMS, Medicare.gov & HealthCare.gov 공식 자료 검증",
    stagingPreviewBadge: "스테이징 미리보기 활성화됨",
    heroTitlePrefix: "건강보험 블로그",
    heroTitleHighlight: "& 리소스 센터",
    heroDesc:
      "메디케어, 오바마케어(ACA), 커버드 캘리포니아 정부 보조금, 디덕터블, 보험 청구 및 소규모 기업 단체 건강보험까지 — 평일마다 업데이트되는 정확하고 검증된 건강보험 가이드를 만나보세요.",
    searchPlaceholder: "메디케어 파트 D, 디덕터블, COBRA, 커버드 캘리포니아, EOB 검색...",
    searchAriaLabel: "건강보험 블로그 글 검색",
    clearSearch: "검색어 지우기",
    allTopics: "전체 주제",
    emptyTitle: "평일 매일 업데이트되는 건강보험 블로그 가이드 준비 중",
    emptyDesc:
      "매주 월요일~금요일 오전 6시(태평양 표준시)마다 사실 검증을 거친 새로운 건강보험 가이드가 게시됩니다. 메디케어, 커버드 캘리포니아 또는 기업 단체보험에 대해 지금 바로 궁금한 점이 있으신가요?",
    emptyPrimaryBtn: "무료 1:1 맞춤 상담 예약하기",
    emptySecondaryBtn: "에이전시에 문의하기",
    featuredEyebrow: "편집팀 검증 핵심 콘텐츠",
    featuredTitle: "추천 가이드",
    matchingArticles: "검색 결과",
    recentlyPublished: "최근 게시된 글",
    resetFilters: "필터 초기화",
    noMatchesTitle: "현재 필터와 일치하는 글이 없습니다",
    noMatchesDesc:
      "다른 검색어를 입력하거나 아래의 34개 건강보험 전체 주제를 둘러보세요.",
    showAllArticles: "전체 글 보기",
    loadMore: "글 더 보기",
    remaining: "건 남음",
    popularTitle: "인기 가이드",
    sidebarCtaHeading: "플랜 비교에 도움이 필요하신가요?",
    sidebarCtaDesc:
      "캘리포니아 공인 독립 보험 브로커로부터 메디케어, 커버드 캘리포니아, 소규모 기업 플랜에 대한 $0 무료 맞춤 상담을 받아보세요.",
    sidebarCtaBtn: "무료 맞춤 상담 신청",
    exploreCoverageTitle: "주요 보험 서비스 둘러보기",
    exploreMedicare: "메디케어 솔루션 (65세 이상)",
    exploreCoveredCa: "커버드 캘리포니아 & ACA",
    exploreGroupHealth: "소규모 기업 단체 건강보험",
    topicsEyebrow: "건강보험 종합 지식 라이브러리",
    topicsTitle: "전체 34개 건강보험 주제 보기",
    topicsDesc:
      "연방 규정, 캘리포니아 주정부 가이드라인 및 실질적인 소비자 질문을 다루기 위해 평일마다 핵심 건강보험 주제를 순환하여 게시합니다.",
    bottomCtaHeading: "보험 가입이나 플랜 선택에 아직 궁금한 점이 있으신가요?",
    bottomCtaDesc:
      "메디케어 등록 기간, 커버드 캘리포니아 소득 보조금, 직장 단체보험 비교가 어렵게 느껴지실 필요가 없습니다. 울트라 프로 원 보험 솔루션의 공인 한국어 상담 브로커와 수수료 없이 상담하세요.",
    bottomCtaBtn: "공인 보험 전문가와 무료 상담하기",
    // ArticleCard
    stagingBadge: "미리보기",
    minRead: "분 소요",
    factChecked: "사실 검증 완료",
    byPrefix: "작성:",
    readGuide: "가이드 읽기",
    // CategoryPage
    allCategories: "전체 카테고리",
    upcomingCategoryPrefix: "곧 게시될 가이드:",
    upcomingCategoryDesc:
      "매주 월요일~금요일 오전 6시(PT) 정기 발행 일정에 따라 이 카테고리의 검증된 새 글이 순차적으로 업로드됩니다. 지금 바로 맞춤 답변이 필요하신가요?",
    speakWithAdvisor: "공인 전문가와 무료 상담하기",
    moreTopicsIn: "관련 주제 더 보기:",
    categoryCtaHeadingPrefix: "",
    categoryCtaHeadingSuffix: " 관련 맞춤 상담이 필요하신가요?",
    categoryCtaDesc:
      "캘리포니아 공인 독립 보험 브로커가 다니시는 병원, 복용 약, 예산에 맞는 최적의 플랜을 $0 수수료로 비교해 드립니다.",
    bookFreeConsultation: "무료 상담 예약하기",
    // ArticleDetail
    stagingBanner:
      "스테이징 미리보기: 이 샘플 글은 스테이징 상태(비공개)이며 아직 정식 발행되지 않았습니다.",
    jurisdictionCalifornia: "캘리포니아 주정부 기준 가이드",
    jurisdictionFederal: "미국 연방 기준 가이드",
    jurisdictionBoth: "연방 & 주정부 통합 가이드",
    planYear: "적용 연도",
    publishedLabel: "게시일:",
    updatedLabel: "수정일:",
    wordsLabel: "단어",
    inThisGuide: "이 가이드 목차",
    tableOfContents: "목차",
    faqsHeading: "자주 묻는 질문 (FAQ)",
    faqsEyebrow: "소비자 Q&A",
    sourcesHeading: "공식 출처 및 참고 자료",
    sourcesSidebarLabel: "공식 출처",
    editorialNoticeTitle: "편집 검증 안내",
    editorialNoticeBody:
      "이 가이드는 중요한 보험 규정 및 보장 내용을 다룹니다. 개인별 적용 조건은 공식 플랜 문서 또는 공인 보험 브로커와 직접 확인하시기 바랍니다.",
    practicalExampleLabel: "실제 사례 예시",
    keyTakeawayLabel: "핵심 요약:",
    conclusionHeading: "핵심 요약 및 다음 단계",
    relatedResourcesHeading: "울트라 프로 원 관련 리소스",
    authoritativeSourcesHeading: "공식 출처 및 정부 참고 자료",
    verifiedLabel: "검증일:",
    disclaimerHeading: "교육 목적 및 규정 준수 안내",
    revisionLogHeading: "편집 수정 이력",
    backToBlog: "건강보험 블로그로 돌아가기",
    topicsCovered: "관련 태그",
    continueReading: "이어서 읽기",
    relatedGuidesHeading: "관련 건강보험 가이드",
    viewAllArticles: "전체 글 보기",
    articleBottomCtaHeading: "나에게 맞는 건강보험 플랜을 비교해 보시겠어요?",
    articleBottomCtaDesc:
      "캘리포니아 공인 브로커가 주치의, 처방약, 보조금 자격을 $0 상담 수수료로 무료 검토해 드립니다.",
    articleBottomCtaBtn: "무료 맞춤 상담 예약",
    englishArticleNoticeTitle: "한국어 상담 안내",
    englishArticleNoticeBody:
      "본 상세 기사 원문은 미국 CMS·Medicare.gov·HealthCare.gov 공식 영문 규정을 기반으로 작성되어 영문으로 제공됩니다. 한국어로 자세한 설명이나 1:1 플랜 비교가 필요하시면 무료 한국어 상담을 신청해 주세요.",
    // Lead CTA
    ctaZeroCostBadge: "$0 무료 공인 전문가 상담",
    ctaCallPrefix: "직통 전화",
    ctaConfidentialNote:
      "모든 문의는 캘리포니아 공인 보험 브로커(CDI #6020496)에게 직접 전달되며 개인정보는 안전하게 보호됩니다.",
    ctaLicensedBadge: "캘리포니아 공인 독립 브로커 • CDI #6020496",
    ctaPrivateNote: "부담 없는 100% 무료 비공개 맞춤 상담이 공인 전문가를 통해 제공됩니다.",
    ctaQuoteLink: "무료 건강보험 견적 요청하기",
    // Share Bar
    shareLabel: "공유:",
    shareEmail: "이메일",
    shareCopy: "링크 복사",
    shareCopied: "복사됨",
  },
} as const;
