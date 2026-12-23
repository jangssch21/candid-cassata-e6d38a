"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  TrendingUp,
  Clock,
  FolderOpen,
  ShieldCheck,
  X,
  ArrowRight,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import BlogPageShell from "./BlogPageShell";
import ArticleCard, { formatPublishDate } from "./ArticleCard";
import BlogLeadCta from "./BlogLeadCta";
import { BLOG_CATEGORIES } from "@/lib/blog/categories";
import { BlogArticleSummary, CategoryGroup } from "@/lib/blog/types";
import { trackBlogEvent } from "@/components/shared/AnalyticsScripts";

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
        article.categoryName,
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

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedGroup("ALL");
    setSelectedCategory("ALL");
    setVisibleCount(10);
  };

  return (
    <BlogPageShell defaultService="General Insurance Question">
      {({ openConsultation }) => (
        <>
          {/* Hero Header */}
          <section className="bg-gradient-to-br from-brand-navy-950 via-brand-navy to-brand-navy-800 text-white py-14 sm:py-20 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(circle_at_top_right,_#14B8A6_0%,_transparent_55%)]" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-6 flex items-center gap-2">
                <Link href="/" className="hover:text-brand-teal-300 transition">
                  Home
                </Link>
                <span className="text-slate-500">/</span>
                <span className="text-white font-semibold">Medical Insurance Resource Center</span>
              </nav>

              <div className="max-w-3xl">
                <div className="inline-flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal/20 text-brand-teal-300 border border-brand-teal/30 text-xs font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Fact-Checked Against CMS, Medicare.gov & HealthCare.gov
                  </span>
                  {isStagingPreview && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      Staging Preview Active
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                  Medical Insurance{" "}
                  <span className="text-brand-teal-400">Resource Center</span>
                </h1>
                <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                  Clear, source-verified guides on Medicare, Affordable Care Act Marketplace plans, Covered California subsidies, deductibles, claims, and small business group benefits—written for consumers, updated every weekday.
                </p>

                {/* Live Search Bar */}
                <div className="mt-8 relative max-w-2xl">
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
                    placeholder="Search Medicare Part D, deductibles, COBRA, Covered California, EOB..."
                    aria-label="Search medical insurance articles"
                    className="w-full pl-12 pr-12 py-4 rounded-xl bg-white text-slate-900 placeholder:text-slate-400 shadow-elevated border border-white/20 focus:outline-none focus:ring-2 focus:ring-brand-teal text-sm sm:text-base"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Quick Topic Group Filter Pills */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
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
                    All Topics ({articles.length})
                  </button>
                  {CATEGORY_GROUPS.map((group) => (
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
                      {group}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Main Content Area */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            {articles.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-2xl mx-auto shadow-soft">
                <BookOpen className="w-12 h-12 text-brand-teal mx-auto mb-4" />
                <h2 className="text-2xl font-extrabold text-brand-navy">
                  Daily Medical Insurance Guides Launching Soon
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                  Our automated weekday publishing schedule (Monday through Friday at 6:00 AM PT) delivers a new fact-checked health insurance guide every weekday. Have an urgent question about Medicare, Covered California, or Group Health?
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => openConsultation("General Insurance Question")}
                    className="px-6 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-bold text-sm shadow-sm transition cursor-pointer"
                  >
                    Book Free 1-on-1 Consultation
                  </button>
                  <Link
                    href="/contact"
                    className="px-6 py-3 rounded-xl border border-slate-300 text-brand-navy font-semibold text-sm hover:bg-slate-50 transition"
                  >
                    Contact Our Agency
                  </Link>
                </div>
              </div>
            ) : (
              <>
                {/* Featured Articles Section (shown when not actively filtering) */}
                {!isFiltering && leadFeatured && (
                  <section className="mb-14">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                          Editorially Verified Highlights
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-1">
                          Featured Guides
                        </h2>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <ArticleCard article={leadFeatured} featured />
                      {secondaryFeatured.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {secondaryFeatured.map((article) => (
                            <ArticleCard key={article.slug} article={article} />
                          ))}
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {/* Two-Column Main Feed + Sidebar */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  {/* Left: Recently Published / Filtered Articles */}
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-brand-teal" />
                        <h2 className="text-2xl font-extrabold text-brand-navy">
                          {isFiltering
                            ? `Matching Articles (${filteredArticles.length})`
                            : "Recently Published Articles"}
                        </h2>
                      </div>
                      {isFiltering && (
                        <button
                          type="button"
                          onClick={handleClearFilters}
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-teal hover:text-brand-teal-700 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          Reset Filters
                        </button>
                      )}
                    </div>

                    {displayedArticles.length === 0 ? (
                      <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
                        <SlidersHorizontal className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-brand-navy">
                          No articles match your current filter
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">
                          Try a broader search term or browse all 34 medical insurance categories below.
                        </p>
                        <button
                          type="button"
                          onClick={handleClearFilters}
                          className="mt-4 px-5 py-2.5 rounded-xl bg-brand-teal text-white text-sm font-bold hover:bg-brand-teal-700 transition cursor-pointer"
                        >
                          Show All Articles
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {displayedArticles.map((article) => (
                            <ArticleCard key={article.slug} article={article} />
                          ))}
                        </div>

                        {filteredArticles.length > visibleCount && (
                          <div className="mt-8 text-center">
                            <button
                              type="button"
                              onClick={() => setVisibleCount((c) => c + 10)}
                              className="px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-brand-teal hover:text-brand-teal text-brand-navy font-bold text-sm shadow-sm transition cursor-pointer"
                            >
                              Load More Articles ({filteredArticles.length - visibleCount} remaining)
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Right Sidebar: Popular Articles, CTA, Quick Category Jump */}
                  <aside className="lg:col-span-4 space-y-8">
                    {/* Popular Articles */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6">
                      <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
                        <TrendingUp className="w-5 h-5 text-brand-teal" />
                        <h3 className="text-lg font-extrabold text-brand-navy">
                          Popular Guides
                        </h3>
                      </div>
                      <ol className="space-y-4">
                        {popular.map((item, idx) => (
                          <li key={item.slug} className="flex items-start gap-3 group">
                            <span className="w-7 h-7 rounded-lg bg-brand-navy-50 text-brand-navy font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand-teal group-hover:text-white transition">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <Link
                                href={`/blog/${item.slug}`}
                                className="text-sm font-bold text-brand-navy group-hover:text-brand-teal transition leading-snug block"
                              >
                                {item.title}
                              </Link>
                              <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-2">
                                <span>{item.categoryName}</span>
                                <span>•</span>
                                <span>{formatPublishDate(item.publishedAt)}</span>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Lead Generation Sidebar CTA */}
                    <BlogLeadCta
                      variant="sidebar"
                      heading="Need Help Comparing Plans?"
                      description="Get unbiased, $0-cost guidance from a California-licensed independent insurance broker for Medicare, Covered California, or Small Group plans."
                      primaryLabel="Request Free Consultation"
                      onOpenConsultation={openConsultation}
                    />

                    {/* Explore Service Pillars */}
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6">
                      <h3 className="text-base font-extrabold text-brand-navy mb-4">
                        Explore Coverage Options
                      </h3>
                      <div className="space-y-2.5 text-sm">
                        <Link
                          href="/medicare"
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-teal-50 text-brand-navy font-semibold transition"
                        >
                          <span>Medicare Solutions (Age 65+)</span>
                          <ArrowRight className="w-4 h-4 text-brand-teal" />
                        </Link>
                        <Link
                          href="/covered-california"
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-teal-50 text-brand-navy font-semibold transition"
                        >
                          <span>Covered California & ACA</span>
                          <ArrowRight className="w-4 h-4 text-brand-teal" />
                        </Link>
                        <Link
                          href="/group-health"
                          className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-brand-teal-50 text-brand-navy font-semibold transition"
                        >
                          <span>Small Business Group Plans</span>
                          <ArrowRight className="w-4 h-4 text-brand-teal" />
                        </Link>
                      </div>
                    </div>
                  </aside>
                </div>
              </>
            )}

            {/* Complete 34-Topic Category Directory */}
            <section className="mt-16 pt-14 border-t border-slate-200" id="topics">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-teal">
                    <FolderOpen className="w-4 h-4" />
                    Comprehensive Health Insurance Library
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-1">
                    Browse All 34 Insurance Topics
                  </h2>
                </div>
                <p className="text-sm text-slate-600 max-w-md">
                  Our editorial pipeline rotates across all core medical insurance topics every weekday to cover federal rules, state guidelines, and real-world consumer questions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CATEGORY_GROUPS.map((group) => {
                  const groupCategories = BLOG_CATEGORIES.filter((c) => c.group === group);
                  return (
                    <div
                      key={group}
                      className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6"
                    >
                      <h3 className="text-base font-extrabold text-brand-navy mb-4 pb-2 border-b border-slate-100">
                        {group}
                      </h3>
                      <ul className="space-y-2">
                        {groupCategories.map((cat) => {
                          const count = categoryCounts[cat.slug] ?? 0;
                          return (
                            <li key={cat.slug}>
                              <Link
                                href={`/blog/category/${cat.slug}`}
                                className="flex items-center justify-between gap-2 py-1.5 px-2 -mx-2 rounded-lg hover:bg-brand-teal-50 text-sm text-slate-700 hover:text-brand-navy font-medium transition"
                              >
                                <span className="truncate">{cat.name}</span>
                                <span
                                  className={`text-xs px-2 py-0.5 rounded-full font-semibold shrink-0 ${
                                    count > 0
                                      ? "bg-brand-teal-100 text-brand-teal-800"
                                      : "bg-slate-100 text-slate-500"
                                  }`}
                                >
                                  {count}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Bottom Conversion Banner */}
            <section className="mt-16">
              <BlogLeadCta
                variant="banner"
                heading="Still Have Questions About Your Coverage?"
                description="Navigating Medicare enrollment windows, Covered California income subsidies, or employer group options does not have to be confusing. Speak with a licensed broker at Ultra Pro One Insurance Solutions for personalized, zero-fee guidance."
                primaryLabel="Speak With a Licensed Insurance Professional"
                onOpenConsultation={openConsultation}
              />
            </section>
          </div>
        </>
      )}
    </BlogPageShell>
  );
}
