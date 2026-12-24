"use client";

import React from "react";
import { ShieldCheck, Award, Globe2 } from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { Language } from "@/lib/translations";

interface CarrierShowcaseProps {
  lang?: Language;
}

const CARRIER_ITEMS = [
  {
    code: "KP",
    nameEn: "Kaiser Permanente",
    nameKo: "Kaiser Permanente (카이저)",
    catEn: "Covered CA, Medicare, Group",
    catKo: "커버드 CA · 메디케어 · 기업 단체",
  },
  {
    code: "BS",
    nameEn: "Blue Shield of California",
    nameKo: "Blue Shield of CA (블루쉴드)",
    catEn: "Covered CA, Medicare, Group",
    catKo: "커버드 CA · 메디케어 · 기업 단체",
  },
  {
    code: "AB",
    nameEn: "Anthem Blue Cross",
    nameKo: "Anthem Blue Cross (앤섬)",
    catEn: "Covered CA, Medicare, Group",
    catKo: "커버드 CA · 메디케어 · 기업 단체",
  },
  {
    code: "HN",
    nameEn: "Health Net",
    nameKo: "Health Net (헬스넷)",
    catEn: "Covered CA, Medicare, Group",
    catKo: "커버드 CA · 메디케어 · 기업 단체",
  },
  {
    code: "UH",
    nameEn: "UnitedHealthcare",
    nameKo: "UnitedHealthcare (유나이티드)",
    catEn: "Medicare, Group",
    catKo: "메디케어 · 기업 단체",
  },
  {
    code: "AE",
    nameEn: "Aetna / CVS Health",
    nameKo: "Aetna / CVS Health (애트나)",
    catEn: "Medicare, Group",
    catKo: "메디케어 · 기업 단체",
  },
  {
    code: "HU",
    nameEn: "Humana",
    nameKo: "Humana (휴매나)",
    catEn: "Medicare Solutions",
    catKo: "메디케어 전문",
  },
  {
    code: "SC",
    nameEn: "SCAN Health Plan",
    nameKo: "SCAN Health Plan (스캔)",
    catEn: "California Medicare Specialist",
    catKo: "캘리포니아 메디케어 전문",
  },
  {
    code: "AH",
    nameEn: "Alignment Health",
    nameKo: "Alignment Health (얼라인먼트)",
    catEn: "Medicare Advantage",
    catKo: "메디케어 어드밴티지",
  },
];

export default function CarrierShowcase({ lang = "en" }: CarrierShowcaseProps) {
  const isKo = lang === "ko";

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block text-xs uppercase font-bold tracking-wider text-brand-teal px-3 py-1 bg-brand-teal-50 rounded-full border border-brand-teal-200">
            {isKo ? "캘리포니아 주요 제휴 보험사" : "California Carrier Network"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-3">
            {isKo
              ? "캘리포니아 대표 건강보험사 플랜을 한 곳에서 비교하세요"
              : "Compare Plans Across California's Leading Health Carriers"}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            {isKo
              ? "특정 보험사 한 곳만 추천하지 않습니다. 독립 공인 에이전시로서 고객님의 주치의, 병원 네트워크, 처방약에 맞는 최적의 보험사를 객관적으로 비교해 드립니다."
              : "As an independent California brokerage, we are not tied to a single insurer. We compare plan networks, drug formularies, and out-of-pocket costs side by side."}
          </p>
        </div>

        {/* Carrier Grid — Unique 2-letter monograms + localized names & categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CARRIER_ITEMS.map((c) => (
            <div
              key={c.code}
              className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/90 hover:bg-white hover:shadow-soft hover:border-brand-teal/40 transition-all flex items-center gap-3.5"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center font-bold text-xs tracking-wider shrink-0">
                {c.code}
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug truncate">
                  {isKo ? c.nameKo : c.nameEn}
                </h3>
                <span className="text-xs text-slate-600 block mt-0.5">
                  {isKo ? c.catKo : c.catEn}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Verifiable Credentials Bar */}
        <div className="mt-8 p-5 rounded-2xl bg-brand-navy-50/70 border border-brand-navy-100 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-brand-navy-900 font-medium">
          <span className="inline-flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-teal shrink-0" />
            <span>
              {isKo
                ? `캘리포니아 보험국(CDI) 공인 라이선스 ${AGENCY_CONFIG.licenseNumber}`
                : `CA Dept. of Insurance Licensed Agency (${AGENCY_CONFIG.licenseNumber})`}
            </span>
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-teal shrink-0" />
            <span>
              {isKo ? "커버드 캘리포니아 공인 에이전시" : "Covered California Certified Agency"}
            </span>
          </span>
          <span className="inline-flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-brand-teal shrink-0" />
            <span>
              {isKo ? "영어 & 한국어 1:1 전담 상담" : "Bilingual English & Korean Advisors"}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
