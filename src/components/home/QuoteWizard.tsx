"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Check,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  User,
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

export default function QuoteWizard() {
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
      title: "Medicare Coverage",
      subtitle: "Turning 65 or looking to optimize Medicare Advantage / Supplement",
      icon: ShieldCheck,
      color: "border-blue-500 bg-blue-50/50",
    },
    {
      id: "covered-ca",
      title: "Covered CA (Individual & Family)",
      subtitle: "Affordable Care Act with California state subsidies & tax credits",
      icon: Users,
      color: "border-teal-500 bg-teal-50/50",
    },
    {
      id: "group-health",
      title: "Small Business Group Health",
      subtitle: "1 to 100 employees, tax advantages & customized employer plans",
      icon: Building,
      color: "border-purple-500 bg-purple-50/50",
    },
  ];

  const priorityOptions = [
    {
      id: "keep-doctor",
      title: "Keep My Current Doctors & Hospital",
      description: "Verify in-network status with Cedar-Sinai, Kaiser, UCLA, Sutter, etc.",
    },
    {
      id: "lowest-premium",
      title: "Lowest Monthly Cost / Maximize Subsidies",
      description: "Find $0 to low-cost plans through Covered CA or Medicare Advantage.",
    },
    {
      id: "rx-drugs",
      title: "Prescription Drug (Part D) Coverage",
      description: "Match specific medications against tier formularies for lowest co-pays.",
    },
    {
      id: "comprehensive-benefits",
      title: "Comprehensive Dental, Vision & Hearing",
      description: "Include supplemental wellness, gym, and preventative health perks.",
    },
  ];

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
      });

      setConfirmationEmailSent(result.confirmationEmailSent);
      setIsCompleted(true);
    } catch (err) {
      console.error("Quote submit error:", err);
      setSubmitError(
        err instanceof Error && err.message !== "Form submission failed"
          ? err.message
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
                <span className="text-xs uppercase font-bold tracking-wider text-brand-teal-400 flex items-center gap-1.5 mb-1">
                  <Calculator className="w-4 h-4" />
                  Instant California Quote & Plan Matcher
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Find the Right California Plan in 60 Seconds
                </h3>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                $0 Broker Fee
              </span>
            </div>

            {/* Step Progress Indicators */}
            {!isCompleted && (
              <div className="flex items-center gap-3 mt-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex-1 flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        step === i
                          ? "bg-brand-teal text-white ring-4 ring-brand-teal/20"
                          : step > i
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-700 text-slate-400"
                      }`}
                    >
                      {step > i ? <Check className="w-4 h-4" /> : i}
                    </div>
                    <span
                      className={`text-xs font-medium hidden sm:inline ${
                        step >= i ? "text-slate-200" : "text-slate-500"
                      }`}
                    >
                      {i === 1 ? "Coverage Type" : i === 2 ? "Your Priorities" : "Contact & ZIP"}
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
                  Proposal Request Received!
                </h4>
                <p className="text-slate-600 text-sm max-w-md mx-auto mb-4">
                  Thank you, <strong>{formData.fullName}</strong>. A licensed independent California broker from{" "}
                  <strong>{AGENCY_CONFIG.name}</strong> will compare plans matching your criteria in California ZIP code{" "}
                  <strong>{formData.zipCode}</strong>.
                </p>

                <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl p-3 text-xs mb-5 max-w-md mx-auto text-left flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong>Request Received!</strong>{" "}
                    {confirmationEmailSent ? (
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
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Selected Coverage:</span>
                    <span className="font-bold uppercase text-brand-navy">{formData.coverageType}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Primary Goal:</span>
                    <span className="font-bold text-slate-800">{formData.priority}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">ZIP Code:</span>
                    <span className="font-bold text-slate-800">{formData.zipCode}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500">Direct Phone:</span>
                    <span className="font-bold text-slate-800">{formData.phone}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`tel:${AGENCY_CONFIG.rawPhone}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-teal text-white font-semibold text-sm hover:bg-brand-teal-700 transition"
                  >
                    <Phone className="w-4 h-4" />
                    Speak with an Agent Now ({AGENCY_CONFIG.phone})
                  </a>
                  <button
                    onClick={() => {
                      setIsCompleted(false);
                      setConfirmationEmailSent(false);
                      setStep(1);
                    }}
                    className="px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition"
                  >
                    Start Another Quote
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
                        Step 1: Who needs health insurance?
                      </h4>
                      <p className="text-slate-500 text-xs sm:text-sm">
                        Select the category that best matches your situation.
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
                            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                              isSelected
                                ? "border-brand-teal bg-white shadow-md ring-2 ring-brand-teal/20"
                                : "border-slate-200 bg-white hover:border-slate-300"
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                                  isSelected
                                    ? "bg-brand-teal text-white"
                                    : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                <Icon className="w-6 h-6" />
                              </div>
                              <div>
                                <h5 className="font-bold text-slate-900 text-sm sm:text-base">
                                  {opt.title}
                                </h5>
                                <p className="text-xs text-slate-500">{opt.subtitle}</p>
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
                        <span>Continue to Priorities</span>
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
                        Step 2: What matters most for your coverage?
                      </h4>
                      <p className="text-slate-500 text-xs sm:text-sm">
                        This helps us identify specific California carrier networks and drug formularies.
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
                              <div className="flex items-center justify-between mb-2">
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
                              <p className="text-xs text-slate-500 leading-relaxed">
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
                        className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition flex items-center gap-1.5"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-6 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm transition flex items-center gap-2 cursor-pointer"
                      >
                        <span>Final Step: Location & Details</span>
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
                        Step 3: Where should we send your customized comparison?
                      </h4>
                      <p className="text-slate-500 text-xs sm:text-sm">
                        California health plans and subsidies depend on your county and ZIP code.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          California ZIP Code *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          value={formData.zipCode}
                          onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                          placeholder="e.g. 90210"
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          Phone Number (For verification) *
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
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-500 leading-tight pt-1">
                      🛡️ <strong>Zero Pressure & No Spam:</strong> Your contact info is strictly used by licensed agents at {AGENCY_CONFIG.name} to compile your health plan options. We never sell your personal data.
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

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition flex items-center gap-1.5"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-7 py-3 rounded-xl bg-brand-teal hover:bg-brand-teal-700 disabled:opacity-75 text-white font-bold text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending Quote Request...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Generate Free Quote Comparison</span>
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
