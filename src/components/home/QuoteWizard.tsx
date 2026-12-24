"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Check,
  ArrowRight,
  ArrowLeft,
  Users,
  Building,
  CheckCircle2,
  Phone,
  Calculator,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { submitLeadForm } from "@/lib/forms/submitLeadForm";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

export default function QuoteWizard() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const isKo = lang === "ko";

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    coverageType: "medicare",
    priority: "keep-doctor",
    zipCode: "90001",
    fullName: "",
    phone: "",
    email: "",
  });
  const [isCompleted, setIsCompleted] = useState(false);
  const [confirmationEmailSent, setConfirmationEmailSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const coverageOptions = [
    {
      id: "medicare",
      title: t.wizardOpt1Title,
      subtitle: t.wizardOpt1Sub,
      icon: ShieldCheck,
    },
    {
      id: "covered-ca",
      title: t.wizardOpt2Title,
      subtitle: t.wizardOpt2Sub,
      icon: Users,
    },
    {
      id: "group-health",
      title: t.wizardOpt3Title,
      subtitle: t.wizardOpt3Sub,
      icon: Building,
    },
  ];

  const priorityOptions = [
    {
      id: "keep-doctor",
      title: t.wizardPri1Title,
      description: t.wizardPri1Desc,
    },
    {
      id: "lowest-premium",
      title: t.wizardPri2Title,
      description: t.wizardPri2Desc,
    },
    {
      id: "rx-drugs",
      title: t.wizardPri3Title,
      description: t.wizardPri3Desc,
    },
    {
      id: "comprehensive-benefits",
      title: t.wizardPri4Title,
      description: t.wizardPri4Desc,
    },
  ];

  const getSelectedCoverageLabel = () =>
    coverageOptions.find((o) => o.id === formData.coverageType)?.title || formData.coverageType;

  const getSelectedPriorityLabel = () =>
    priorityOptions.find((p) => p.id === formData.priority)?.title || formData.priority;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitLeadForm({
        formType: "quote-request",
        netlifySubject: "New quote request (%{submissionId})",
        name: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        service: formData.coverageType,
        zipCode: formData.zipCode,
        priority: formData.priority,
        notes: `Preferred UI language: ${lang}`,
      });

      setConfirmationEmailSent(result.confirmationEmailSent);
      setIsCompleted(true);
    } catch (err) {
      console.error("Quote submit error:", err);
      setSubmitError(
        err instanceof Error && err.message !== "Form submission failed"
          ? err.message
          : isKo
          ? `죄송합니다. 현재 요청을 전송할 수 없습니다. 잠시 후 다시 시도하거나 ${AGENCY_CONFIG.phone}로 직접 전화해 주세요.`
          : `Sorry, your quote request could not be sent right now. Please try again or call us directly at ${AGENCY_CONFIG.phone}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="quote-wizard" className="py-20 bg-white border-b border-slate-200 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wizard Container */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl shadow-soft overflow-hidden">
          {/* Header */}
          <div className="bg-brand-navy p-6 sm:p-8 text-white relative">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-brand-teal-300 flex items-center gap-1.5 mb-1">
                  <Calculator className="w-4 h-4 shrink-0" />
                  {t.wizardTag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {t.wizardTitle}
                </h3>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-semibold whitespace-nowrap">
                {isKo ? "상담 수수료 $0" : "$0 Broker Fee"}
              </span>
            </div>

            {/* Step Progress Indicators */}
            {!isCompleted && (
              <div className="flex items-center gap-3 mt-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex-1 flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all shrink-0 ${
                        step === i
                          ? "bg-brand-teal text-white ring-4 ring-brand-teal/20"
                          : step > i
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-700 text-slate-300"
                      }`}
                    >
                      {step > i ? <Check className="w-4 h-4" /> : i}
                    </div>
                    <span
                      className={`text-xs font-medium hidden sm:inline ${
                        step >= i ? "text-slate-100" : "text-slate-400"
                      }`}
                    >
                      {i === 1
                        ? isKo
                          ? "보험 유형"
                          : "Coverage Type"
                        : i === 2
                        ? isKo
                          ? "핵심 우선순위"
                          : "Your Priorities"
                        : isKo
                        ? "지역 및 연락처"
                        : "Contact & ZIP"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Body */}
          <div className="p-6 sm:p-8">
            {isCompleted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">
                  {isKo ? "맞춤 견적 요청이 접수되었습니다!" : "Proposal Request Received!"}
                </h4>
                <p className="text-slate-600 text-sm max-w-md mx-auto mb-4 leading-relaxed">
                  {isKo ? (
                    <>
                      <strong>{formData.fullName}</strong> 고객님, 감사합니다.{" "}
                      <strong>{AGENCY_CONFIG.name}</strong>의 캘리포니아 공인 브로커가 우편번호{" "}
                      <strong>{formData.zipCode}</strong> 지역 기준 최적의 플랜을 비교해 드리겠습니다.
                    </>
                  ) : (
                    <>
                      Thank you, <strong>{formData.fullName}</strong>. A licensed independent California broker from{" "}
                      <strong>{AGENCY_CONFIG.name}</strong> will compare plans matching your criteria in California ZIP code{" "}
                      <strong>{formData.zipCode}</strong>.
                    </>
                  )}
                </p>

                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl p-3.5 text-xs mb-5 max-w-md mx-auto text-left flex items-start gap-2 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>{isKo ? "접수 완료:" : "Request Received:"}</strong>{" "}
                    {isKo ? (
                      confirmationEmailSent ? (
                        <>
                          <strong>{formData.email}</strong>로 확인 이메일을 발송했습니다. 담당 한국어 공인 에이전트가 <strong>{formData.phone}</strong>로 곧 연락드리겠습니다.
                        </>
                      ) : (
                        <>
                          담당 한국어 공인 에이전트에게 전달되었으며 <strong>{formData.phone}</strong>로 곧 연락드리겠습니다.
                        </>
                      )
                    ) : confirmationEmailSent ? (
                      <>
                        A confirmation email has been sent to <strong>{formData.email}</strong>. Our licensed California brokerage team has been notified and will reach out to you directly at <strong>{formData.phone}</strong>.
                      </>
                    ) : (
                      <>
                        Our licensed California brokerage team has been notified and will reach out to you directly at <strong>{formData.phone}</strong>.
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 max-w-md mx-auto text-left text-xs text-slate-700 space-y-2 mb-6">
                  <div className="flex justify-between gap-2 py-1 border-b border-slate-100">
                    <span className="text-slate-500">{isKo ? "선택한 보험:" : "Selected Coverage:"}</span>
                    <span className="font-bold text-brand-navy text-right">{getSelectedCoverageLabel()}</span>
                  </div>
                  <div className="flex justify-between gap-2 py-1 border-b border-slate-100">
                    <span className="text-slate-500">{isKo ? "우선순위:" : "Primary Goal:"}</span>
                    <span className="font-bold text-slate-800 text-right">{getSelectedPriorityLabel()}</span>
                  </div>
                  <div className="flex justify-between gap-2 py-1 border-b border-slate-100">
                    <span className="text-slate-500">{isKo ? "우편번호 (ZIP):" : "ZIP Code:"}</span>
                    <span className="font-bold text-slate-800">{formData.zipCode}</span>
                  </div>
                  <div className="flex justify-between gap-2 py-1">
                    <span className="text-slate-500">{isKo ? "연락처:" : "Direct Phone:"}</span>
                    <span className="font-bold text-slate-800">{formData.phone}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`tel:${AGENCY_CONFIG.rawPhone}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-teal text-white font-semibold text-sm hover:bg-brand-teal-700 transition whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    {isKo
                      ? `지금 에이전트와 통화 (${AGENCY_CONFIG.phone})`
                      : `Speak with an Agent Now (${AGENCY_CONFIG.phone})`}
                  </a>
                  <button
                    onClick={() => {
                      setIsCompleted(false);
                      setConfirmationEmailSent(false);
                      setStep(1);
                    }}
                    className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition cursor-pointer"
                  >
                    {isKo ? "다른 견적 다시 요청하기" : "Start Another Quote"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {/* STEP 1: Coverage Type */}
                {step === 1 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="mb-4">
                      <h4 className="text-lg font-bold text-slate-900">
                        {t.wizardStep1Title}
                      </h4>
                      <p className="text-slate-600 text-xs sm:text-sm mt-0.5">
                        {t.wizardStep1Sub}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5">
                      {coverageOptions.map((opt) => {
                        const Icon = opt.icon;
                        const isSelected = formData.coverageType === opt.id;
                        return (
                          <div
                            key={opt.id}
                            onClick={() => setFormData({ ...formData, coverageType: opt.id })}
                            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                              isSelected
                                ? "border-brand-teal bg-white shadow-md ring-2 ring-brand-teal/20"
                                : "border-slate-200 bg-white hover:border-slate-300"
                            }`}
                          >
                            <div className="flex items-center gap-4 min-w-0">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                                  isSelected
                                    ? "bg-brand-teal text-white"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                <Icon className="w-6 h-6" />
                              </div>
                              <div className="min-w-0">
                                <h5 className="font-bold text-slate-900 text-sm sm:text-base">
                                  {opt.title}
                                </h5>
                                <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5 leading-relaxed">
                                  {opt.subtitle}
                                </p>
                              </div>
                            </div>
                            <div
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? "border-brand-teal bg-brand-teal text-white"
                                  : "border-slate-300"
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-6 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition flex items-center gap-2 cursor-pointer"
                      >
                        <span>{t.wizardContinuePri}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Priorities */}
                {step === 2 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="mb-4">
                      <h4 className="text-lg font-bold text-slate-900">
                        {t.wizardStep2Title}
                      </h4>
                      <p className="text-slate-600 text-xs sm:text-sm mt-0.5">
                        {t.wizardStep2Sub}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {priorityOptions.map((p) => {
                        const isSelected = formData.priority === p.id;
                        return (
                          <div
                            key={p.id}
                            onClick={() => setFormData({ ...formData, priority: p.id })}
                            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                              isSelected
                                ? "border-brand-teal bg-white shadow-md ring-2 ring-brand-teal/20"
                                : "border-slate-200 bg-white hover:border-slate-300"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <h5 className="font-bold text-slate-900 text-sm">
                                  {p.title}
                                </h5>
                                <div
                                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? "border-brand-teal bg-brand-teal text-white"
                                      : "border-slate-300"
                                  }`}
                                >
                                  {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                                </div>
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {p.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        {t.wizardBack}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-6 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition flex items-center gap-2 cursor-pointer"
                      >
                        <span>{t.wizardContinueLoc}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: ZIP Code & Contact */}
                {step === 3 && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="mb-4">
                      <h4 className="text-lg font-bold text-slate-900">
                        {t.wizardStep3Title}
                      </h4>
                      <p className="text-slate-600 text-xs sm:text-sm mt-0.5">
                        {t.wizardStep3Sub}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          {t.wizardZipLabel}
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          value={formData.zipCode}
                          onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                          placeholder={isKo ? "예: 92618" : "e.g. 90210"}
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          {t.wizardNameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder={isKo ? "예: 홍길동 / Gil Dong Hong" : "e.g. John Doe"}
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          {t.wizardPhoneLabel}
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(555) 000-0000"
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          {t.wizardEmailLabel}
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={isKo ? "예: name@example.com" : "john@example.com"}
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>
                    </div>

                    <div className="text-xs text-slate-600 leading-relaxed pt-1 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                      <span>
                        {isKo ? (
                          <>
                            <strong>강요 없는 무료 상담 및 스팸 방지:</strong> 입력하신 연락처는 {AGENCY_CONFIG.name} 공인 에이전트가 맞춤 플랜 비교를 안내하는 용도로만 사용되며 외부에 판매·공유되지 않습니다.
                          </>
                        ) : (
                          <>
                            <strong>Zero Pressure &amp; No Spam:</strong> Your contact info is strictly used by licensed agents at {AGENCY_CONFIG.name} to compile your health plan options. We never sell your personal data.
                          </>
                        )}
                      </span>
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-3 text-xs flex items-start gap-2"
                      >
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="pt-4 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        {t.wizardBack}
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-7 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-700 disabled:opacity-75 text-white font-semibold text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>{isKo ? "견적 요청 전송 중..." : "Sending Quote Request..."}</span>
                          </>
                        ) : (
                          <>
                            <span>{t.wizardSubmit}</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
