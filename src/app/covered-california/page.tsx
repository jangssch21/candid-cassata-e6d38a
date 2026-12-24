"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/shared/ConsultationModal";
import {
  HeartPulse,
  CheckCircle2,
  Calendar,
  Phone,
  ArrowRight,
  Sparkles,
  DollarSign,
  Users,
  ShieldCheck,
  Lock,
  ExternalLink,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";

export default function CoveredCaliforniaPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-gradient-to-b from-teal-950 via-brand-navy to-slate-900 text-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-xs font-semibold mb-4">
                <HeartPulse className="w-4 h-4 text-teal-400" />
                Covered California Certified Agency • Individual & Family Plans
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                Get Covered with California Subsidies
              </h1>
              <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
                Most Californians qualify for significant financial assistance. Let our certified Covered California insurance agents calculate your maximum federal and state subsidies to lower your monthly premium—often down to $0 or under $50/month.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-8">
                <button
                  onClick={() => setModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-brand-teal-500 text-white font-bold text-sm shadow-md transition flex items-center gap-2 cursor-pointer"
                >
                  <DollarSign className="w-4 h-4" />
                  Calculate My Covered CA Subsidy
                </button>
                <a
                  href="/forms/ifp-application"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-md border border-teal-400/40 transition flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  IFP Application Form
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

        {/* Subsidy & Tier Explanation */}
        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase font-bold tracking-wider text-brand-teal">
                Metal Tier Breakdown
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Understanding Covered California Plan Tiers
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3">
                All plans cover the 10 Essential Health Benefits, including doctor visits, hospital care, prescriptions, and maternity care.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Bronze */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2.5 py-1 rounded">
                    Bronze Tier
                  </span>
                  <h4 className="text-xl font-bold text-slate-900 mt-3 mb-2">Lowest Premium</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Plan pays ~60%, you pay ~40%. Best for healthy individuals seeking catastrophic protection and the absolute lowest monthly cost.
                  </p>
                </div>
                <div className="text-xs text-slate-500 pt-3 border-t border-slate-200">
                  Ideal for: Low routine doctor visits
                </div>
              </div>

              {/* Silver (Featured) */}
              <div className="p-6 rounded-2xl bg-teal-50/50 border-2 border-brand-teal flex flex-col justify-between relative shadow-sm">
                <span className="absolute -top-3 right-4 bg-brand-teal text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  Highest Value
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-teal bg-teal-100 px-2.5 py-1 rounded">
                    Silver 94
                  </span>
                  <h4 className="text-xl font-bold text-slate-900 mt-3 mb-2">Enhanced Subsidies</h4>
                  <p className="text-xs text-slate-700 leading-relaxed mb-4">
                    Plan pays up to 94%. Qualifiers for Silver 94 enjoy $0/low deductibles and doctor copays as low as $5-$15.
                  </p>
                </div>
                <div className="text-xs text-brand-teal-800 font-semibold pt-3 border-t border-teal-200">
                  Ideal for: Maximum cost savings
                </div>
              </div>

              {/* Gold */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-yellow-700 bg-yellow-100 px-2.5 py-1 rounded">
                    Gold Tier
                  </span>
                  <h4 className="text-xl font-bold text-slate-900 mt-3 mb-2">Low Copays</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Plan pays ~80%, you pay ~20%. Moderate-to-high premium with predictable, low copayments and no medical deductible.
                  </p>
                </div>
                <div className="text-xs text-slate-500 pt-3 border-t border-slate-200">
                  Ideal for: Frequent specialist care
                </div>
              </div>

              {/* Platinum */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700 bg-slate-200 px-2.5 py-1 rounded">
                    Platinum Tier
                  </span>
                  <h4 className="text-xl font-bold text-slate-900 mt-3 mb-2">Zero Deductible</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Plan pays ~90%, you pay ~10%. Highest monthly premium, but virtually all medical expenses are covered with minimal out-of-pocket fees.
                  </p>
                </div>
                <div className="text-xs text-slate-500 pt-3 border-t border-slate-200">
                  Ideal for: Ongoing complex treatment
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Special Enrollment Periods */}
        <div className="py-16 bg-slate-50 border-t border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Need Coverage Outside Open Enrollment?
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                You may qualify to enroll today under a <strong>Special Enrollment Period (SEP)</strong> if you experienced any of the following life events within the past 60 days:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-slate-800">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                  <span>Lost job-based health insurance</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                  <span>Moved to/within California</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                  <span>Got married or entered domestic partnership</span>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal shrink-0" />
                  <span>Had a baby or adopted a child</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  Our certified agents handle the paperwork and verification for your SEP submission.
                </span>
                <button
                  onClick={() => setModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-bold text-xs uppercase tracking-wider transition"
                >
                  Verify Your SEP Eligibility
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
        defaultService="Covered California"
      />
    </div>
  );
}
