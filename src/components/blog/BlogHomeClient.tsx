"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  TrendingUp,
  Clock,
  FolderOpen,
  ShieldCheck,
  X,
  ArrowRight,
  SlidersHorizontal,
  HeartPulse,
  Building2,
  Phone,
  Calendar,
} from "lucide-react";
import BlogPageShell from "./BlogPageShell";
import ArticleCard, { formatPublishDate } from "./ArticleCard";
import BlogLeadCta from "./BlogLeadCta";
import { BLOG_CATEGORIES } from "@/lib/blog/categories";
import { BlogArticleSummary, CategoryGroup } from "@/lib/blog/types";
import { trackBlogEvent } from "@/components/shared/AnalyticsScripts";
import {
  BLOG_UI_TRANSLATIONS,
  getLocalizedCategoryGroup,
  getLocalizedCategoryName,
} from "@/lib/blog/translations";
import { AGENCY_CONFIG } from "@/lib/data";

interface BlogHomeClientProps {
  articles: BlogArticleSummary[];
  featured: BlogArticleSummary[];
  popular: BlogArticleSummary[];
  categoryCounts: Record<string, number>;
  isStagingPreview: boolean;
}

const CATEGORY_GROUPS: CategoryGroup[] = [
  "Medicare & Seniors",
  "ACA & Individual Coverage",
  "Costs, Plans & Benefits",
  "Employers & Life Transitions",
  "Claims, Rules & Guides",
];

