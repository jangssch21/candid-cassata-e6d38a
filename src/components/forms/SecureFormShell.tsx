"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import {
  Lock,
  ShieldCheck,
  ShieldAlert,
  Clock,
  Globe2,
  Phone,
  CheckCircle2,
  Printer,
  RotateCcw,
  Trash2,
  ArrowLeft,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { Language } from "@/lib/translations";
import { useLanguage } from "@/context/LanguageContext";
import { verifyEncryptionReadiness } from "@/lib/security/crypto";
import { SecureSubmissionResult } from "@/lib/security/submit";
import BrandLogo from "@/components/shared/BrandLogo";

const IDLE_TIMEOUT_SECONDS = 30 * 60; // 30 minutes of inactivity (comfortable for families & seniors)
const WARNING_THRESHOLD_SECONDS = 2 * 60; // Warn when 2 minutes of inactivity remain

interface SecureFormShellProps {
  formTitleEn: string;
  formTitleKo: string;
  subtitleEn: string;
  subtitleKo: string;
  badgeEn: string;
  badgeKo: string;
  accent: "blue" | "teal" | "purple";
  onClearAllData: () => void;
  submissionResult: SecureSubmissionResult | null;
  onStartNew?: () => void;
  encryptionReadyCallback?: (ready: boolean) => void;
  children: React.ReactNode;
}

