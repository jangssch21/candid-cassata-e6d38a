"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ShieldCheck,
  BookOpen,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  MapPin,
  FileText,
  ArrowLeft,
  Sparkles,
  History,
  Link2,
} from "lucide-react";
import BlogPageShell from "./BlogPageShell";
import ArticleCard, { formatPublishDate } from "./ArticleCard";
import SocialShareBar from "./SocialShareBar";
import BlogLeadCta from "./BlogLeadCta";
import { BlogArticle, BlogArticleSummary } from "@/lib/blog/types";
import { getSiteUrl, MANDATORY_DISCLAIMER } from "@/lib/blog/categories";
import {
  BLOG_UI_TRANSLATIONS,
  getLocalizedCategoryName,
} from "@/lib/blog/translations";

interface ArticleDetailClientProps {
  article: BlogArticle;
  relatedArticles: BlogArticleSummary[];
}

const CALLOUT_STYLES = {
  tip: {
    container: "bg-brand-teal-50 border-brand-teal-200 text-brand-teal-900",
    icon: Lightbulb,
    iconColor: "text-brand-teal-700",
  },
  important: {
    container: "bg-amber-50 border-amber-200 text-amber-950",
    icon: AlertTriangle,
    iconColor: "text-amber-700",
  },
  california: {
    container: "bg-blue-50 border-blue-200 text-brand-navy",
    icon: MapPin,
    iconColor: "text-brand-blue",
  },
  federal: {
    container: "bg-slate-100 border-slate-300 text-slate-900",
    icon: ShieldCheck,
    iconColor: "text-brand-navy",
  },
};

