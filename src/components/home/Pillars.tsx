"use client";

import React from "react";
import {
  ShieldCheck,
  HeartPulse,
  Building2,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Lock,
  ExternalLink,
} from "lucide-react";
import { Language, TRANSLATIONS } from "@/lib/translations";

interface PillarsProps {
  onOpenConsultation: (service: string) => void;
  lang?: Language;
}

export default function Pillars({ onOpenConsultation, lang = "en" }: PillarsProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section id="services" className="py-20 bg-slate-50 border-b border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal-50 border border-brand-teal-200 text-brand-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-teal" />
            {t.pillarsTag}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {t.pillarsTitle}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 max-w-3xl mx-auto">
            {t.pillarsDesc}
          </p>
        </div>

        {/* 3 Pillar Deep-Dive Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Card 1: Medicare Solutions */}
          <div
            id="medicare"
            className="bg-white rounded-2xl border border-slate-200 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group scroll-mt-28"
          >
            <div className="flex flex-col flex-1">
              {/* Card Header */}
              <div className="p-6 bg-gradient-to-br from-blue-900 to-brand-navy text-white relative min-h-[190px] flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold mb-3">
                    {t.pillar1Badge}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center mb-2">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {t.pillar1Title}
                  </h3>
                  <p className="text-blue-100/90 text-sm mt-1.5 leading-relaxed">
                    {t.pillar1Desc}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3.5 text-sm text-slate-700 flex-1 flex flex-col justify-start">
                <ul className="space-y-3 text-sm text-slate-700">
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
              </div>
            </div>

            {/* Card Footer CTA */}
            <div className="p-6 pt-0 space-y-2.5">
              <button
                onClick={() => onOpenConsultation("Medicare")}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.pillar1Btn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/forms/medicare-application"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                <span>{t.pillar1FormBtn}</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              </a>
            </div>
          </div>

          {/* Card 2: Covered California */}
          <div
            id="covered-ca"
            className="bg-white rounded-2xl border border-slate-200 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group scroll-mt-28"
          >
            <div className="flex flex-col flex-1">
              {/* Card Header */}
              <div className="p-6 bg-gradient-to-br from-teal-900 to-brand-navy text-white relative min-h-[190px] flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-semibold mb-3">
                    {t.pillar2Badge}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center mb-2">
                    <HeartPulse className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {t.pillar2Title}
                  </h3>
                  <p className="text-teal-100/90 text-sm mt-1.5 leading-relaxed">
                    {t.pillar2Desc}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3.5 text-sm text-slate-700 flex-1 flex flex-col justify-start">
                <ul className="space-y-3 text-sm text-slate-700">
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
              </div>
            </div>

            {/* Card Footer CTA */}
            <div className="p-6 pt-0 space-y-2.5">
              <button
                onClick={() => onOpenConsultation("Covered California")}
                className="w-full py-3 px-4 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.pillar2Btn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/forms/ifp-application"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                <span>{t.pillar2FormBtn}</span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-teal shrink-0" />
              </a>
            </div>
          </div>

          {/* Card 3: Group Health Insurance */}
          <div
            id="group-health"
            className="bg-white rounded-2xl border border-slate-200 shadow-soft hover:shadow-elevated transition-all flex flex-col justify-between overflow-hidden group scroll-mt-28"
          >
            <div className="flex flex-col flex-1">
              {/* Card Header */}
              <div className="p-6 bg-gradient-to-br from-purple-950 to-brand-navy text-white relative min-h-[190px] flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-semibold mb-3">
                    {t.pillar3Badge}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center mb-2">
                    <Building2 className="w-6 h-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {t.pillar3Title}
                  </h3>
                  <p className="text-purple-100/90 text-sm mt-1.5 leading-relaxed">
                    {t.pillar3Desc}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3.5 text-sm text-slate-700 flex-1 flex flex-col justify-start">
                <ul className="space-y-3 text-sm text-slate-700">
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
              </div>
            </div>

            {/* Card Footer CTA */}
            <div className="p-6 pt-0 space-y-2.5">
              <button
                onClick={() => onOpenConsultation("Group Health")}
                className="w-full py-3 px-4 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.pillar3Btn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/forms/group-health-application"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-900 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5 text-purple-700 shrink-0" />
                <span>{t.pillar3FormBtn}</span>
                <ExternalLink className="w-3.5 h-3.5 text-purple-600 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
