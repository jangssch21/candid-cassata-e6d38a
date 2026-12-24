"use client";

import React, { useState, useCallback, useEffect } from "react";
import { Lock, Loader2, Plus, Trash2, AlertCircle, Users } from "lucide-react";
import SecureFormShell from "@/components/forms/SecureFormShell";
import {
  FormSectionCard,
  SecureSsnInput,
  ConsentAndSignature,
  FORM_INPUT_CLASS,
  FORM_LABEL_CLASS,
} from "@/components/forms/SecureFields";
import { useLanguage } from "@/context/LanguageContext";
import {
  formatPhone,
  isValidSsn,
  isValidPhone,
  isValidEmail,
  isValidZip,
} from "@/lib/security/validation";
import { submitEncryptedApplication, SecureSubmissionResult } from "@/lib/security/submit";

interface HouseholdMember {
  id: string;
  relationship: string;
  fullName: string;
  dateOfBirth: string;
  gender: string;
  applyingForCoverage: "Yes" | "No";
  ssn: string;
  tobaccoUse: "No" | "Yes";
}

function getTodayDateString() {
  return new Date().toISOString().split("T")[0];
}

function createInitialState() {
  return {
    // 1. Enrollment Details
    marketplaceType: "Covered California (With Subsidies)",
    enrollmentReason: "Open Enrollment",
    qualifyingEventDate: "",
    requestedEffectiveDate: "",
    preferredMetalTier: "Unsure / Recommend Best Value",
    preferredCarrier: "",
    // 2. Primary Applicant
    firstName: "",
    middleInitial: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    ssn: "",
    ssnByPhone: false,
    citizenshipStatus: "U.S. Citizen",
    tobaccoUse: "No",
    phone: "",
    email: "",
    preferredLanguage: "English",
    streetAddress: "",
    aptUnit: "",
    city: "",
    county: "",
    state: "CA",
    zipCode: "",
    // 4. Household Tax & Income (MAGI)
    taxFilingStatus: "Single",
    householdSize: "1",
    estimatedAnnualIncome: "",
    incomeSource: "",
    hasEmployerOffer: "No",
    // 5. Doctors & Notes
    preferredDoctors: "",
    preferredHospital: "",
    additionalNotes: "",
    // 6. Consent & Signature
    hipaaConsent: false,
    accuracyConsent: false,
    signatureName: "",
    signatureDate: getTodayDateString(),
  };
}

