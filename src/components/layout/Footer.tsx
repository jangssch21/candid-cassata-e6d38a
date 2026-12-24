"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, CheckCircle, ExternalLink } from "lucide-react";
import {
  AGENCY_CONFIG,
  CMS_TPMO_DISCLAIMER,
  COVERED_CA_DISCLAIMER,
} from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";
import BrandLogo from "@/components/shared/BrandLogo";

const CMS_TPMO_DISCLAIMER_KO =
  "연방 CMS 규정 안내: 당사는 고객님의 거주 지역에서 제공되는 모든 플랜을 취급하지 않습니다. 현재 당사는 캘리포니아 내 9개 보험사의 65개 이상 상품을 안내하고 있습니다. 모든 선택 사항에 대한 정보는 Medicare.gov, 1-800-MEDICARE(청각장애인 TTY: 1-877-486-2048, 연중무휴 24시간), 또는 지역 주정부 건강보험 상담 프로그램(SHIP)을 통해 확인하실 수 있습니다.";

const COVERED_CA_DISCLAIMER_KO =
  "커버드 캘리포니아 공식 고지: Ultra Pro One Insurance Solutions는 캘리포니아 주정부로부터 커버드 캘리포니아 건강보험 가입을 공식 인가받은 공인 보험 에이전시(CDI #6020496)입니다. Covered California 및 관련 로고는 캘리포니아 주정부의 등록 상표입니다.";

export default function Footer() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const isKo = lang === "ko";

  return (
    <footer className="bg-brand-navy-950 text-slate-200 border-t border-slate-800">
      {/* Upper Footer: Agency Information & Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1 & 2: Branding & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group">
              <BrandLogo variant="dark" lang={lang} />
            </Link>
            <p className="text-slate-200 text-sm leading-relaxed max-w-md">
              {t.footerDesc}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700/80 text-xs sm:text-[13px] font-semibold text-emerald-300">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              {isKo
                ? `캘리포니아 주정부 라이선스: ${AGENCY_CONFIG.licenseNumber}`
                : `California License: ${AGENCY_CONFIG.licenseNumber}`}
            </div>

            <div className="pt-1 text-xs sm:text-[13px] text-slate-300 space-y-1 leading-relaxed">
              <p>
                {isKo
                  ? "캘리포니아 주정부 인가 독립 건강보험 브로커리지"
                  : "State-Regulated Independent Health Insurance Brokerage"}
              </p>
              <p>
                {isKo
                  ? "캘리포니아 전 58개 카운티 지원 · 한국어 및 영어 1:1 전담 상담"
                  : "Serving all 58 California counties • Bilingual English & 한국어 Advisory"}
              </p>
            </div>
          </div>

          {/* Column 3: Consulting Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {isKo ? "전문 상담 서비스" : "Consulting Services"}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/medicare" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "메디케어 솔루션" : "Medicare Solutions"}
                </Link>
              </li>
              <li>
                <Link href="/covered-california" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "커버드 캘리포니아 (ACA)" : "Covered California (ACA)"}
                </Link>
              </li>
              <li>
                <Link href="/group-health" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "기업 그룹 건강보험" : "Group Health & Benefits"}
                </Link>
              </li>
              <li className="pt-2 border-t border-slate-800/80">
                <Link href="/forms/medicare-application" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "메디케어 온라인 신청서" : "Medicare Application"}
                </Link>
              </li>
              <li>
                <Link href="/forms/ifp-application" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "개인/가족 건강보험 신청서" : "Individual & Family Application"}
                </Link>
              </li>
              <li>
                <Link href="/forms/group-health-application" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "소규모 기업 신청서" : "Small Group Application"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Navigation & Resources */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {isKo ? "고객 리소스" : "Client Resources"}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-200">
              <li>
                <Link href="/blog" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "건강보험 블로그" : "Medical Insurance Blog"}
                </Link>
              </li>
              <li>
                <Link href="/#why-us" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "독립 브로커의 장점" : "Why Choose Independent"}
                </Link>
              </li>
              <li>
                <Link href="/#quote-wizard" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "무료 플랜 매칭" : "Free Plan Matcher"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "문의 및 무료 상담" : "Contact & Consultation"}
                </Link>
              </li>
              <li>
                <Link href="/#faqs" className="hover:text-brand-teal-300 transition-colors">
                  {isKo ? "자주 묻는 질문" : "Frequently Asked Questions"}
                </Link>
              </li>
              <li>
                <a
                  href="https://www.medicare.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  {isKo ? "Medicare.gov 공식 포털" : "Medicare.gov Portal"}{" "}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.coveredca.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  {isKo ? "커버드 캘리포니아 공식 사이트" : "Covered California Official"}{" "}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Direct Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {t.footerDirectContact}
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-teal-400 mt-1 shrink-0" />
                <div>
                  <a
                    href={`tel:${AGENCY_CONFIG.rawPhone}`}
                    className="font-semibold text-white hover:text-brand-teal-300 transition-colors whitespace-nowrap"
                  >
                    {AGENCY_CONFIG.phone}
                  </a>
                  <div className="text-xs sm:text-[13px] text-slate-300 mt-0.5">{t.footerTollFree}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-teal-400 mt-1 shrink-0" />
                <div>
                  <a
                    href={`mailto:${AGENCY_CONFIG.email}`}
                    className="text-slate-100 hover:text-brand-teal-300 underline underline-offset-2 transition-colors font-medium"
                  >
                    {AGENCY_CONFIG.email}
                  </a>
                  <div className="text-xs sm:text-[13px] text-slate-300 mt-0.5">{t.footerRespTime}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-teal-400 mt-1 shrink-0" />
                <div>
                  <div className="text-slate-100">
                    {isKo ? "캘리포니아 전 58개 카운티" : AGENCY_CONFIG.serviceArea}
                  </div>
                  <div className="text-xs sm:text-[13px] text-slate-300 mt-0.5">{t.footerCoverageArea}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mandatory California & CMS Compliance Disclaimers (Fully Bilingual!) */}
      <div className="border-t border-slate-800/80 bg-slate-950 py-8 px-4 sm:px-6 lg:px-8 text-xs sm:text-[13px] text-slate-300 leading-relaxed space-y-4">
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-200">
            <strong className="text-white block mb-1">
              {isKo ? "연방 CMS TPMO 의무 고지 사항:" : "Federal CMS TPMO Required Disclaimer:"}
            </strong>
            {isKo ? CMS_TPMO_DISCLAIMER_KO : CMS_TPMO_DISCLAIMER}
          </div>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-slate-200">
            <strong className="text-white block mb-1">
              {isKo ? "커버드 캘리포니아 공식 안내:" : "Covered California Notice:"}
            </strong>
            {isKo ? COVERED_CA_DISCLAIMER_KO : COVERED_CA_DISCLAIMER}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-900 text-slate-300 text-xs">
            <div>
              {isKo
                ? `© ${new Date().getFullYear()} ${AGENCY_CONFIG.name}. All rights reserved. 캘리포니아 라이선스 ${AGENCY_CONFIG.licenseNumber}.`
                : `© ${new Date().getFullYear()} ${AGENCY_CONFIG.name}. All rights reserved. California License ${AGENCY_CONFIG.licenseNumber}.`}
            </div>
            <div className="flex items-center gap-4">
              <span>{isKo ? "개인정보 처리방침" : "Privacy Policy"}</span>
              <span>•</span>
              <span>{isKo ? "이용약관" : "Terms of Service"}</span>
              <span>•</span>
              <span>{isKo ? "HIPAA 준수 안내" : "HIPAA Compliance Notice"}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