export default function SecureFormShell({
  formTitleEn,
  formTitleKo,
  subtitleEn,
  subtitleKo,
  badgeEn,
  badgeKo,
  accent,
  onClearAllData,
  submissionResult,
  onStartNew,
  encryptionReadyCallback,
  children,
}: SecureFormShellProps) {
  const { lang, setLang } = useLanguage();
  const [cryptoState, setCryptoState] = useState<{
    checked: boolean;
    ready: boolean;
    keyFingerprint: string | null;
    reason?: string;
  }>({ checked: false, ready: false, keyFingerprint: null });

  const [secondsLeft, setSecondsLeft] = useState(IDLE_TIMEOUT_SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [showSecurityDetails, setShowSecurityDetails] = useState(false);
  const lastActivityRef = useRef<number>(Date.now());

  const resetActivityTimer = useCallback(() => {
    lastActivityRef.current = Date.now();
    setSecondsLeft(IDLE_TIMEOUT_SECONDS);
  }, []);

  // Verify browser Web Crypto + RSA-4096 Public Key on mount
  useEffect(() => {
    let active = true;
    verifyEncryptionReadiness().then((status) => {
      if (!active) return;
      setCryptoState({ checked: true, ...status });
      encryptionReadyCallback?.(status.ready);
    });
    return () => {
      active = false;
    };
  }, [encryptionReadyCallback]);

  // Calm inactivity auto-clear guard (30 min idle, warns at 2 min remaining)
  useEffect(() => {
    if (submissionResult || timedOut) return;

    const activityEvents = ["mousedown", "keydown", "touchstart", "input"];
    const handleActivity = () => {
      if (Date.now() - lastActivityRef.current > 2000) {
        resetActivityTimer();
      }
    };

    activityEvents.forEach((evt) => window.addEventListener(evt, handleActivity, { passive: true }));

    const interval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - lastActivityRef.current) / 1000);
      const remaining = Math.max(0, IDLE_TIMEOUT_SECONDS - elapsed);
      setSecondsLeft(remaining);
      if (remaining === 0) {
        onClearAllData();
        setTimedOut(true);
      }
    }, 1000);

    return () => {
      activityEvents.forEach((evt) => window.removeEventListener(evt, handleActivity));
      window.clearInterval(interval);
    };
  }, [submissionResult, timedOut, onClearAllData, resetActivityTimer]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  const handleSafeClear = () => {
    const msg =
      lang === "ko"
        ? "작성 중인 신청서의 모든 내용을 초기화하시겠습니까?"
        : "Are you sure you want to clear all fields in this application?";
    if (window.confirm(msg)) {
      onClearAllData();
      resetActivityTimer();
    }
  };

  const heroGradient = {
    blue: "from-brand-navy-950 via-brand-navy to-slate-900",
    teal: "from-teal-950 via-brand-navy to-slate-900",
    purple: "from-brand-navy-950 via-brand-navy to-slate-900",
  }[accent];

  const badgeStyle = {
    blue: "bg-sky-500/20 text-sky-200 border-sky-400/35",
    teal: "bg-teal-500/20 text-teal-200 border-teal-400/35",
    purple: "bg-brand-teal/20 text-brand-teal-200 border-brand-teal/35",
  }[accent];

  const title = lang === "ko" ? formTitleKo : formTitleEn;
  const subtitle = lang === "ko" ? subtitleKo : subtitleEn;
  const badge = lang === "ko" ? badgeKo : badgeEn;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Compact Sticky Security Header — Clean transparent dark logo, no scary ticking timer, no accidental trash button */}
      <header className="sticky top-0 z-40 bg-brand-navy text-white border-b border-slate-800 shadow-md print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <Link href="/" className="group shrink-0">
              <BrandLogo variant="dark" size="sm" lang={lang} />
            </Link>
            <div className="hidden md:block border-l border-slate-700 pl-3.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {lang === "ko" ? "보안 종단간 암호화 포털" : "Secure Encrypted Portal"}
                </span>
              </div>
              <div className="text-[11px] text-slate-300">
                {lang === "ko"
                  ? `캘리포니아 공인 • ${AGENCY_CONFIG.licenseNumber}`
                  : `California Licensed • ${AGENCY_CONFIG.licenseNumber}`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Unified Bilingual Language Toggle (Matches Main Website) */}
            <div className="flex items-center gap-1 bg-slate-900/75 px-2 py-1 rounded-lg border border-slate-700">
              <Globe2 className="w-3.5 h-3.5 text-brand-teal-400 hidden sm:block shrink-0" />
              {(["en", "ko"] as Language[]).map((code, idx) => (
                <React.Fragment key={code}>
                  {idx === 1 && <span className="text-slate-600 text-xs">|</span>}
                  <button
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-1.5 py-0.5 rounded text-xs transition cursor-pointer whitespace-nowrap ${
                      lang === code
                        ? "font-bold text-white bg-brand-teal/50 border border-brand-teal/70"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {code === "en" ? "English" : "한국어"}
                  </button>
                </React.Fragment>
              ))}
            </div>

            <a
              href={`tel:${AGENCY_CONFIG.rawPhone}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-brand-teal-300 shrink-0" />
              <span>{AGENCY_CONFIG.phone}</span>
            </a>
          </div>
        </div>
        {/* Mobile Slim License & Tap-to-Call Trust Bar */}
        <div className="sm:hidden border-t border-slate-800 bg-brand-navy-950/90 px-4 py-1.5 flex items-center justify-between text-[11px] text-slate-200">
          <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
            <Lock className="w-3 h-3 shrink-0" />
            <span>{AGENCY_CONFIG.licenseNumber}</span>
          </span>
          <a
            href={`tel:${AGENCY_CONFIG.rawPhone}`}
            className="inline-flex items-center gap-1 font-semibold text-white hover:text-brand-teal-300 whitespace-nowrap"
          >
            <Phone className="w-3 h-3 text-brand-teal-300 shrink-0" />
            <span>{AGENCY_CONFIG.phone}</span>
          </a>
        </div>
      </header>

      {/* Compact Hero Banner — Leaves Step 1 visible cleanly on mobile and desktop */}
      <div className={`bg-gradient-to-br ${heroGradient} text-white py-7 sm:py-9 print:bg-white print:text-slate-900`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 print:hidden">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${badgeStyle}`}>
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              {badge}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-white transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {lang === "ko" ? "메인 웹사이트로 이동" : "Back to Main Website"}
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h1>
          <p className="text-slate-200 text-sm sm:text-base mt-1.5 max-w-3xl leading-relaxed print:text-slate-600">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Compact, Plain-English Encryption Trust Bar with Optional Collapsible Details */}
        {cryptoState.checked && !submissionResult && (
          <div
            className={`mb-6 rounded-2xl border text-xs sm:text-sm overflow-hidden ${
              cryptoState.ready
                ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                : "bg-red-50 border-red-300 text-red-950"
            }`}
          >
            {cryptoState.ready ? (
              <div>
                <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 font-semibold">
                    <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>
                      {lang === "ko"
                        ? "HIPAA 기준 보안 신청 • 종단간 브라우저 암호화"
                        : "HIPAA-Aligned Secure Intake • End-to-End Encrypted"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSecurityDetails((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-2 cursor-pointer"
                    aria-expanded={showSecurityDetails}
                  >
                    <span>
                      {lang === "ko" ? "보안 상세 정보" : "Security Details"}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        showSecurityDetails ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
                {showSecurityDetails && (
                  <div className="px-4 pb-3.5 pt-2 border-t border-emerald-200/80 bg-white/60 text-xs text-emerald-900 space-y-1.5 leading-relaxed">
                    <p>
                      {lang === "ko"
                        ? "모든 기밀 정보는 제출 시 귀하의 브라우저에서 RSA-4096 + AES-256-GCM으로 암호화되며, 제3자 추적기가 차단되고 평문으로 저장되지 않습니다. 보안을 위해 30분 이상 미사용 시 자동 초기화됩니다."
                        : "All sensitive fields are encrypted inside your browser using RSA-4096 + AES-256-GCM before transmission, with zero third-party trackers and no plaintext storage. For your privacy, idle sessions clear automatically after 30 minutes of inactivity."}
                    </p>
                    {cryptoState.keyFingerprint && (
                      <div className="font-mono text-[11px] text-emerald-800">
                        Verification Key ID: {cryptoState.keyFingerprint}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <div className="font-bold text-red-900">
                    {lang === "ko"
                      ? "보안 암호화 키가 설정되지 않아 온라인 제출이 차단되었습니다"
                      : "Online Submission Disabled — Secure Encryption Key Not Configured"}
                  </div>
                  <p className="text-xs text-red-800 leading-relaxed">
                    {cryptoState.reason}{" "}
                    {lang === "ko"
                      ? "고객님의 개인정보 보호를 위해 암호화되지 않은 전송은 엄격히 차단됩니다. 에이전트에게 직접 전화해 주세요:"
                      : "To protect your privacy, unencrypted submission is strictly blocked. Please call our licensed agency directly at"}{" "}
                    <a
                      href={`tel:${AGENCY_CONFIG.rawPhone}`}
                      className="font-bold underline text-red-900 whitespace-nowrap"
                    >
                      {AGENCY_CONFIG.phone}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Calm Inactivity Warning Banner (Only appears if idle for 28+ minutes) */}
        {!submissionResult && !timedOut && secondsLeft <= WARNING_THRESHOLD_SECONDS && secondsLeft > 0 && (
          <div className="mb-6 rounded-2xl p-4 bg-amber-50 border border-amber-300 text-amber-950 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                {lang === "ko"
                  ? `장시간 미사용으로 ${formatTimer(secondsLeft)} 후 입력된 내용이 자동 초기화됩니다.`
                  : `Due to inactivity, your session will clear in ${formatTimer(secondsLeft)} for your privacy.`}
              </span>
            </div>
            <button
              type="button"
              onClick={resetActivityTimer}
              className="px-4 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold transition cursor-pointer"
            >
              {lang === "ko" ? "계속 작성하기" : "Keep Working"}
            </button>
          </div>
        )}

        {/* Timed Out Notice */}
        {timedOut ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-soft p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <Clock className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {lang === "ko" ? "보안을 위해 세션이 자동 초기화되었습니다" : "Session Cleared for Your Security"}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {lang === "ko"
                ? "30분 이상 활동이 없어 입력하신 기밀 정보를 브라우저 메모리에서 안전하게 삭제했습니다."
                : "After 30 minutes of inactivity, all confidential information was automatically cleared from browser memory."}
            </p>
            <button
              type="button"
              onClick={() => {
                setTimedOut(false);
                resetActivityTimer();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {lang === "ko" ? "새 보안 신청서 시작하기" : "Start a Fresh Secure Form"}
            </button>
          </div>
        ) : submissionResult ? (
          /* Encrypted Confirmation Receipt (Zero Sensitive Info Displayed!) */
          <div className="bg-white rounded-2xl border border-emerald-200 shadow-card overflow-hidden">
            <div className="bg-emerald-700 text-white p-6 sm:p-8 text-center">
              <div className="w-16 h-16 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-200" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold">
                {lang === "ko"
                  ? "암호화된 신청서가 안전하게 접수되었습니다"
                  : "Encrypted Application Submitted Securely"}
              </h2>
              <p className="text-emerald-100 text-sm mt-2 max-w-xl mx-auto">
                {lang === "ko"
                  ? "귀하의 모든 기밀 정보는 브라우저에서 암호화되어 전송되었으며, 브라우저 메모리에서 즉시 삭제되었습니다."
                  : "All confidential fields were encrypted inside your browser before transmission and immediately cleared from memory."}
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-sm">
                <div className="flex flex-wrap justify-between gap-2 pb-3 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">
                    {lang === "ko" ? "접수 확인 번호 (Reference ID)" : "Confirmation Reference ID"}
                  </span>
                  <span className="font-mono font-bold text-slate-900 text-base">
                    {submissionResult.referenceId}
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 pb-3 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">
                    {lang === "ko" ? "신청서 종류" : "Application Type"}
                  </span>
                  <span className="font-semibold text-slate-900">{title}</span>
                </div>
                <div className="flex flex-wrap justify-between gap-2 pb-3 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">
                    {lang === "ko" ? "제출 일시" : "Submitted Timestamp"}
                  </span>
                  <span className="text-slate-800">
                    {new Date(submissionResult.submittedAt).toLocaleString(
                      lang === "ko" ? "ko-KR" : "en-US",
                      { timeZone: "America/Los_Angeles", dateStyle: "medium", timeStyle: "medium" }
                    )}{" "}
                    PST
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="text-slate-500 font-medium">
                    {lang === "ko" ? "암호화 방식 / 키 ID" : "Encryption Cipher / Key ID"}
                  </span>
                  <span className="font-mono text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                    RSA-4096 + AES-256-GCM • {submissionResult.keyFingerprint}
                  </span>
                </div>
              </div>

              {submissionResult.confirmationEmailSent && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs sm:text-sm text-emerald-900 flex items-start gap-2.5 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {lang === "ko"
                      ? "입력하신 이메일 주소로 접수 확인 영수증 이메일이 발송되었습니다 (보안을 위해 민감 정보는 포함되지 않았습니다)."
                      : "A confirmation receipt email has been sent to the email address you provided (no confidential details included)."}
                  </span>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs sm:text-sm text-blue-950 leading-relaxed">
                <strong>{lang === "ko" ? "다음 절차 안내:" : "What Happens Next:"}</strong>{" "}
                {lang === "ko"
                  ? `캘리포니아 공인 에이전트(CDI #6020496)가 영업일 기준 1일 이내에 암호화된 신청서를 확인하고 연락드립니다. 본 영수증에는 보안을 위해 SSN 등 민감 정보가 표시되지 않습니다. 문의 사항이 있으시면 ${AGENCY_CONFIG.phone}로 접수 번호를 말씀해 주세요.`
                  : `A California licensed specialist (CDI #6020496) will decrypt and review your application within 1 business day and follow up directly. For your privacy, no SSN or confidential fields appear on this receipt. Keep your Reference ID handy if you call us at ${AGENCY_CONFIG.phone}.`}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-navy-800 text-white font-semibold text-sm transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  {lang === "ko" ? "접수 영수증 인쇄" : "Print Confirmation Receipt"}
                </button>
                {onStartNew && (
                  <button
                    type="button"
                    onClick={() => {
                      onStartNew();
                      resetActivityTimer();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-sm transition cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    {lang === "ko" ? "다른 신청서 작성" : "Submit Another Application"}
                  </button>
                )}
                <a
                  href={`tel:${AGENCY_CONFIG.rawPhone}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  {AGENCY_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        ) : (
          <>
            {children}
            {/* Safe, confirmation-guarded Clear Form link at the bottom (never an accidental header icon) */}
            <div className="mt-6 flex items-center justify-between text-xs text-slate-500 print:hidden">
              <span>
                {lang === "ko"
                  ? "보안을 위해 30분 이상 활동이 없으면 입력 내용이 자동 삭제됩니다."
                  : "For your privacy, idle sessions automatically clear after 30 minutes of inactivity."}
              </span>
              <button
                type="button"
                onClick={handleSafeClear}
                className="inline-flex items-center gap-1.5 text-slate-600 hover:text-red-700 font-medium transition cursor-pointer shrink-0 ml-4"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{lang === "ko" ? "양식 초기화" : "Clear Form"}</span>
              </button>
            </div>
          </>
        )}
      </main>

      {/* Minimal Compliant Footer */}
      <footer className="bg-slate-900 text-slate-300 text-xs py-6 px-4 border-t border-slate-800 mt-10 print:hidden">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <strong className="text-white">{AGENCY_CONFIG.name}</strong> •{" "}
            {lang === "ko"
              ? `캘리포니아 공인 브로커리지 (${AGENCY_CONFIG.licenseNumber})`
              : `California Licensed Brokerage (${AGENCY_CONFIG.licenseNumber})`}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={`tel:${AGENCY_CONFIG.rawPhone}`} className="hover:text-white transition whitespace-nowrap font-semibold">
              {AGENCY_CONFIG.phone}
            </a>
            <span>•</span>
            <span>
              {lang === "ko" ? "월–금 오전 9:00 – 오후 5:00 (PT)" : AGENCY_CONFIG.officeHours}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
