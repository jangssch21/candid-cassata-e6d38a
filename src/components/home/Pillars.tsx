"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  HeartPulse,
  Building2,
  CheckCircle,
  ArrowRight,
  Lock,
} from "lucide-react";
import { Language, TRANSLATIONS } from "@/lib/translations";

interface PillarsProps {
  onOpenConsultation: (service: string) => void;
  lang?: Language;
}

export default function Pillars({ onOpenConsultation, lang = "en" }: PillarsProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section id="services" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-50 border border-brand-teal-200 text-brand-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            {t.pillarsTag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            {t.pillarsTitle}
          </h2>
          <p className="text-slate-600 text-base sm:text-[1.0625rem] mt-4 max-w-3xl mx-auto leading-relaxed">
            {t.pillarsDesc}
          </p>
        </div>

        {/* 3 Pillar Deep-Dive Cards (Cohesive Navy / Teal / Slate-Blue healthcare palette) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Card 1: Medicare Solutions */}
          <div
            id="medicare"
            className="bg-white rounded-2xl border border-slate-200 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group scroll-mt-24"
          >
            <div className="flex flex-col flex-1">
              <div className="p-6 bg-gradient-to-br from-brand-navy-800 to-brand-navy-950 text-white relative lg:min-h-[248px] flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/35 text-sky-200 text-xs font-semibold">
                    {t.pillar1Badge}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {t.pillar1Title}
                  </h3>
                  <p className="text-slate-200 text-sm mt-1.5 leading-relaxed">
                    {t.pillar1Desc}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-3.5 text-sm text-slate-700 flex-1 flex flex-col justify-between">
                <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar1Check1}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar1Check2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar1Check3}</span>
                  </li>
                </ul>
                <Link
                  href="/medicare"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy-700 hover:text-brand-teal pt-3 transition-colors"
                >
                  <span>{lang === "ko" ? "메디케어 상세 안내 보기" : "Explore Medicare Guide"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-2.5">
              <button
                onClick={() => onOpenConsultation("Medicare")}
                className="w-full py-3 px-4 rounded-xl bg-brand-navy hover:bg-brand-navy-800 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.pillar1Btn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/forms/medicare-application"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                <span>{t.pillar1FormBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Card 2: Covered California */}
          <div
            id="covered-ca"
            className="bg-white rounded-2xl border border-slate-200 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group scroll-mt-24"
          >
            <div className="flex flex-col flex-1">
              <div className="p-6 bg-gradient-to-br from-teal-900 to-brand-navy-950 text-white relative lg:min-h-[248px] flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/35 text-teal-200 text-xs font-semibold">
                    {t.pillar2Badge}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {t.pillar2Title}
                  </h3>
                  <p className="text-slate-200 text-sm mt-1.5 leading-relaxed">
                    {t.pillar2Desc}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-3.5 text-sm text-slate-700 flex-1 flex flex-col justify-between">
                <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar2Check1}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar2Check2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar2Check3}</span>
                  </li>
                </ul>
                <Link
                  href="/covered-california"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal-700 hover:text-brand-teal pt-3 transition-colors"
                >
                  <span>{lang === "ko" ? "커버드 CA 상세 안내 보기" : "Explore Covered CA Guide"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-2.5">
              <button
                onClick={() => onOpenConsultation("Covered California")}
                className="w-full py-3 px-4 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.pillar2Btn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/forms/ifp-application"
                className="w-full py-2.5 px-4 rounded-xl bg-teal-50/70 hover:bg-teal-100/70 border border-teal-200 text-teal-900 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                <span>{t.pillar2FormBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-teal shrink-0" />
              </Link>
            </div>
          </div>

          {/* Card 3: Group Health Insurance */}
          <div
            id="group-health"
            className="bg-white rounded-2xl border border-slate-200 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group scroll-mt-24"
          >
            <div className="flex flex-col flex-1">
              <div className="p-6 bg-gradient-to-br from-slate-800 to-brand-navy-950 text-white relative lg:min-h-[248px] flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/35 text-indigo-200 text-xs font-semibold">
                    {t.pillar3Badge}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {t.pillar3Title}
                  </h3>
                  <p className="text-slate-200 text-sm mt-1.5 leading-relaxed">
                    {t.pillar3Desc}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-3.5 text-sm text-slate-700 flex-1 flex flex-col justify-between">
                <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar3Check1}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar3Check2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-brand-teal mt-0.5 shrink-0" />
                    <span>{t.pillar3Check3}</span>
                  </li>
                </ul>
                <Link
                  href="/group-health"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy-700 hover:text-brand-teal pt-3 transition-colors"
                >
                  <span>{lang === "ko" ? "기업 단체보험 상세 안내 보기" : "Explore Group Health Guide"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-2.5">
              <button
                onClick={() => onOpenConsultation("Group Health")}
                className="w-full py-3 px-4 rounded-xl bg-brand-navy hover:bg-brand-navy-800 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.pillar3Btn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/forms/group-health-application"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                <span>{t.pillar3FormBtn}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
