"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Phone, ShieldCheck, ArrowRight, Lock } from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { trackBlogEvent } from "@/components/shared/AnalyticsScripts";

interface BlogLeadCtaProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  serviceContext?: string;
  onOpenConsultation: (service?: string) => void;
  variant?: "inline" | "banner" | "sidebar";
  articleSlug?: string;
}

export default function BlogLeadCta({
  heading = "Get Help Understanding Your Health Insurance Options",
  description = "Speak with a licensed California health insurance professional at Ultra Pro One Insurance Solutions. We compare Medicare, Covered California, and Small Business plans at $0 advisory cost.",
  primaryLabel = "Speak With a Licensed Advisor",
  serviceContext = "General Insurance Question",
  onOpenConsultation,
  variant = "inline",
  articleSlug,
}: BlogLeadCtaProps) {
  const handleCtaClick = () => {
    trackBlogEvent("blog_lead_cta_click", {
      variant,
      service_context: serviceContext,
      article_slug: articleSlug || "blog-index",
    });
    onOpenConsultation(serviceContext);
  };

  if (variant === "sidebar") {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-brand-navy via-brand-navy-800 to-slate-900 text-white p-6 shadow-card border border-brand-navy-700">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-teal/20 text-brand-teal-300 border border-brand-teal/30 text-[11px] font-bold uppercase tracking-wider mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          $0 Cost Licensed Guidance
        </div>
        <h3 className="text-lg font-extrabold leading-snug mb-2">{heading}</h3>
        <p className="text-xs text-slate-300 leading-relaxed mb-5">{description}</p>
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={handleCtaClick}
            className="w-full py-3 px-4 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-bold text-sm shadow-sm transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            {primaryLabel}
          </button>
          <a
            href={`tel:${AGENCY_CONFIG.rawPhone}`}
            className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs border border-white/15 transition flex items-center justify-center gap-2"
          >
            <Phone className="w-3.5 h-3.5 text-brand-teal-300" />
            Call {AGENCY_CONFIG.phone}
          </a>
        </div>
        <p className="mt-4 pt-3 border-t border-white/10 text-[11px] text-slate-400 flex items-start gap-1.5 leading-relaxed">
          <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-brand-teal-400" />
          <span>
            Inquiries are routed directly to licensed California insurance brokers ({AGENCY_CONFIG.licenseNumber}). Your contact information is kept confidential and never sold.
          </span>
        </p>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border overflow-hidden ${
        variant === "banner"
          ? "bg-gradient-to-r from-brand-navy via-brand-navy-800 to-slate-900 text-white border-brand-navy-700 p-8 sm:p-10 shadow-elevated"
          : "bg-gradient-to-r from-brand-navy-50 via-white to-brand-teal-50 border-brand-teal-200/80 p-6 sm:p-8 shadow-soft"
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-2 ${
              variant === "banner" ? "text-brand-teal-300" : "text-brand-teal-700"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Licensed Independent Guidance • {AGENCY_CONFIG.licenseNumber}
          </div>
          <h3
            className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
              variant === "banner" ? "text-white" : "text-brand-navy"
            }`}
          >
            {heading}
          </h3>
          <p
            className={`text-sm sm:text-base mt-2 leading-relaxed ${
              variant === "banner" ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {description}
          </p>
          <p
            className={`text-xs mt-3 flex items-center gap-1.5 ${
              variant === "banner" ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <Lock className="w-3.5 h-3.5 shrink-0" />
            Private, obligation-free consultation routed to authorized licensed professionals.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            {primaryLabel}
          </button>
          <Link
            href="/#quote-wizard"
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition flex items-center justify-center gap-1.5 ${
              variant === "banner"
                ? "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                : "bg-white hover:bg-slate-50 text-brand-navy border border-slate-300"
            }`}
          >
            Request a Health Insurance Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
