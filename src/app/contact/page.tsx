"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/shared/ConsultationModal";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Send,
  Loader2,
  AlertCircle,
  Lock,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { submitLeadForm } from "@/lib/forms/submitLeadForm";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/lib/translations";

export default function ContactPage() {
  const { lang } = useLanguage();
  const isKo = lang === "ko";
  const t = TRANSLATIONS[lang];

  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [confirmationEmailSent, setConfirmationEmailSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Medicare",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitLeadForm({
        formType: "contact",
        netlifySubject: "New contact page inquiry (%{submissionId})",
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: formData.service,
        notes: formData.message
          ? `${formData.message} [Language: ${isKo ? "Korean" : "English"}]`
          : `[Language: ${isKo ? "Korean" : "English"}]`,
      });

      setConfirmationEmailSent(result.confirmationEmailSent);
      setSubmitted(true);
    } catch (err) {
      console.error("Contact submit error:", err);
      setSubmitError(
        err instanceof Error && err.message !== "Form submission failed"
          ? err.message
          : isKo
          ? `죄송합니다. 현재 메시지를 전송할 수 없습니다. 잠시 후 다시 시도하거나 ${AGENCY_CONFIG.phone}로 직접 전화해 주세요.`
          : `Sorry, your message could not be sent right now. Please try again or call us directly at ${AGENCY_CONFIG.phone}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      <main className="flex-grow bg-slate-50 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-slate-600 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-brand-teal transition">
              {isKo ? "홈" : "Home"}
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-slate-900 font-semibold">
              {isKo ? "문의하기" : "Contact"}
            </span>
          </nav>

          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal px-3 py-1 bg-brand-teal-50 rounded-full border border-brand-teal-200">
              {isKo ? "무료 상담 문의" : "Get In Touch"}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-3">
              {isKo ? (
                <>
                  <span className="whitespace-nowrap">울트라 프로 원</span>{" "}
                  <span className="whitespace-nowrap">보험 솔루션</span>에 문의하세요
                </>
              ) : (
                `Contact ${AGENCY_CONFIG.name}`
              )}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              {isKo
                ? "캘리포니아 전 지역을 대상으로 부담 없는 $0 무료 상담을 제공합니다. 전화, 이메일 또는 아래 문의 양식으로 편하게 연락해 주세요."
                : "We provide free, no-obligation consultations across California. Reach out by phone, email, or send us a direct message below."}
            </p>
          </div>

          {/* Mobile Quick Tap-to-Call Bar */}
          <div className="lg:hidden mb-6">
            <a
              href={`tel:${AGENCY_CONFIG.rawPhone}`}
              className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-brand-navy text-white shadow-soft"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Phone className="w-4 h-4 text-brand-teal-300 shrink-0" />
                <span className="text-sm font-semibold truncate">
                  {isKo ? "캘리포니아 직통 상담 전화" : "Direct California Line"}
                </span>
              </div>
              <span className="text-sm font-bold text-brand-teal-300 whitespace-nowrap shrink-0">
                {AGENCY_CONFIG.phone}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Form Card — Shown FIRST on mobile (order-1), right column on desktop (lg:order-2) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-card">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">
                      {isKo ? "문의가 접수되었습니다!" : "Message Sent!"}
                    </h2>
                    <p className="text-slate-600 text-sm max-w-md mx-auto mb-6 leading-relaxed">
                      {isKo ? (
                        <>
                          <strong>{AGENCY_CONFIG.name}</strong>에 문의해 주셔서 감사합니다.
                          {confirmationEmailSent && (
                            <>
                              {" "}<strong>{formData.email}</strong>로 접수 확인 이메일을 보내드렸습니다.
                            </>
                          )}{" "}
                          캘리포니아 공인 한국어 에이전트가 내용을 확인한 뒤 빠르게 연락드리겠습니다.
                        </>
                      ) : (
                        <>
                          Thank you for contacting <strong>{AGENCY_CONFIG.name}</strong>.
                          {confirmationEmailSent && (
                            <>
                              {" "}We&apos;ve sent a confirmation email to <strong>{formData.email}</strong>.
                            </>
                          )}{" "}
                          A California-certified insurance advisor will review your message and reach out shortly.
                        </>
                      )}
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setConfirmationEmailSent(false);
                      }}
                      className="px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                    >
                      {isKo ? "추가 문의 작성하기" : "Send Another Inquiry"}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h2 className="text-xl font-bold text-slate-900">
                      {isKo ? "상담 문의 남기기" : "Send an Inquiry"}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          {isKo ? "성함 *" : "Your Name *"}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={isKo ? "예: 홍길동 / Gil Dong Hong" : "e.g. John Doe"}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          {isKo ? "전화번호 *" : "Phone Number *"}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(555) 000-0000"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          {isKo ? "이메일 주소 *" : "Email Address *"}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder={isKo ? "예: name@example.com" : "john@example.com"}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-service" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          {isKo ? "관심 상담 분야" : "Service of Interest"}
                        </label>
                        <select
                          id="contact-service"
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        >
                          <option value="Medicare">
                            {isKo ? "메디케어 솔루션 (65세 이상)" : "Medicare Solutions (65+)"}
                          </option>
                          <option value="Covered California">
                            {isKo ? "커버드 캘리포니아 (개인·가족)" : "Covered California (Individual/Family)"}
                          </option>
                          <option value="Group Health">
                            {isKo ? "소규모 기업 그룹 건강보험" : "Group & Small Business Health"}
                          </option>
                          <option value="Other">
                            {isKo ? "일반 건강보험 문의" : "General Insurance Inquiry"}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                        {isKo ? "문의 내용 (선택)" : "How can we help? (Optional)"}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder={
                          isKo
                            ? "희망 보험 시작일, 가구 인원 또는 직원 수, 일반적인 궁금증을 남겨 주세요..."
                            : "Share your target start date, household or company size, or general coverage questions..."
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                      />
                    </div>

                    {/* HIPAA-safe privacy note */}
                    <div className="text-xs text-slate-600 leading-relaxed flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3">
                      <Lock className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                      <span>
                        {isKo
                          ? "일반 문의 양식에는 소셜 시큐리티 번호(SSN)나 민감한 의료 기록을 입력하지 마세요. 기밀 가입 정보는 보안 암호화 신청서를 이용하시거나 담당 에이전트와 전화로 안전하게 전달해 주세요. 고객님의 정보는 제3자 마케팅 업체와 절대 공유하지 않습니다."
                          : "Please do not include Social Security numbers or sensitive medical records in this general inquiry form. To submit confidential enrollment details, use our encrypted application forms or speak with an advisor by phone. We never share your information with third-party marketers."}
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

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-brand-teal hover:bg-brand-teal-700 disabled:opacity-70 text-white font-semibold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{isKo ? "문의 전송 중..." : "Sending Request..."}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{isKo ? "무료 상담 문의 보내기" : "Submit Consultation Request"}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Details Card */}
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <div className="bg-brand-navy text-white rounded-3xl p-8 shadow-card relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                  <div>
                    <span className="text-xs uppercase font-semibold text-brand-teal-300 tracking-wider">
                      {isKo ? "캘리포니아 주정부 공인 에이전시" : "California Licensed Agency"}
                    </span>
                    <h2 className="text-2xl font-bold mt-1">
                      {isKo ? "직통 연락처 안내" : "Direct Contact Info"}
                    </h2>
                    <p className="text-slate-200 text-xs mt-2">
                      {isKo
                        ? `캘리포니아 라이선스: ${AGENCY_CONFIG.licenseNumber}`
                        : `California License: ${AGENCY_CONFIG.licenseNumber}`}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-brand-teal-300" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-200">
                          {isKo ? "캘리포니아 직통 전화" : "Direct California Phone"}
                        </div>
                        <a
                          href={`tel:${AGENCY_CONFIG.rawPhone}`}
                          className="font-bold text-white hover:text-brand-teal-300 transition-colors whitespace-nowrap"
                        >
                          {AGENCY_CONFIG.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-brand-teal-300" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-200">
                          {isKo ? "이메일 주소" : "Email Address"}
                        </div>
                        <a
                          href={`mailto:${AGENCY_CONFIG.email}`}
                          className="font-bold text-white hover:text-brand-teal-300 transition-colors"
                        >
                          {AGENCY_CONFIG.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-brand-teal-300" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-200">
                          {isKo ? "상담 운영 시간" : "Hours of Operation"}
                        </div>
                        <div className="text-sm font-medium text-white">
                          {isKo ? t.officeHours : AGENCY_CONFIG.officeHours}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-brand-teal-300" />
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-200">
                          {isKo ? "서비스 지역" : "Statewide California Service"}
                        </div>
                        <div className="text-sm font-medium text-white">
                          {isKo
                            ? "캘리포니아 전 58개 카운티 · 한국어 & 영어 전담 상담"
                            : "Serving all 58 California counties • Bilingual EN / 한국어"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consultation Guarantee */}
              <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-soft">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="w-6 h-6 text-brand-teal shrink-0" />
                  <h3 className="font-bold text-slate-900">
                    {isKo ? "상담 수수료 $0 보장 안내" : "100% Free Consultation Guarantee"}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {isKo
                    ? "캘리포니아 주법에 따라 보험 브로커는 보험료에 추가 수수료를 붙일 수 없습니다. 보험사에 직접 가입할 때와 완전히 동일한 보험료로 공인 전문가의 1:1 상담을 무료로 받으실 수 있습니다."
                    : "California law guarantees that health insurance premiums cannot be marked up by insurance brokers. Working with us provides licensed advisory support with zero added cost."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService="General"
      />
    </div>
  );
}
