"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/shared/ConsultationModal";
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Phone,
  ArrowRight,
  AlertCircle,
  Pill,
  Lock,
  Clock,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

export default function MedicarePage() {
  const { lang } = useLanguage();
  const isKo = lang === "ko";
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-brand-navy-950 via-brand-navy to-slate-900 text-white py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-6 flex items-center gap-2">
              <Link href="/" className="hover:text-brand-teal-300 transition">
                {isKo ? "홈" : "Home"}
              </Link>
              <span className="text-slate-500">/</span>
              <span className="text-white font-semibold">
                {isKo ? "메디케어 솔루션" : "Medicare Solutions"}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/35 text-xs font-semibold mb-4">
                  <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" />
                  {isKo
                    ? "메디케어 전문 상담 • 65세 이상 및 대상자"
                    : "Medicare Advisory Services • Age 65+ & Eligible Beneficiaries"}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight">
                  {isKo
                    ? "캘리포니아 메디케어, 쉽고 명확하게 비교하세요"
                    : "Medicare Made Simple in California"}
                </h1>
                <p className="text-slate-200 text-base sm:text-[1.0625rem] mt-4 leading-relaxed max-w-2xl">
                  {isKo ? (
                    <>
                      65세 신규 가입을 앞두고 계시거나 연례 변경 기간(AEP)에 플랜을 점검하시나요? 캘리포니아 주요 보험사의{" "}
                      <strong className="font-semibold text-white">메디케어 어드밴티지(파트 C)</strong>,{" "}
                      <strong className="font-semibold text-white">메디케어 서플리먼트(메디갭)</strong>,{" "}
                      <strong className="font-semibold text-white">파트 D 처방약 플랜</strong>을 $0 상담 수수료로 비교해 드립니다.
                    </>
                  ) : (
                    <>
                      Turning 65 or reviewing your coverage during Annual Enrollment? We help you compare{" "}
                      <strong className="font-semibold text-white">Medicare Advantage (Part C)</strong>,{" "}
                      <strong className="font-semibold text-white">Medicare Supplement (Medigap)</strong>, and{" "}
                      <strong className="font-semibold text-white">Part D Drug Plans</strong> from California&apos;s leading carriers—with $0 broker fees.
                    </>
                  )}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 mt-7">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-semibold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>{isKo ? "무료 메디케어 상담 예약하기" : "Schedule Free Medicare Consultation"}</span>
                  </button>
                  <Link
                    href="/forms/medicare-application"
                    className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/25 transition flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Lock className="w-4 h-4 text-brand-teal-300 shrink-0" />
                    <span>{isKo ? "메디케어 온라인 신청서" : "Medicare Application"}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-200">
                  <Phone className="w-4 h-4 text-brand-teal-300 shrink-0" />
                  <span>
                    {isKo ? "메디케어 공인 전문가 직통 상담:" : "Speak with a licensed Medicare specialist:"}
                  </span>
                  <a
                    href={`tel:${AGENCY_CONFIG.rawPhone}`}
                    className="font-bold text-white hover:text-brand-teal-300 underline underline-offset-4 whitespace-nowrap"
                  >
                    {AGENCY_CONFIG.phone}
                  </a>
                </div>
              </div>

              {/* Right Quick-Reference Card: Key Medicare Deadlines */}
              <div className="lg:col-span-5">
                <div className="bg-slate-900/85 border border-slate-700/80 rounded-2xl p-6 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-300">
                        {isKo ? "메디케어 핵심 일정" : "Key Medicare Deadlines"}
                      </span>
                      <h2 className="text-lg font-bold text-white mt-0.5">
                        {isKo ? "지연 가입 벌금을 예방하세요" : "Avoid Late Enrollment Penalties"}
                      </h2>
                    </div>
                    <Clock className="w-6 h-6 text-brand-teal-300 shrink-0" />
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/70">
                      <div className="font-bold text-white">
                        {isKo ? "65세 최초 등록 기간 (IEP · 총 7개월)" : "Turning 65 (IEP — 7 Months)"}
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-200 mt-1 leading-relaxed">
                        {isKo
                          ? "65세 생일 달 기준 전 3개월, 생일 달, 후 3개월 동안 가입하실 수 있습니다."
                          : "3 months before your 65th birth month, your birth month, and 3 months after."}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/70">
                      <div className="font-bold text-white">
                        {isKo ? "연례 변경 기간 (AEP · 10월 15일 – 12월 7일)" : "Annual Enrollment (Oct 15 – Dec 7)"}
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-200 mt-1 leading-relaxed">
                        {isKo
                          ? "다음 해 파트 C 어드밴티지 혜택 및 파트 D 처방약 목록 변경 사항을 점검하는 시기입니다."
                          : "Review Part C Advantage & Part D drug formularies for next year's changes."}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/70">
                      <div className="font-bold text-white">
                        {isKo ? "캘리포니아 생일 규정 (메디갭 전환)" : "California Birthday Rule (Medigap)"}
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-200 mt-1 leading-relaxed">
                        {isKo
                          ? "매년 생일 이후 60일간 건강 심사 없이 동일하거나 하위 등급의 메디갭 플랜으로 변경할 수 있습니다."
                          : "60 days following your birthday each year to switch to an equal or lesser Medigap plan without medical underwriting."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Medicare Advantage vs. Supplement */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs uppercase font-bold tracking-wider text-brand-teal">
                {isKo ? "핵심 플랜 비교" : "Side-by-Side Comparison"}
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2 tracking-tight">
                {isKo
                  ? "메디케어 어드밴티지 vs. 메디케어 서플리먼트(메디갭)"
                  : "Medicare Advantage vs. Medicare Supplement (Medigap)"}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                {isKo
                  ? "오리지널 메디케어(파트 A·B)의 본인 부담금을 보완하는 두 가지 대표 방식입니다. 고객님의 병원 이용 패턴과 예산에 맞는 선택을 도와드립니다."
                  : "Both paths provide vital protection beyond Original Medicare (Parts A & B). Which option fits your lifestyle and budget?"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Option A: Advantage */}
              <div className="p-8 rounded-3xl bg-slate-50 border-2 border-slate-200 hover:border-brand-navy/30 shadow-sm flex flex-col justify-between transition">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-brand-navy-50 text-brand-navy border border-brand-navy-200 text-xs font-bold uppercase tracking-wider mb-4">
                    {isKo ? "메디케어 어드밴티지 (파트 C)" : "Medicare Advantage (Part C)"}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {isKo ? "올인원 통합 혜택과 낮은 보험료" : "All-In-One Convenience"}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                    {isKo
                      ? "메디케어 승인 민간 보험 플랜(HMO/PPO)으로 입원(파트 A), 외래(파트 B), 처방약(파트 D)을 카드 한 장으로 통합 보장합니다."
                      : "Private health plans approved by Medicare (HMO or PPO). They bundle Part A (hospital), Part B (medical), and usually Part D (prescriptions) into one single member card."}
                  </p>

                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        {isKo ? (
                          <>파트 B 보험료 외에 <strong>월 $0 또는 매우 저렴한 추가 보험료</strong> 플랜이 많습니다.</>
                        ) : (
                          <>Often <strong>$0 or low monthly plan premium</strong> beyond standard Part B.</>
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "대부분의 플랜에 파트 D 처방약 보장이 기본 포함되어 있습니다."
                          : "Includes built-in prescription drug coverage (Part D) in most plans."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "정기 치과, 안과, 보청기, OTC 건강용품 지원금, 피트니스 멤버십 등 추가 혜택이 풍부합니다."
                          : "Added supplemental perks: Routine dental cleanings, vision exams, hearing aids, OTC allowances, and gym memberships (SilverSneakers)."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "유의 사항: 지정된 HMO/PPO 네트워크 내 병원을 이용하며, 진료 시 항목별 코페이가 발생합니다."
                          : "Network consideration: You use in-network doctors (HMO/PPO) and pay copays as you use services."}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-full py-3 px-4 rounded-xl bg-brand-navy hover:bg-brand-navy-800 text-white font-semibold text-sm transition cursor-pointer"
                  >
                    {isKo ? "거주 카운티 어드밴티지 플랜 비교하기" : "Compare Advantage Plans in My County"}
                  </button>
                </div>
              </div>

              {/* Option B: Supplement */}
              <div className="p-8 rounded-3xl bg-slate-50 border-2 border-teal-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-900 border border-teal-300 text-xs font-bold uppercase tracking-wider mb-4">
                    {isKo ? "메디케어 서플리먼트 (메디갭 플랜 G / N)" : "Medicare Supplement (Medigap - Plan G / N)"}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {isKo ? "미국 전역 자유로운 병원 선택" : "Total Doctor Freedom"}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                    {isKo
                      ? "오리지널 메디케어가 보장하지 않는 나머지 20% 공동부담금, 코페이, 디덕터블 공백을 채워 주는 보조 보험입니다."
                      : "Supplemental policies that pay the “gaps” in Original Medicare (copayments, coinsurance, and deductibles)."}
                  </p>

                  <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                      <span>
                        {isKo ? (
                          <><strong>미국 전역 메디케어 수용 모든 병원과 전문의</strong>를 리퍼럴(의뢰서) 없이 자유롭게 방문합니다.</>
                        ) : (
                          <><strong>See any doctor in the USA</strong> who accepts Medicare—no network constraints, no referrals required.</>
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "예측 가능한 의료비: 플랜 G 기준 연간 파트 B 소액 디덕터블 충족 후 메디케어 승인 의료비 100%가 보장됩니다."
                          : "Predictable costs: With Plan G, after meeting the annual Part B deductible, 100% of Medicare-covered medical bills are covered."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "향후 건강 상태 변화와 관계없이 평생 갱신이 보장됩니다."
                          : "Guaranteed renewable for life regardless of future health conditions."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "유의 사항: 월 보험료가 어드밴티지보다 높으며, 별도의 파트 D 처방약 플랜에 함께 가입해야 합니다."
                          : "Higher monthly premium; pairs with a separate standalone Part D prescription drug plan."}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-full py-3 px-4 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition cursor-pointer"
                  >
                    {isKo ? "플랜 G 및 플랜 N 보험료 비교하기" : "Compare Plan G & N Rates"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Prescription Drug Formulary Review */}
        <section className="py-16 bg-slate-50 border-t border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mx-auto mb-4">
              <Pill className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              {isKo ? "처방약 목록(Formulary) 무료 정밀 검토" : "Prescription Drug Formulary Review"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto leading-relaxed">
              {isKo
                ? "캘리포니아 메디케어 플랜마다 보장하는 처방약 목록(Formulary)과 티어가 다릅니다. 같은 약도 보험사에 따라 월 $10에서 $120 이상 차이 날 수 있습니다. 상담 시 복용 중인 약 목록을 알려 주시면 가장 유리한 플랜을 찾아드립니다."
                : "Every California Medicare plan maintains its own list of covered medications (formulary). One insurer might charge $10/month for your prescription while another charges $120. Share your medication list during your consultation—we check every tier to protect your budget."}
            </p>
            <div className="mt-6">
              <button
                onClick={() => setModalOpen(true)}
                className="px-6 py-3 rounded-xl bg-brand-navy hover:bg-brand-navy-800 text-white font-semibold text-sm transition cursor-pointer"
              >
                {isKo ? "무료 처방약 비용 확인 요청하기" : "Request Free Rx Formulary Check"}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService="Medicare"
      />
    </div>
  );
}
