"use client";

import React, { useState, useCallback, useEffect } from "react";
import { Lock, Loader2, Plus, Trash2, AlertCircle } from "lucide-react";
import SecureFormShell from "@/components/forms/SecureFormShell";
import {
  FormSectionCard,
  SecureSsnInput,
  SecureIdInput,
  ConsentAndSignature,
  FORM_INPUT_CLASS,
  FORM_LABEL_CLASS,
} from "@/components/forms/SecureFields";
import { useLanguage } from "@/context/LanguageContext";
import {
  formatPhone,
  isValidSsn,
  isValidMbi,
  isValidPhone,
  isValidEmail,
  isValidZip,
} from "@/lib/security/validation";
import { submitEncryptedApplication, SecureSubmissionResult } from "@/lib/security/submit";

interface MedicationItem {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
}

function getTodayDateString() {
  return new Date().toISOString().split("T")[0];
}

function createInitialState() {
  return {
    // 1. Plan & Enrollment
    planType: "Medicare Advantage (Part C)",
    enrollmentPeriod: "Turning 65 Initial Enrollment (IEP)",
    requestedEffectiveDate: "",
    preferredCarrier: "",
    // 2. Personal & Confidential
    firstName: "",
    middleInitial: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    ssn: "",
    ssnByPhone: false,
    phone: "",
    email: "",
    preferredLanguage: "English",
    streetAddress: "",
    aptUnit: "",
    city: "",
    state: "CA",
    zipCode: "",
    mailingDifferent: false,
    mailingAddress: "",
    // 3. Medicare Card & Current Coverage
    mbi: "",
    partAEffectiveDate: "",
    partBEffectiveDate: "",
    hasMediCal: "No",
    hasEmployerCoverage: "No",
    employerCoverageDetails: "",
    // 4. Doctors & Rx
    primaryCareDoctor: "",
    preferredMedicalGroup: "",
    preferredPharmacy: "",
    additionalNotes: "",
    // 5. Consent & Signature
    hipaaConsent: false,
    accuracyConsent: false,
    signatureName: "",
    signatureDate: getTodayDateString(),
  };
}

