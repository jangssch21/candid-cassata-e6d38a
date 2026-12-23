"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import BlogPageShell from "./BlogPageShell";
import ArticleCard from "./ArticleCard";
import BlogLeadCta from "./BlogLeadCta";
import { BlogArticleSummary, BlogCategory } from "@/lib/blog/types";
import {
  BLOG_UI_TRANSLATIONS,
  getLocalizedCategoryGroup,
  getLocalizedCategoryName,
} from "@/lib/blog/translations";

interface CategoryPageClientProps {
  category: BlogCategory;
  articles: BlogArticleSummary[];
  siblingCategories: BlogCategory[];
}

export default function CategoryPageClient({
  category,
  articles,
  siblingCategories,
}: CategoryPageClientProps) {
  return (
    <BlogPageShell defaultService={category.primaryServiceContext}>
      {({ openConsultation, lang }) => {
        const ui = BLOG_UI_TRANSLATIONS[lang];
        const localizedCatName = getLocalizedCategoryName(category.slug, category.name, lang);
        const localizedGroup = getLocalizedCategoryGroup(category.group, lang);

        return (
        <>
          <section className="bg-gradient-to-br from-brand-navy-950 via-brand-navy to-brand-navy-800 text-white py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-5 flex items-center gap-2">
                <Link href="/" className="hover:text-brand-teal-300 transition">
                  {ui.breadcrumbHome}
                </Link>
                <span className="text-slate-500">/</span>
                <Link href="/blog" className="hover:text-brand-teal-300 transition">
                  {ui.breadcrumbBlog}
                </Link>
                <span className="text-slate-500">/</span>
                <span className="text-white font-semibold">{localizedCatName}</span>
              </nav>

              <span className="inline-block px-3 py-1 rounded-full bg-brand-teal/20 text-brand-teal-300 border border-brand-teal/30 text-xs font-bold mb-3">
                {localizedGroup}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {localizedCatName}
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
                {category.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={category.relatedServiceHref}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-bold text-sm transition"
                >
                  {lang === "ko" ? ui.bookFreeConsultation : category.relatedServiceLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {ui.allCategories}
                </Link>
              </div>
            </div>
          </section>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {articles.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center max-w-2xl mx-auto shadow-soft">
                <BookOpen className="w-10 h-10 text-brand-teal mx-auto mb-3" />
                <h2 className="text-xl font-extrabold text-brand-navy">
                  {ui.upcomingCategoryPrefix} {localizedCatName}
                </h2>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  {ui.upcomingCategoryDesc}
                </p>
                <button
                  type="button"
                  onClick={() => openConsultation(category.primaryServiceContext)}
                  className="mt-5 px-6 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-bold text-sm transition cursor-pointer"
                >
                  {ui.speakWithAdvisor}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} lang={lang} />
                ))}
              </div>
            )}

            {/* Sibling Topics */}
            {siblingCategories.length > 0 && (
              <section className="mt-14 pt-10 border-t border-slate-200">
                <h2 className="text-lg font-extrabold text-brand-navy mb-4">
                  {ui.moreTopicsIn} {localizedGroup}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {siblingCategories.map((sib) => (
                    <Link
                      key={sib.slug}
                      href={`/blog/category/${sib.slug}`}
                      className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-brand-teal hover:text-brand-teal text-sm font-semibold text-slate-700 transition"
                    >
                      {getLocalizedCategoryName(sib.slug, sib.name, lang)}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-14">
              <BlogLeadCta
                variant="banner"
                heading={`${ui.categoryCtaHeadingPrefix ? `${ui.categoryCtaHeadingPrefix} ` : ""}${localizedCatName}${ui.categoryCtaHeadingSuffix}`}
                description={ui.categoryCtaDesc}
                primaryLabel={ui.bookFreeConsultation}
                serviceContext={category.primaryServiceContext}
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
