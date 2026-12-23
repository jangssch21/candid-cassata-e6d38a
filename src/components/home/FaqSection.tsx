"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, PhoneCall } from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { Language, TRANSLATIONS } from "@/lib/translations";

interface FaqSectionProps {
  onOpenConsultation: () => void;
  lang?: Language;
}

const FAQS_DATA = {
  en: [
    {
      question: "How much does it cost to use Ultra Pro One Insurance Solutions?",
      answer: "Our consulting and enrollment services are 100% free to you. In California, health insurance rates are strictly regulated by the California Department of Insurance (CDI) and DMHC. You never pay an extra fee, markup, or surcharge by using our certified agency.",
    },
    {
      question: "When can I enroll in Medicare if I am turning 65?",
      answer: "Your Initial Enrollment Period (IEP) lasts for a total of 7 months: it begins 3 months before the month you turn 65, includes your birth month, and ends 3 months after. If you missed this window or are transitioning off employer coverage, we can help you apply under a Special Enrollment Period (SEP).",
    },
    {
      question: "What is the difference between Medicare Advantage and a Medicare Supplement (Medigap)?",
      answer: "Medicare Advantage (Part C) combines hospital, medical, and usually prescription drug into one network plan with $0 or low premiums and added perks like dental and vision. A Medicare Supplement (Medigap) lets you see any doctor nationwide that accepts Medicare with minimal out-of-pocket costs.",
    },
    {
      question: "How do Covered California subsidies work?",
      answer: "Covered California offers Advanced Premium Tax Credits (APTC) based on household income to significantly lower monthly premiums. Qualifying households also receive enhanced Silver 94 plans with $0/low deductibles and low copayments.",
    },
    {
      question: "Can I keep my current doctors and specialists?",
      answer: "Yes, this is one of our top priorities. Before recommending any policy, we cross-reference your primary physicians, preferred hospitals, and ongoing prescriptions directly with the insurer's provider directories to ensure seamless continuity of care.",
    },
    {
      question: "What are the requirements for California Small Business Group Health Insurance?",
      answer: "To qualify for small group health coverage in California, you generally need 1 to 100 full-time equivalent employees and an active business license or EIN. Group health plans allow businesses to deduct 100% of premiums as a business expense.",
    },
  ],
  ko: [
    {
      question: "울트라 프로 원 에이전트 상담 수수료가 있나요?",
      answer: "상담 및 가입 서비스는 100% 무료입니다. 캘리포니아 주법에 따라 공인 에이전트를 통해 가입하셔도 보험료는 보험사에 직접 가입하는 것과 완전히 동일하며, 전담 에이전트의 1:1 맞춤 관리와 연중 혜택 지원을 무료로 받으실 수 있습니다.",
    },
    {
      question: "65세가 되면 메디케어는 언제 신청하나요?",
      answer: "최초 가입 기간(IEP)은 65세 생일 3개월 전부터, 생일 달, 생일 후 3개월까지 총 7개월입니다. 이 시기를 놓치면 평생 벌금이 부과될 수 있으므로 사전에 정확한 플랜 비교와 상담을 받으시는 것이 안전합니다.",
    },
    {
      question: "메디케어 어드밴티지와 서플리먼트(메디갭)의 차이는 무엇인가요?",
      answer: "메디케어 어드밴티지(파트 C)는 병원(파트 A), 진료(파트 B), 처방약(파트 D)을 통합한 플랜으로 $0 또는 매우 저렴한 보험료로 치과, 안과, 보청기 혜택이 포함됩니다. 메디케어 서플리먼트(메디갭)는 미국 전역 메디케어를 받는 모든 병원과 의사를 제한 없이 자유롭게 방문할 수 있는 플랜입니다.",
    },
    {
      question: "커버드 캘리포니아 정부 보조금은 어떻게 받나요?",
      answer: "가구 연간 소득과 가족 수에 따라 연방 및 주정부에서 보험료 보조금(APTC)을 지원해 드립니다. 자격 조건에 해당하는 분들은 실버 94 플랜을 통해 $0/낮은 디덕터블과 $5~$15의 파격적인 진료비로 이용하실 수 있습니다.",
    },
    {
      question: "다니던 병원과 주치의를 그대로 유지할 수 있나요?",
      answer: "네, 병원과 의사 유지는 저희의 최우선 확인 사항입니다. 카이저, 시더스-사이나이, UCLA, 서터 등 귀하의 주치의와 병원이 네트워크에 포함되어 있는지 철저히 검토한 후 플랜을 추천해 드립니다.",
    },
    {
      question: "캘리포니아 소규모 기업 단체 건강보험의 조건은 어떻게 되나요?",
      answer: "1인 이상 100인 이하의 직원이 있는 사업체라면 가입이 가능합니다. 단체 건강보험은 회사 납입 보험료 100%를 사업체 비용으로 공제받을 수 있어 절세 혜택이 매우 큽니다.",
    },
  ],
};

export default function FaqSection({ onOpenConsultation, lang = "en" }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = TRANSLATIONS[lang];
  const list = FAQS_DATA[lang] || FAQS_DATA.en;

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-slate-50 border-b border-slate-200 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal px-3 py-1 bg-brand-teal-50 rounded-full border border-brand-teal-200">
            {t.faqTag}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            {t.faqTitle}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            {t.faqSub}
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {list.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-base sm:text-lg hover:text-brand-teal transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-brand-teal shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180 text-brand-teal" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Have more questions CTA */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-bold text-slate-900 text-base">
              {lang === "ko" ? "더 궁금하신 점이 있으신가요?" : "Still have specific questions?"}
            </h4>
            <p className="text-xs sm:text-sm text-slate-500">
              {lang === "ko"
                ? "캘리포니아 공인 에이전트와 직접 통화하세요 — 부담 없는 100% 무료 상담."
                : "Speak directly with a licensed California agent—no pressure, just answers."}
            </p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition cursor-pointer"
            >
              {lang === "ko" ? "상담 신청하기" : "Ask an Agent"}
            </button>
            <a
              href={`tel:${AGENCY_CONFIG.rawPhone}`}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-sm transition flex items-center justify-center gap-1.5"
            >
              <PhoneCall className="w-4 h-4 text-brand-teal" />
              <span>{lang === "ko" ? "전화 걸기" : "Call Now"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
