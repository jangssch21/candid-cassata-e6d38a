import React from "react";
import { ShieldCheck, Check } from "lucide-react";
import { CARRIERS } from "@/lib/data";

export default function CarrierShowcase() {
  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-wider text-slate-500">
            Top Carrier Relationships
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Contracted with California&apos;s Leading Health Networks
          </h3>
          <p className="text-sm text-slate-600 mt-2">
            We shop and compare rates across the top-rated insurance providers in California to match your physicians and healthcare budget.
          </p>
        </div>

        {/* Carrier Logos / Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {CARRIERS.map((c, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-brand-teal/40 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-brand-navy font-bold text-xs shrink-0">
                  <ShieldCheck className="w-5 h-5 text-brand-navy" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-tight">
                    {c.name}
                  </h4>
                  <span className="text-[11px] text-brand-teal font-medium">
                    {c.category}
                  </span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-500">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Authorized Independent Broker</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-slate-500">
            Don&apos;t see your preferred carrier listed? Contact us—we partner with specialized regional HMOs and supplemental health plans throughout California.
          </p>
        </div>
      </div>
    </section>
  );
}
