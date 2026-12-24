"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/shared/ConsultationModal";
import {
  Building2,
  CheckCircle2,
  Calendar,
  Phone,
  ArrowRight,
  TrendingUp,
  Percent,
  Laptop,
  Users2,
  Lock,
  ExternalLink,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";

export default function GroupHealthPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-gradient-to-b from-purple-950 via-brand-navy to-slate-900 text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 text-xs font-semibold mb-4">
                <Building2 className="w-4 h-4 text-purple-400" />
                California Small Business Specialists • 1 to 100 Employees
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Group Health Benefits That Attract & Retain Top Talent
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                Health insurance is the #1 benefit California employees look for. We help small and mid-sized employers build custom PPO, HMO, and HSA packages that maximize tax write-offs while keeping company costs under control.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-8">
                <button
                  onClick={() => setModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-bold text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
                >
                  <TrendingUp className="w-4 h-4" />
                  Request Custom Employer Proposal
                </button>
                <a
                  href="/forms/group-health-application"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-md border border-purple-400/40 transition flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Group Health Insurance Form
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`tel:${AGENCY_CONFIG.rawPhone}`}
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-brand-teal-400" />
                  Call {AGENCY_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Business Advantages */}
        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase font-bold tracking-wider text-brand-teal">
                Employer ROI
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Why Provide Group Coverage in California?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3">
                Smart plan designs turn an employer health insurance program from a cost center into a powerful recruiting and tax-saving advantage.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Advantage 1 */}
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-6">
                  <Percent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">100% Tax Deductible</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Employer premium contributions are 100% tax-deductible as ordinary business expenses. Additionally, employee contributions are deducted on a pre-tax basis (Section 125 POP), lowering your FICA and payroll taxes.
                </p>
              </div>

              {/* Advantage 2 */}
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-6">
                  <Users2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Talent Recruitment & Loyalty</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Top California candidates compare benefits before accepting an offer. Offering quality Blue Shield, Kaiser, or Anthem coverage drastically cuts turnover and keeps your team productive and healthy.
                </p>
              </div>

              {/* Advantage 3 */}
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-soft">
                <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center mb-6">
                  <Laptop className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Paperless HR Administration</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  We set your business up with digital enrollment portals. New hires enroll online, benefits are updated automatically, and our agency provides continuous support for renewals, COBRA, and billing questions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Small Business Eligibility Requirements */}
        <div className="py-16 bg-slate-50 border-t border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                California Small Group Requirements Quick Check
              </h3>
              <p className="text-slate-600 text-sm mb-6">
                To establish a California small group health insurance plan, you generally need:
              </p>

              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>1 to 100 Eligible Employees:</strong> At least one non-owner W-2 employee is typically required.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Active California Business Presence:</strong> Valid Federal EIN and California DE-9C quarterly wage report (or payroll summary).</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Employer Contribution:</strong> The employer typically contributes at least 50% of the employee-only premium for the base plan.</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500">
                  Special enrollment waivers available during Year-End Relaxed Participation periods.
                </div>
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs uppercase tracking-wider transition"
                >
                  Schedule Employer Group Review
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService="Group Health"
      />
    </div>
  );
}
