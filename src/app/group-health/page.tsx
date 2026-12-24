"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/shared/ConsultationModal";
import {
  Building2,
  CheckCircle2,
  Phone,
  ArrowRight,
  TrendingUp,
  Percent,
  Laptop,
  Users2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";

export default function GroupHealthPage() {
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
                {isKo ? "기업 그룹 건강보험" : "Group Health & Employee Benefits"}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/20 text-brand-teal-200 border border-brand-teal/35 text-xs font-semibold mb-4">
                  <Building2 className="w-4 h-4 text-brand-teal-300 shrink-0" />
                  {isKo
                    ? "캘리포니아 소규모 기업 전문 • 직원 1–100인"
                    : "California Small Business Specialists • 1 to 100 Employees"}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight">
                  {isKo
                    ? "우수 인재를 영입하고 유지하는 캘리포니아 기업 그룹 건강보험"
                    : "Group Health Benefits That Attract & Retain Top Talent"}
                </h1>
                <p className="text-slate-200 text-base sm:text-[1.0625rem] mt-4 leading-relaxed max-w-2xl">
                  {isKo
                    ? "건강보험은 캘리포니아 직원들이 가장 중요하게 보는 복지 혜택입니다. 회사 예산을 안정적으로 유지하면서 100% 경비 처리와 세금 절감 혜택을 극대화하는 맞춤형 PPO·HMO·HSA 플랜을 설계해 드립니다."
                    : "Health insurance is the #1 benefit California employees look for. We help small and mid-sized employers build custom PPO, HMO, and HSA packages that maximize tax write-offs while keeping company costs predictable."}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 mt-7">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-semibold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <TrendingUp className="w-4 h-4 shrink-0" />
                    <span>{isKo ? "맞춤 기업 단체보험 제안서 요청" : "Request Custom Employer Proposal"}</span>
                  </button>
                  <Link
                    href="/forms/group-health-application"
                    className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/25 transition flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Lock className="w-4 h-4 text-brand-teal-300 shrink-0" />
                    <span>{isKo ? "기업 그룹 건강보험 신청서" : "Small Group Application"}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-200">
                  <Phone className="w-4 h-4 text-brand-teal-300 shrink-0" />
                  <span>{isKo ? "캘리포니아 기업 상담 직통:" : "Direct California Employer Line:"}</span>
                  <a
                    href={`tel:${AGENCY_CONFIG.rawPhone}`}
                    className="font-bold text-white hover:text-brand-teal-300 underline underline-offset-4 whitespace-nowrap"
                  >
                    {AGENCY_CONFIG.phone}
                  </a>
                </div>
              </div>

              {/* Right Quick-Reference Card */}
              <div className="lg:col-span-5">
                <div className="bg-slate-900/85 border border-slate-700/80 rounded-2xl p-6 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-300">
                        {isKo ? "사업주 핵심 요약" : "Employer At-a-Glance"}
                      </span>
                      <h2 className="text-lg font-bold text-white mt-0.5">
                        {isKo ? "캘리포니아 스몰 그룹 프로그램" : "California Small Group Program"}
                      </h2>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-brand-teal-300 shrink-0" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/70">
                      <div className="text-xl font-bold text-brand-teal-300">
                        {isKo ? "1 – 100인" : "1 – 100"}
                      </div>
                      <div className="text-xs text-slate-200 mt-0.5">
                        {isKo ? "가입 가능 W-2 직원" : "Eligible W-2 Staff"}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/70">
                      <div className="text-xl font-bold text-emerald-300">100%</div>
                      <div className="text-xs text-slate-200 mt-0.5">
                        {isKo ? "사업체 경비 공제" : "Tax Deductible"}
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-200 pt-1">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "직원별 맞춤 HMO·PPO·HSA 복수 플랜 선택 지원"
                          : "Multi-carrier HMO, PPO & HSA employee choice"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "Section 125 POP 도입으로 급여세(FICA) 절감"
                          : "Section 125 POP payroll tax reduction setup"}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "브로커 수수료 $0 · 매년 갱신 및 청구 전담 관리"
                          : "$0 broker fee — dedicated annual renewal advocacy"}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Business Advantages */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs uppercase font-bold tracking-wider text-brand-teal">
                {isKo ? "기업 도입 효과" : "Employer ROI"}
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2 tracking-tight">
                {isKo
                  ? "캘리포니아 사업체가 그룹 건강보험을 도입하는 이유"
                  : "Why Provide Group Coverage in California?"}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                {isKo
                  ? "체계적인 플랜 설계를 통해 단체 건강보험을 단순 비용이 아닌 인재 확보와 합법적 절세 전략으로 전환할 수 있습니다."
                  : "Smart plan designs turn an employer health insurance program from a cost center into a powerful recruiting and tax-saving advantage."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-brand-navy-50 text-brand-navy border border-brand-navy-100 flex items-center justify-center mb-6">
                  <Percent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {isKo ? "100% 사업체 경비 처리" : "100% Tax Deductible"}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isKo
                    ? "회사가 부담하는 보험료는 일반 사업 경비로 100% 세금 공제됩니다. 또한 직원 부담분은 Section 125 POP를 통해 세전 공제되어 회사의 급여세(FICA) 부담까지 낮춰 줍니다."
                    : "Employer premium contributions are 100% tax-deductible as ordinary business expenses. Additionally, employee contributions are deducted on a pre-tax basis (Section 125 POP), lowering your FICA and payroll taxes."}
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 flex items-center justify-center mb-6">
                  <Users2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {isKo ? "우수 인재 채용 및 장기 근속" : "Talent Recruitment & Loyalty"}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isKo
                    ? "캘리포니아의 유능한 인재들은 입사 전 복지 혜택을 꼼꼼히 비교합니다. 블루쉴드, 카이저, 앤섬 등 신뢰도 높은 건강보험 제공은 이직률을 낮추고 팀의 만족도를 높여 줍니다."
                    : "Top California candidates compare benefits before accepting an offer. Offering quality Blue Shield, Kaiser, or Anthem coverage cuts turnover and keeps your team productive and healthy."}
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-brand-teal border border-teal-200 flex items-center justify-center mb-6">
                  <Laptop className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {isKo ? "간편한 디지털 HR 관리" : "Paperless HR Administration"}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {isKo
                    ? "종이 서류 대신 간편한 온라인 직원 가입 포털을 구축해 드립니다. 신규 입사자 등록, 연례 갱신, COBRA 및 청구 문의를 저희 에이전시가 연중 전담 지원합니다."
                    : "We set your business up with digital enrollment portals. New hires enroll online, benefits stay updated, and our agency provides continuous support for renewals, COBRA, and billing questions."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Small Business Eligibility Requirements */}
        <section className="py-16 bg-slate-50 border-t border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                {isKo ? "캘리포니아 스몰 그룹 가입 요건 체크" : "California Small Group Requirements Quick Check"}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mb-6">
                {isKo
                  ? "캘리포니아 소규모 기업 단체 건강보험 가입 시 일반적으로 아래 요건이 필요합니다."
                  : "To establish a California small group health insurance plan, you generally need:"}
              </p>

              <div className="space-y-3.5 text-sm text-slate-700 leading-relaxed">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>{isKo ? "직원 1–100인:" : "1 to 100 Eligible Employees:"}</strong>{" "}
                    {isKo
                      ? "일반적으로 대표자 외 1명 이상의 W-2 직원이 필요합니다."
                      : "At least one non-owner W-2 employee is typically required."}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>{isKo ? "캘리포니아 사업장 등록:" : "Active California Business Presence:"}</strong>{" "}
                    {isKo
                      ? "유효한 연방 사업자번호(EIN)와 캘리포니아 DE-9C 분기 급여 보고서(또는 급여 명세 요약)가 필요합니다."
                      : "Valid Federal EIN and California DE-9C quarterly wage report (or payroll summary)."}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>{isKo ? "사업주 보험료 분담:" : "Employer Contribution:"}</strong>{" "}
                    {isKo
                      ? "일반적으로 기본 플랜 기준 직원 본인 보험료의 50% 이상을 사업주가 부담합니다."
                      : "The employer typically contributes at least 50% of the employee-only premium for the base plan."}
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-slate-600">
                  {isKo
                    ? "연말 특별 완화 기간(Relaxed Participation)에는 최소 참여율 조건이 완화될 수 있습니다."
                    : "Special enrollment waivers available during Year-End Relaxed Participation periods."}
                </div>
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-navy hover:bg-brand-navy-800 text-white font-semibold text-sm transition cursor-pointer whitespace-nowrap"
                >
                  {isKo ? "기업 단체보험 무료 검토 예약" : "Schedule Employer Group Review"}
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
        defaultService="Group Health"
      />
    </div>
  );
}
