"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Phone, Calendar, ShieldCheck, Loader2, AlertCircle } from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { submitLeadForm } from "@/lib/forms/submitLeadForm";

function normalizeServiceOption(service?: string): string {
  const value = (service || "").toLowerCase();
  if (value.includes("covered")) return "Covered California (ACA)";
  if (value.includes("group")) return "Group Health (Small Business)";
  if (value.includes("general")) return "General Insurance Question";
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
        notes: formData.notes,
      });

      setConfirmationEmailSent(result.confirmationEmailSent);
      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage(
        err instanceof Error && err.message !== "Form submission failed"
          ? err.message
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

  // Generate mailto link for direct client backup
  const mailtoSubject = encodeURIComponent(
    `Appointment Request: ${formData.name || "Client"} - ${formData.service}`
  );
  const mailtoBody = encodeURIComponent(
    `Full Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nPreferred Time: ${formData.preferredTime}\nNotes: ${formData.notes}`
  );
  const directMailtoUrl = `mailto:${AGENCY_CONFIG.email}?cc=${formData.email}&subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-elevated border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-navy to-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-300 hover:text-white p-1 rounded-full transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-5 h-5 text-brand-teal-400" />
            <span className="text-xs uppercase tracking-wider font-semibold text-brand-teal-300">
              100% Free Consultation • California License CDI #6020496
            </span>
          </div>
          <h3 className="text-2xl font-bold tracking-tight">Schedule Your Consultation</h3>
          <p className="text-slate-300 text-sm mt-1">
            Speak directly with a licensed California health insurance specialist.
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
                Thank You, {formData.name || "Client"}!
              </h4>

              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl p-3 text-xs mb-4 max-w-md mx-auto text-left flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Consultation Request Received!</strong>{" "}
                  {confirmationEmailSent ? (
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

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs text-slate-600 mb-6 space-y-1.5">
                <div><strong>Selected Service:</strong> {formData.service}</div>
                <div><strong>Contact Phone:</strong> {formData.phone}</div>
                <div><strong>Client Email:</strong> {formData.email}</div>
                <div><strong>Requested Time Window:</strong> {formData.preferredTime}</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`tel:${AGENCY_CONFIG.rawPhone}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-teal text-white font-semibold text-sm hover:bg-brand-teal-700 transition"
                >
                  <Phone className="w-4 h-4" />
                  Call Directly Now ({AGENCY_CONFIG.phone})
                </a>
                <button
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-100 transition cursor-pointer"
                >
                  Close Window
                </button>
              </div>

              {/* Instant Mailto Backup Link */}
              <div className="mt-4 pt-4 border-t border-slate-100 text-[11px] text-slate-500">
                Want a direct email copy in your mail app?{" "}
                <a
                  href={directMailtoUrl}
                  className="text-brand-teal font-semibold underline underline-offset-2 hover:text-brand-teal-700"
                >
                  Send 1-Click Email to Agency
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Phone Number *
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
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Coverage Area
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none cursor-pointer"
                  >
                    <option value="Medicare Solutions">Medicare (Turning 65 / AEP)</option>
                    <option value="Covered California (ACA)">Covered California (Individual/Family)</option>
                    <option value="Group Health (Small Business)">Group Health (Small Business 1-100)</option>
                    <option value="General Insurance Question">General Insurance Question</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Best Time to Call
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none cursor-pointer"
                  >
                    <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                    <option value="Afternoon (12 PM - 5 PM)">Afternoon (12 PM - 5 PM)</option>
                    <option value="Anytime during business hours">Anytime during business hours</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Notes or Questions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Looking to compare plans or check doctor network..."
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                />
              </div>

              <div className="text-[11px] text-slate-500 leading-tight">
                🔒 By submitting, your consultation request is sent directly to our California licensed brokerage (CDI #6020496). We never share or sell your information.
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
                    <span>Sending Consultation Request...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    <span>Confirm Free Consultation Request</span>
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