export default function BlogHomeClient({
  articles,
  featured,
  popular,
  categoryCounts,
  isStagingPreview,
}: BlogHomeClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<CategoryGroup | "ALL">("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [visibleCount, setVisibleCount] = useState(10);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      if (selectedCategory !== "ALL" && article.category !== selectedCategory) {
        return false;
      }
      if (selectedGroup !== "ALL") {
        const cat = BLOG_CATEGORIES.find((c) => c.slug === article.category);
        if (cat?.group !== selectedGroup) return false;
      }
      if (!q) return true;
      const haystack = [
        article.title,
        article.excerpt,
        article.ko?.title || "",
        article.ko?.excerpt || "",
        ...(article.ko?.tags || []),
        article.categoryName,
        getLocalizedCategoryName(article.category, article.categoryName, "ko"),
        article.primaryKeyword,
        ...article.secondaryKeywords,
        ...article.tags,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, searchQuery, selectedGroup, selectedCategory]);

  const isFiltering =
    searchQuery.trim().length > 0 ||
    selectedGroup !== "ALL" ||
    selectedCategory !== "ALL";

  const leadFeatured = featured[0];
  const secondaryFeatured = featured.slice(1, 3);
  const displayedArticles = filteredArticles.slice(0, visibleCount);

  const populatedGroups = useMemo(() => {
    return CATEGORY_GROUPS.map((group) => ({
      group,
      categories: BLOG_CATEGORIES.filter(
        (c) => c.group === group && (categoryCounts[c.slug] ?? 0) > 0
      ),
    })).filter((g) => g.categories.length > 0);
  }, [categoryCounts]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedGroup("ALL");
    setSelectedCategory("ALL");
    setVisibleCount(10);
  };

  return (
    <BlogPageShell defaultService="General Insurance Question">
      {({ openConsultation, lang }) => {
        const ui = BLOG_UI_TRANSLATIONS[lang];
        const isKo = lang === "ko";
        return (
          <>
            {/* Hero Header — Balanced 2-Column Layout */}
            <section className="bg-gradient-to-br from-brand-navy-950 via-brand-navy to-brand-navy-800 text-white py-12 sm:py-16 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,_#14B8A6_0%,_transparent_55%)]" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Breadcrumb */}
                <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-6 flex items-center gap-2">
                  <Link href="/" className="hover:text-brand-teal-300 transition">
                    {ui.breadcrumbHome}
                  </Link>
                  <span className="text-slate-500">/</span>
                  <span className="text-white font-semibold">{ui.breadcrumbResourceCenter}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7">
                    <div className="inline-flex flex-wrap items-center gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal/20 text-brand-teal-200 border border-brand-teal/35 text-xs font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        {articles.length > 0
                          ? ui.heroBadge
                          : isKo
                          ? `캘리포니아 공인 브로커 가이드 • ${AGENCY_CONFIG.licenseNumber}`
                          : `California Coverage Guides • ${AGENCY_CONFIG.licenseNumber}`}
                      </span>
                      {isStagingPreview && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold">
                          {ui.stagingPreviewBadge}
                        </span>
                      )}
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight">
                      {articles.length > 0 ? (
                        <>
                          {ui.heroTitlePrefix}{" "}
                          <span className="text-brand-teal-300">{ui.heroTitleHighlight}</span>
                        </>
                      ) : isKo ? (
                        <>
                          캘리포니아 건강보험{" "}
                          <span className="text-brand-teal-300">핵심 가이드</span>
                        </>
                      ) : (
                        <>
                          California Coverage{" "}
                          <span className="text-brand-teal-300">Guides Hub</span>
                        </>
                      )}
                    </h1>
                    <p className="text-slate-200 text-base sm:text-[1.0625rem] mt-4 leading-relaxed max-w-2xl">
                      {articles.length > 0
                        ? ui.heroDesc
                        : isKo
                        ? "메디케어, 커버드 캘리포니아, 소규모 기업 그룹 건강보험의 핵심 비교 및 가입 요건을 한눈에 확인해 보세요."
                        : "Explore clear, California-specific overviews of Medicare, Covered California subsidies, and Small Business Group Health benefits."}
                    </p>

                    {/* Search & Filters — Only shown when published articles exist */}
                    {articles.length > 0 && (
                      <>
                        <div className="mt-7 relative max-w-2xl">
                          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => {
                              setSearchQuery(e.target.value);
                              if (e.target.value.length >= 3) {
                                trackBlogEvent("blog_search", { search_term: e.target.value });
                              }
                            }}
                            placeholder={ui.searchPlaceholder}
                            aria-label={ui.searchAriaLabel}
                            className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 shadow-elevated border border-white/20 focus:outline-none focus:ring-2 focus:ring-brand-teal text-sm sm:text-base"
                          />
                          {searchQuery && (
                            <button
                              type="button"
                              onClick={() => setSearchQuery("")}
                              aria-label={ui.clearSearch}
                              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedGroup("ALL");
                              setSelectedCategory("ALL");
                            }}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                              selectedGroup === "ALL" && selectedCategory === "ALL"
                                ? "bg-brand-teal text-white shadow-sm"
                                : "bg-white/10 text-slate-200 hover:bg-white/20"
                            }`}
                          >
                            {ui.allTopics} ({articles.length})
                          </button>
                          {populatedGroups.map(({ group }) => (
                            <button
                              key={group}
                              type="button"
                              onClick={() => {
                                setSelectedGroup(group);
                                setSelectedCategory("ALL");
                                trackBlogEvent("blog_filter_group", { group });
                              }}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                                selectedGroup === group
                                  ? "bg-brand-teal text-white shadow-sm"
                                  : "bg-white/10 text-slate-200 hover:bg-white/20"
                              }`}
                            >
                              {getLocalizedCategoryGroup(group, lang)}
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Right Hero Card: Direct Advisor Help (Eliminates Empty Right Void) */}
                  <div className="lg:col-span-5">
                    <div className="bg-slate-900/85 border border-slate-700/80 rounded-2xl p-6 shadow-2xl space-y-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-300">
                        {isKo ? "캘리포니아 공인 브로커" : "Licensed California Advisory"}
                      </span>
                      <h2 className="text-xl font-bold text-white">
                        {isKo ? "지금 바로 맞춤 답변이 필요하신가요?" : "Need Answers for Your Situation?"}
                      </h2>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {isKo
                          ? "메디케어, 커버드 캘리포니아, 기업 건강보험에 대해 추가 비용 없이 1:1로 확인해 드립니다."
                          : "Get personalized guidance on your doctors, medications, and California subsidies—always at $0 broker fee."}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => openConsultation("General Insurance Question")}
                          className="flex-1 px-4 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                        >
                          <Calendar className="w-4 h-4 shrink-0" />
                          <span>{isKo ? "무료 상담 예약" : "Free Consultation"}</span>
                        </button>
                        <a
                          href={`tel:${AGENCY_CONFIG.rawPhone}`}
                          className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                          <Phone className="w-4 h-4 text-brand-teal-300 shrink-0" />
                          <span>{AGENCY_CONFIG.phone}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Main Content Area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              {articles.length === 0 ? (
                /* Clean Coverage Guides Hub when no articles are published yet (No 0-count ghost town!) */
                <div className="space-y-12">
                  <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy">
                      {ui.emptyTitle}
                    </h2>
                    <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                      {ui.emptyDesc}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Link
                      href="/medicare"
                      className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-soft hover:shadow-card hover:border-brand-teal/50 transition flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-11 h-11 rounded-xl bg-brand-navy-50 text-brand-navy flex items-center justify-center mb-4">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-teal transition">
                          {isKo ? "메디케어 완벽 가이드" : "California Medicare Guide"}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          {isKo
                            ? "메디케어 어드밴티지(Part C)와 서플리먼트(Medigap Plan G/N) 비교, 파트 D 처방집 확인 및 65세 가입 일정 안내."
                            : "Compare Medicare Advantage (Part C) vs. Medigap Plan G & N, Part D drug formularies, and key California enrollment windows."}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal">
                        <span>{isKo ? "가이드 보기" : "Read Medicare Guide"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>

                    <Link
                      href="/covered-california"
                      className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-soft hover:shadow-card hover:border-brand-teal/50 transition flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-11 h-11 rounded-xl bg-teal-50 text-brand-teal flex items-center justify-center mb-4">
                          <HeartPulse className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-teal transition">
                          {isKo ? "커버드 캘리포니아 & 보조금 안내" : "Covered California & Subsidies"}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          {isKo
                            ? "브론즈, 실버 70–94, 골드, 플래티넘 메탈 티어 비교와 특별 가입 기간(SEP) 자격 요건."
                            : "Understand Bronze, Silver 70–94 (CSR), Gold, and Platinum tiers, APTC subsidies, and Special Enrollment Periods."}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal">
                        <span>{isKo ? "가이드 보기" : "Read Covered CA Guide"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>

                    <Link
                      href="/group-health"
                      className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-soft hover:shadow-card hover:border-brand-teal/50 transition flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-11 h-11 rounded-xl bg-slate-100 text-brand-navy flex items-center justify-center mb-4">
                          <Building2 className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-teal transition">
                          {isKo ? "소규모 기업 그룹 건강보험 안내" : "Small Business Group Health"}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          {isKo
                            ? "1~100인 캘리포니아 사업체를 위한 100% 세금 공제, Section 125 절세 및 직원 가입 자격 요건."
                            : "Learn California small group eligibility (1–100 staff), 100% employer tax deductions, and Section 125 pre-tax payroll options."}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal">
                        <span>{isKo ? "가이드 보기" : "Read Group Health Guide"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  {/* Featured Articles Section */}
                  {!isFiltering && leadFeatured && (
                    <section className="mb-14">
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                            {ui.featuredEyebrow}
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy mt-1">
                            {ui.featuredTitle}
                          </h2>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <ArticleCard article={leadFeatured} featured lang={lang} />
                        {secondaryFeatured.length > 0 && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {secondaryFeatured.map((article) => (
                              <ArticleCard key={article.slug} article={article} lang={lang} />
                            ))}
                          </div>
                        )}
                      </div>
                    </section>
                  )}

                  {/* Two-Column Main Feed + Sidebar */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
                        <div className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-brand-teal" />
                          <h2 className="text-2xl font-bold text-brand-navy">
                            {isFiltering
                              ? `${ui.matchingArticles} (${filteredArticles.length})`
                              : ui.recentlyPublished}
                          </h2>
                        </div>
                        {isFiltering && (
                          <button
                            type="button"
                            onClick={handleClearFilters}
                            className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal hover:text-brand-teal-700 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            {ui.resetFilters}
                          </button>
                        )}
                      </div>

                      {displayedArticles.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                          <SlidersHorizontal className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                          <h3 className="text-lg font-bold text-brand-navy">
                            {ui.noMatchesTitle}
                          </h3>
                          <p className="text-sm text-slate-600 mt-1">
                            {ui.noMatchesDesc}
                          </p>
                          <button
                            type="button"
                            onClick={handleClearFilters}
                            className="mt-4 px-5 py-2.5 rounded-xl bg-brand-teal text-white text-sm font-bold hover:bg-brand-teal-700 transition cursor-pointer"
                          >
                            {ui.showAllArticles}
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {displayedArticles.map((article) => (
                              <ArticleCard key={article.slug} article={article} lang={lang} />
                            ))}
                          </div>

                          {filteredArticles.length > visibleCount && (
                            <div className="mt-8 text-center">
                              <button
                                type="button"
                                onClick={() => setVisibleCount((c) => c + 10)}
                                className="px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-brand-teal hover:text-brand-teal text-brand-navy font-bold text-sm shadow-sm transition cursor-pointer"
                              >
                                {ui.loadMore} ({filteredArticles.length - visibleCount} {ui.remaining})
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    <aside className="lg:col-span-4 space-y-8">
                      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6">
                        <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
                          <TrendingUp className="w-5 h-5 text-brand-teal" />
                          <h3 className="text-lg font-bold text-brand-navy">
                            {ui.popularTitle}
                          </h3>
                        </div>
                        <ol className="space-y-4">
                          {popular.map((item, idx) => (
                            <li key={item.slug} className="flex items-start gap-3 group">
                              <span className="w-7 h-7 rounded-lg bg-brand-navy-50 text-brand-navy font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand-teal group-hover:text-white transition">
                                {idx + 1}
                              </span>
                              <div className="min-w-0">
                                <Link
                                  href={`/blog/${item.slug}`}
                                  className="text-sm font-bold text-brand-navy group-hover:text-brand-teal transition leading-snug block"
                                >
                                  {lang === "ko" && item.ko?.title ? item.ko.title : item.title}
                                </Link>
                                <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-2">
                                  <span>
                                    {getLocalizedCategoryName(item.category, item.categoryName, lang)}
                                  </span>
                                  <span>•</span>
                                  <span>{formatPublishDate(item.publishedAt, lang)}</span>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <BlogLeadCta
                        variant="sidebar"
                        heading={ui.sidebarCtaHeading}
                        description={ui.sidebarCtaDesc}
                        primaryLabel={ui.sidebarCtaBtn}
                        onOpenConsultation={openConsultation}
                        lang={lang}
                      />
                    </aside>
                  </div>

                  {/* Topic Directory — Only populated topics, aligned top with items-start */}
                  {populatedGroups.length > 0 && (
                    <section className="mt-16 pt-14 border-t border-slate-200" id="topics">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-teal">
                            <FolderOpen className="w-4 h-4" />
                            {ui.topicsEyebrow}
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy mt-1">
                            {ui.topicsTitle}
                          </h2>
                        </div>
                        <p className="text-sm text-slate-600 max-w-md">{ui.topicsDesc}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
                        {populatedGroups.map(({ group, categories }) => (
                          <div
                            key={group}
                            className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6"
                          >
                            <h3 className="text-base font-bold text-brand-navy mb-4 pb-2 border-b border-slate-100">
                              {getLocalizedCategoryGroup(group, lang)}
                            </h3>
                            <ul className="space-y-2">
                              {categories.map((cat) => {
                                const count = categoryCounts[cat.slug] ?? 0;
                                return (
                                  <li key={cat.slug}>
                                    <Link
                                      href={`/blog/category/${cat.slug}`}
                                      className="flex items-center justify-between gap-2 py-1.5 px-2 -mx-2 rounded-lg hover:bg-brand-teal-50 text-sm text-slate-700 hover:text-brand-navy font-medium transition"
                                    >
                                      <span className="truncate">
                                        {getLocalizedCategoryName(cat.slug, cat.name, lang)}
                                      </span>
                                      <span className="text-xs px-2 py-0.5 rounded-full font-semibold shrink-0 bg-brand-teal-100 text-brand-teal-800">
                                        {count}
                                      </span>
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </>
              )}

              {/* Bottom Conversion Banner */}
              <section className="mt-14">
                <BlogLeadCta
                  variant="banner"
                  heading={ui.bottomCtaHeading}
                  description={ui.bottomCtaDesc}
                  primaryLabel={ui.bottomCtaBtn}
                  onOpenConsultation={openConsultation}
                  lang={lang}
                />
              </section>
            </div>
          </>
        );
      }}
    </BlogPageShell>
  );
}
