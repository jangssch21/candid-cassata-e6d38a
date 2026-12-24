"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { submitLeadForm } from "@/lib/forms/submitLeadForm";

export default function ContactPage() {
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
        notes: formData.message,
      });

      setConfirmationEmailSent(result.confirmationEmailSent);
      setSubmitted(true);
    } catch (err) {
      console.error("Contact submit error:", err);
      setSubmitError(
        err instanceof Error && err.message !== "Form submission failed"
          ? err.message
          : `Sorry, your message could not be sent right now. Please try again or call us directly at ${AGENCY_CONFIG.phone}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      <main className="flex-grow bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal px-3 py-1 bg-brand-teal-50 rounded-full border border-brand-teal-200">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
              Contact {AGENCY_CONFIG.name}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              We provide free, no-obligation consultations across California. Reach out by phone, email, or send us a direct message below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Details Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-brand-navy text-white rounded-3xl p-8 shadow-card relative overflow-hidden">
                <div className="relative z-10 space-y-6">
                  <div>
                    <span className="text-xs uppercase font-semibold text-brand-teal-300 tracking-wider">
                      California Licensed Agency
                    </span>
                    <h3 className="text-2xl font-bold mt-1">Direct Contact Info</h3>
                    <p className="text-slate-300 text-xs mt-2">
                      License Number: {AGENCY_CONFIG.licenseNumber}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-brand-teal-300" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400">Toll-Free Phone</div>
                        <a
                          href={`tel:${AGENCY_CONFIG.rawPhone}`}
                          className="font-bold text-white hover:text-brand-teal-300 transition-colors"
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
                        <div className="text-xs text-slate-400">Email Address</div>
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
                        <div className="text-xs text-slate-400">Hours of Operation</div>
                        <div className="text-sm text-slate-200">{AGENCY_CONFIG.officeHours}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-brand-teal-300" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-400">Statewide California Service</div>
                        <div className="text-sm text-slate-200">Serving all 58 California counties</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consultation prompt */}
              <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-soft">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="w-6 h-6 text-brand-teal" />
                  <h4 className="font-bold text-slate-900">100% Free Consultation Guarantee</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  California law guarantees that health insurance premiums cannot be marked up by insurance brokers. Working with us provides professional guidance with zero added cost.
                </p>
              </div>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-card">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                    <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                      Thank you for contacting <strong>{AGENCY_CONFIG.name}</strong>.
                      {confirmationEmailSent && (
                        <>
                          {" "}We&apos;ve sent a confirmation email to <strong>{formData.email}</strong>.
                        </>
                      )}{" "}
                      A California-certified insurance advisor will review your message and reach out shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setConfirmationEmailSent(false);
                      }}
                      className="px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="text-xl font-bold text-slate-900">Send an Inquiry</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>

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
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                          Service of Interest
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                        >
                          <option value="Medicare">Medicare Solutions (65+)</option>
                          <option value="Covered California">Covered California (Individual/Family)</option>
                          <option value="Group Health">Group & Small Business Health</option>
                          <option value="Other">General Insurance Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                        How can we help? (Optional)
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your current coverage, medications, doctors, or business size..."
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-teal outline-none"
                      />
                    </div>

                    <div className="text-[11px] text-slate-500 leading-tight">
                      🔒 Ultra Pro One Insurance Solutions respects your privacy. We never share your personal information with third-party marketers.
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
                      className="w-full py-3.5 px-6 rounded-xl bg-brand-teal hover:bg-brand-teal-700 disabled:opacity-70 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Consultation Request</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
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
