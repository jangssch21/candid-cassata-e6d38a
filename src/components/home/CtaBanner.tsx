"use client";

import React from "react";
import { Phone, Calendar, ShieldCheck, Clock } from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { Language, TRANSLATIONS } from "@/lib/translations";

interface CtaBannerProps {
  onOpenConsultation: () => void;
  lang?: Language;
}

export default function CtaBanner({ onOpenConsultation, lang = "en" }: CtaBannerProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section className="py-20 bg-gradient-to-r from-brand-navy via-slate-900 to-brand-navy-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.15),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/20 text-brand-teal-300 border border-brand-teal/30 text-xs font-semibold mb-6">
          <ShieldCheck className="w-4 h-4 text-brand-teal-400" />
          {t.ctaTag}
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight max-w-3xl mx-auto leading-tight">
          {t.ctaTitle}
        </h2>

        <p className="text-slate-200 text-base sm:text-[1.0625rem] max-w-2xl mx-auto mt-4 mb-10 leading-relaxed">
          {t.ctaDesc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-bold text-base shadow-xl hover:shadow-brand-teal/20 transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
          >
            <Calendar className="w-5 h-5 shrink-0" />
            <span>{t.ctaBookBtn}</span>
          </button>

          <a
            href={`tel:${AGENCY_CONFIG.rawPhone}`}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-base border border-white/20 transition-all flex items-center justify-center gap-2.5 whitespace-nowrap"
          >
            <Phone className="w-5 h-5 text-brand-teal-400 shrink-0" />
            <span className="whitespace-nowrap">{AGENCY_CONFIG.phone}</span>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-brand-teal-400" />
            {t.officeHours}
          </span>
          <span>•</span>
          <span>{lang === "ko" ? "부담 없는 무료 상담" : "No Obligation Consultation"}</span>
          <span>•</span>
          <span>{lang === "ko" ? "캘리포니아 전 카운티 서비스" : "Licensed in All 58 California Counties"}</span>
        </div>
      </div>
    </section>
  );
}
