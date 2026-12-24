"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/shared/ConsultationModal";
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Phone,
  ArrowRight,
  HelpCircle,
  FileText,
  AlertCircle,
  Pill,
  Hospital,
  Lock,
  ExternalLink,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";

export default function MedicarePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-gradient-to-b from-blue-950 via-brand-navy to-slate-900 text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold mb-4">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                Medicare Advisory Services • Age 65+ & Disability
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Medicare Made Simple in California
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                Turning 65 or looking for a better Medicare plan during Annual Enrollment? We help you compare <strong>Medicare Advantage (Part C)</strong>, <strong>Medicare Supplement (Medigap)</strong>, and <strong>Part D Drug Plans</strong> from California’s premier carriers—with 100% free guidance.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-8">
                <button
                  onClick={() => setModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-bold text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  Schedule Free Medicare Consultation
                </button>
                <a
                  href="/forms/medicare-application"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md border border-blue-400/40 transition flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  Medicare Application Form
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

        {/* Medicare Breakdown: Advantage vs. Supplement */}
        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase font-bold tracking-wider text-brand-teal">
                Side-by-Side Comparison
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Medicare Advantage vs. Medicare Supplement (Medigap)
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3">
                Both paths provide vital protection beyond Original Medicare (Parts A & B). Which option fits your lifestyle and budget?
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Option A: Advantage */}
              <div className="p-8 rounded-3xl bg-slate-50 border-2 border-blue-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-4">
                    Medicare Advantage (Part C)
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">All-In-One Convenience</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    Private health plans approved by Medicare (HMO or PPO). They bundle Part A (hospital), Part B (medical), and usually Part D (prescriptions) into one single member card.
                  </p>

                  <ul className="space-y-3 text-sm text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Often <strong>$0 or low monthly plan premium</strong> beyond standard Part B.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Includes built-in prescription drug coverage (Part D) in most plans.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Added supplemental perks: Routine dental cleanings, vision exams, hearing aids, OTC allowances, and gym memberships (SilverSneakers).</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <span>Network restriction: You must use network doctors (HMO/PPO) and co-pays apply as you use services.</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-full py-3 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition"
                  >
                    Compare Advantage Plans in My County
                  </button>
                </div>
              </div>

              {/* Option B: Supplement */}
              <div className="p-8 rounded-3xl bg-slate-50 border-2 border-teal-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-4">
                    Medicare Supplement (Medigap - Plan G/N)
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Total Doctor Freedom</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    Supplemental policies that pay the &ldquo;gaps&rdquo; in Original Medicare (copayments, coinsurance, and deductibles).
                  </p>

                  <ul className="space-y-3 text-sm text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                      <span><strong>See any doctor in the USA</strong> who accepts Medicare—no network constraints, no referrals required.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                      <span>Predictable costs: With Plan G, after meeting a tiny annual Part B deductible, 100% of Medicare-covered medical bills are covered.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                      <span>Guaranteed renewable for life regardless of future health conditions.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <span>Higher monthly premium; requires a separate standalone Part D prescription plan.</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200">
                  <button
                    onClick={() => setModalOpen(true)}
                    className="w-full py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition"
                  >
                    Compare Plan G & N Rates
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prescription Drug / Part D Alert */}
        <div className="py-16 bg-slate-50 border-t border-b border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-teal/10 text-brand-teal flex items-center justify-center mx-auto mb-4">
              <Pill className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              Prescription Drug Formulation Review
            </h3>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto leading-relaxed">
              Every California Medicare plan has a unique list of covered medications (formulary). One insurer might charge $10/month for your medicine while another charges $120. Send us your medication list—we check every tier to protect your wallet.
            </p>
            <div className="mt-6">
              <button
                onClick={() => setModalOpen(true)}
                className="px-6 py-3 rounded-xl bg-brand-navy hover:bg-brand-navy-800 text-white font-semibold text-sm transition"
              >
                Request Free Rx Formulary Check
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService="Medicare"
      />
    </div>
  );
}
