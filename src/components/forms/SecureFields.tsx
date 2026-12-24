"use client";

import React, { useState } from "react";
import { Lock, Eye, EyeOff, ShieldCheck, AlertCircle } from "lucide-react";
import { Language } from "@/lib/translations";
import { formatSsn, formatEin, formatMbi, isValidSsn, isValidEin, isValidMbi } from "@/lib/security/validation";

export const FORM_INPUT_CLASS =
  "w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 bg-white placeholder:text-slate-400 focus:ring-2 focus:ring-brand-teal focus:border-brand-teal outline-none transition";

export const FORM_LABEL_CLASS =
  "block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5";

interface FormSectionCardProps {
  stepNumber: number;
  title: string;
  subtitle?: string;
  badge?: string;
  accentColor?: "blue" | "teal" | "purple";
  children: React.ReactNode;
}

export function FormSectionCard({
  stepNumber,
  title,
  subtitle,
  badge,
  accentColor = "teal",
  children,
}: FormSectionCardProps) {
  const accentStyles = {
    blue: "bg-brand-navy text-white",
    teal: "bg-brand-teal text-white",
    purple: "bg-brand-navy text-white",
  }[accentColor];

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden">
      <div className="px-6 py-4 bg-slate-50/90 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span
            className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${accentStyles}`}
          >
            {stepNumber}
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>
        {badge && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
            <Lock className="w-3 h-3 text-emerald-600" />
            {badge}
          </span>
        )}
      </div>
      <div className="p-6 space-y-5">{children}</div>
    </section>
  );
}

interface SecureSsnInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  lang: Language;
  helperText?: string;
  allowProvideByPhone?: boolean;
  provideByPhone?: boolean;
  onProvideByPhoneChange?: (checked: boolean) => void;
}

export function SecureSsnInput({
  id,
  label,
  value,
  onChange,
  required = true,
  lang,
  helperText,
  allowProvideByPhone = false,
  provideByPhone = false,
  onProvideByPhoneChange,
}: SecureSsnInputProps) {
  const [revealed, setRevealed] = useState(false);
  const [touched, setTouched] = useState(false);

  const effectivelyRequired = required && !provideByPhone;
  const hasValue = value.trim().length > 0;
  const valid = provideByPhone ? true : !hasValue ? !effectivelyRequired : isValidSsn(value);
  const showError = !provideByPhone && touched && hasValue && !valid;

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label htmlFor={id} className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
          {label} {effectivelyRequired && <span className="text-red-500">*</span>}
        </label>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 shrink-0">
          <Lock className="w-3 h-3" />
          {lang === "ko" ? "AES-256 암호화" : "AES-256 Encrypted"}
        </span>
      </div>
      <div className="relative">
        <input
          id={id}
          type={revealed ? "text" : "password"}
          inputMode="numeric"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          data-lpignore="true"
          data-1p-ignore="true"
          data-bwignore="true"
          required={effectivelyRequired}
          disabled={provideByPhone}
          maxLength={11}
          value={provideByPhone ? "" : value}
          onBlur={() => setTouched(true)}
          onChange={(e) => onChange(formatSsn(e.target.value))}
          placeholder={
            provideByPhone
              ? lang === "ko"
                ? "공인 에이전트와 전화 통화로 직접 전달"
                : "Will provide directly by phone with licensed agent"
              : "XXX-XX-XXXX"
          }
          aria-invalid={showError}
          className={`${FORM_INPUT_CLASS} pr-24 font-mono tracking-wider ${
            provideByPhone ? "bg-slate-100 text-slate-500 cursor-not-allowed font-sans tracking-normal" : ""
          } ${
            showError ? "border-red-400 focus:ring-red-400 focus:border-red-400" : ""
          }`}
        />
        {!provideByPhone && (
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
            aria-label={revealed ? "Hide Social Security Number" : "Show Social Security Number"}
          >
            {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{revealed ? (lang === "ko" ? "숨기기" : "Hide") : lang === "ko" ? "보기" : "Show"}</span>
          </button>
        )}
      </div>
      {allowProvideByPhone && onProvideByPhoneChange && (
        <label className="mt-2 inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={provideByPhone}
            onChange={(e) => {
              onProvideByPhoneChange(e.target.checked);
              if (e.target.checked) onChange("");
            }}
            className="h-4 w-4 rounded border-slate-300 text-brand-teal focus:ring-brand-teal cursor-pointer"
          />
          <span>
            {lang === "ko"
              ? "온라인 입력 대신 담당 공인 에이전트에게 전화로 SSN을 직접 전달하겠습니다."
              : "I prefer to provide my SSN directly by phone with my licensed agent."}
          </span>
        </label>
      )}
      {showError ? (
        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {lang === "ko"
            ? "유효한 9자리 소셜 시큐리티 번호(XXX-XX-XXXX)를 입력해 주세요."
            : "Please enter a valid 9-digit Social Security Number (XXX-XX-XXXX)."}
        </p>
      ) : (
        <p className="mt-1 text-[11px] text-slate-500">
          {helperText ||
            (lang === "ko"
              ? "입력된 SSN은 전송 전 브라우저에서 즉시 암호화되며 서버나 이메일에 평문으로 저장되지 않습니다."
              : "Encrypted inside your browser before transmission; never stored in plaintext.")}
        </p>
      )}
    </div>
  );
}

interface SecureIdInputProps {
  id: string;
  kind: "mbi" | "ein";
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  lang: Language;
  helperText?: string;
}

export function SecureIdInput({
  id,
  kind,
  label,
  value,
  onChange,
  required = false,
  lang,
  helperText,
}: SecureIdInputProps) {
  const [revealed, setRevealed] = useState(kind === "ein");
  const [touched, setTouched] = useState(false);

  const hasValue = value.trim().length > 0;
  const valid =
    !hasValue
      ? !required
      : kind === "ein"
      ? isValidEin(value)
      : isValidMbi(value);
  const showError = touched && hasValue && !valid;

  const placeholder = kind === "ein" ? "XX-XXXXXXX" : "1EG4-TE5-MK72";
  const maxLength = kind === "ein" ? 10 : 13;

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label htmlFor={id} className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
          <Lock className="w-3 h-3" />
          {lang === "ko" ? "암호화 보호" : "Encrypted"}
        </span>
      </div>
      <div className="relative">
        <input
          id={id}
          type={revealed ? "text" : "password"}
          inputMode={kind === "ein" ? "numeric" : "text"}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="characters"
          spellCheck={false}
          data-lpignore="true"
          data-1p-ignore="true"
          required={required}
          maxLength={maxLength}
          value={value}
          onBlur={() => setTouched(true)}
          onChange={(e) =>
            onChange(kind === "ein" ? formatEin(e.target.value) : formatMbi(e.target.value))
          }
          placeholder={placeholder}
          aria-invalid={showError}
          className={`${FORM_INPUT_CLASS} pr-24 font-mono tracking-wider uppercase ${
            showError ? "border-red-400 focus:ring-red-400 focus:border-red-400" : ""
          }`}
        />
        <button
          type="button"
          onClick={() => setRevealed((prev) => !prev)}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
        >
          {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{revealed ? (lang === "ko" ? "숨기기" : "Hide") : lang === "ko" ? "보기" : "Show"}</span>
        </button>
      </div>
      {showError && (
        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          {kind === "ein"
            ? lang === "ko"
              ? "유효한 9자리 연방 세금 번호(EIN: XX-XXXXXXX)를 입력해 주세요."
              : "Please enter a valid 9-digit Federal EIN (XX-XXXXXXX)."
            : lang === "ko"
            ? "유효한 11자리 메디케어 번호(MBI)를 입력해 주세요."
            : "Please enter a valid 11-character Medicare Beneficiary Identifier (MBI)."}
        </p>
      )}
      {!showError && helperText && (
        <p className="mt-1 text-[11px] text-slate-500">{helperText}</p>
      )}
    </div>
  );
}

interface ConsentSignatureProps {
  lang: Language;
  accentColor?: "blue" | "teal" | "purple";
  stepNumber: number;
  hipaaConsent: boolean;
  onHipaaConsentChange: (checked: boolean) => void;
  accuracyConsent: boolean;
  onAccuracyConsentChange: (checked: boolean) => void;
  signatureName: string;
  onSignatureNameChange: (name: string) => void;
  signatureDate: string;
  onSignatureDateChange: (date: string) => void;
  specificAuthorizationText: { en: string; ko: string };
}

export function ConsentAndSignature({
  lang,
  accentColor = "teal",
  stepNumber,
  hipaaConsent,
  onHipaaConsentChange,
  accuracyConsent,
  onAccuracyConsentChange,
  signatureName,
  onSignatureNameChange,
  signatureDate,
  onSignatureDateChange,
  specificAuthorizationText,
}: ConsentSignatureProps) {
  return (
    <FormSectionCard
      stepNumber={stepNumber}
      title={lang === "ko" ? "HIPAA 개인정보 동의 및 전자 서명" : "HIPAA Privacy Authorization & Electronic Signature"}
      subtitle={
        lang === "ko"
          ? "안전한 보험 가입 심사를 위한 법적 동의 및 본인 확인"
          : "Required authorization for confidential California insurance enrollment processing"
      }
      badge={lang === "ko" ? "법적 구속력 있는 전자 서명" : "E-Sign Protected"}
      accentColor={accentColor}
    >
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600 leading-relaxed space-y-2">
        <div className="flex items-center gap-2 font-bold text-slate-800">
          <ShieldCheck className="w-4 h-4 text-brand-teal shrink-0" />
          <span>
            {lang === "ko"
              ? "기밀 보호 및 종단간 암호화 안내 (HIPAA & 캘리포니아 개인정보 보호)"
              : "Confidentiality & End-to-End Encryption Notice (HIPAA & California Privacy)"}
          </span>
        </div>
        <p>
          {lang === "ko" ? specificAuthorizationText.ko : specificAuthorizationText.en}
        </p>
      </div>

      <div className="space-y-3">
        <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer transition">
          <input
            type="checkbox"
            required
            checked={hipaaConsent}
            onChange={(e) => onHipaaConsentChange(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-teal focus:ring-brand-teal cursor-pointer"
          />
          <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {lang === "ko"
              ? "[필수] 본인은 Ultra Pro One Insurance Solutions(CDI #6020496)의 공인 에이전트가 건강보험 견적, 자격 확인 및 가입 신청을 진행하기 위해 본인의 기밀 정보(SSN, 생년월일, 건강 및 소득 정보 포함)를 암호화된 방식으로 수신 및 처리하는 것에 동의합니다."
              : "I authorize Ultra Pro One Insurance Solutions (California License CDI #6020496) and its licensed agents to receive and use my confidential information (including SSN, date of birth, and coverage details) solely for quoting, eligibility verification, and submitting my health insurance application. *"}
          </span>
        </label>

        <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer transition">
          <input
            type="checkbox"
            required
            checked={accuracyConsent}
            onChange={(e) => onAccuracyConsentChange(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-teal focus:ring-brand-teal cursor-pointer"
          />
          <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {lang === "ko"
              ? "[필수] 본인은 본 신청서에 기재한 모든 정보가 사실이며 정확함을 확인하고, 아래에 입력하는 성명이 법적 전자 서명(ESIGN Act / UETA)으로 효력을 가짐에 동의합니다."
              : "I attest that all information provided in this application is true, accurate, and complete to the best of my knowledge, and I agree that typing my full legal name below constitutes my binding electronic signature under the federal ESIGN Act and California UETA. *"}
          </span>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="sm:col-span-2">
          <label htmlFor="electronic-signature" className={FORM_LABEL_CLASS}>
            {lang === "ko" ? "전자 서명 (법적 영문 성명 입력) *" : "Electronic Signature (Type Full Legal Name) *"}
          </label>
          <input
            id="electronic-signature"
            type="text"
            required
            autoComplete="off"
            value={signatureName}
            onChange={(e) => onSignatureNameChange(e.target.value)}
            placeholder={lang === "ko" ? "예: Gil Dong Hong" : "e.g. John A. Doe"}
            className={`${FORM_INPUT_CLASS} font-serif italic text-base`}
          />
        </div>
        <div>
          <label htmlFor="signature-date" className={FORM_LABEL_CLASS}>
            {lang === "ko" ? "서명 날짜 *" : "Date Signed *"}
          </label>
          <input
            id="signature-date"
            type="date"
            required
            value={signatureDate}
            onChange={(e) => onSignatureDateChange(e.target.value)}
            className={FORM_INPUT_CLASS}
          />
        </div>
      </div>
    </FormSectionCard>
  );
}