export default function IfpApplicationFormPage() {
  const { lang } = useLanguage();
  const [form, setForm] = useState(createInitialState);
  const [langTouched, setLangTouched] = useState(false);
  const [dependents, setDependents] = useState<HouseholdMember[]>([]);
  const [encryptionReady, setEncryptionReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SecureSubmissionResult | null>(null);

  // Automatically default Preferred Language to Korean when filling the form in Korean mode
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
    setDependents([]);
    setErrorMessage(null);
  }, [lang]);

  const addDependent = () => {
    setDependents((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        relationship: "Spouse",
        fullName: "",
        dateOfBirth: "",
        gender: "",
        applyingForCoverage: "Yes",
        ssn: "",
        tobaccoUse: "No",
      },
    ]);
  };

  const updateDependent = (
    id: string,
    field: keyof HouseholdMember,
    value: string
  ) => {
    setDependents((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const removeDependent = (id: string) => {
    setDependents((prev) => prev.filter((m) => m.id !== id));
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
          ? "주 신청인의 유효한 9자리 소셜 시큐리티 번호(SSN)를 입력하거나 전화 전달 옵션을 선택해 주세요."
          : "Please enter a valid 9-digit Social Security Number (XXX-XX-XXXX) or select the option to provide it by phone."
      );
      return;
    }

    for (let i = 0; i < dependents.length; i++) {
      const dep = dependents[i];
      if (dep.applyingForCoverage === "Yes" && dep.ssn.trim() && !isValidSsn(dep.ssn)) {
        setErrorMessage(
          lang === "ko"
            ? `가구원 #${i + 1}의 소셜 시큐리티 번호(SSN) 형식이 올바르지 않습니다.`
            : `Household Member #${i + 1} has an invalid Social Security Number.`
        );
        return;
      }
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
      const result = await submitEncryptedApplication("ifp", {
        enrollmentDetails: {
          marketplaceType: form.marketplaceType,
          enrollmentReason: form.enrollmentReason,
          qualifyingEventDate: form.qualifyingEventDate,
          requestedEffectiveDate: form.requestedEffectiveDate,
          preferredMetalTier: form.preferredMetalTier,
          preferredCarrier: form.preferredCarrier,
        },
        primaryApplicant: {
          firstName: form.firstName.trim(),
          middleInitial: form.middleInitial.trim(),
          lastName: form.lastName.trim(),
          dateOfBirth: form.dateOfBirth,
          gender: form.gender,
          ssn: form.ssnByPhone ? "Applicant prefers to provide SSN by phone" : form.ssn,
          citizenshipStatus: form.citizenshipStatus,
          tobaccoUse: form.tobaccoUse,
          phone: form.phone,
          email: form.email.trim(),
          preferredLanguage: form.preferredLanguage,
          address: {
            street: form.streetAddress.trim(),
            aptUnit: form.aptUnit.trim(),
            city: form.city.trim(),
            county: form.county.trim(),
            state: form.state,
            zipCode: form.zipCode.trim(),
          },
        },
        householdMembers: dependents.map(({ id: _id, ...rest }) => rest),
        taxAndIncome: {
          taxFilingStatus: form.taxFilingStatus,
          householdSize: form.householdSize,
          estimatedAnnualIncome: form.estimatedAnnualIncome,
          incomeSource: form.incomeSource.trim(),
          hasEmployerOffer: form.hasEmployerOffer,
        },
        providersAndNotes: {
          preferredDoctors: form.preferredDoctors.trim(),
          preferredHospital: form.preferredHospital.trim(),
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

  const isSep = form.enrollmentReason !== "Open Enrollment";

  return (
    <SecureFormShell
      formTitleEn="Individual & Family Plan Application"
      formTitleKo="개인/가족 건강보험 신청서"
      subtitleEn="Confidential California Individual & Family Plan (Covered California & Off-Exchange) enrollment and subsidy application."
      subtitleKo="커버드 캘리포니아(정부 보조금 포함) 및 개인/가족 건강보험 가입을 위한 기밀 암호화 신청서입니다."
      badgeEn="Covered California & Individual/Family Plans"
      badgeKo="커버드 캘리포니아 & 개인/가족 플랜"
      accent="teal"
      onClearAllData={handleClearAllData}
      submissionResult={submissionResult}
      onStartNew={() => setSubmissionResult(null)}
      encryptionReadyCallback={setEncryptionReady}
    >
      <form onSubmit={handleSubmit} autoComplete="off" className="space-y-6">
        {/* Section 1: Application Type & Enrollment Period */}
        <FormSectionCard
          stepNumber={1}
          title={lang === "ko" ? "신청 유형 및 가입 기간" : "Application Type & Enrollment Period"}
          subtitle={
            lang === "ko"
              ? "정부 보조금 신청 여부와 희망 플랜 등급을 선택해 주세요."
              : "Choose Covered California subsidy enrollment or direct off-exchange coverage."
          }
          accentColor="teal"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ifp-market" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "가입 경로 *" : "Coverage Path *"}
              </label>
              <select
                id="ifp-market"
                required
                value={form.marketplaceType}
                onChange={(e) => setForm({ ...form, marketplaceType: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="Covered California (With Subsidies)">
                  {lang === "ko" ? "커버드 캘리포니아 (정부 보조금 신청)" : "Covered California (With Subsidies)"}
                </option>
                <option value="Covered California (No Financial Assistance)">
                  {lang === "ko" ? "커버드 캘리포니아 (보조금 미신청)" : "Covered California (No Subsidies)"}
                </option>
                <option value="Off-Exchange Direct Carrier Plan">
                  {lang === "ko" ? "오프익스체인지 보험사 직접 가입" : "Off-Exchange Direct Carrier Plan"}
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="ifp-reason" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "가입 사유 *" : "Enrollment Period / Reason *"}
              </label>
              <select
                id="ifp-reason"
                required
                value={form.enrollmentReason}
                onChange={(e) => setForm({ ...form, enrollmentReason: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="Open Enrollment">{lang === "ko" ? "정기 공개 등록 기간 (Open Enrollment)" : "Open Enrollment"}</option>
                <option value="SEP - Lost Health Coverage">{lang === "ko" ? "특별 가입(SEP) - 기존 보험/직장 보험 상실" : "SEP - Lost Health Coverage / Job Change"}</option>
                <option value="SEP - Moved to/within California">{lang === "ko" ? "특별 가입(SEP) - 캘리포니아 이주/이사" : "SEP - Moved to / within California"}</option>
                <option value="SEP - Marriage / Domestic Partnership">{lang === "ko" ? "특별 가입(SEP) - 결혼 / 동거 등록" : "SEP - Marriage / Domestic Partnership"}</option>
                <option value="SEP - Birth / Adoption">{lang === "ko" ? "특별 가입(SEP) - 출산 / 입양" : "SEP - Birth or Adoption"}</option>
                <option value="SEP - Medi-Cal Transition / Income Change">{lang === "ko" ? "특별 가입(SEP) - 메디칼 전환 / 소득 변동" : "SEP - Medi-Cal Transition / Income Change"}</option>
              </select>
            </div>

            {isSep && (
              <div>
                <label htmlFor="ifp-qle-date" className={FORM_LABEL_CLASS}>
                  {lang === "ko" ? "특별 가입 사유 발생일 (QLE Date) *" : "Qualifying Life Event Date *"}
                </label>
                <input
                  id="ifp-qle-date"
                  type="date"
                  required={isSep}
                  value={form.qualifyingEventDate}
                  onChange={(e) => setForm({ ...form, qualifyingEventDate: e.target.value })}
                  className={FORM_INPUT_CLASS}
                />
              </div>
            )}

            <div>
              <label htmlFor="ifp-eff-date" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "희망 보험 개시일 (월/일/연도) *" : "Requested Coverage Start Date *"}
              </label>
              <input
                id="ifp-eff-date"
                type="date"
                required
                value={form.requestedEffectiveDate}
                onChange={(e) => setForm({ ...form, requestedEffectiveDate: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="ifp-tier" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "선호 플랜 등급 (선택)" : "Preferred Metal Tier"}
              </label>
              <select
                id="ifp-tier"
                value={form.preferredMetalTier}
                onChange={(e) => setForm({ ...form, preferredMetalTier: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="Unsure / Recommend Best Value">
                  {lang === "ko" ? "잘 모름 / 최적 플랜 추천 요청" : "Unsure — Recommend Best Value"}
                </option>
                <option value="Bronze (Lowest Premium)">Bronze (60/40)</option>
                <option value="Silver / Enhanced Silver 94-87-73">Silver / Enhanced Silver (94/87/73)</option>
                <option value="Gold (Low Copays)">Gold (80/20)</option>
                <option value="Platinum (Highest Coverage)">Platinum (90/10)</option>
              </select>
            </div>

            <div className={!isSep ? "sm:col-span-2" : ""}>
              <label htmlFor="ifp-carrier" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "선호 보험사 (선택)" : "Preferred Carrier (Optional)"}
              </label>
              <input
                id="ifp-carrier"
                type="text"
                value={form.preferredCarrier}
                onChange={(e) => setForm({ ...form, preferredCarrier: e.target.value })}
                placeholder={lang === "ko" ? "예: Blue Shield, Kaiser, Anthem, Health Net" : "e.g. Blue Shield, Kaiser, Anthem, Health Net"}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>
        </FormSectionCard>

        {/* Section 2: Primary Applicant Confidential Info */}
        <FormSectionCard
          stepNumber={2}
          title={lang === "ko" ? "주 신청인 인적 사항 및 기밀 정보" : "Primary Applicant Personal & Confidential Info"}
          subtitle={
            lang === "ko"
              ? "커버드 캘리포니아 등록을 위해 법적 성명과 주소는 영문(ID·세금보고 기준)으로 입력해 주세요."
              : "Provide legal details matching your tax return and identity documents."
          }
          badge={lang === "ko" ? "종단간 암호화 보호" : "End-to-End Encrypted"}
          accentColor="teal"
        >
          <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="ifp-first" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "영문 이름 (First Name) *" : "Legal First Name *"}
              </label>
              <input
                id="ifp-first"
                type="text"
                required
                value={form.firstName}
                onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                placeholder={lang === "ko" ? "예: Gil Dong" : ""}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="ifp-mi" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "중간 (MI)" : "M.I."}
              </label>
              <input
                id="ifp-mi"
                type="text"
                maxLength={2}
                value={form.middleInitial}
                onChange={(e) => setForm({ ...form, middleInitial: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="ifp-last" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "영문 성 (Last Name) *" : "Legal Last Name *"}
              </label>
              <input
                id="ifp-last"
                type="text"
                required
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                placeholder={lang === "ko" ? "예: Hong" : ""}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label htmlFor="ifp-dob" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "생년월일 (월/일/연도) *" : "Date of Birth *"}
              </label>
              <input
                id="ifp-dob"
                type="date"
                required
                value={form.dateOfBirth}
                onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="ifp-gender" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "성별 *" : "Sex / Gender *"}
              </label>
              <select
                id="ifp-gender"
                required
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="">{lang === "ko" ? "선택" : "Select..."}</option>
                <option value="Female">{lang === "ko" ? "여성" : "Female"}</option>
                <option value="Male">{lang === "ko" ? "남성" : "Male"}</option>
              </select>
            </div>
            <div>
              <label htmlFor="ifp-citizenship" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "체류 신분 *" : "Citizenship / Status *"}
              </label>
              <select
                id="ifp-citizenship"
                required
                value={form.citizenshipStatus}
                onChange={(e) => setForm({ ...form, citizenshipStatus: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="U.S. Citizen">{lang === "ko" ? "미국 시민권자" : "U.S. Citizen"}</option>
                <option value="Lawful Permanent Resident (Green Card)">
                  {lang === "ko" ? "영주권자 (Green Card)" : "Lawful Permanent Resident (Green Card)"}
                </option>
                <option value="Lawfully Present Visa / EAD">
                  {lang === "ko" ? "합법 체류 비자 / 워크퍼밋(EAD)" : "Lawfully Present Visa / EAD"}
                </option>
                <option value="Other Eligible Immigration Status">
                  {lang === "ko" ? "기타 자격 체류 신분" : "Other Eligible Immigration Status"}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="ifp-tobacco" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "흡연 여부 (최근 6개월)" : "Tobacco Use (Past 6 Mo)"}
              </label>
              <select
                id="ifp-tobacco"
                value={form.tobaccoUse}
                onChange={(e) => setForm({ ...form, tobaccoUse: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="No">{lang === "ko" ? "비흡연 (No)" : "No"}</option>
                <option value="Yes">{lang === "ko" ? "흡연 (Yes)" : "Yes"}</option>
              </select>
            </div>
          </div>

          <SecureSsnInput
            id="ifp-ssn"
            label={lang === "ko" ? "주 신청인 소셜 시큐리티 번호 (SSN)" : "Primary Applicant Social Security Number (SSN)"}
            value={form.ssn}
            onChange={(val) => setForm({ ...form, ssn: val })}
            required
            allowProvideByPhone
            provideByPhone={form.ssnByPhone}
            onProvideByPhoneChange={(checked) => setForm({ ...form, ssnByPhone: checked })}
            lang={lang}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="ifp-phone" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "전화번호 *" : "Phone Number *"}
              </label>
              <input
                id="ifp-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
                placeholder="(555) 000-0000"
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="ifp-email" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "이메일 주소 *" : "Email Address *"}
              </label>
              <input
                id="ifp-email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="applicant@example.com"
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="ifp-lang" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "선호 언어" : "Preferred Language"}
              </label>
              <select
                id="ifp-lang"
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

          <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
            <div className="sm:col-span-4">
              <label htmlFor="ifp-street" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "거주지 주소 (Street) *" : "Residential Street Address *"}
              </label>
              <input
                id="ifp-street"
                type="text"
                required
                value={form.streetAddress}
                onChange={(e) => setForm({ ...form, streetAddress: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="ifp-apt" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "동/호수 (Apt / Unit)" : "Apt / Unit"}
              </label>
              <input
                id="ifp-apt"
                type="text"
                value={form.aptUnit}
                onChange={(e) => setForm({ ...form, aptUnit: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="ifp-city" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "도시 (City) *" : "City *"}
              </label>
              <input
                id="ifp-city"
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="ifp-county" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "캘리포니아 카운티 (County)" : "California County"}
              </label>
              <input
                id="ifp-county"
                type="text"
                value={form.county}
                onChange={(e) => setForm({ ...form, county: e.target.value })}
                placeholder={lang === "ko" ? "예: Orange, Los Angeles" : "e.g. Orange, Los Angeles"}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="ifp-zip" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "우편번호 (ZIP) *" : "ZIP Code *"}
              </label>
              <input
                id="ifp-zip"
                type="text"
                required
                maxLength={10}
                value={form.zipCode}
                onChange={(e) => setForm({ ...form, zipCode: e.target.value })}
                placeholder="92618"
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>
        </FormSectionCard>

        {/* Section 3: Household & Dependents */}
        <FormSectionCard
          stepNumber={3}
          title={lang === "ko" ? "배우자 및 부양가족 정보 (선택)" : "Spouse & Household Dependents (Optional)"}
          subtitle={
            lang === "ko"
              ? "함께 보험에 가입하거나 세금 보고에 포함되는 가족 구성원을 추가해 주세요."
              : "Add spouse, domestic partner, or tax dependents included on your application or tax return."
          }
          badge={lang === "ko" ? "가구원 SSN 암호화" : "Member SSNs Encrypted"}
          accentColor="teal"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Users className="w-4 h-4 text-brand-teal" />
              <span>
                {lang === "ko"
                  ? `추가된 가족 구성원: ${dependents.length}명`
                  : `Added household members: ${dependents.length}`}
              </span>
            </div>
            <button
              type="button"
              onClick={addDependent}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-brand-teal-800 text-xs font-bold transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {lang === "ko" ? "가족 구성원 추가" : "Add Spouse / Dependent"}
            </button>
          </div>

          {dependents.length === 0 ? (
            <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4">
              {lang === "ko"
                ? "1인 단독 신청인 경우 추가 없이 다음 단계로 진행하시면 됩니다."
                : "Applying as an individual? No dependents needed — continue to Tax & Income below."}
            </p>
          ) : (
            <div className="space-y-4">
              {dependents.map((dep, idx) => (
                <div
                  key={dep.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-800">
                      {lang === "ko" ? `가족 구성원 #${idx + 1}` : `Household Member #${idx + 1}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeDependent(dep.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {lang === "ko" ? "삭제" : "Remove"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "관계 *" : "Relationship *"}
                      </label>
                      <select
                        value={dep.relationship}
                        onChange={(e) => updateDependent(dep.id, "relationship", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      >
                        <option value="Spouse">{lang === "ko" ? "배우자 (Spouse)" : "Spouse"}</option>
                        <option value="Domestic Partner">{lang === "ko" ? "동거 파트너" : "Domestic Partner"}</option>
                        <option value="Child / Dependent">{lang === "ko" ? "자녀 / 부양가족" : "Child / Dependent"}</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "법적 성명 *" : "Full Legal Name *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={dep.fullName}
                        onChange={(e) => updateDependent(dep.id, "fullName", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "생년월일 *" : "Date of Birth *"}
                      </label>
                      <input
                        type="date"
                        required
                        value={dep.dateOfBirth}
                        onChange={(e) => updateDependent(dep.id, "dateOfBirth", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "성별" : "Sex / Gender"}
                      </label>
                      <select
                        value={dep.gender}
                        onChange={(e) => updateDependent(dep.id, "gender", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      >
                        <option value="">{lang === "ko" ? "선택" : "Select..."}</option>
                        <option value="Female">{lang === "ko" ? "여성" : "Female"}</option>
                        <option value="Male">{lang === "ko" ? "남성" : "Male"}</option>
                      </select>
                    </div>
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "보험 가입 여부" : "Applying for Coverage?"}
                      </label>
                      <select
                        value={dep.applyingForCoverage}
                        onChange={(e) =>
                          updateDependent(dep.id, "applyingForCoverage", e.target.value)
                        }
                        className={FORM_INPUT_CLASS}
                      >
                        <option value="Yes">{lang === "ko" ? "예 (가입)" : "Yes"}</option>
                        <option value="No">{lang === "ko" ? "아니오 (세금 가구원만)" : "No (Tax Household Only)"}</option>
                      </select>
                    </div>
                  </div>

                  <SecureSsnInput
                    id={`dep-ssn-${dep.id}`}
                    label={lang === "ko" ? "구성원 SSN" : "Member Social Security Number (SSN)"}
                    value={dep.ssn}
                    onChange={(val) => updateDependent(dep.id, "ssn", val)}
                    required={dep.applyingForCoverage === "Yes"}
                    lang={lang}
                  />
                </div>
              ))}
            </div>
          )}
        </FormSectionCard>

        {/* Section 4: Household Tax & Income (Subsidies) */}
        <FormSectionCard
          stepNumber={4}
          title={lang === "ko" ? "가구 세금 보고 및 예상 연소득 (보조금 산정용)" : "Household Tax & Income Details (Subsidy Calculation)"}
          subtitle={
            lang === "ko"
              ? "커버드 캘리포니아 APTC 보험료 보조금 및 실버 94 자격 심사에 사용됩니다."
              : "Used to maximize your federal APTC tax credits and California Enhanced Silver savings."
          }
          accentColor="teal"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label htmlFor="ifp-tax-status" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "세금 보고 유형 *" : "Tax Filing Status *"}
              </label>
              <select
                id="ifp-tax-status"
                required
                value={form.taxFilingStatus}
                onChange={(e) => setForm({ ...form, taxFilingStatus: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="Single">{lang === "ko" ? "싱글 (Single)" : "Single"}</option>
                <option value="Married Filing Jointly">{lang === "ko" ? "부부 공동 신고 (Married Filing Jointly)" : "Married Filing Jointly"}</option>
                <option value="Head of Household">{lang === "ko" ? "세대주 (Head of Household)" : "Head of Household"}</option>
                <option value="Married Filing Separately">{lang === "ko" ? "부부 개별 신고 (Married Filing Separately)" : "Married Filing Separately"}</option>
              </select>
            </div>
            <div>
              <label htmlFor="ifp-hh-size" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "총 세금 가구원 수 *" : "Tax Household Size *"}
              </label>
              <input
                id="ifp-hh-size"
                type="number"
                min={1}
                max={20}
                required
                value={form.householdSize}
                onChange={(e) => setForm({ ...form, householdSize: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="ifp-magi" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "예상 연 가구 소득 ($) *" : "Est. Annual Income ($) *"}
              </label>
              <input
                id="ifp-magi"
                type="text"
                required
                value={form.estimatedAnnualIncome}
                onChange={(e) => setForm({ ...form, estimatedAnnualIncome: e.target.value })}
                placeholder={lang === "ko" ? "예: $58,000" : "e.g. $58,000"}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ifp-income-src" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "주요 소득원 (W-2, 자영업 1099 등)" : "Primary Income Source (W-2, Self-Employed, etc.)"}
              </label>
              <input
                id="ifp-income-src"
                type="text"
                value={form.incomeSource}
                onChange={(e) => setForm({ ...form, incomeSource: e.target.value })}
                placeholder={lang === "ko" ? "예: 자영업(1099), W-2 급여" : "e.g. W-2 Employment, Self-Employed (1099)"}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="ifp-emp-offer" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "직장에서 건강보험 제공 여부" : "Offered Affordable Employer Health Coverage?"}
              </label>
              <select
                id="ifp-emp-offer"
                value={form.hasEmployerOffer}
                onChange={(e) => setForm({ ...form, hasEmployerOffer: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="No">{lang === "ko" ? "아니오 (No)" : "No"}</option>
                <option value="Yes">{lang === "ko" ? "예 (Yes)" : "Yes"}</option>
                <option value="Unsure">{lang === "ko" ? "잘 모름" : "Unsure"}</option>
              </select>
            </div>
          </div>
        </FormSectionCard>

        {/* Section 5: Preferred Doctors & Notes */}
        <FormSectionCard
          stepNumber={5}
          title={lang === "ko" ? "희망 주치의 / 병원 및 메모" : "Preferred Doctors, Hospitals & Notes"}
          accentColor="teal"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ifp-docs" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "희망 의사 / 소아과 (선택)" : "Preferred Doctors / Specialists (Optional)"}
              </label>
              <input
                id="ifp-docs"
                type="text"
                value={form.preferredDoctors}
                onChange={(e) => setForm({ ...form, preferredDoctors: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="ifp-hosp" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "희망 병원 / 메디컬 그룹 (선택)" : "Preferred Hospital / Medical Group (Optional)"}
              </label>
              <input
                id="ifp-hosp"
                type="text"
                value={form.preferredHospital}
                onChange={(e) => setForm({ ...form, preferredHospital: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label htmlFor="ifp-notes" className={FORM_LABEL_CLASS}>
              {lang === "ko" ? "추가 요청 사항 (치과/안과 포함 여부 등)" : "Additional Notes (e.g. Dental/Vision add-on, Rx needs)"}
            </label>
            <textarea
              id="ifp-notes"
              rows={3}
              value={form.additionalNotes}
              onChange={(e) => setForm({ ...form, additionalNotes: e.target.value })}
              className={FORM_INPUT_CLASS}
            />
          </div>
        </FormSectionCard>

        {/* Section 6: Consent & Signature */}
        <ConsentAndSignature
          lang={lang}
          accentColor="teal"
          stepNumber={6}
          hipaaConsent={form.hipaaConsent}
          onHipaaConsentChange={(checked) => setForm({ ...form, hipaaConsent: checked })}
          accuracyConsent={form.accuracyConsent}
          onAccuracyConsentChange={(checked) => setForm({ ...form, accuracyConsent: checked })}
          signatureName={form.signatureName}
          onSignatureNameChange={(name) => setForm({ ...form, signatureName: name })}
          signatureDate={form.signatureDate}
          onSignatureDateChange={(date) => setForm({ ...form, signatureDate: date })}
          specificAuthorizationText={{
            en: "I authorize Ultra Pro One Insurance Solutions (Certified Covered California Agency, CDI #6020496) to act as my designated Certified Insurance Agent for Covered California and/or direct California carrier enrollment. All SSNs, household income figures, and personal data are encrypted in your browser prior to transmission.",
            ko: "본인은 커버드 캘리포니아 공인 에이전시 Ultra Pro One Insurance Solutions (CDI #6020496)를 담당 공인 에이전트(Certified Insurance Agent)로 지정하여 보조금 산정 및 건강보험 가입 절차를 대행하는 것에 동의합니다. 모든 SSN, 소득 정보 및 가족 인적 사항은 전송 전 브라우저에서 금융권 수준의 종단간 암호화로 안전하게 보호됩니다.",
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
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{lang === "ko" ? "암호화 및 보안 전송 중..." : "Encrypting & Submitting Securely..."}</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>{lang === "ko" ? "암호화하여 신청서 제출" : "Encrypt & Submit Application"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </SecureFormShell>
  );
}
