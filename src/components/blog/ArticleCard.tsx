import React from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { BlogArticleSummary } from "@/lib/blog/types";

interface ArticleCardProps {
  article: BlogArticleSummary;
  featured?: boolean;
}

export function formatPublishDate(isoDate: string): string {
  try {
    return new Date(isoDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "America/Los_Angeles",
    });
  } catch {
    return isoDate.slice(0, 10);
  }
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  return (
    <article
      className={`group bg-white rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-all duration-200 overflow-hidden flex flex-col ${
        featured ? "lg:flex-row" : ""
      }`}
    >
      <Link
        href={`/blog/${article.slug}`}
        className={`relative block overflow-hidden bg-brand-navy-900 shrink-0 ${
          featured ? "lg:w-5/12 aspect-[16/10] lg:aspect-auto" : "aspect-[16/9] w-full"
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
            {article.categoryName}
          </span>
          {article.status === "staging" && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold shadow-sm">
              <Sparkles className="w-3 h-3" />
              Staging Preview
            </span>
          )}
        </div>
      </Link>

      <div className={`p-6 flex flex-col flex-grow ${featured ? "lg:p-8 justify-center" : ""}`}>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-brand-teal" />
            <time dateTime={article.publishedAt}>{formatPublishDate(article.publishedAt)}</time>
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-brand-teal" />
            {article.readingTimeMinutes} min read
          </span>
          {article.qualityScore >= 90 && (
            <>
              <span>•</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Fact-Checked
              </span>
            </>
          )}
        </div>

        <h3
          className={`font-extrabold text-brand-navy group-hover:text-brand-teal transition-colors leading-snug ${
            featured ? "text-2xl sm:text-3xl mb-3" : "text-lg sm:text-xl mb-2.5"
          }`}
        >
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-5 line-clamp-3 flex-grow">
          {article.excerpt}
        </p>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500 truncate">
            By <span className="font-semibold text-slate-700">{article.authorName}</span>
          </div>
          <Link
            href={`/blog/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-teal hover:text-brand-teal-700 shrink-0"
          >
            Read Guide
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
