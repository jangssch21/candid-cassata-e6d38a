"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Phone, Calendar, ShieldCheck, Loader2, AlertCircle, Lock } from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { submitLeadForm } from "@/lib/forms/submitLeadForm";
import { useLanguage } from "@/context/LanguageContext";

function normalizeServiceOption(service?: string): string {
  const value = (service || "").toLowerCase();
  if (value.includes("covered") || value.includes("커버드")) return "Covered California (ACA)";
  if (value.includes("group") || value.includes("그룹") || value.includes("단체")) return "Group Health (Small Business)";
  if (value.includes("general") || value.includes("일반")) return "General Insurance Question";
  return "Medicare Solutions";
}

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function ConsultationModal({
  isOpen,
  onClose,
  defaultService = "Medicare",
}: ConsultationModalProps) {
  const { lang } = useLanguage();
  const isKo = lang === "ko";

  const [submitted, setSubmitted] = useState(false);
  const [confirmationEmailSent, setConfirmationEmailSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: normalizeServiceOption(defaultService),
    preferredTime: "Morning (9 AM - 12 PM)",
    notes: "",
  });

  React.useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, service: normalizeServiceOption(defaultService) }));
    }
  }, [defaultService]);

  if (!isOpen) return null;

  const serviceDisplay = (val: string) => {
    if (!isKo) return val;
    if (val === "Medicare Solutions") return "메디케어 (65세 이상)";
    if (val === "Covered California (ACA)") return "커버드 캘리포니아 (개인·가족)";
    if (val === "Group Health (Small Business)") return "기업 그룹 건강보험 (1–100인)";
    return "일반 건강보험 문의";
  };

  const timeDisplay = (val: string) => {
    if (!isKo) return val;
    if (val === "Morning (9 AM - 12 PM)") return "오전 9시–12시 (PT)";
    if (val === "Afternoon (12 PM - 5 PM)") return "오후 12시–5시 (PT)";
    return "영업시간 중 편한 시간";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await submitLeadForm({
        formType: "consultation",
        netlifySubject: "New free consultation request (%{submissionId})",
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: formData.service,
        preferredTime: formData.preferredTime,
        notes: formData.notes
          ? `${formData.notes} [Language: ${isKo ? "Korean" : "English"}]`
          : `[Language: ${isKo ? "Korean" : "English"}]`,
      });

      setConfirmationEmailSent(result.confirmationEmailSent);
      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage(
        err instanceof Error && err.message !== "Form submission failed"
          ? err.message
          : isKo
          ? `죄송합니다. 현재 상담 신청을 전송할 수 없습니다. 잠시 후 다시 시도하거나 ${AGENCY_CONFIG.phone}로 직접 전화해 주세요.`
          : `Sorry, your request could not be sent right now. Please try again or call us directly at ${AGENCY_CONFIG.phone}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setConfirmationEmailSent(false);
    setIsSubmitting(false);
    setErrorMessage(null);
    onClose();
  };

  const mailtoSubject = encodeURIComponent(
    `Appointment Request: ${formData.name || "Client"} - ${formData.service}`
  );
  const mailtoBody = encodeURIComponent(
    `Full Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nPreferred Time: ${formData.preferredTime}\nLanguage: ${isKo ? "Korean" : "English"}\nNotes: ${formData.notes}`
  );
  const directMailtoUrl = `mailto:${AGENCY_CONFIG.email}?cc=${formData.email}&subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-elevated border border-slate-100 overflow-hidden max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-navy to-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-300 hover:text-white p-1 rounded-full transition-colors cursor-pointer"
            aria-label={isKo ? "창 닫기" : "Close dialog"}
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 mb-2 pr-8">
            <ShieldCheck className="w-5 h-5 text-brand-teal-300 shrink-0" />
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-teal-200">
              {isKo
                ? `상담 수수료 $0 • 캘리포니아 공인 라이선스 ${AGENCY_CONFIG.licenseNumber}`
                : `100% Free Consultation • California License ${AGENCY_CONFIG.licenseNumber}`}
            </span>
          </div>
          <h3 className="text-2xl font-bold tracking-tight">
            {isKo ? "무료 1:1 맞춤 상담 예약" : "Schedule Your Consultation"}
          </h3>
          <p className="text-slate-200 text-sm mt-1">
            {isKo
              ? "캘리포니아 공인 한국어 건강보험 전문가와 부담 없이 상담하세요."
              : "Speak directly with a licensed California health insurance specialist."}
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-2">
                {isKo
                  ? `${formData.name || "고객"}님, 감사합니다!`
                  : `Thank You, ${formData.name || "Client"}!`}
              </h4>

              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl p-3.5 text-xs mb-4 max-w-md mx-auto text-left flex items-start gap-2 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>
                    {isKo ? "상담 신청이 접수되었습니다." : "Consultation Request Received!"}
                  </strong>{" "}
                  {isKo ? (
                    confirmationEmailSent ? (
                      <>
                        <strong>{formData.email}</strong>로 확인 이메일을 발송했습니다. 캘리포니아 공인 한국어 상담팀이 <strong>{formData.phone}</strong>로 연락드리겠습니다.
                      </>
                    ) : (
                      <>
                        캘리포니아 공인 한국어 상담팀에 전달되었으며 <strong>{formData.phone}</strong>로 곧 연락드리겠습니다.
                      </>
                    )
                  ) : confirmationEmailSent ? (
                    <>
                      A confirmation email has been sent to <strong>{formData.email}</strong>. Our California licensed agent team has been notified and will reach out to you directly at <strong>{formData.phone}</strong>.
                    </>
                  ) : (
                    <>
                      Our California licensed agent team has been notified and will reach out to you directly at <strong>{formData.phone}</strong>.
                    </>
                  )}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs text-slate-700 mb-6 space-y-1.5">
                <div>
                  <strong>{isKo ? "상담 분야:" : "Selected Service:"}</strong> {serviceDisplay(formData.service)}
                </div>
                <div>
                  <strong>{isKo ? "연락처:" : "Contact Phone:"}</strong> {formData.phone}
                </div>
                <div>
                  <strong>{isKo ? "이메일:" : "Client Email:"}</strong> {formData.email}
                </div>
                <div>
                  <strong>{isKo ? "희망 통화 시간:" : "Requested Time Window:"}</strong> {timeDisplay(formData.preferredTime)}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`tel:${AGENCY_CONFIG.rawPhone}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-teal text-white font-semibold text-sm hover:bg-brand-teal-700 transition whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  {isKo
                    ? `지금 바로 전화 (${AGENCY_CONFIG.phone})`
                    : `Call Directly Now (${AGENCY_CONFIG.phone})`}
                </a>
                <button
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition cursor-pointer"
                >
                  {isKo ? "창 닫기" : "Close Window"}
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 text-[11px] text-slate-500">
                {isKo ? "이메일 앱으로 직접 사본을 보내시겠어요? " : "Want a direct email copy in your mail app? "}
                <a
                  href={directMailtoUrl}
                  className="text-brand-teal font-semibold underline underline-offset-2 hover:text-brand-teal-700"
                >
                  {isKo ? "에이전시로 이메일 보내기" : "Send 1-Click Email to Agency"}
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  {isKo ? "성함 *" : "Full Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={isKo ? "예: 홍길동 / Gil Dong Hong" : "e.g. John Doe"}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    {isKo ? "전화번호 *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(555) 000-0000"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    {isKo ? "이메일 주소 *" : "Email Address *"}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={isKo ? "예: name@example.com" : "john@example.com"}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    {isKo ? "상담 분야" : "Coverage Area"}
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none cursor-pointer"
                  >
                    <option value="Medicare Solutions">
                      {isKo ? "메디케어 (65세 이상)" : "Medicare (Turning 65 / AEP)"}
                    </option>
                    <option value="Covered California (ACA)">
                      {isKo ? "커버드 캘리포니아 (개인·가족)" : "Covered California (Individual/Family)"}
                    </option>
                    <option value="Group Health (Small Business)">
                      {isKo ? "기업 그룹 건강보험 (1–100인)" : "Group Health (Small Business 1-100)"}
                    </option>
                    <option value="General Insurance Question">
                      {isKo ? "일반 건강보험 문의" : "General Insurance Question"}
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    {isKo ? "희망 통화 시간" : "Best Time to Call"}
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none cursor-pointer"
                  >
                    <option value="Morning (9 AM - 12 PM)">
                      {isKo ? "오전 9시–12시 (PT)" : "Morning (9 AM - 12 PM)"}
                    </option>
                    <option value="Afternoon (12 PM - 5 PM)">
                      {isKo ? "오후 12시–5시 (PT)" : "Afternoon (12 PM - 5 PM)"}
                    </option>
                    <option value="Anytime during business hours">
                      {isKo ? "영업시간 중 편한 시간" : "Anytime during business hours"}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  {isKo ? "간단한 문의 내용 (선택)" : "Notes or Questions (Optional)"}
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={
                    isKo
                      ? "예: 희망 시작일, 가구 인원 또는 궁금하신 사항을 적어 주세요 (SSN·민감 의료정보 제외)"
                      : "e.g. Target start date, household size, or general plan questions..."
                  }
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                />
              </div>

              <div className="text-xs text-slate-600 leading-relaxed flex items-start gap-2">
                <Lock className="w-3.5 h-3.5 text-brand-teal shrink-0 mt-0.5" />
                <span>
                  {isKo
                    ? `신청 내용은 캘리포니아 공인 브로커리지(${AGENCY_CONFIG.licenseNumber})로 직접 전달되며, 고객님의 개인정보는 외부에 공유하거나 판매하지 않습니다.`
                    : `By submitting, your consultation request is sent directly to our California licensed brokerage (${AGENCY_CONFIG.licenseNumber}). We never share or sell your information.`}
                </span>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-3 text-xs flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 bg-brand-teal hover:bg-brand-teal-700 disabled:opacity-70 text-white font-semibold rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isKo ? "상담 신청 전송 중..." : "Sending Consultation Request..."}</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    <span>{isKo ? "무료 맞춤 상담 신청하기" : "Confirm Free Consultation Request"}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