export default function MedicareApplicationFormPage() {
  const { lang } = useLanguage();
  const [form, setForm] = useState(createInitialState);
  const [langTouched, setLangTouched] = useState(false);
  const [medications, setMedications] = useState<MedicationItem[]>([]);
  const [encryptionReady, setEncryptionReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SecureSubmissionResult | null>(null);

  useEffect(() => {
    if (!langTouched) {
      setForm((prev) => ({
        ...prev,
        preferredLanguage: lang === "ko" ? "Korean" : "English",
      }));
    }
  }, [lang, langTouched]);

  const handleClearAllData = useCallback(() => {
    setForm({
      ...createInitialState(),
      preferredLanguage: lang === "ko" ? "Korean" : "English",
    });
    setLangTouched(false);
    setMedications([]);
    setErrorMessage(null);
  }, [lang]);

  const addMedication = () => {
    setMedications((prev) => [
      ...prev,
      { id: `${Date.now()}-${prev.length}`, name: "", dosage: "", frequency: "" },
    ]);
  };

  const updateMedication = (id: string, field: keyof MedicationItem, value: string) => {
    setMedications((prev) =>
      prev.map((med) => (med.id === id ? { ...med, [field]: value } : med))
    );
  };

  const removeMedication = (id: string) => {
    setMedications((prev) => prev.filter((med) => med.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!encryptionReady) {
      setErrorMessage(
        lang === "ko"
          ? "암호화 키가 준비되지 않아 제출할 수 없습니다."
          : "Encryption key is not ready. Confidential submission is blocked for your protection."
      );
      return;
    }

    if (!form.ssnByPhone && !isValidSsn(form.ssn)) {
      setErrorMessage(
        lang === "ko"
          ? "유효한 9자리 소셜 시큐리티 번호(SSN)를 입력하거나 전화 전달 옵션을 선택해 주세요."
          : "Please enter a valid 9-digit Social Security Number (XXX-XX-XXXX) or select the option to provide it by phone."
      );
      return;
    }
    if (form.mbi.trim() && !isValidMbi(form.mbi)) {
      setErrorMessage(
        lang === "ko"
          ? "메디케어 번호(MBI) 형식이 올바르지 않습니다. (예: 1EG4-TE5-MK72)"
          : "Medicare Beneficiary Identifier (MBI) format appears invalid (expected 11 characters, e.g., 1EG4-TE5-MK72)."
      );
      return;
    }
    if (!isValidPhone(form.phone)) {
      setErrorMessage(
        lang === "ko"
          ? "유효한 10자리 전화번호를 입력해 주세요."
          : "Please enter a valid 10-digit phone number."
      );
      return;
    }
    if (!isValidEmail(form.email)) {
      setErrorMessage(
        lang === "ko"
          ? "유효한 이메일 주소를 입력해 주세요."
          : "Please enter a valid email address."
      );
      return;
    }
    if (!isValidZip(form.zipCode)) {
      setErrorMessage(
        lang === "ko"
          ? "유효한 5자리 캘리포니아 우편번호(ZIP)를 입력해 주세요."
          : "Please enter a valid 5-digit ZIP code."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitEncryptedApplication("medicare", {
        planSelection: {
          planType: form.planType,
          enrollmentPeriod: form.enrollmentPeriod,
          requestedEffectiveDate: form.requestedEffectiveDate,
          preferredCarrier: form.preferredCarrier,
        },
        applicant: {
          firstName: form.firstName.trim(),
          middleInitial: form.middleInitial.trim(),
          lastName: form.lastName.trim(),
          dateOfBirth: form.dateOfBirth,
          gender: form.gender,
          ssn: form.ssnByPhone ? "Applicant prefers to provide SSN by phone" : form.ssn,
          phone: form.phone,
          email: form.email.trim(),
          preferredLanguage: form.preferredLanguage,
          residentialAddress: {
            street: form.streetAddress.trim(),
            aptUnit: form.aptUnit.trim(),
            city: form.city.trim(),
            state: form.state,
            zipCode: form.zipCode.trim(),
          },
          mailingAddress: form.mailingDifferent ? form.mailingAddress.trim() : "Same as residential",
        },
        medicareInfo: {
          mbi: form.mbi.trim() || "Not yet issued",
          partAEffectiveDate: form.partAEffectiveDate,
          partBEffectiveDate: form.partBEffectiveDate,
          hasMediCal: form.hasMediCal,
          hasEmployerCoverage: form.hasEmployerCoverage,
          employerCoverageDetails: form.employerCoverageDetails.trim(),
        },
        providersAndRx: {
          primaryCareDoctor: form.primaryCareDoctor.trim(),
          preferredMedicalGroup: form.preferredMedicalGroup.trim(),
          preferredPharmacy: form.preferredPharmacy.trim(),
          medications: medications
            .filter((m) => m.name.trim())
            .map(({ name, dosage, frequency }) => ({ name, dosage, frequency })),
          additionalNotes: form.additionalNotes.trim(),
        },
        attestation: {
          hipaaConsent: form.hipaaConsent,
          accuracyConsent: form.accuracyConsent,
          signatureName: form.signatureName.trim(),
          signatureDate: form.signatureDate,
          formLanguage: lang,
        },
      }, { email: form.email.trim(), lang });

      // Immediately wipe sensitive form fields from browser memory
      handleClearAllData();
      setSubmissionResult(result);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : lang === "ko"
          ? "제출 중 오류가 발생했습니다. 다시 시도하거나 전화로 문의해 주세요."
          : "Submission failed. Please try again or call our office directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SecureFormShell
      formTitleEn="Medicare Application"
      formTitleKo="메디케어 신청서"
      subtitleEn="Confidential California Medicare Advantage (Part C), Medigap Supplement, and Part D enrollment intake form."
      subtitleKo="캘리포니아 메디케어 어드밴티지(파트 C), 서플리먼트(메디갭), 파트 D 처방약 가입을 위한 기밀 암호화 신청서입니다."
      badgeEn="Medicare Enrollment • Age 65+ & Eligible"
      badgeKo="메디케어 가입 신청 • 65세 이상 및 대상자"
      accent="blue"
      onClearAllData={handleClearAllData}
      submissionResult={submissionResult}
      onStartNew={() => setSubmissionResult(null)}
      encryptionReadyCallback={setEncryptionReady}
    >
      <form onSubmit={handleSubmit} autoComplete="off" className="space-y-6">
        {/* Section 1: Plan & Enrollment Type */}
        <FormSectionCard
          stepNumber={1}
          title={lang === "ko" ? "희망 플랜 및 등록 기간" : "Plan Selection & Enrollment Period"}
          subtitle={
            lang === "ko"
              ? "신청하실 메디케어 플랜 유형과 희망 개시일을 선택해 주세요."
              : "Select the Medicare coverage type and enrollment window that applies to you."
          }
          accentColor="blue"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="med-plan-type" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "메디케어 플랜 유형 *" : "Medicare Plan Type *"}
              </label>
              <select
                id="med-plan-type"
                required
                value={form.planType}
                onChange={(e) => setForm({ ...form, planType: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="Medicare Advantage (Part C)">
                  {lang === "ko" ? "메디케어 어드밴티지 (Part C - HMO/PPO)" : "Medicare Advantage (Part C - HMO/PPO)"}
                </option>
                <option value="Medicare Supplement (Medigap Plan G/N)">
                  {lang === "ko" ? "메디케어 서플리먼트 (Medigap 플랜 G/N)" : "Medicare Supplement (Medigap Plan G/N)"}
                </option>
                <option value="Standalone Part D Prescription Drug Plan">
                  {lang === "ko" ? "단독 파트 D 처방약 플랜 (PDP)" : "Standalone Part D Prescription Drug Plan"}
                </option>
                <option value="Medigap + Part D Bundle">
                  {lang === "ko" ? "메디갭(서플리먼트) + 파트 D 동시 신청" : "Medigap + Part D Bundle"}
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="med-enrollment-period" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "등록 기간 구분 *" : "Enrollment Period *"}
              </label>
              <select
                id="med-enrollment-period"
                required
                value={form.enrollmentPeriod}
                onChange={(e) => setForm({ ...form, enrollmentPeriod: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="Turning 65 Initial Enrollment (IEP)">
                  {lang === "ko" ? "65세 최초 등록 기간 (IEP)" : "Turning 65 Initial Enrollment (IEP)"}
                </option>
                <option value="Annual Enrollment Period (AEP Oct 15 - Dec 7)">
                  {lang === "ko" ? "연례 등록 기간 (AEP 10/15 - 12/7)" : "Annual Enrollment Period (AEP Oct 15 - Dec 7)"}
                </option>
                <option value="Medicare Advantage Open Enrollment (OEP Jan 1 - Mar 31)">
                  {lang === "ko" ? "메디케어 어드밴티지 공개 등록 (OEP)" : "Medicare Advantage Open Enrollment (OEP)"}
                </option>
                <option value="Special Enrollment Period (SEP - Leaving Employer/Move/Medi-Cal)">
                  {lang === "ko" ? "특별 등록 기간 (SEP - 퇴직/이사/메디칼 등)" : "Special Enrollment Period (SEP - Employer Loss / Move / Medi-Cal)"}
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="med-effective-date" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "희망 보험 개시일 *" : "Requested Coverage Effective Date *"}
              </label>
              <input
                id="med-effective-date"
                type="date"
                required
                value={form.requestedEffectiveDate}
                onChange={(e) => setForm({ ...form, requestedEffectiveDate: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="med-carrier" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "희망 보험사 / 플랜명 (선택)" : "Preferred Carrier / Plan Name (Optional)"}
              </label>
              <input
                id="med-carrier"
                type="text"
                value={form.preferredCarrier}
                onChange={(e) => setForm({ ...form, preferredCarrier: e.target.value })}
                placeholder={lang === "ko" ? "예: SCAN, UnitedHealthcare, Kaiser, Blue Shield" : "e.g. SCAN, UnitedHealthcare, Kaiser, Blue Shield"}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>
        </FormSectionCard>

        {/* Section 2: Personal & Confidential Identity */}
        <FormSectionCard
          stepNumber={2}
          title={lang === "ko" ? "신청인 인적 사항 및 기밀 정보" : "Applicant Personal & Confidential Information"}
          subtitle={
            lang === "ko"
              ? "메디케어 카드에 기재된 법적 성명과 정확한 정보를 입력해 주세요."
              : "Enter your legal name exactly as it appears on your Social Security / Medicare card."
          }
          badge={lang === "ko" ? "종단간 암호화 보호" : "End-to-End Encrypted"}
          accentColor="blue"
        >
          <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="med-first-name" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "이름 (First Name) *" : "Legal First Name *"}
              </label>
              <input
                id="med-first-name"
                type="text"
                required
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="med-middle" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "중간(MI)" : "M.I."}
              </label>
              <input
                id="med-middle"
                type="text"
                maxLength={2}
                value={form.middleInitial}
                onChange={(e) => setForm({ ...form, middleInitial: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="med-last-name" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "성 (Last Name) *" : "Legal Last Name *"}
              </label>
              <input
                id="med-last-name"
                type="text"
                required
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="med-dob" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "생년월일 (DOB) *" : "Date of Birth *"}
              </label>
              <input
                id="med-dob"
                type="date"
                required
                value={form.dateOfBirth}
                onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="med-gender" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "성별 *" : "Sex / Gender *"}
              </label>
              <select
                id="med-gender"
                required
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="">{lang === "ko" ? "선택해 주세요" : "Select..."}</option>
                <option value="Female">{lang === "ko" ? "여성 (Female)" : "Female"}</option>
                <option value="Male">{lang === "ko" ? "남성 (Male)" : "Male"}</option>
              </select>
            </div>
            <div>
              <label htmlFor="med-lang" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "선호 언어" : "Preferred Language"}
              </label>
              <select
                id="med-lang"
                value={form.preferredLanguage}
                onChange={(e) => {
                  setLangTouched(true);
                  setForm({ ...form, preferredLanguage: e.target.value });
                }}
                className={FORM_INPUT_CLASS}
              >
                <option value="Korean">{lang === "ko" ? "한국어 (Korean)" : "Korean (한국어)"}</option>
                <option value="English">{lang === "ko" ? "영어 (English)" : "English"}</option>
                <option value="Spanish">Español (Spanish)</option>
                <option value="Other">{lang === "ko" ? "기타" : "Other"}</option>
              </select>
            </div>
          </div>

          <SecureSsnInput
            id="med-ssn"
            label={lang === "ko" ? "소셜 시큐리티 번호 (SSN)" : "Social Security Number (SSN)"}
            value={form.ssn}
            onChange={(val) => setForm({ ...form, ssn: val })}
            required
            allowProvideByPhone
            provideByPhone={form.ssnByPhone}
            onProvideByPhoneChange={(checked) => setForm({ ...form, ssnByPhone: checked })}
            lang={lang}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="med-phone" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "전화번호 *" : "Primary Phone Number *"}
              </label>
              <input
                id="med-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
                placeholder="(555) 000-0000"
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="med-email" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "이메일 주소 *" : "Email Address *"}
              </label>
              <input
                id="med-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="applicant@example.com"
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
            <div className="sm:col-span-4">
              <label htmlFor="med-street" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "거주지 주소 (Street Address) *" : "Permanent Street Address *"}
              </label>
              <input
                id="med-street"
                type="text"
                required
                value={form.streetAddress}
                onChange={(e) => setForm({ ...form, streetAddress: e.target.value })}
                placeholder="123 Main St"
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="med-apt" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "동/호수 (Apt/Unit)" : "Apt / Suite"}
              </label>
              <input
                id="med-apt"
                type="text"
                value={form.aptUnit}
                onChange={(e) => setForm({ ...form, aptUnit: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="med-city" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "도시 (City) *" : "City *"}
              </label>
              <input
                id="med-city"
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="med-state" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "주" : "State"}
              </label>
              <input
                id="med-state"
                type="text"
                required
                maxLength={2}
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value.toUpperCase() })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="med-zip" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "우편번호 (ZIP) *" : "ZIP Code *"}
              </label>
              <input
                id="med-zip"
                type="text"
                required
                maxLength={10}
                value={form.zipCode}
                onChange={(e) => setForm({ ...form, zipCode: e.target.value })}
                placeholder="90001"
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.mailingDifferent}
              onChange={(e) => setForm({ ...form, mailingDifferent: e.target.checked })}
              className="rounded border-slate-300 text-brand-teal focus:ring-brand-teal"
            />
            <span>
              {lang === "ko"
                ? "우편물 수령 주소(Mailing Address)가 거주지 주소와 다릅니다"
                : "My mailing address is different from my permanent residence"}
            </span>
          </label>

          {form.mailingDifferent && (
            <div>
              <label htmlFor="med-mailing" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "우편물 수령 주소 (Full Mailing Address)" : "Full Mailing Address"}
              </label>
              <input
                id="med-mailing"
                type="text"
                value={form.mailingAddress}
                onChange={(e) => setForm({ ...form, mailingAddress: e.target.value })}
                placeholder="PO Box or Street, City, State, ZIP"
                className={FORM_INPUT_CLASS}
              />
            </div>
          )}
        </FormSectionCard>

        {/* Section 3: Medicare Card & Current Coverage */}
        <FormSectionCard
          stepNumber={3}
          title={lang === "ko" ? "메디케어 카드 및 기존 보험 정보" : "Medicare Card & Existing Coverage"}
          subtitle={
            lang === "ko"
              ? "빨강/하양/파랑 메디케어 카드가 이미 있으신 경우 정보를 입력해 주세요."
              : "Provide your Red, White, and Blue Medicare card details if already issued."
          }
          badge={lang === "ko" ? "암호화 보호" : "Encrypted"}
          accentColor="blue"
        >
          <SecureIdInput
            id="med-mbi"
            kind="mbi"
            label={
              lang === "ko"
                ? "메디케어 번호 (MBI - 선택사항)"
                : "Medicare Beneficiary Identifier (MBI - Optional if pending)"
            }
            value={form.mbi}
            onChange={(val) => setForm({ ...form, mbi: val })}
            required={false}
            lang={lang}
            helperText={
              lang === "ko"
                ? "메디케어 카드 앞면의 11자리 영문/숫자 조합 (예: 1EG4-TE5-MK72). 아직 발급 전이라면 비워두셔도 됩니다."
                : "11-character alphanumeric ID from your Medicare card (e.g., 1EG4-TE5-MK72). Leave blank if not yet received."
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="med-parta" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "Part A (병원) 개시일" : "Part A (Hospital) Effective Date"}
              </label>
              <input
                id="med-parta"
                type="date"
                value={form.partAEffectiveDate}
                onChange={(e) => setForm({ ...form, partAEffectiveDate: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="med-partb" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "Part B (의료) 개시일" : "Part B (Medical) Effective Date"}
              </label>
              <input
                id="med-partb"
                type="date"
                value={form.partBEffectiveDate}
                onChange={(e) => setForm({ ...form, partBEffectiveDate: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="med-medical" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "현재 메디칼(Medi-Cal) 또는 Extra Help 수혜 여부" : "Enrolled in Medi-Cal or Low-Income Subsidy (Extra Help)?"}
              </label>
              <select
                id="med-medical"
                value={form.hasMediCal}
                onChange={(e) => setForm({ ...form, hasMediCal: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="No">{lang === "ko" ? "아니오 (No)" : "No"}</option>
                <option value="Yes - Full Medi-Cal">{lang === "ko" ? "예 - Full Medi-Cal" : "Yes - Full Medi-Cal"}</option>
                <option value="Yes - Share of Cost / Partial">{lang === "ko" ? "예 - 부분 메디칼 / Share of Cost" : "Yes - Partial Medi-Cal / Share of Cost"}</option>
                <option value="Yes - Extra Help (LIS) Only">{lang === "ko" ? "예 - 처방약 Extra Help만 수혜" : "Yes - Part D Extra Help (LIS) Only"}</option>
                <option value="Unsure">{lang === "ko" ? "잘 모르겠습니다" : "Unsure"}</option>
              </select>
            </div>
            <div>
              <label htmlFor="med-employer" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "현재 직장/배우자 그룹 보험 가입 여부" : "Current Employer / Union Group Coverage?"}
              </label>
              <select
                id="med-employer"
                value={form.hasEmployerCoverage}
                onChange={(e) => setForm({ ...form, hasEmployerCoverage: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="No">{lang === "ko" ? "아니오 (No)" : "No"}</option>
                <option value="Yes">{lang === "ko" ? "예 (Yes)" : "Yes"}</option>
              </select>
            </div>
          </div>

          {form.hasEmployerCoverage === "Yes" && (
            <div>
              <label htmlFor="med-employer-details" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "기존 직장 보험사명 및 종료 예정일" : "Current Employer Carrier & Coverage End Date"}
              </label>
              <input
                id="med-employer-details"
                type="text"
                value={form.employerCoverageDetails}
                onChange={(e) => setForm({ ...form, employerCoverageDetails: e.target.value })}
                placeholder={lang === "ko" ? "예: Blue Shield PPO, 2027년 1월 31일 종료" : "e.g. Blue Shield PPO, ending 01/31/2027"}
                className={FORM_INPUT_CLASS}
              />
            </div>
          )}
        </FormSectionCard>

        {/* Section 4: Doctors, Hospitals & Prescriptions */}
        <FormSectionCard
          stepNumber={4}
          title={lang === "ko" ? "주치의, 희망 병원 및 복용 처방약" : "Doctors, Medical Group & Prescriptions"}
          subtitle={
            lang === "ko"
              ? "다니시는 의사 선생님과 복용 중인 약이 플랜에 포함되는지 정확히 확인해 드립니다."
              : "Helps us verify in-network doctors and lowest prescription copay tiers before finalizing."
          }
          accentColor="blue"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="med-pcp" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "주치의 성함 및 병원 (PCP)" : "Primary Care Physician (PCP) Name & Clinic"}
              </label>
              <input
                id="med-pcp"
                type="text"
                value={form.primaryCareDoctor}
                onChange={(e) => setForm({ ...form, primaryCareDoctor: e.target.value })}
                placeholder={lang === "ko" ? "예: Dr. Kim, Seoul Medical Group" : "e.g. Dr. Jane Smith, UCLA Health"}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="med-group" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "선호 메디컬 그룹 / 병원" : "Preferred Medical Group / Hospital"}
              </label>
              <input
                id="med-group"
                type="text"
                value={form.preferredMedicalGroup}
                onChange={(e) => setForm({ ...form, preferredMedicalGroup: e.target.value })}
                placeholder={lang === "ko" ? "예: Seoul Medical Group, Cedars-Sinai, Hoag" : "e.g. Cedars-Sinai, Hoag, Sutter Health"}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label htmlFor="med-pharmacy" className={FORM_LABEL_CLASS}>
              {lang === "ko" ? "선호 약국 (Preferred Pharmacy)" : "Preferred Pharmacy"}
            </label>
            <input
              id="med-pharmacy"
              type="text"
              value={form.preferredPharmacy}
              onChange={(e) => setForm({ ...form, preferredPharmacy: e.target.value })}
              placeholder={lang === "ko" ? "예: CVS, Walgreens, Costco 약국" : "e.g. CVS, Walgreens, Costco Pharmacy"}
              className={FORM_INPUT_CLASS}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "현재 복용 중인 처방약 목록 (선택)" : "Current Prescription Medications (Optional)"}
              </span>
              <button
                type="button"
                onClick={addMedication}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {lang === "ko" ? "처방약 추가" : "Add Medication"}
              </button>
            </div>

            {medications.length === 0 ? (
              <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-3.5">
                {lang === "ko"
                  ? "복용 중인 처방약이 있다면 '처방약 추가' 버튼을 눌러 입력해 주세요."
                  : "Click 'Add Medication' if you would like us to verify Part D formulary coverage and copays."}
              </p>
            ) : (
              <div className="space-y-2.5">
                {medications.map((med, idx) => (
                  <div
                    key={med.id}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 items-center"
                  >
                    <input
                      type="text"
                      value={med.name}
                      onChange={(e) => updateMedication(med.id, "name", e.target.value)}
                      placeholder={lang === "ko" ? `약 이름 #${idx + 1}` : `Medication #${idx + 1} Name`}
                      className={`${FORM_INPUT_CLASS} sm:col-span-5`}
                    />
                    <input
                      type="text"
                      value={med.dosage}
                      onChange={(e) => updateMedication(med.id, "dosage", e.target.value)}
                      placeholder={lang === "ko" ? "용량 (예: 20mg)" : "Dosage (e.g. 20mg)"}
                      className={`${FORM_INPUT_CLASS} sm:col-span-3`}
                    />
                    <input
                      type="text"
                      value={med.frequency}
                      onChange={(e) => updateMedication(med.id, "frequency", e.target.value)}
                      placeholder={lang === "ko" ? "복용 빈도 (예: 1일 1회)" : "Frequency (e.g. 1x daily)"}
                      className={`${FORM_INPUT_CLASS} sm:col-span-3`}
                    />
                    <button
                      type="button"
                      onClick={() => removeMedication(med.id)}
                      className="sm:col-span-1 p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition flex justify-center cursor-pointer"
                      aria-label="Remove medication"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="med-notes" className={FORM_LABEL_CLASS}>
              {lang === "ko" ? "추가 요청 사항 (선택)" : "Additional Notes or Questions (Optional)"}
            </label>
            <textarea
              id="med-notes"
              rows={3}
              value={form.additionalNotes}
              onChange={(e) => setForm({ ...form, additionalNotes: e.target.value })}
              className={FORM_INPUT_CLASS}
            />
          </div>
        </FormSectionCard>

        {/* Section 5: Authorization & Electronic Signature */}
        <ConsentAndSignature
          lang={lang}
          accentColor="blue"
          stepNumber={5}
          hipaaConsent={form.hipaaConsent}
          onHipaaConsentChange={(checked) => setForm({ ...form, hipaaConsent: checked })}
          accuracyConsent={form.accuracyConsent}
          onAccuracyConsentChange={(checked) => setForm({ ...form, accuracyConsent: checked })}
          signatureName={form.signatureName}
          onSignatureNameChange={(name) => setForm({ ...form, signatureName: name })}
          signatureDate={form.signatureDate}
          onSignatureDateChange={(date) => setForm({ ...form, signatureDate: date })}
          specificAuthorizationText={{
            en: "Submitting this encrypted intake form does not automatically enroll you in a Medicare plan without your final carrier plan confirmation and CMS Scope of Appointment review. Your SSN, MBI, and prescription details are encrypted inside your browser (RSA-4096 + AES-256-GCM) before transmission.",
            ko: "본 암호화 신청서 제출만으로 최종 확인 없이 메디케어 플랜에 자동 가입되지 않으며, 공인 에이전트가 CMS 규정에 따라 플랜 세부 조건을 최종 확인 후 가입을 진행합니다. 입력된 SSN, MBI 및 모든 기밀 정보는 전송 전 귀하의 브라우저에서 RSA-4096 + AES-256-GCM으로 즉시 암호화됩니다.",
          }}
        />

        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl p-4 bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Submit CTA */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-600 flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {lang === "ko"
                ? "제출 시 브라우저에서 암호화 후 전송되며 입력 내용은 즉시 메모리에서 삭제됩니다."
                : "Encrypted in your browser before transmission and wiped from memory upon receipt."}
            </span>
          </div>
          <button
            type="submit"
            disabled={isSubmitting || !encryptionReady}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{lang === "ko" ? "암호화 및 보안 전송 중..." : "Encrypting & Submitting Securely..."}</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>{lang === "ko" ? "암호화하여 메디케어 신청서 제출" : "Encrypt & Submit Medicare Application"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </SecureFormShell>
  );
}
