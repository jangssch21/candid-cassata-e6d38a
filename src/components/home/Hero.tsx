"use client";

import React from "react";
import {
  ShieldCheck,
  PhoneCall,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Building,
  HeartHandshake,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { Language, TRANSLATIONS } from "@/lib/translations";

interface HeroProps {
  onOpenConsultation: (service?: string) => void;
  lang?: Language;
}

export default function Hero({ onOpenConsultation, lang = "en" }: HeroProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-navy-950 via-brand-navy to-slate-900 text-white pt-8 pb-12 lg:pt-11 lg:pb-14">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-teal/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-brand-navy-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            {/* Top Certification Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-teal/15 border border-brand-teal/35 text-brand-teal-200 text-xs sm:text-sm font-medium">
              <ShieldCheck className="w-4 h-4 text-brand-teal-300 shrink-0" />
              <span className="sm:hidden">
                {lang === "ko"
                  ? `캘리포니아 공인 • ${AGENCY_CONFIG.licenseNumber}`
                  : `CA Licensed Brokerage • ${AGENCY_CONFIG.licenseNumber}`}
              </span>
              <span className="hidden sm:inline">{t.heroTag}</span>
            </div>

            {/* Headline */}
            <h1 className="text-[1.68rem] sm:text-4xl xl:text-[2.85rem] font-bold tracking-tight text-white leading-[1.16]">
              <span className="block">{t.heroTitlePrefix}</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-teal-300 via-sky-300 to-blue-200 mt-1">
                {t.heroTitleHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-200 text-base sm:text-[1.0625rem] leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              {t.heroDesc}
            </p>

            {/* Feature Bullets — Left-aligned scan line on mobile & desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-100 pt-1 max-w-md sm:max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.heroBullet1}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.heroBullet2}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.heroBullet3}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{t.heroBullet4}</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={() => onOpenConsultation()}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-semibold text-base shadow-lg hover:shadow-brand-teal/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-5 h-5 shrink-0" />
                <span>{t.heroCtaPrimary}</span>
              </button>

              <a
                href="#quote-wizard"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-base border border-white/25 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>{t.heroCtaSecondary}</span>
                <ArrowRight className="w-4 h-4 text-brand-teal-300 shrink-0" />
              </a>
            </div>

            {/* Fast Phone Support (High-contrast, clean mobile stack with no orphaned dot) */}
            <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-sm text-slate-200">
              <div className="flex items-center gap-1.5">
                <PhoneCall className="w-4 h-4 text-brand-teal-300 shrink-0" />
                <span>{t.heroPhonePref}</span>
                <a
                  href={`tel:${AGENCY_CONFIG.rawPhone}`}
                  className="font-bold text-white hover:text-brand-teal-300 underline underline-offset-4 whitespace-nowrap"
                >
                  {AGENCY_CONFIG.phone}
                </a>
              </div>
              <span className="hidden sm:inline text-slate-500" aria-hidden="true">•</span>
              <span className="text-slate-300 text-xs sm:text-sm whitespace-nowrap">
                {t.heroPhoneSub.replace(/^•\s*/, "")}
              </span>
            </div>
          </div>

          {/* Right Highlight Card: 3 Pillars Interactive Preview */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 rounded-2xl border border-slate-700/80 p-5 sm:p-6 shadow-2xl relative backdrop-blur-xl">
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
                <div>
                  <span className="text-xs uppercase tracking-wider font-bold text-brand-teal-300">
                    {t.heroBoxTag}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">{t.heroBoxTitle}</h3>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 text-xs font-semibold whitespace-nowrap">
                  {t.heroBoxZeroCost}
                </div>
              </div>

              <div className="space-y-3 mt-4">
                {/* Pillar 1 */}
                <button
                  type="button"
                  onClick={() => onOpenConsultation("Medicare")}
                  className="w-full text-left group p-3.5 rounded-xl bg-slate-800/65 hover:bg-slate-800 border border-slate-700/90 hover:border-brand-teal/60 transition cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-bold text-white text-sm group-hover:text-brand-teal-300 transition-colors">
                          {t.heroBoxMedTitle}
                        </h4>
                        <span className="text-[11px] font-semibold text-sky-200 bg-sky-900/60 border border-sky-700/50 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
                          {lang === "ko" ? "65세+" : "65+"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {t.heroBoxMedDesc}
                      </p>
                    </div>
                  </div>
                </button>

                {/* Pillar 2 */}
                <button
                  type="button"
                  onClick={() => onOpenConsultation("Covered California")}
                  className="w-full text-left group p-3.5 rounded-xl bg-slate-800/65 hover:bg-slate-800 border border-slate-700/90 hover:border-brand-teal/60 transition cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-bold text-white text-sm group-hover:text-brand-teal-300 transition-colors">
                          {t.heroBoxCcaTitle}
                        </h4>
                        <span className="text-[11px] font-semibold text-emerald-200 bg-emerald-900/60 border border-emerald-700/50 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
                          {lang === "ko" ? "정부 보조금" : "Subsidies"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {t.heroBoxCcaDesc}
                      </p>
                    </div>
                  </div>
                </button>

                {/* Pillar 3 */}
                <button
                  type="button"
                  onClick={() => onOpenConsultation("Group Health")}
                  className="w-full text-left group p-3.5 rounded-xl bg-slate-800/65 hover:bg-slate-800 border border-slate-700/90 hover:border-brand-teal/60 transition cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-bold text-white text-sm group-hover:text-brand-teal-300 transition-colors">
                          {t.heroBoxGrpTitle}
                        </h4>
                        <span className="text-[11px] font-semibold text-indigo-200 bg-indigo-900/60 border border-indigo-700/50 px-2 py-0.5 rounded whitespace-nowrap shrink-0">
                          {lang === "ko" ? "1–100인 기업" : "1-100 Staff"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {t.heroBoxGrpDesc}
                      </p>
                    </div>
                  </div>
                </button>
              </div>

              {/* Bottom Quick Action */}
              <div className="mt-4 pt-3.5 border-t border-slate-800 text-center">
                <button
                  type="button"
                  onClick={() => onOpenConsultation()}
                  className="text-xs font-semibold text-brand-teal-300 hover:text-white flex items-center justify-center gap-1.5 mx-auto group cursor-pointer"
                >
                  <span>{t.heroBoxCta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Grid Counters — Calibrated cleanly above the fold on 1440x900 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-9 pt-7 border-t border-slate-800/80 text-center">
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="text-xl sm:text-2xl font-bold text-brand-teal-300">{t.statZeroFee}</div>
            <div className="text-xs sm:text-[13px] text-slate-200 mt-1">{t.statZeroFeeDesc}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="text-xl sm:text-2xl font-bold text-sky-300">{t.statCarriers}</div>
            <div className="text-xs sm:text-[13px] text-slate-200 mt-1">{t.statCarriersDesc}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="text-xl sm:text-2xl font-bold text-emerald-300">{t.statCounties}</div>
            <div className="text-xs sm:text-[13px] text-slate-200 mt-1">{t.statCountiesDesc}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="text-xl sm:text-2xl font-bold text-amber-300">{t.statUnbiased}</div>
            <div className="text-xs sm:text-[13px] text-slate-200 mt-1">{t.statUnbiasedDesc}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
