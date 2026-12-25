import React from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { BlogArticleSummary } from "@/lib/blog/types";
import { Language } from "@/lib/translations";
import {
  BLOG_UI_TRANSLATIONS,
  getLocalizedCategoryName,
} from "@/lib/blog/translations";

interface ArticleCardProps {
  article: BlogArticleSummary;
  featured?: boolean;
  lang?: Language;
}

export function formatPublishDate(isoDate: string, lang: Language = "en"): string {
  try {
    return new Date(isoDate).toLocaleDateString(lang === "ko" ? "ko-KR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "America/Los_Angeles",
    });
  } catch {
    return isoDate.slice(0, 10);
  }
}

export default function ArticleCard({
  article,
  featured = false,
  lang = "en",
}: ArticleCardProps) {
  const ui = BLOG_UI_TRANSLATIONS[lang];
  const localizedCategoryName = getLocalizedCategoryName(
    article.category,
    article.categoryName,
    lang
  );
  const displayTitle = lang === "ko" && article.ko?.title ? article.ko.title : article.title;
  const displayExcerpt = lang === "ko" && article.ko?.excerpt ? article.ko.excerpt : article.excerpt;
  return (
    <article
      className={`group bg-white rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-all duration-200 overflow-hidden flex flex-col ${
        featured ? "lg:flex-row" : ""
      }`}
    >
      <Link
        href={`/blog/${article.slug}`}
        className={`relative block overflow-hidden bg-brand-navy-900 shrink-0 aspect-[16/9] ${
          featured ? "w-full lg:w-[calc(50%-13px)]" : "w-full"
        }`}
      >
        <img
          src={article.featuredImage.url}
          alt={article.featuredImage.alt}
          width={article.featuredImage.width}
          height={article.featuredImage.height}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-brand-navy/90 backdrop-blur-sm text-white text-xs font-semibold shadow-sm">
            {localizedCategoryName}
          </span>
          {article.status === "staging" && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold shadow-sm">
              <Sparkles className="w-3 h-3" />
              {ui.stagingBadge}
            </span>
          )}
        </div>
      </Link>

      <div
        className={`flex flex-col flex-grow min-w-0 ${
          featured ? "p-6 lg:p-5 xl:p-7" : "p-6"
        }`}
      >
        <div
          className={`flex flex-wrap items-center gap-3 text-xs text-slate-500 ${
            featured ? "mb-2 xl:mb-3" : "mb-3"
          }`}
        >
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-brand-teal" />
            <time dateTime={article.publishedAt}>
              {formatPublishDate(article.publishedAt, lang)}
            </time>
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brand-teal" />
            {article.readingTimeMinutes} {ui.minRead}
          </span>
          {article.qualityScore >= 90 && (
            <>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                {ui.factChecked}
              </span>
            </>
          )}
        </div>

        <h3
          className={`font-extrabold text-brand-navy group-hover:text-brand-teal transition-colors leading-snug ${
            featured
              ? "text-2xl lg:text-xl xl:text-[1.625rem] mb-2 xl:mb-2.5 line-clamp-3"
              : "text-lg sm:text-xl mb-2.5"
          }`}
        >
          <Link href={`/blog/${article.slug}`}>{displayTitle}</Link>
        </h3>

        <p
          className={`text-slate-600 text-sm leading-relaxed flex-grow ${
            featured
              ? "mb-4 lg:mb-3 xl:mb-4 line-clamp-3 lg:line-clamp-2 xl:line-clamp-3"
              : "mb-5 line-clamp-3"
          }`}
        >
          {displayExcerpt}
        </p>

        <div
          className={`border-t border-slate-100 flex items-center justify-between gap-3 ${
            featured ? "pt-3 xl:pt-4" : "pt-4"
          }`}
        >
          <div className="text-xs text-slate-500 truncate">
            {ui.byPrefix} <span className="font-semibold text-slate-700">{article.authorName}</span>
          </div>
          <Link
            href={`/blog/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-teal hover:text-brand-teal-700 shrink-0"
          >
            {ui.readGuide}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
