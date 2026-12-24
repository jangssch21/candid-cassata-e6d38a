"use client";

import React, { useState, useCallback } from "react";
import { Lock, Loader2, Plus, Trash2, AlertCircle, Users2 } from "lucide-react";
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
  isValidEin,
  isValidPhone,
  isValidEmail,
  isValidZip,
} from "@/lib/security/validation";
import { submitEncryptedApplication, SecureSubmissionResult } from "@/lib/security/submit";

interface EmployeeCensusRow {
  id: string;
  fullName: string;
  dateOfBirth: string;
  zipCode: string;
  coverageTier: string;
  ssn: string;
  waiving: "No" | "Yes";
}

function getTodayDateString() {
  return new Date().toISOString().split("T")[0];
}

function createInitialState() {
  return {
    // 1. Company & Business Info
    legalBusinessName: "",
    dbaName: "",
    entityType: "LLC",
    ein: "",
    industryDescription: "",
    dateEstablished: "",
    streetAddress: "",
    suite: "",
    city: "",
    state: "CA",
    zipCode: "",
    // 2. Authorized Officer / HR Contact
    contactName: "",
    contactTitle: "",
    contactPhone: "",
    contactEmail: "",
    ownerSsn: "",
    // 3. Group Coverage Design
    requestedEffectiveDate: "",
    totalFullTimeEmployees: "",
    enrollingEmployeesCount: "",
    currentCarrier: "",
    desiredPlanTypes: "HMO + PPO Mix",
    includeDentalVision: "Yes",
    employerContributionEmployee: "50%",
    employerContributionDependent: "0%",
    waitingPeriod: "1st of month following 30 days",
    section125Pop: "Yes - Interested",
    additionalNotes: "",
    // 5. Consent & Signature
    hipaaConsent: false,
    accuracyConsent: false,
    signatureName: "",
    signatureDate: getTodayDateString(),
  };
}