export default function ArticleDetailClient({
  article,
  relatedArticles,
}: ArticleDetailClientProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const canonicalUrl = `${getSiteUrl()}/blog/${article.slug}`;

  const midSectionIndex = Math.max(1, Math.floor(article.sections.length / 2) - 1);

  return (
    <BlogPageShell defaultService={article.cta?.serviceContext || "General Insurance Question"}>
      {({ openConsultation, lang }) => {
        const ui = BLOG_UI_TRANSLATIONS[lang];
        const ko = lang === "ko" ? article.translations?.ko : undefined;
        const displayTitle = ko?.title || article.title;
        const displayExcerpt = ko?.excerpt || article.excerpt;
        const displayIntroduction = ko?.introduction || article.introduction;
        const displaySections =
          ko?.sections && ko.sections.length > 0 ? ko.sections : article.sections;
        const displayFaqs = ko?.faqs && ko.faqs.length > 0 ? ko.faqs : article.faqs;
        const displayConclusion = ko?.conclusion || article.conclusion;
        const displayTags = ko?.tags && ko.tags.length > 0 ? ko.tags : article.tags;
        const displayDisclaimer = ko?.disclaimer || article.disclaimer || MANDATORY_DISCLAIMER;
        const displayCtaHeading =
          ko?.cta?.heading || (lang === "ko" ? ui.sidebarCtaHeading : article.cta.heading);
        const displayCtaDesc =
          ko?.cta?.description || (lang === "ko" ? ui.sidebarCtaDesc : article.cta.description);
        const displayCtaBtn =
          ko?.cta?.primaryLabel || (lang === "ko" ? ui.sidebarCtaBtn : article.cta.primaryLabel);
        const localizedCategoryName = getLocalizedCategoryName(
          article.category,
          article.categoryName,
          lang
        );
        const jurisdictionLabel =
          article.jurisdiction === "california"
            ? ui.jurisdictionCalifornia
            : article.jurisdiction === "federal"
            ? ui.jurisdictionFederal
            : ui.jurisdictionBoth;

        return (
        <>
          {/* Staging Notice Banner */}
          {article.status === "staging" && (
            <div className="bg-amber-400 text-slate-950 px-4 py-2.5 text-xs sm:text-sm font-bold text-center flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{ui.stagingBanner}</span>
            </div>
          )}

          {/* Header & Breadcrumbs */}
          <div className="bg-gradient-to-b from-brand-navy-50/70 to-white border-b border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-6"
              >
                <Link href="/" className="hover:text-brand-teal transition">
                  {ui.breadcrumbHome}
                </Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-brand-teal transition">
                  {ui.breadcrumbBlog}
                </Link>
                <span>/</span>
                <Link
                  href={`/blog/category/${article.category}`}
                  className="hover:text-brand-teal transition"
                >
                  {localizedCategoryName}
                </Link>
                <span>/</span>
                <span className="text-slate-800 font-semibold truncate max-w-xs sm:max-w-md">
                  {displayTitle}
                </span>
              </nav>

              <div className="max-w-4xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Link
                    href={`/blog/category/${article.category}`}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-brand-teal text-white text-xs font-bold hover:bg-brand-teal-700 transition"
                  >
                    {localizedCategoryName}
                  </Link>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-brand-navy-100 text-brand-navy text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-brand-navy-600" />
                    {jurisdictionLabel}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                    {ui.planYear} {article.applicableYear}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-brand-navy tracking-tight leading-tight">
                  {displayTitle}
                </h1>

                <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
                  {displayExcerpt}
                </p>

                {/* Meta Row */}
                <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
                    <div>
                      <span className="font-bold text-brand-navy block">
                        {article.author.name}
                      </span>
                      <span className="text-xs text-slate-500">{article.author.role}</span>
                    </div>
                    <span className="hidden sm:inline text-slate-300">|</span>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-brand-teal" />
                        {ui.publishedLabel}{" "}
                        <time dateTime={article.publishedAt} className="font-semibold text-slate-800">
                          {formatPublishDate(article.publishedAt, lang)}
                        </time>
                      </span>
                      {article.updatedAt && article.updatedAt !== article.publishedAt && (
                        <span className="inline-flex items-center gap-1">
                          • {ui.updatedLabel}{" "}
                          <time dateTime={article.updatedAt} className="font-semibold text-slate-800">
                            {formatPublishDate(article.updatedAt, lang)}
                          </time>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        • <Clock className="w-3.5 h-3.5 text-brand-teal" />
                        {article.readingTimeMinutes} {ui.minRead} ({article.wordCount.toLocaleString()} {ui.wordsLabel})
                      </span>
                    </div>
                  </div>

                  <SocialShareBar
                    title={displayTitle}
                    url={canonicalUrl}
                    slug={article.slug}
                    lang={lang}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Main Article Body + Sticky Sidebar */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Main Column */}
              <article className="lg:col-span-8 min-w-0">
                {lang === "ko" && !ko && ui.englishArticleNoticeBody && (
                  <div className="mb-6 p-4 rounded-xl bg-brand-teal-50 border border-brand-teal-200 text-brand-navy text-sm flex items-start gap-3">
                    <Info className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold">{ui.englishArticleNoticeTitle}</strong>
                      <p className="text-xs sm:text-sm mt-0.5 text-slate-700 leading-relaxed">
                        {ui.englishArticleNoticeBody}
                      </p>
                    </div>
                  </div>
                )}

                {/* Featured Image */}
                <figure className="mb-8 rounded-2xl overflow-hidden border border-slate-200 shadow-soft bg-brand-navy-900">
                  <img
                    src={article.featuredImage.url}
                    alt={article.featuredImage.alt}
                    width={article.featuredImage.width}
                    height={article.featuredImage.height}
                    className="w-full h-auto object-cover"
                  />
                  {article.featuredImage.caption && (
                    <figcaption className="px-4 py-2.5 bg-slate-50 text-xs text-slate-600 border-t border-slate-200">
                      {article.featuredImage.caption}
                    </figcaption>
                  )}
                </figure>

                {/* Mobile Table of Contents */}
                <div className="lg:hidden mb-8 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center gap-2 font-bold text-sm text-brand-navy mb-3">
                    <BookOpen className="w-4 h-4 text-brand-teal" />
                    {ui.inThisGuide}
                  </div>
                  <ul className="space-y-1.5 text-sm">
                    {displaySections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-slate-700 hover:text-brand-teal transition"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                    {displayFaqs.length > 0 && (
                      <li>
                        <a href="#faqs" className="text-slate-700 hover:text-brand-teal transition">
                          {ui.faqsHeading}
                        </a>
                      </li>
                    )}
                    <li>
                      <a href="#sources" className="text-slate-700 hover:text-brand-teal transition">
                        {ui.sourcesHeading}
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Human Review Flag Banner (if flagged) */}
                {article.qualityAudit?.requiresHumanReview && (
                  <div className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-sm flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold">{ui.editorialNoticeTitle}</strong>
                      <p className="text-xs sm:text-sm mt-0.5">
                        {ui.editorialNoticeBody}
                      </p>
                    </div>
                  </div>
                )}

                {/* Introduction */}
                <div className="prose-like space-y-5 text-slate-700 text-base sm:text-[1.0625rem] leading-8">
                  {displayIntroduction.split("\n\n").map((paragraph, idx) => (
                    <p key={idx} className="text-slate-700">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Article Sections */}
                <div className="mt-10 space-y-12">
                  {displaySections.map((section, sectionIdx) => (
                    <React.Fragment key={section.id}>
                      <section id={section.id} className="scroll-mt-28">
                        <h2 className="text-2xl sm:text-[1.75rem] font-extrabold text-brand-navy tracking-tight mb-4 leading-snug">
                          {section.heading}
                        </h2>

                        <div className="space-y-4 text-slate-700 text-base sm:text-[1.05rem] leading-8">
                          {section.body.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                          ))}
                        </div>

                        {section.bullets && section.bullets.length > 0 && (
                          <ul className="mt-5 space-y-2.5 bg-slate-50/80 rounded-xl p-5 border border-slate-200/80">
                            {section.bullets.map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed"
                              >
                                <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-1" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.subsections && section.subsections.length > 0 && (
                          <div className="mt-6 space-y-6">
                            {section.subsections.map((sub) => (
                              <div key={sub.id} id={sub.id} className="scroll-mt-28">
                                <h3 className="text-lg sm:text-xl font-bold text-brand-navy mb-2.5">
                                  {sub.heading}
                                </h3>
                                <div className="space-y-3 text-slate-700 text-base leading-7">
                                  {sub.body.map((p, idx) => (
                                    <p key={idx}>{p}</p>
                                  ))}
                                </div>
                                {sub.bullets && sub.bullets.length > 0 && (
                                  <ul className="mt-3 space-y-2 pl-1">
                                    {sub.bullets.map((b, idx) => (
                                      <li
                                        key={idx}
                                        className="flex items-start gap-2 text-sm sm:text-base text-slate-700"
                                      >
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-2.5 shrink-0" />
                                        <span>{b}</span>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {section.practicalExample && (
                          <div className="mt-6 rounded-2xl bg-brand-navy-50/70 border border-brand-navy-200/70 p-6">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy-700 mb-2">
                              <FileText className="w-4 h-4 text-brand-teal" />
                              {ui.practicalExampleLabel}
                            </div>
                            <h4 className="text-base sm:text-lg font-extrabold text-brand-navy mb-2">
                              {section.practicalExample.title}
                            </h4>
                            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                              {section.practicalExample.scenario}
                            </p>
                            <div className="mt-3 pt-3 border-t border-brand-navy-200/60 text-sm text-brand-navy font-semibold">
                              {ui.keyTakeawayLabel} {section.practicalExample.takeaway}
                            </div>
                          </div>
                        )}

                        {section.callout && (() => {
                          const style = CALLOUT_STYLES[section.callout.type] || CALLOUT_STYLES.tip;
                          const Icon = style.icon;
                          return (
                            <div
                              className={`mt-6 rounded-xl border p-5 flex items-start gap-3 ${style.container}`}
                            >
                              <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${style.iconColor}`} />
                              <div>
                                <div className="font-bold text-sm mb-1">
                                  {section.callout.title}
                                </div>
                                <p className="text-sm leading-relaxed opacity-90">
                                  {section.callout.text}
                                </p>
                              </div>
                            </div>
                          );
                        })()}
                      </section>

                      {/* Mid-Article Contextual CTA */}
                      {sectionIdx === midSectionIndex && (
                        <div className="my-10">
                          <BlogLeadCta
                            variant="inline"
                            heading={displayCtaHeading}
                            description={displayCtaDesc}
                            primaryLabel={displayCtaBtn}
                            serviceContext={article.cta.serviceContext}
                            onOpenConsultation={openConsultation}
                            articleSlug={article.slug}
                            lang={lang}
                          />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Frequently Asked Questions */}
                {displayFaqs && displayFaqs.length > 0 && (
                  <section id="faqs" className="mt-14 pt-10 border-t border-slate-200 scroll-mt-28">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                      {ui.faqsEyebrow}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy mt-1 mb-6">
                      {ui.faqsHeading}
                    </h2>
                    <div className="space-y-3">
                      {displayFaqs.map((faq, idx) => {
                        const isOpen = openFaqIndex === idx;
                        return (
                          <div
                            key={idx}
                            className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm"
                          >
                            <button
                              type="button"
                              onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                              aria-expanded={isOpen}
                              className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition cursor-pointer"
                            >
                              <span className="font-bold text-brand-navy text-sm sm:text-base">
                                {faq.question}
                              </span>
                              {isOpen ? (
                                <ChevronUp className="w-5 h-5 text-brand-teal shrink-0" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                              )}
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100">
                                {faq.answer}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Conclusion */}
                <section id="conclusion" className="mt-12 pt-10 border-t border-slate-200">
                  <h2 className="text-2xl font-extrabold text-brand-navy mb-4">
                    {ui.conclusionHeading}
                  </h2>
                  <div className="space-y-4 text-slate-700 text-base leading-8">
                    {displayConclusion.split("\n\n").map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>

                {/* Contextual Internal Links */}
                {article.internalLinks && article.internalLinks.length > 0 && (
                  <section className="mt-10 rounded-2xl bg-slate-50 border border-slate-200 p-6">
                    <h3 className="text-base font-extrabold text-brand-navy flex items-center gap-2 mb-4">
                      <Link2 className="w-4 h-4 text-brand-teal" />
                      {ui.relatedResourcesHeading}
                    </h3>
                    <ul className="space-y-3">
                      {article.internalLinks.map((link, idx) => (
                        <li key={idx} className="text-sm">
                          <Link
                            href={link.href}
                            className="font-bold text-brand-teal hover:text-brand-teal-700 underline underline-offset-2"
                          >
                            {link.anchorText}
                          </Link>
                          <span className="text-slate-600"> — {link.context}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Authoritative Sources */}
                {article.sources && article.sources.length > 0 && (
                  <section
                    id="sources"
                    className="mt-10 rounded-2xl bg-white border border-slate-200 p-6 scroll-mt-28"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck className="w-5 h-5 text-emerald-600" />
                      <h3 className="text-base font-extrabold text-brand-navy">
                        {ui.authoritativeSourcesHeading}
                      </h3>
                    </div>
                    <ol className="space-y-3 text-sm">
                      {article.sources.map((source, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-slate-700">
                          <span className="text-xs font-bold text-slate-400 mt-0.5">
                            [{idx + 1}]
                          </span>
                          <div>
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-brand-navy hover:text-brand-teal inline-flex items-center gap-1 underline underline-offset-2"
                            >
                              {source.title}
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            </a>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {source.publisher} • {ui.verifiedLabel} {formatPublishDate(source.verifiedAt, lang)}
                              {source.note ? ` • ${source.note}` : ""}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {/* Mandatory Required Educational Disclaimer */}
                <section
                  aria-label="Educational Disclaimer"
                  className="mt-10 rounded-2xl bg-slate-100 border border-slate-300 p-6 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <div className="flex items-center gap-2 font-bold text-brand-navy mb-2">
                    <Info className="w-4 h-4 text-brand-navy" />
                    {ui.disclaimerHeading}
                  </div>
                  <p>{displayDisclaimer}</p>
                </section>

                {/* Author Bio & Editorial Standards Card */}
                <section className="mt-8 rounded-2xl bg-white border border-slate-200 p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-navy text-white font-extrabold flex items-center justify-center shrink-0 text-sm">
                      UP1
                    </div>
                    <div>
                      <div className="font-extrabold text-brand-navy text-base">
                        {article.author.name}
                      </div>
                      <div className="text-xs font-semibold text-brand-teal-700 mt-0.5">
                        {article.author.role}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                        {article.author.bio}
                      </p>
                      <p className="text-xs text-slate-500 mt-2">
                        {article.author.editorialStandardsNote}
                      </p>
                    </div>
                  </div>
                </section>

                {/* Revision History */}
                {article.revisionHistory && article.revisionHistory.length > 0 && (
                  <section className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600">
                    <div className="font-bold text-slate-800 flex items-center gap-1.5 mb-2">
                      <History className="w-3.5 h-3.5 text-brand-teal" />
                      {ui.revisionLogHeading}
                    </div>
                    <ul className="space-y-1">
                      {article.revisionHistory.map((rev, idx) => (
                        <li key={idx}>
                          <span className="font-semibold text-slate-800">
                            {formatPublishDate(rev.date, lang)}
                          </span>
                          : {rev.summary} ({rev.verifiedBy})
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {/* Bottom Share & Back Navigation */}
                <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-teal transition"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {ui.backToBlog}
                  </Link>
                  <SocialShareBar
                    title={displayTitle}
                    url={canonicalUrl}
                    slug={article.slug}
                    lang={lang}
                  />
                </div>
              </article>

              {/* Sticky Right Sidebar */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="lg:sticky lg:top-28 space-y-6">
                  {/* Table of Contents */}
                  <div className="hidden lg:block bg-white rounded-2xl border border-slate-200/80 shadow-soft p-6">
                    <div className="flex items-center gap-2 font-extrabold text-sm text-brand-navy mb-4 pb-2 border-b border-slate-100">
                      <BookOpen className="w-4 h-4 text-brand-teal" />
                      {ui.tableOfContents}
                    </div>
                    <nav aria-label="Table of contents">
                      <ul className="space-y-2 text-sm">
                        {displaySections.map((section) => (
                          <li key={section.id}>
                            <a
                              href={`#${section.id}`}
                              className="text-slate-600 hover:text-brand-teal font-medium transition block py-0.5"
                            >
                              {section.heading}
                            </a>
                          </li>
                        ))}
                        {displayFaqs.length > 0 && (
                          <li>
                            <a
                              href="#faqs"
                              className="text-slate-600 hover:text-brand-teal font-medium transition block py-0.5"
                            >
                              {ui.faqsHeading}
                            </a>
                          </li>
                        )}
                        <li>
                          <a
                            href="#sources"
                            className="text-slate-600 hover:text-brand-teal font-medium transition block py-0.5"
                          >
                            {ui.sourcesSidebarLabel}
                          </a>
                        </li>
                      </ul>
                    </nav>
                  </div>

                  {/* Sidebar Lead CTA */}
                  <BlogLeadCta
                    variant="sidebar"
                    heading={displayCtaHeading}
                    description={displayCtaDesc}
                    primaryLabel={displayCtaBtn}
                    serviceContext={article.cta.serviceContext}
                    onOpenConsultation={openConsultation}
                    articleSlug={article.slug}
                    lang={lang}
                  />

                  {/* Keywords / Tags */}
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-soft p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      {ui.topicsCovered}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {displayTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <section className="mt-16 pt-12 border-t border-slate-200">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                      {ui.continueReading}
                    </span>
                    <h2 className="text-2xl font-extrabold text-brand-navy mt-1">
                      {ui.relatedGuidesHeading}
                    </h2>
                  </div>
                  <Link
                    href="/blog"
                    className="text-sm font-bold text-brand-teal hover:text-brand-teal-700"
                  >
                    {ui.viewAllArticles}
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedArticles.map((related) => (
                    <ArticleCard key={related.slug} article={related} lang={lang} />
                  ))}
                </div>
              </section>
            )}

            {/* Bottom Banner CTA */}
            <section className="mt-14">
              <BlogLeadCta
                variant="banner"
                heading={ui.articleBottomCtaHeading}
                description={ui.articleBottomCtaDesc}
                primaryLabel={ui.articleBottomCtaBtn}
                serviceContext={article.cta.serviceContext}
                onOpenConsultation={openConsultation}
                articleSlug={article.slug}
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
