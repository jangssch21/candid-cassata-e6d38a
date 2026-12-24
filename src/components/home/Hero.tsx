"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  PhoneCall,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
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
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-navy-950 via-brand-navy to-slate-900 text-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-teal/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-brand-navy-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Certification Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-teal/15 border border-brand-teal/30 text-brand-teal-300 text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4 text-brand-teal-400" />
              <span>{t.heroTag}</span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-tight">
              <span className="block">{t.heroTitlePrefix}</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-teal-300 via-sky-300 to-blue-200">
                {t.heroTitleHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg sm:leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t.heroDesc}
            </p>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200 pt-2 pb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{t.heroBullet1}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{t.heroBullet2}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{t.heroBullet3}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{t.heroBullet4}</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => onOpenConsultation()}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-bold text-base shadow-lg hover:shadow-brand-teal/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                {t.heroCtaPrimary}
              </button>

              <a
                href="#quote-wizard"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-base border border-white/20 transition-all flex items-center justify-center gap-2"
              >
                <span>{t.heroCtaSecondary}</span>
                <ArrowRight className="w-4 h-4 text-brand-teal-300" />
              </a>
            </div>

            {/* Fast Phone Support */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-slate-400">
              <PhoneCall className="w-4 h-4 text-brand-teal-400" />
              <span>{t.heroPhonePref}</span>
              <a
                href={`tel:${AGENCY_CONFIG.rawPhone}`}
                className="font-bold text-white hover:text-brand-teal-300 underline underline-offset-4"
              >
                {AGENCY_CONFIG.phone}
              </a>
              <span className="text-slate-500">{t.heroPhoneSub}</span>
            </div>
          </div>

          {/* Right Highlight Card: 3 Pillars Interactive Preview */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 rounded-2xl border border-slate-700/80 p-6 sm:p-8 shadow-2xl relative backdrop-blur-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-xs uppercase tracking-wider font-bold text-brand-teal-400">
                    {t.heroBoxTag}
                  </span>
                  <h3 className="text-xl font-bold text-white">{t.heroBoxTitle}</h3>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                  {t.heroBoxZeroCost}
                </div>
              </div>

              <div className="space-y-4 mt-6">
                {/* Pillar 1 */}
                <div
                  onClick={() => onOpenConsultation("Medicare")}
                  className="group p-4 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 hover:border-brand-teal/50 transition cursor-pointer"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-white text-sm group-hover:text-brand-teal-300 transition-colors">
                          {t.heroBoxMedTitle}
                        </h4>
                        <span className="text-[11px] text-blue-300 bg-blue-900/40 px-2 py-0.5 rounded">
                          65+
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        {t.heroBoxMedDesc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div
                  onClick={() => onOpenConsultation("Covered California")}
                  className="group p-4 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 hover:border-brand-teal/50 transition cursor-pointer"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-white text-sm group-hover:text-brand-teal-300 transition-colors">
                          {t.heroBoxCcaTitle}
                        </h4>
                        <span className="text-[11px] text-emerald-300 bg-emerald-900/40 px-2 py-0.5 rounded">
                          Subsidies
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        {t.heroBoxCcaDesc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div
                  onClick={() => onOpenConsultation("Group Health")}
                  className="group p-4 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700 hover:border-brand-teal/50 transition cursor-pointer"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Building className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-white text-sm group-hover:text-brand-teal-300 transition-colors">
                          {t.heroBoxGrpTitle}
                        </h4>
                        <span className="text-[11px] text-purple-300 bg-purple-900/40 px-2 py-0.5 rounded">
                          1-100 Staff
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        {t.heroBoxGrpDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Action */}
              <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                <button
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

        {/* Bottom Trust Grid Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-10 border-t border-slate-800/80 text-center">
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-extrabold text-brand-teal-300">{t.statZeroFee}</div>
            <div className="text-xs text-slate-400 mt-1">{t.statZeroFeeDesc}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-extrabold text-sky-300">{t.statCarriers}</div>
            <div className="text-xs text-slate-400 mt-1">{t.statCarriersDesc}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-300">{t.statCounties}</div>
            <div className="text-xs text-slate-400 mt-1">{t.statCountiesDesc}</div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">{t.statUnbiased}</div>
            <div className="text-xs text-slate-400 mt-1">{t.statUnbiasedDesc}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
