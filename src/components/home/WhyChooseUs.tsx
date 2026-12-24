"use client";

import React from "react";
import {
  BadgePercent,
  Award,
  Stethoscope,
  Headphones,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

export default function WhyChooseUs() {
  const { lang } = useLanguage();
  const isKo = lang === "ko";

  const pillars = isKo
    ? [
        {
          title: "개인·가족·기업 모두 상담 수수료 $0",
          description:
            "캘리포니아 건강보험료는 주정부가 엄격하게 규제합니다. 보험사에 직접 가입하시든 저희 공인 에이전시를 통해 가입하시든 월 보험료는 완전히 동일하며, 전담 에이전트의 맞춤 상담과 사후 관리는 전액 무료입니다.",
          icon: BadgePercent,
          color: "bg-emerald-50 text-emerald-600 border-emerald-200",
        },
        {
          title: "특정 보험사에 묶이지 않은 독립 브로커",
          description:
            "한 보험사 상품만 판매하는 전속 에이전트와 달리, 캘리포니아 주요 건강보험사 대부분과 공식 제휴되어 있습니다. 보험사 판매 목표가 아니라 고객님의 병원, 건강 상태, 예산을 최우선으로 비교합니다.",
          icon: Award,
          color: "bg-blue-50 text-blue-600 border-blue-200",
        },
        {
          title: "주치의·병원 네트워크 및 처방약 사전 검증",
          description:
            "가입 후 다니던 병원이 네트워크 제외라는 사실을 알게 되는 불편을 막아드립니다. UCLA, 시더스-사이나이, 카이저, 서터, 스크립스 등 선호 의료진과 복용 약의 처방약 목록(Formulary)을 가입 전 정확히 확인합니다.",
          icon: Stethoscope,
          color: "bg-teal-50 text-teal-600 border-teal-200",
        },
        {
          title: "가입 이후까지 이어지는 연중 전담 지원",
          description:
            "보험 가입은 끝이 아니라 시작입니다. 청구서 오류 확인, 보험금 이의제기, 주치의 변경, 그리고 매년 정기 갱신 기간의 플랜 재검토까지 고객님 편에서 연중 무료로 지원합니다.",
          icon: Headphones,
          color: "bg-slate-100 text-brand-navy border-slate-200",
        },
      ]
    : [
        {
          title: "100% Free to Consumers & Employers",
          description:
            "In California, health insurance premiums are legally set by the state. You pay the exact same monthly rate whether you buy directly from an insurance carrier or use our agency. Our consultation and ongoing support are completely free.",
          icon: BadgePercent,
          color: "bg-emerald-50 text-emerald-600 border-emerald-200",
        },
        {
          title: "Truly Independent & Carrier-Agnostic",
          description:
            "Unlike captive agents who can only sell one carrier's plans, we are contracted with all top California health insurers. We prioritize your health needs, doctors, and financial budget, not insurance sales quotas.",
          icon: Award,
          color: "bg-blue-50 text-blue-600 border-blue-200",
        },
        {
          title: "Doctor & Hospital Network Verification",
          description:
            "There is nothing more frustrating than enrolling only to discover your doctor is out-of-network. We meticulously cross-check your doctors, medical groups (e.g. UCLA, Cedars, Sutter, Scripps), and Rx drug formularies before you enroll.",
          icon: Stethoscope,
          color: "bg-teal-50 text-teal-600 border-teal-200",
        },
        {
          title: "Year-Round Client Advocacy",
          description:
            "Our service does not stop after enrollment. We remain your dedicated advocate for billing disputes, claims appeals, doctor changes, and annual plan reviews during Open Enrollment every year.",
          icon: Headphones,
          color: "bg-slate-100 text-brand-navy border-slate-200",
        },
      ];

  const comparisonRows = isKo
    ? [
        {
          feature: "상담 및 가입 수수료",
          solo: "$0 (주정부 법정 보험료)",
          broker: "$0 (완전히 동일한 보험료 보장)",
          isPositiveSolo: true,
        },
        {
          feature: "주치의·병원 네트워크 확인",
          solo: "직접 확인 필요 (네트워크 누락 위험)",
          broker: "보험사 디렉토리 직접 대조 검증",
          isPositiveSolo: false,
        },
        {
          feature: "처방약(Rx) 비용 최적화",
          solo: "복잡한 처방약 등급(티어) 직접 검색",
          broker: "복용 약별 등급(티어)·본인부담금 정밀 비교",
          isPositiveSolo: false,
        },
        {
          feature: "청구서 및 보험금 분쟁 지원",
          solo: "영어 콜센터 장시간 대기",
          broker: "한국어 전담 브로커가 보험사에 직접 중재·해결",
          isPositiveSolo: false,
        },
        {
          feature: "매년 정기 플랜 재검토",
          solo: "갱신 마감일 및 변경 사항 놓치기 쉬움",
          broker: "매년 갱신 시기 선제적 맞춤 점검",
          isPositiveSolo: false,
        },
      ]
    : [
        {
          feature: "Advisory & Setup Fee",
          solo: "$0 (State Regulated)",
          broker: "$0 (Guaranteed Same Rate)",
          isPositiveSolo: true,
        },
        {
          feature: "Doctor Network Verification",
          solo: "DIY (Risk of out-of-network error)",
          broker: "Verified directly with carriers",
          isPositiveSolo: false,
        },
        {
          feature: "Prescription Rx Optimization",
          solo: "Complex formulary guesswork",
          broker: "Detailed tier-by-tier cost matching",
          isPositiveSolo: false,
        },
        {
          feature: "Billing & Claim Appeals Support",
          solo: "Long 1-800 hold times",
          broker: "Direct broker escalation support",
          isPositiveSolo: false,
        },
        {
          feature: "Annual Policy Review",
          solo: "Easy to miss renewal deadlines",
          broker: "Proactive annual check-ins",
          isPositiveSolo: false,
        },
      ];

  return (
    <section id="why-us" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal px-3 py-1 bg-brand-teal-50 rounded-full border border-brand-teal-200">
            {isKo ? "독립 브로커의 차이" : "The Independent Broker Difference"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-3">
            {isKo ? (
              <>
                캘리포니아 고객님들이{" "}
                <span className="whitespace-nowrap">울트라 프로 원</span>을 선택하는 이유
              </>
            ) : (
              `Why California Clients Trust ${AGENCY_CONFIG.name}`
            )}
          </h2>
          <p className="text-slate-600 text-base sm:text-[1.0625rem] mt-4 leading-relaxed">
            {isKo
              ? "복잡한 정부 포털과 긴 영어 전화 대기를 혼자 감당하실 필요가 없습니다. 캘리포니아 공인 팀과 함께하면 더 정확하고 든든하게 준비하실 수 있습니다."
              : "Navigating California healthcare alone means navigating complex government portals and 1-800 phone trees. Here is why partnering with our licensed team delivers superior peace of mind."}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-slate-200 bg-white hover:shadow-card transition-all flex items-start gap-5"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${p.color}`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct vs. Ultra Pro One Comparison Table */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-elevated">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h3 className="text-2xl font-bold tracking-tight">
              {isKo
                ? "혼자 온라인 가입 vs. 울트라 프로 원과 함께 가입"
                : "Buying Insurance Alone vs. With Ultra Pro One"}
            </h3>
            <p className="text-slate-300 text-sm mt-2">
              {isKo
                ? "동일한 보험료로 어떤 전문 지원과 혜택의 차이가 있는지 직접 비교해 보세요."
                : "See what makes our advisory approach the smarter choice for California residents."}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-700 text-xs font-bold uppercase text-slate-300">
                  <th className="py-3.5 px-4">{isKo ? "비교 항목" : "Feature / Benefit"}</th>
                  <th className="py-3.5 px-4 text-slate-300">
                    {isKo ? "혼자 온라인 가입" : "Enrolling Solo Online"}
                  </th>
                  <th className="py-3.5 px-4 text-brand-teal-300 bg-slate-800/70 rounded-t-xl">
                    {isKo ? "울트라 프로 원과 함께" : "With Ultra Pro One"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-3.5 px-4 font-semibold text-white">{row.feature}</td>
                    <td className={`py-3.5 px-4 ${row.isPositiveSolo ? "text-slate-200" : "text-rose-200"}`}>
                      {row.isPositiveSolo ? (
                        row.solo
                      ) : (
                        <div className="flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-rose-300 shrink-0" />
                          <span>{row.solo}</span>
                        </div>
                      )}
                    </td>
                    <td
                      className={`py-3.5 px-4 font-semibold bg-slate-800/70 ${
                        row.isPositiveSolo ? "font-bold text-emerald-300" : "text-brand-teal-200"
                      } ${idx === comparisonRows.length - 1 ? "rounded-b-xl" : ""}`}
                    >
                      {row.isPositiveSolo ? (
                        row.broker
                      ) : (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{row.broker}</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
