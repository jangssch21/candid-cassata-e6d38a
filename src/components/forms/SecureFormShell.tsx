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
  EyeOff,
  ArrowLeft,
  AlertTriangle,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { Language } from "@/lib/translations";
import { useLanguage } from "@/context/LanguageContext";
import { verifyEncryptionReadiness } from "@/lib/security/crypto";
import { SecureSubmissionResult } from "@/lib/security/submit";

const IDLE_TIMEOUT_SECONDS = 15 * 60; // 15 minutes
const WARNING_THRESHOLD_SECONDS = 2 * 60; // Warn when 2 minutes remain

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

  // Inactivity auto-clear timer for confidential forms (PHI/SSN protection)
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

  const heroGradient = {
    blue: "from-blue-950 via-brand-navy to-slate-900",
    teal: "from-teal-950 via-brand-navy to-slate-900",
    purple: "from-purple-950 via-brand-navy to-slate-900",
  }[accent];

  const badgeStyle = {
    blue: "bg-blue-500/20 text-blue-200 border-blue-400/30",
    teal: "bg-teal-500/20 text-teal-200 border-teal-400/30",
    purple: "bg-purple-500/20 text-purple-200 border-purple-400/30",
  }[accent];

  const title = lang === "ko" ? formTitleKo : formTitleEn;
  const subtitle = lang === "ko" ? subtitleKo : subtitleEn;
  const badge = lang === "ko" ? badgeKo : badgeEn;

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Top Security & Agency Header */}
      <header className="sticky top-0 z-40 bg-brand-navy text-white border-b border-slate-800 shadow-md print:hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 bg-white/95 px-2.5 py-1.5 rounded-lg hover:bg-white transition"
            >
              <img
                src="/logo.png"
                alt="Ultra Pro One Insurance Solutions"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                <Lock className="w-3.5 h-3.5" />
                <span>
                  {lang === "ko" ? "보안 종단간 암호화 포털" : "Secure End-to-End Encrypted Portal"}
                </span>
              </div>
              <div className="text-[11px] text-slate-300">
                {AGENCY_CONFIG.name} • {AGENCY_CONFIG.licenseNumber}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            {/* Idle Timeout Indicator */}
            {!submissionResult && !timedOut && (
              <div
                className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                  secondsLeft <= WARNING_THRESHOLD_SECONDS
                    ? "bg-amber-500/20 border-amber-400/50 text-amber-200 animate-pulse"
                    : "bg-slate-800/80 border-slate-700 text-slate-300"
                }`}
                title={
                  lang === "ko"
                    ? "보안을 위해 15분간 미사용 시 입력 내용이 자동 삭제됩니다."
                    : "For your privacy, form fields automatically clear after 15 minutes of inactivity."
                }
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTimer(secondsLeft)}</span>
              </div>
            )}

            {/* Bilingual Language Toggle */}
            <div className="flex items-center gap-1 bg-slate-900/70 px-2 py-1 rounded-lg border border-slate-700">
              <Globe2 className="w-3.5 h-3.5 text-brand-teal-400" />
              {(["en", "ko"] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-1.5 py-0.5 rounded text-xs transition cursor-pointer ${
                    lang === code
                      ? "font-bold text-white bg-brand-teal/50 border border-brand-teal"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {code === "en" ? "EN" : "한국어"}
                </button>
              ))}
            </div>

            {!submissionResult && (
              <button
                type="button"
                onClick={() => {
                  onClearAllData();
                  resetActivityTimer();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-red-500/20 border border-white/15 hover:border-red-400/40 text-xs font-semibold text-slate-200 hover:text-red-200 transition cursor-pointer"
                title={lang === "ko" ? "입력된 모든 기밀 정보 즉시 초기화" : "Clear all sensitive fields immediately"}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{lang === "ko" ? "초기화" : "Clear"}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className={`bg-gradient-to-br ${heroGradient} text-white py-10 sm:py-12 print:bg-white print:text-slate-900`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 print:hidden">
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold ${badgeStyle}`}>
              <ShieldCheck className="w-4 h-4" />
              {badge}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {lang === "ko" ? "메인 웹사이트로 이동" : "Back to Main Website"}
            </Link>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{title}</h1>
          <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed print:text-slate-600">
            {subtitle}
          </p>

          {/* Security Guarantees Strip */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs print:hidden">
            <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5">
              <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {lang === "ko"
                  ? "RSA-4096 + AES-256-GCM 브라우저 암호화"
                  : "RSA-4096 + AES-256-GCM Browser Encryption"}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5">
              <EyeOff className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {lang === "ko"
                  ? "제3자 추적기(GA) 차단 • 평문 저장 없음"
                  : "Zero Trackers • No Plaintext Storage"}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {lang === "ko"
                  ? "15분 미사용 시 자동 보안 삭제"
                  : "15-Min Auto-Clear Session Guard"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 py-8">
        {/* Live Encryption Status Verification Banner */}
        {cryptoState.checked && !submissionResult && (
          <div
            className={`mb-6 rounded-2xl p-4 border flex items-start gap-3 text-xs sm:text-sm ${
              cryptoState.ready
                ? "bg-emerald-50 border-emerald-200 text-emerald-950"
                : "bg-red-50 border-red-300 text-red-950"
            }`}
          >
            {cryptoState.ready ? (
              <>
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold flex flex-wrap items-center gap-2">
                    <span>
                      {lang === "ko"
                        ? "종단간 암호화(E2EE) 활성화 및 검증 완료"
                        : "End-to-End Encryption Active & Verified"}
                    </span>
                    {cryptoState.keyFingerprint && (
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-100 border border-emerald-300 text-emerald-800">
                        KEY ID: {cryptoState.keyFingerprint}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    {lang === "ko"
                      ? "SSN 및 모든 기밀 정보는 제출 버튼을 누르는 순간 귀하의 브라우저에서 암호화된 후 전송됩니다. 오직 Ultra Pro One Insurance Solutions의 오프라인 개인 키로만 복호화할 수 있습니다."
                      : "Your SSN and all confidential details are encrypted inside your browser before transmission. Only Ultra Pro One Insurance Solutions can decrypt this application using its offline private key."}
                  </p>
                </div>
              </>
            ) : (
              <>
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
                      : "To protect your SSN and privacy, unencrypted submission is strictly blocked. Please call our licensed agency directly at"}{" "}
                    <a
                      href={`tel:${AGENCY_CONFIG.rawPhone}`}
                      className="font-bold underline text-red-900"
                    >
                      {AGENCY_CONFIG.phone}
                    </a>
                    .
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {/* Inactivity Warning Banner */}
        {!submissionResult && !timedOut && secondsLeft <= WARNING_THRESHOLD_SECONDS && secondsLeft > 0 && (
          <div className="mb-6 rounded-2xl p-4 bg-amber-50 border border-amber-300 text-amber-950 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>
                {lang === "ko"
                  ? `보안을 위해 ${formatTimer(secondsLeft)} 후 입력된 내용이 자동 삭제됩니다.`
                  : `For your security, form data will automatically clear in ${formatTimer(secondsLeft)}.`}
              </span>
            </div>
            <button
              type="button"
              onClick={resetActivityTimer}
              className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition cursor-pointer"
            >
              {lang === "ko" ? "세션 연장하기" : "Extend Session"}
            </button>
          </div>
        )}

        {/* Timed Out Notice */}
        {timedOut ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-soft p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
              <Clock className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {lang === "ko" ? "보안을 위해 세션이 자동 초기화되었습니다" : "Session Cleared for Your Security"}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              {lang === "ko"
                ? "15분 이상 활동이 없어 입력하신 기밀 정보(SSN 포함)를 브라우저 메모리에서 안전하게 삭제했습니다."
                : "After 15 minutes of inactivity, all confidential information (including SSN) was automatically wiped from browser memory."}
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
              <h2 className="text-2xl sm:text-3xl font-extrabold">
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition"
                >
                  <Phone className="w-4 h-4" />
                  {AGENCY_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        ) : (
          children
        )}
      </main>

      {/* Minimal Compliant Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-6 px-4 border-t border-slate-800 mt-12 print:hidden">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <strong className="text-slate-200">{AGENCY_CONFIG.name}</strong> • California Licensed
            Brokerage ({AGENCY_CONFIG.licenseNumber})
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${AGENCY_CONFIG.rawPhone}`} className="hover:text-white transition">
              {AGENCY_CONFIG.phone}
            </a>
            <span>•</span>
            <span>{AGENCY_CONFIG.officeHours}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
