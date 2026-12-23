"use client";

import React, { useState } from "react";
import { Share2, Check, Mail, Link2 } from "lucide-react";
import { trackBlogEvent } from "@/components/shared/AnalyticsScripts";
import { Language } from "@/lib/translations";
import { BLOG_UI_TRANSLATIONS } from "@/lib/blog/translations";

interface SocialShareBarProps {
  title: string;
  url: string;
  slug: string;
  lang?: Language;
}

export default function SocialShareBar({
  title,
  url,
  slug,
  lang = "en",
}: SocialShareBarProps) {
  const ui = BLOG_UI_TRANSLATIONS[lang];
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      trackBlogEvent("blog_share", { method: "copy_link", article_slug: slug });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
        <Share2 className="w-3.5 h-3.5 text-brand-teal" />
        {ui.shareLabel}
      </span>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackBlogEvent("blog_share", { method: "linkedin", article_slug: slug })}
        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-navy hover:text-white text-slate-700 text-xs font-semibold transition"
      >
        LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackBlogEvent("blog_share", { method: "x", article_slug: slug })}
        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-navy hover:text-white text-slate-700 text-xs font-semibold transition"
      >
        X / Twitter
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackBlogEvent("blog_share", { method: "facebook", article_slug: slug })}
        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-navy hover:text-white text-slate-700 text-xs font-semibold transition"
      >
        Facebook
      </a>
      <a
        href={`mailto:?subject=${encodedTitle}&body=${encodeURIComponent(`I thought this health insurance guide might be helpful:\n\n${title}\n${url}`)}`}
        onClick={() => trackBlogEvent("blog_share", { method: "email", article_slug: slug })}
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-navy hover:text-white text-slate-700 text-xs font-semibold transition"
      >
        <Mail className="w-3.5 h-3.5" />
        {ui.shareEmail}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-brand-teal hover:text-white text-slate-700 text-xs font-semibold transition cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" />
            {ui.shareCopied}
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" />
            {ui.shareCopy}
          </>
        )}
      </button>
    </div>
  );
}
