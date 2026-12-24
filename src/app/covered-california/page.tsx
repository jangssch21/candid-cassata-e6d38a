"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/shared/ConsultationModal";
import {
  HeartPulse,
  CheckCircle2,
  Phone,
  ArrowRight,
  DollarSign,
  ShieldCheck,
  Lock,
  Calendar,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

export default function CoveredCaliforniaPage() {
  const { lang } = useLanguage();
  const isKo = lang === "ko";
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-teal-950 via-brand-navy to-slate-900 text-white py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-6 flex items-center gap-2">
              <Link href="/" className="hover:text-brand-teal-300 transition">
                {isKo ? "홈" : "Home"}
              </Link>
              <span className="text-slate-500">/</span>
              <span className="text-white font-semibold">
                {isKo ? "커버드 캘리포니아" : "Covered California"}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-200 border border-teal-400/35 text-xs font-semibold mb-4">
                  <HeartPulse className="w-4 h-4 text-teal-300 shrink-0" />
                  {isKo
                    ? "커버드 캘리포니아 공인 에이전시 • 개인 및 가족 플랜"
                    : "Covered California Certified Agency • Individual & Family Plans"}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight">
                  {isKo
                    ? "캘리포니아 정부 보조금으로 합리적인 건강보험 가입"
                    : "Get Covered with California Subsidies"}
                </h1>
                <p className="text-slate-200 text-base sm:text-[1.0625rem] mt-4 leading-relaxed max-w-2xl">
                  {isKo
                    ? "많은 캘리포니아 가정이 연방 및 주정부 보험료 지원을 받을 수 있습니다. 공인 에이전트가 가구 소득에 맞는 최대 보조금과 최적의 플랜을 $0 상담 수수료로 정확히 비교해 드립니다."
                    : "Most Californians qualify for federal and state financial assistance. Our certified Covered California agents verify your household subsidy eligibility and compare plans—at $0 broker cost."}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 mt-7">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-semibold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <DollarSign className="w-4 h-4 shrink-0" />
                    <span>{isKo ? "내 커버드 CA 보조금 확인하기" : "Check My Covered CA Subsidy"}</span>
                  </button>
                  <Link
                    href="/forms/ifp-application"
                    className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/25 transition flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Lock className="w-4 h-4 text-brand-teal-300 shrink-0" />
                    <span>{isKo ? "개인/가족 건강보험 신청서" : "Individual & Family Plan Application"}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-200">
                  <Phone className="w-4 h-4 text-brand-teal-300 shrink-0" />
                  <span>{isKo ? "전화로 빠르게 확인하시겠어요?" : "Prefer to check by phone?"}</span>
                  <a
                    href={`tel:${AGENCY_CONFIG.rawPhone}`}
                    className="font-bold text-white hover:text-brand-teal-300 underline underline-offset-4 whitespace-nowrap"
                  >
                    {AGENCY_CONFIG.phone}
                  </a>
                  <span className="text-slate-300">
                    {isKo ? "· 캘리포니아 직통 라인" : "• Direct California Line"}
                  </span>
                </div>
              </div>

              {/* Right Quick-Reference Card */}
              <div className="lg:col-span-5">
                <div className="bg-slate-900/85 border border-slate-700/80 rounded-2xl p-6 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-300">
                        {isKo ? "커버드 CA 핵심 점검" : "California ACA Snapshot"}
                      </span>
                      <h2 className="text-lg font-bold text-white mt-0.5">
                        {isKo ? "상담 시 확인해 드리는 항목" : "What We Check For You"}
                      </h2>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-brand-teal-300 shrink-0" />
                  </div>
                  <ul className="space-y-3 text-sm text-slate-200 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">
                          {isKo ? "연방·주정부 보험료 보조금(APTC):" : "APTC & State Subsidies:"}
                        </strong>{" "}
                        {isKo
                          ? "가구 인원과 예상 연소득(MAGI) 기준 매월 절감액을 정확히 산출합니다."
                          : "Exact monthly savings based on your household size and MAGI income."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">
                          {isKo ? "실버 우대 플랜(73/87/94):" : "Enhanced Silver (73–94):"}
                        </strong>{" "}
                        {isKo
                          ? "소득 자격 충족 시 $0 또는 낮은 디덕터블과 $5–$15 진료 코페이 혜택을 확인합니다."
                          : "Unlock $0 or low deductibles and $5–$15 primary care copays if eligible."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">
                          {isKo ? "주치의·병원 네트워크 대조:" : "Doctor & Hospital Verification:"}
                        </strong>{" "}
                        {isKo
                          ? "카이저, 블루쉴드, 앤섬, 헬스넷 등 선호 병원 포함 여부를 먼저 검증합니다."
                          : "Confirm Kaiser, Blue Shield, Anthem, or Health Net networks first."}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-brand-teal-300 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">
                          {isKo ? "정기 및 특별 가입 기간(SEP):" : "Open & Special Enrollment:"}
                        </strong>{" "}
                        {isKo
                          ? "생활 변동 사유 발생 후 60일 이내 연중 가입 절차를 지원합니다."
                          : "Year-round help within 60 days of qualifying life events."}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metal Tier Breakdown */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs uppercase font-bold tracking-wider text-brand-teal">
                {isKo ? "플랜 등급 비교" : "Metal Tier Breakdown"}
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2 tracking-tight">
                {isKo ? "커버드 캘리포니아 메탈 티어 한눈에 보기" : "Understanding Covered California Plan Tiers"}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                {isKo
                  ? "모든 플랜은 예방 진료, 의사 방문, 입원, 처방약, 출산 등 10대 필수 건강 혜택을 동일하게 보장합니다."
                  : "All plans cover the 10 Essential Health Benefits, including preventive care, doctor visits, hospital stays, prescriptions, and maternity care."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Bronze */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded">
                    {isKo ? "브론즈 (Bronze)" : "Bronze Tier"}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-3 mb-2">
                    {isKo ? "가장 낮은 월 보험료" : "Lowest Premium"}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {isKo
                      ? "보험사 약 60% 부담, 본인 약 40% 부담. 평소 병원 방문이 적고 큰 사고·입원 대비와 최저 월 보험료를 원하시는 분께 적합합니다."
                      : "Plan pays ~60%, you pay ~40%. Best for healthy individuals seeking catastrophic protection and the lowest monthly cost."}
                  </p>
                </div>
                <div className="text-xs font-medium text-slate-600 pt-3 border-t border-slate-200">
                  {isKo ? "추천 대상: 병원 방문이 드문 건강한 분" : "Ideal for: Low routine doctor visits"}
                </div>
              </div>

              {/* Silver */}
              <div className="p-6 rounded-2xl bg-teal-50/50 border-2 border-brand-teal flex flex-col justify-between relative shadow-sm">
                <span className="absolute -top-3 right-4 bg-brand-teal text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  {isKo ? "가장 많이 선택" : "Most Popular"}
                </span>
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-900 bg-teal-100 border border-teal-300 px-2.5 py-1 rounded">
                    {isKo ? "실버 70 & 우대(73/87/94)" : "Silver 70 – 94 (CSR)"}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-3 mb-2">
                    {isKo ? "균형 보장 & CSR 우대" : "Balanced & CSR Enhanced"}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    {isKo
                      ? "기본 실버 70은 약 70% 보장하며, 소득 자격 충족 시 실버 73·87·94 우대 플랜으로 디덕터블을 $0 또는 최소 수준으로 낮추고 코페이를 $5–$15로 줄일 수 있습니다."
                      : "Standard Silver 70 pays ~70%. Income-qualifying households unlock Enhanced Silver 73, 87, or 94—cutting deductibles to $0/low and copays to $5–$15."}
                  </p>
                </div>
                <div className="text-xs text-teal-900 font-semibold pt-3 border-t border-teal-200">
                  {isKo ? "추천 대상: 보조금 및 의료비 절감 극대화" : "Ideal for: Maximum subsidy value"}
                </div>
              </div>

              {/* Gold */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-950 bg-amber-200/80 border border-amber-400 px-2.5 py-1 rounded">
                    {isKo ? "골드 (Gold)" : "Gold Tier"}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-3 mb-2">
                    {isKo ? "낮은 진료 코페이" : "Low Copays"}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {isKo
                      ? "보험사 약 80% 부담, 본인 약 20% 부담. 의료 디덕터블 없이 예측 가능한 낮은 코페이로 전문의 진료를 자주 이용하시는 분께 적합합니다."
                      : "Plan pays ~80%, you pay ~20%. Moderate-to-higher monthly premium with predictable copayments and no medical deductible."}
                  </p>
                </div>
                <div className="text-xs font-medium text-slate-600 pt-3 border-t border-slate-200">
                  {isKo ? "추천 대상: 정기적인 전문의 진료 이용" : "Ideal for: Frequent specialist care"}
                </div>
              </div>

              {/* Platinum */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-slate-800 bg-slate-200 border border-slate-300 px-2.5 py-1 rounded">
                    {isKo ? "플래티넘 (Platinum)" : "Platinum Tier"}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-3 mb-2">
                    {isKo ? "디덕터블 $0 최고 보장" : "Zero Deductible"}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {isKo
                      ? "보험사 약 90% 부담, 본인 약 10% 부담. 월 보험료는 가장 높지만 의료 이용 시 본인 부담금이 가장 적은 최상위 보장 플랜입니다."
                      : "Plan pays ~90%, you pay ~10%. Highest monthly premium, but minimal out-of-pocket fees when you use medical care."}
                  </p>
                </div>
                <div className="text-xs font-medium text-slate-600 pt-3 border-t border-slate-200">
                  {isKo ? "추천 대상: 지속적인 치료·고액 처방 필요" : "Ideal for: Ongoing complex treatment"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Special Enrollment Periods */}
        <section className="py-16 bg-slate-50 border-t border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                {isKo ? "정기 가입 기간 외에 보험이 필요하신가요?" : "Need Coverage Outside Open Enrollment?"}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                {isKo ? (
                  <>
                    최근 60일 이내에 아래와 같은 생활 변동 사유가 있으셨다면 <strong>특별 가입 기간(SEP)</strong>을 통해 지금 바로 가입하실 수 있습니다.
                  </>
                ) : (
                  <>
                    You may qualify to enroll today under a <strong>Special Enrollment Period (SEP)</strong> if you experienced any of the following life events within the past 60 days:
                  </>
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm font-semibold text-slate-800">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                  <span>{isKo ? "직장 보험 또는 기존 보험 상실" : "Lost job-based health insurance"}</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                  <span>{isKo ? "캘리포니아로 이주 또는 카운티 이사" : "Moved to or within California"}</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                  <span>{isKo ? "결혼 또는 동거 파트너십 등록" : "Got married or entered domestic partnership"}</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                  <span>{isKo ? "출산 또는 자녀 입양" : "Had a baby or adopted a child"}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-sm text-slate-600">
                  {isKo
                    ? "공인 에이전트가 특별 가입 증빙 서류와 신청 절차를 $0 수수료로 도와드립니다."
                    : "Our certified agents handle the paperwork and verification for your SEP submission at $0 cost."}
                </span>
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition cursor-pointer whitespace-nowrap"
                >
                  {isKo ? "특별 가입(SEP) 자격 확인하기" : "Verify Your SEP Eligibility"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService="Covered California"
      />
    </div>
  );
}
