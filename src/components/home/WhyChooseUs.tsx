import React from "react";
import {
  BadgePercent,
  Award,
  Stethoscope,
  Headphones,
  CheckCircle,
  XCircle,
  ShieldAlert,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";

export default function WhyChooseUs() {
  const pillars = [
    {
      title: "100% Free to Consumers & Employers",
      description:
        "In California, health insurance premiums are legally set by the state. You pay the exact same monthly rate whether you buy directly from an insurance carrier or use our agency. Our consultation and ongoing support are completely free.",
      icon: BadgePercent,
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      title: "Truly Independent & Carrier-Agnostic",
      description:
        "Unlike captive agents who can only sell one carrier's plans, we are contracted with all top California health insurers. We prioritize your health needs, doctors, and financial budget, not insurance sales quotas.",
      icon: Award,
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      title: "Doctor & Hospital Network Verification",
      description:
        "There is nothing more frustrating than enrolling only to discover your doctor is out-of-network. We meticulously cross-check your doctors, medical groups (e.g. UCLA, Cedars, Sutter, Scripps), and Rx drug formularies before you enroll.",
      icon: Stethoscope,
      color: "bg-teal-50 text-teal-600 border-teal-200",
    },
    {
      title: "Year-Round Client Advocacy",
      description:
        "Our service does not stop after enrollment. We remain your dedicated advocate for billing disputes, claims appeals, doctor changes, and annual plan reviews during Open Enrollment every year.",
      icon: Headphones,
      color: "bg-purple-50 text-purple-600 border-purple-200",
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-white border-b border-slate-200 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal px-3 py-1 bg-brand-teal-50 rounded-full border border-brand-teal-200">
            The Independent Broker Difference
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Why California Clients Trust {AGENCY_CONFIG.name}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4">
            Navigating California healthcare alone means navigating complex government portals and 1-800 phone trees. Here is why partnering with our licensed team delivers superior peace of mind.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-card transition-all flex items-start gap-5"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${p.color}`}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Direct vs. Ultra Pro One Comparison Table */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-elevated">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h3 className="text-2xl font-bold tracking-tight">
              Buying Insurance Alone vs. With Ultra Pro One
            </h3>
            <p className="text-slate-400 text-sm mt-2">
              See what makes our advisory approach the smarter choice for California residents.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-bold uppercase text-slate-400">
                  <th className="py-3 px-4">Feature / Benefit</th>
                  <th className="py-3 px-4 text-slate-400">Enrolling Solo Online</th>
                  <th className="py-3 px-4 text-brand-teal-300 bg-slate-800/60 rounded-t-xl">
                    With Ultra Pro One
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-slate-200">Advisory & Setup Fee</td>
                  <td className="py-3.5 px-4 text-slate-400">$0 (State Regulated)</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-400 bg-slate-800/60">
                    $0 (Guaranteed Same Rate)
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-slate-200">Doctor Network Verification</td>
                  <td className="py-3.5 px-4 text-rose-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" />
                    DIY (Risk of error)
                  </td>
                  <td className="py-3.5 px-4 font-bold text-brand-teal-300 bg-slate-800/60">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      Verified directly with carriers
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-slate-200">Prescription Rx Optimization</td>
                  <td className="py-3.5 px-4 text-rose-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" />
                    Complex formulary guesswork
                  </td>
                  <td className="py-3.5 px-4 font-bold text-brand-teal-300 bg-slate-800/60">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      Detailed tier-by-tier cost matching
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-slate-200">Billing & Claim Appeals Support</td>
                  <td className="py-3.5 px-4 text-rose-400 flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" />
                    Long 1-800 hold times
                  </td>
                  <td className="py-3.5 px-4 font-bold text-brand-teal-300 bg-slate-800/60">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      Direct broker escalation support
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-slate-200">Annual Policy Review</td>
                  <td className="py-3.5 px-4 text-slate-400">Easy to miss deadlines</td>
                  <td className="py-3.5 px-4 font-bold text-brand-teal-300 bg-slate-800/60 rounded-b-xl">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      Proactive annual check-ins
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
