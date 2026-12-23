"use client";

import React from "react";
import Link from "next/link";
import { Shield, Phone, Mail, MapPin, CheckCircle, ExternalLink } from "lucide-react";
import {
  AGENCY_CONFIG,
  CMS_TPMO_DISCLAIMER,
  COVERED_CA_DISCLAIMER,
  SERVICES,
} from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

export default function Footer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const isKo = lang === "ko";
  return (
    <footer className="bg-brand-navy-950 text-slate-300 border-t border-slate-800">
      {/* Upper Footer: Agency Information & Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1 & 2: Branding & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white px-3 py-1.5 rounded-xl inline-block shadow">
                <img
                  src="/logo.png"
                  alt="Ultra Pro One Insurance Solutions"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              {t.footerDesc}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-emerald-400">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              California License: {AGENCY_CONFIG.licenseNumber}
            </div>

            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p>State Regulated Health Insurance Brokerage</p>
              <p>Serving all 58 California counties with certified guidance.</p>
            </div>
          </div>

          {/* Column 3: Consulting Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Consulting Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/#${s.id}`}
                    className="hover:text-brand-teal-400 transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#medicare" className="hover:text-brand-teal-400 transition-colors">
                  Medicare Advantage (Part C)
                </Link>
              </li>
              <li>
                <Link href="/#medicare" className="hover:text-brand-teal-400 transition-colors">
                  Medicare Supplements (Medigap)
                </Link>
              </li>
              <li>
                <Link href="/#covered-ca" className="hover:text-brand-teal-400 transition-colors">
                  Covered CA Subsidies (APTC)
                </Link>
              </li>
              <li>
                <Link href="/#group-health" className="hover:text-brand-teal-400 transition-colors">
                  Small Business Health Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation & Resources */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {isKo ? "고객 리소스" : "Client Resources"}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/blog" className="hover:text-brand-teal-400 transition-colors">
                  {isKo ? "건강보험 블로그" : "Medical Insurance Blog"}
                </Link>
              </li>
              <li>
                <Link href="/#why-us" className="hover:text-brand-teal-400 transition-colors">
                  {isKo ? "독립 브로커의 장점" : "Why Choose Independent"}
                </Link>
              </li>
              <li>
                <Link href="/#quote-wizard" className="hover:text-brand-teal-400 transition-colors">
                  {isKo ? "무료 견적 계산기" : "Free Quote Calculator"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-teal-400 transition-colors">
                  {isKo ? "문의 및 오피스 안내" : "Contact & Office Info"}
                </Link>
              </li>
              <li>
                <Link href="/#faqs" className="hover:text-brand-teal-400 transition-colors">
                  {isKo ? "자주 묻는 질문" : "Frequently Asked Questions"}
                </Link>
              </li>
              <li>
                <a
                  href="https://www.medicare.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  Medicare.gov Portal <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.coveredca.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  Covered California Official <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Direct Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {t.footerDirectContact}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-teal-400 mt-1 shrink-0" />
                <div>
                  <div className="font-semibold text-white">{AGENCY_CONFIG.phone}</div>
                  <div className="text-xs text-slate-400">{t.footerTollFree}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-teal-400 mt-1 shrink-0" />
                <div>
                  <a
                    href={`mailto:${AGENCY_CONFIG.email}`}
                    className="text-slate-300 hover:text-brand-teal-300 underline underline-offset-2 transition-colors font-medium"
                  >
                    {AGENCY_CONFIG.email}
                  </a>
                  <div className="text-xs text-slate-400">{t.footerRespTime}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-teal-400 mt-1 shrink-0" />
                <div>
                  <div className="text-slate-300">{AGENCY_CONFIG.serviceArea}</div>
                  <div className="text-xs text-slate-400">{t.footerCoverageArea}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mandatory California & CMS Compliance Disclaimers */}
      <div className="border-t border-slate-800/80 bg-slate-950 py-8 px-4 sm:px-6 lg:px-8 text-xs text-slate-500 leading-relaxed space-y-4">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400">
            <strong className="text-slate-300 block mb-1">Federal CMS TPMO Required Disclaimer:</strong>
            {CMS_TPMO_DISCLAIMER}
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400">
            <strong className="text-slate-300 block mb-1">Covered California Notice:</strong>
            {COVERED_CA_DISCLAIMER}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-900 text-slate-500 text-xs">
            <div>
              © {new Date().getFullYear()} {AGENCY_CONFIG.name}. All rights reserved. California License {AGENCY_CONFIG.licenseNumber}.
            </div>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
              <span>•</span>
              <span>HIPAA Compliance Notice</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