export default function GroupHealthApplicationFormPage() {
  const { lang } = useLanguage();
  const [form, setForm] = useState(createInitialState);
  const [employees, setEmployees] = useState<EmployeeCensusRow[]>([]);
  const [encryptionReady, setEncryptionReady] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SecureSubmissionResult | null>(null);

  const handleClearAllData = useCallback(() => {
    setForm(createInitialState());
    setEmployees([]);
    setErrorMessage(null);
  }, []);

  const addEmployee = () => {
    setEmployees((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        fullName: "",
        dateOfBirth: "",
        zipCode: form.zipCode || "",
        coverageTier: "Employee Only (EE)",
        ssn: "",
        waiving: "No",
      },
    ]);
  };

  const updateEmployee = (
    id: string,
    field: keyof EmployeeCensusRow,
    value: string
  ) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, [field]: value } : emp))
    );
  };

  const removeEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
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

    if (!isValidEin(form.ein)) {
      setErrorMessage(
        lang === "ko"
          ? "유효한 9자리 연방 세금 번호(Federal EIN: XX-XXXXXXX)를 입력해 주세요."
          : "Please enter a valid 9-digit Federal EIN (XX-XXXXXXX)."
      );
      return;
    }

    if (form.ownerSsn.trim() && !isValidSsn(form.ownerSsn)) {
      setErrorMessage(
        lang === "ko"
          ? "대표자 소셜 시큐리티 번호(SSN) 형식이 올바르지 않습니다."
          : "Owner Social Security Number format appears invalid (expected XXX-XX-XXXX)."
      );
      return;
    }

    for (let i = 0; i < employees.length; i++) {
      const emp = employees[i];
      if (emp.ssn.trim() && !isValidSsn(emp.ssn)) {
        setErrorMessage(
          lang === "ko"
            ? `직원 #${i + 1}의 소셜 시큐리티 번호(SSN) 형식이 올바르지 않습니다.`
            : `Employee #${i + 1} has an invalid Social Security Number.`
        );
        return;
      }
    }

    if (!isValidPhone(form.contactPhone)) {
      setErrorMessage(
        lang === "ko"
          ? "유효한 10자리 담당자 전화번호를 입력해 주세요."
          : "Please enter a valid 10-digit contact phone number."
      );
      return;
    }
    if (!isValidEmail(form.contactEmail)) {
      setErrorMessage(
        lang === "ko"
          ? "유효한 담당자 이메일 주소를 입력해 주세요."
          : "Please enter a valid work email address."
      );
      return;
    }
    if (!isValidZip(form.zipCode)) {
      setErrorMessage(
        lang === "ko"
          ? "유효한 5자리 사업장 우편번호(ZIP)를 입력해 주세요."
          : "Please enter a valid 5-digit business ZIP code."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitEncryptedApplication("group-health", {
        companyInfo: {
          legalBusinessName: form.legalBusinessName.trim(),
          dbaName: form.dbaName.trim(),
          entityType: form.entityType,
          ein: form.ein,
          industryDescription: form.industryDescription.trim(),
          dateEstablished: form.dateEstablished,
          businessAddress: {
            street: form.streetAddress.trim(),
            suite: form.suite.trim(),
            city: form.city.trim(),
            state: form.state,
            zipCode: form.zipCode.trim(),
          },
        },
        authorizedContact: {
          contactName: form.contactName.trim(),
          contactTitle: form.contactTitle.trim(),
          contactPhone: form.contactPhone,
          contactEmail: form.contactEmail.trim(),
          ownerSsn: form.ownerSsn || "Not provided",
        },
        groupCoverage: {
          requestedEffectiveDate: form.requestedEffectiveDate,
          totalFullTimeEmployees: form.totalFullTimeEmployees,
          enrollingEmployeesCount: form.enrollingEmployeesCount,
          currentCarrier: form.currentCarrier.trim(),
          desiredPlanTypes: form.desiredPlanTypes,
          includeDentalVision: form.includeDentalVision,
          employerContributionEmployee: form.employerContributionEmployee,
          employerContributionDependent: form.employerContributionDependent,
          waitingPeriod: form.waitingPeriod,
          section125Pop: form.section125Pop,
          additionalNotes: form.additionalNotes.trim(),
        },
        employeeCensus: employees.map(({ id: _id, ...rest }) => rest),
        attestation: {
          hipaaConsent: form.hipaaConsent,
          accuracyConsent: form.accuracyConsent,
          signatureName: form.signatureName.trim(),
          signatureDate: form.signatureDate,
          formLanguage: lang,
        },
      }, { email: form.contactEmail.trim(), lang });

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
      formTitleEn="Group Health Insurance Form"
      formTitleKo="그룹 건강보험 신청서 (Group Health Insurance Form)"
      subtitleEn="Confidential California Small Business Group Health Insurance (1–100 Employees) employer intake and employee census form."
      subtitleKo="캘리포니아 소규모 기업(1~100인) 단체 건강보험 가입 및 직원 명부(Census) 제출을 위한 기밀 암호화 신청서입니다."
      badgeEn="California Small Business • 1–100 Employees"
      badgeKo="캘리포니아 비즈니스 단체보험 • 1~100인"
      accent="purple"
      onClearAllData={handleClearAllData}
      submissionResult={submissionResult}
      onStartNew={() => setSubmissionResult(null)}
      encryptionReadyCallback={setEncryptionReady}
    >
      <form onSubmit={handleSubmit} autoComplete="off" className="space-y-6">
        {/* Section 1: Company & Employer Information */}
        <FormSectionCard
          stepNumber={1}
          title={lang === "ko" ? "사업체 및 고용주 정보" : "Company & Employer Information"}
          subtitle={
            lang === "ko"
              ? "사업자 등록증 및 세금 서류에 기재된 법인명과 연방 세금 번호(EIN)를 입력해 주세요."
              : "Enter your legal California business name and Federal Employer Identification Number (EIN)."
          }
          badge={lang === "ko" ? "EIN 종단간 암호화" : "EIN End-to-End Encrypted"}
          accentColor="purple"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="grp-legal-name" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "법인/사업체 정식 명칭 *" : "Legal Business Name *"}
              </label>
              <input
                id="grp-legal-name"
                type="text"
                required
                value={form.legalBusinessName}
                onChange={(e) => setForm({ ...form, legalBusinessName: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="grp-dba" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "상호명 (DBA - 해당 시)" : "DBA / Trade Name (If Applicable)"}
              </label>
              <input
                id="grp-dba"
                type="text"
                value={form.dbaName}
                onChange={(e) => setForm({ ...form, dbaName: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="grp-entity" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "사업체 형태 *" : "Business Entity Type *"}
              </label>
              <select
                id="grp-entity"
                required
                value={form.entityType}
                onChange={(e) => setForm({ ...form, entityType: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="LLC">LLC</option>
                <option value="S-Corporation">S-Corporation</option>
                <option value="C-Corporation">C-Corporation</option>
                <option value="Partnership">Partnership / LLP</option>
                <option value="Sole Proprietorship">Sole Proprietorship</option>
                <option value="Non-Profit (501c3)">Non-Profit (501c3)</option>
              </select>
            </div>
            <div>
              <label htmlFor="grp-industry" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "업종 (Industry / SIC) *" : "Industry / Business Type *"}
              </label>
              <input
                id="grp-industry"
                type="text"
                required
                value={form.industryDescription}
                onChange={(e) => setForm({ ...form, industryDescription: e.target.value })}
                placeholder={lang === "ko" ? "예: IT 소프트웨어, 치과, 물류, 요식업" : "e.g. Software, Medical Office, Logistics"}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="grp-est" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "설립일" : "Date Business Established"}
              </label>
              <input
                id="grp-est"
                type="date"
                value={form.dateEstablished}
                onChange={(e) => setForm({ ...form, dateEstablished: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <SecureIdInput
            id="grp-ein"
            kind="ein"
            label={lang === "ko" ? "연방 세금 번호 (Federal EIN / Tax ID)" : "Federal Employer Identification Number (EIN)"}
            value={form.ein}
            onChange={(val) => setForm({ ...form, ein: val })}
            required
            lang={lang}
            helperText={
              lang === "ko"
                ? "9자리 연방 EIN(XX-XXXXXXX)은 브라우저에서 즉시 암호화되어 전송됩니다."
                : "Your 9-digit Federal EIN (XX-XXXXXXX) is encrypted inside your browser prior to transmission."
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
            <div className="sm:col-span-4">
              <label htmlFor="grp-street" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "캘리포니아 사업장 주소 *" : "California Business Street Address *"}
              </label>
              <input
                id="grp-street"
                type="text"
                required
                value={form.streetAddress}
                onChange={(e) => setForm({ ...form, streetAddress: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="grp-suite" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "호수 (Suite)" : "Suite / Floor"}
              </label>
              <input
                id="grp-suite"
                type="text"
                value={form.suite}
                onChange={(e) => setForm({ ...form, suite: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="grp-city" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "도시 (City) *" : "City *"}
              </label>
              <input
                id="grp-city"
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-1">
              <label htmlFor="grp-state" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "주" : "State"}
              </label>
              <input
                id="grp-state"
                type="text"
                required
                maxLength={2}
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value.toUpperCase() })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="grp-zip" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "우편번호 (ZIP) *" : "ZIP Code *"}
              </label>
              <input
                id="grp-zip"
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

        {/* Section 2: Authorized Officer / Primary Contact */}
        <FormSectionCard
          stepNumber={2}
          title={lang === "ko" ? "대표자 / 인사(HR) 담당자 정보" : "Authorized Officer & Primary HR Contact"}
          badge={lang === "ko" ? "기밀 암호화 보호" : "Confidential Encrypted"}
          accentColor="purple"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="grp-contact-name" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "담당자 / 대표자 성명 *" : "Authorized Contact Full Name *"}
              </label>
              <input
                id="grp-contact-name"
                type="text"
                required
                value={form.contactName}
                onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="grp-contact-title" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "직책 (Title) *" : "Title / Role *"}
              </label>
              <input
                id="grp-contact-title"
                type="text"
                required
                value={form.contactTitle}
                onChange={(e) => setForm({ ...form, contactTitle: e.target.value })}
                placeholder={lang === "ko" ? "예: CEO, 대표, HR Manager" : "e.g. CEO, Managing Member, HR Director"}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="grp-contact-phone" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "직통 전화번호 *" : "Direct Phone Number *"}
              </label>
              <input
                id="grp-contact-phone"
                type="tel"
                required
                value={form.contactPhone}
                onChange={(e) => setForm({ ...form, contactPhone: formatPhone(e.target.value) })}
                placeholder="(555) 000-0000"
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="grp-contact-email" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "업무용 이메일 *" : "Work Email Address *"}
              </label>
              <input
                id="grp-contact-email"
                type="email"
                required
                value={form.contactEmail}
                onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                placeholder="hr@company.com"
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <SecureSsnInput
            id="grp-owner-ssn"
            label={
              lang === "ko"
                ? "대표자 소셜 시큐리티 번호 (SSN - 개인사업자/가입 시 선택 입력)"
                : "Owner / Authorized Officer SSN (Optional — if enrolling or Sole Proprietor)"
            }
            value={form.ownerSsn}
            onChange={(val) => setForm({ ...form, ownerSsn: val })}
            required={false}
            lang={lang}
          />
        </FormSectionCard>

        {/* Section 3: Group Plan Design & Contribution */}
        <FormSectionCard
          stepNumber={3}
          title={lang === "ko" ? "단체보험 설계 및 회사 지원 비율" : "Group Coverage Design & Employer Contribution"}
          accentColor="purple"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="grp-eff-date" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "희망 보험 개시일 *" : "Requested Effective Date *"}
              </label>
              <input
                id="grp-eff-date"
                type="date"
                required
                value={form.requestedEffectiveDate}
                onChange={(e) => setForm({ ...form, requestedEffectiveDate: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="grp-ft-count" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "전체 정규직 직원 수 (1-100) *" : "Total Full-Time Employees (1-100) *"}
              </label>
              <input
                id="grp-ft-count"
                type="number"
                min={1}
                max={100}
                required
                value={form.totalFullTimeEmployees}
                onChange={(e) => setForm({ ...form, totalFullTimeEmployees: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="grp-enroll-count" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "가입 예정 직원 수 *" : "Expected Enrolling Employees *"}
              </label>
              <input
                id="grp-enroll-count"
                type="number"
                min={1}
                max={100}
                required
                value={form.enrollingEmployeesCount}
                onChange={(e) => setForm({ ...form, enrollingEmployeesCount: e.target.value })}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="grp-plan-types" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "희망 플랜 구성" : "Desired Plan Structure"}
              </label>
              <select
                id="grp-plan-types"
                value={form.desiredPlanTypes}
                onChange={(e) => setForm({ ...form, desiredPlanTypes: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="HMO + PPO Mix">{lang === "ko" ? "HMO + PPO 혼합 선택형" : "HMO + PPO Dual Choice"}</option>
                <option value="PPO Only">PPO Only</option>
                <option value="HMO Only (Kaiser / Blue Shield / Health Net)">HMO Only</option>
                <option value="HSA-Qualified High Deductible">HSA-Qualified HDHP</option>
                <option value="CaliforniaChoice Multi-Carrier">CaliforniaChoice Multi-Carrier</option>
              </select>
            </div>
            <div>
              <label htmlFor="grp-emp-contrib" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "회사 지원 비율 (직원 본인)" : "Employer Contribution (Employee)"}
              </label>
              <select
                id="grp-emp-contrib"
                value={form.employerContributionEmployee}
                onChange={(e) => setForm({ ...form, employerContributionEmployee: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="50%">50% (CA Minimum Standard)</option>
                <option value="75%">75%</option>
                <option value="100%">100%</option>
                <option value="Fixed Dollar Contribution">
                  {lang === "ko" ? "정액 지원 (Fixed Dollar)" : "Fixed Dollar Contribution"}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="grp-dep-contrib" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "회사 지원 비율 (부양가족)" : "Employer Contribution (Dependents)"}
              </label>
              <select
                id="grp-dep-contrib"
                value={form.employerContributionDependent}
                onChange={(e) => setForm({ ...form, employerContributionDependent: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="0%">0%</option>
                <option value="25%">25%</option>
                <option value="50%">50%</option>
                <option value="100%">100%</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="grp-dental" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "치과 / 안과 추가 여부" : "Include Dental & Vision?"}
              </label>
              <select
                id="grp-dental"
                value={form.includeDentalVision}
                onChange={(e) => setForm({ ...form, includeDentalVision: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="Yes">{lang === "ko" ? "예 (치과 + 안과 견적 포함)" : "Yes (Quote Dental & Vision)"}</option>
                <option value="Dental Only">{lang === "ko" ? "치과만 포함" : "Dental Only"}</option>
                <option value="No">{lang === "ko" ? "의료보험만 신청" : "Medical Only"}</option>
              </select>
            </div>
            <div>
              <label htmlFor="grp-waiting" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "신규 입사자 대기 기간" : "New Hire Waiting Period"}
              </label>
              <select
                id="grp-waiting"
                value={form.waitingPeriod}
                onChange={(e) => setForm({ ...form, waitingPeriod: e.target.value })}
                className={FORM_INPUT_CLASS}
              >
                <option value="1st of month following date of hire">
                  {lang === "ko" ? "입사 후 익월 1일" : "1st of month following hire"}
                </option>
                <option value="1st of month following 30 days">
                  {lang === "ko" ? "30일 후 익월 1일" : "1st of month following 30 days"}
                </option>
                <option value="1st of month following 60 days">
                  {lang === "ko" ? "60일 후 익월 1일" : "1st of month following 60 days"}
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="grp-current" className={FORM_LABEL_CLASS}>
                {lang === "ko" ? "현재 가입 보험사 (해당 시)" : "Current Group Carrier (If Any)"}
              </label>
              <input
                id="grp-current"
                type="text"
                value={form.currentCarrier}
                onChange={(e) => setForm({ ...form, currentCarrier: e.target.value })}
                placeholder={lang === "ko" ? "예: 신규 가입 / Blue Shield" : "e.g. First-time group / Blue Shield"}
                className={FORM_INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label htmlFor="grp-notes" className={FORM_LABEL_CLASS}>
              {lang === "ko" ? "추가 요청 사항 / 예산 목표" : "Additional Notes / Monthly Budget Goals"}
            </label>
            <textarea
              id="grp-notes"
              rows={2}
              value={form.additionalNotes}
              onChange={(e) => setForm({ ...form, additionalNotes: e.target.value })}
              className={FORM_INPUT_CLASS}
            />
          </div>
        </FormSectionCard>

        {/* Section 4: Confidential Employee Census */}
        <FormSectionCard
          stepNumber={4}
          title={lang === "ko" ? "직원 가입 명부 (Employee Census - 선택)" : "Confidential Employee Census (Optional)"}
          subtitle={
            lang === "ko"
              ? "직원별 정확한 견적 및 가입 진행을 위해 직원 정보를 추가할 수 있습니다. 모든 정보는 암호화됩니다."
              : "Add enrolling or waiving employees for accurate age-banded California group rates and enrollment."
          }
          badge={lang === "ko" ? "직원 SSN/생년월일 암호화" : "Employee PII Encrypted"}
          accentColor="purple"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Users2 className="w-4 h-4 text-purple-700" />
              <span>
                {lang === "ko"
                  ? `등록된 직원 수: ${employees.length}명`
                  : `Employees added to census: ${employees.length}`}
              </span>
            </div>
            <button
              type="button"
              onClick={addEmployee}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-purple-800 text-xs font-bold transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {lang === "ko" ? "직원 추가" : "Add Employee"}
            </button>
          </div>

          {employees.length === 0 ? (
            <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4">
              {lang === "ko"
                ? "직원 명부가 많거나 별도 DE-9C 서류로 제출을 원하시는 경우 비워두고 제출하시면 담당 에이전트가 안전하게 안내해 드립니다."
                : "Have a large roster or prefer to share your California DE-9C later? You can leave this blank and submit — our specialist will follow up securely."}
            </p>
          ) : (
            <div className="space-y-4">
              {employees.map((emp, idx) => (
                <div
                  key={emp.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-800">
                      {lang === "ko" ? `직원 #${idx + 1}` : `Employee #${idx + 1}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeEmployee(emp.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {lang === "ko" ? "삭제" : "Remove"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "직원 성명 *" : "Employee Full Name *"}
                      </label>
                      <input
                        type="text"
                        required
                        value={emp.fullName}
                        onChange={(e) => updateEmployee(emp.id, "fullName", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "생년월일 *" : "Date of Birth *"}
                      </label>
                      <input
                        type="date"
                        required
                        value={emp.dateOfBirth}
                        onChange={(e) => updateEmployee(emp.id, "dateOfBirth", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "거주지 ZIP" : "Home ZIP Code"}
                      </label>
                      <input
                        type="text"
                        maxLength={10}
                        value={emp.zipCode}
                        onChange={(e) => updateEmployee(emp.id, "zipCode", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "가입 대상 구분" : "Coverage Tier"}
                      </label>
                      <select
                        value={emp.coverageTier}
                        onChange={(e) => updateEmployee(emp.id, "coverageTier", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      >
                        <option value="Employee Only (EE)">Employee Only (EE)</option>
                        <option value="Employee + Spouse (EE+SP)">Employee + Spouse (EE+SP)</option>
                        <option value="Employee + Child(ren) (EE+CH)">Employee + Child(ren) (EE+CH)</option>
                        <option value="Full Family (FAM)">Full Family (FAM)</option>
                      </select>
                    </div>
                    <div>
                      <label className={FORM_LABEL_CLASS}>
                        {lang === "ko" ? "가입 포기 (Waiving)?" : "Waiving Coverage?"}
                      </label>
                      <select
                        value={emp.waiving}
                        onChange={(e) => updateEmployee(emp.id, "waiving", e.target.value)}
                        className={FORM_INPUT_CLASS}
                      >
                        <option value="No">{lang === "ko" ? "아니오 (가입)" : "No (Enrolling)"}</option>
                        <option value="Yes">{lang === "ko" ? "예 (타 보험 보유로 포기)" : "Yes (Waiving)"}</option>
                      </select>
                    </div>
                  </div>

                  <SecureSsnInput
                    id={`emp-ssn-${emp.id}`}
                    label={lang === "ko" ? "직원 SSN (가입 시 선택 입력)" : "Employee SSN (Optional for initial quote)"}
                    value={emp.ssn}
                    onChange={(val) => updateEmployee(emp.id, "ssn", val)}
                    required={false}
                    lang={lang}
                  />
                </div>
              ))}
            </div>
          )}
        </FormSectionCard>

        {/* Section 5: Employer Authorization & Signature */}
        <ConsentAndSignature
          lang={lang}
          accentColor="purple"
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
            en: "As an authorized officer of the business named above, I authorize Ultra Pro One Insurance Solutions (California License CDI #6020496) to obtain California Small Group health insurance proposals and assist with group enrollment. All company tax IDs (EIN), officer details, and employee census SSNs are encrypted inside your browser (RSA-4096 + AES-256-GCM) before transmission.",
            ko: "본인은 상기 사업체의 권한 있는 대표자/담당자로서 Ultra Pro One Insurance Solutions (캘리포니아 라이선스 CDI #6020496)가 단체 건강보험 견적 산출 및 가입 절차를 진행하는 것에 동의합니다. 입력된 법인 EIN, 대표자 및 직원 SSN 등 모든 기밀 정보는 전송 전 귀하의 브라우저에서 RSA-4096 + AES-256-GCM으로 즉시 암호화됩니다.",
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
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-purple-700 hover:bg-purple-800 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{lang === "ko" ? "암호화 및 보안 전송 중..." : "Encrypting & Submitting Securely..."}</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>{lang === "ko" ? "암호화하여 그룹 보험 신청서 제출" : "Encrypt & Submit Group Health Form"}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </SecureFormShell>
  );
}
