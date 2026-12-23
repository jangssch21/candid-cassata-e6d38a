import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  FileCheck2,
  AlertTriangle,
  RefreshCw,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import {
  getAnalyticsSnapshot,
  getLatestRefreshReport,
  getLatestRunReports,
} from "@/lib/blog/repository";

export const metadata: Metadata = {
  title: "Blog Publishing & SEO Analytics | Ultra Pro One Insurance Solutions",
  robots: { index: false, follow: false },
};

export default function BlogAnalyticsPage() {
  const snapshot = getAnalyticsSnapshot();
  const runs = getLatestRunReports(7);
  const refreshReport = getLatestRefreshReport();

  return (
    <div className="min-h-screen bg-[#FAFCFE] text-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-teal hover:text-brand-teal-700 mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Resource Center
            </Link>
            <h1 className="text-3xl font-extrabold text-brand-navy flex items-center gap-2.5">
              <BarChart3 className="w-7 h-7 text-brand-teal" />
              Editorial Publishing & SEO Telemetry
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Live status of the weekday automated publishing batch (Mon–Fri, 6:00 AM America/Los_Angeles) and verified analytics integrations. Zero fabricated metrics.
            </p>
          </div>
          <div className="text-xs text-slate-500 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
            Snapshot generated: <strong>{snapshot.generatedAt.slice(0, 19).replace("T", " ")} UTC</strong>
          </div>
        </div>

        {/* Verified Publishing Metrics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Total Published
            </div>
            <div className="text-3xl font-extrabold text-brand-navy mt-1">
              {snapshot.publishing.totalPublished}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {snapshot.publishing.stagingCount} in staging • {snapshot.publishing.heldForReviewCount} held for review
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Published This Week
            </div>
            <div className="text-3xl font-extrabold text-brand-teal mt-1">
              {snapshot.publishing.publishedThisWeek}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Target: 25 / week (5 per weekday)
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Avg Quality Score
            </div>
            <div className="text-3xl font-extrabold text-emerald-700 mt-1">
              {snapshot.publishing.averageQualityScore > 0
                ? `${snapshot.publishing.averageQualityScore}/100`
                : "N/A"}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Minimum publication gate: 90/100
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Topic Coverage
            </div>
            <div className="text-3xl font-extrabold text-brand-navy mt-1">
              {snapshot.publishing.categoriesCovered} / {snapshot.publishing.totalCategories}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Last batch: {snapshot.publishing.lastBatchDateLA || "Pending first live run"}
            </div>
          </div>
        </section>

        {/* GA4 & Google Search Console Status */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-brand-navy">
                Google Analytics 4 (GA4)
              </h2>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  snapshot.ga4.status === "connected"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {snapshot.ga4.status === "connected" ? "Connected" : "Awaiting Credentials"}
              </span>
            </div>

            {snapshot.ga4.status === "connected" ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50">
                    <div className="text-xs text-slate-500">Organic Sessions (30d)</div>
                    <div className="text-2xl font-extrabold text-brand-navy">
                      {snapshot.ga4.organicSessions30d?.toLocaleString() ?? "0"}
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50">
                    <div className="text-xs text-slate-500">Lead Conversions (30d)</div>
                    <div className="text-2xl font-extrabold text-brand-teal">
                      {snapshot.ga4.leadConversions30d?.toLocaleString() ?? "0"}
                    </div>
                  </div>
                </div>
                {snapshot.ga4.topArticles.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Top-Performing Articles (30d)
                    </h3>
                    <ul className="space-y-1.5 text-sm">
                      {snapshot.ga4.topArticles.map((art) => (
                        <li key={art.slug} className="flex justify-between gap-2">
                          <Link
                            href={`/blog/${art.slug}`}
                            className="text-brand-navy hover:text-brand-teal truncate font-medium"
                          >
                            {art.title}
                          </Link>
                          <span className="font-bold text-slate-700 shrink-0">
                            {art.views.toLocaleString()} views
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-sm text-slate-600 space-y-2">
                <p>
                  GA4 tracking script is ready. Set <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">NEXT_PUBLIC_GA_MEASUREMENT_ID</code> in Netlify and configure <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">GA4_PROPERTY_ID</code> + <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">GOOGLE_SERVICE_ACCOUNT_JSON</code> in GitHub Secrets to sync real traffic and lead conversions.
                </p>
                <p className="text-xs text-slate-500">
                  No placeholder or simulated traffic numbers are displayed.
                </p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-extrabold text-brand-navy">
                Google Search Console (GSC)
              </h2>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  snapshot.gsc.status === "connected"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {snapshot.gsc.status === "connected" ? "Connected" : "Awaiting Credentials"}
              </span>
            </div>

            {snapshot.gsc.status === "connected" ? (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50">
                    <div className="text-xs text-slate-500">Impressions (30d)</div>
                    <div className="text-xl font-extrabold text-brand-navy">
                      {snapshot.gsc.organicImpressions30d?.toLocaleString() ?? "0"}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50">
                    <div className="text-xs text-slate-500">Clicks (30d)</div>
                    <div className="text-xl font-extrabold text-brand-teal">
                      {snapshot.gsc.organicClicks30d?.toLocaleString() ?? "0"}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50">
                    <div className="text-xs text-slate-500">Indexed URLs</div>
                    <div className="text-xl font-extrabold text-emerald-700">
                      {snapshot.gsc.indexedArticlesCount ?? "0"}
                    </div>
                  </div>
                </div>
                {snapshot.gsc.topQueries.length > 0 && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Top Search Queries (Used for Future Topic Planning)
                    </h3>
                    <ul className="space-y-1.5 text-xs">
                      {snapshot.gsc.topQueries.slice(0, 6).map((q) => (
                        <li key={q.query} className="flex justify-between gap-2">
                          <span className="font-medium text-slate-700 truncate">{q.query}</span>
                          <span className="text-slate-500 shrink-0">
                            {q.clicks} clicks / {q.impressions} imp (pos {q.position.toFixed(1)})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-sm text-slate-600 space-y-2">
                <p>
                  Set <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">NEXT_PUBLIC_GSC_VERIFICATION</code> for site verification and <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">GSC_SITE_URL</code> + <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">GOOGLE_SERVICE_ACCOUNT_JSON</code> to sync impressions, clicks, indexing status, and search queries.
                </p>
                <p className="text-xs text-slate-500">
                  Synced GSC queries automatically feed into the weekday topic planner to prioritize high-impression consumer questions.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Recent Weekday Batch Runs */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-brand-teal" />
            <h2 className="text-lg font-extrabold text-brand-navy">
              Recent Weekday Publishing Batches
            </h2>
          </div>

          {runs.length === 0 ? (
            <p className="text-sm text-slate-500">
              No batch reports recorded yet. Run <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">npm run blog:staging</code> to execute a staging test batch.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="py-2 pr-4">Batch Date (PT)</th>
                    <th className="py-2 pr-4">Mode</th>
                    <th className="py-2 pr-4">Status</th>
                    <th className="py-2 pr-4">Published</th>
                    <th className="py-2 pr-4">Held / Failed</th>
                    <th className="py-2">Sitemap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {runs.map((run) => (
                    <tr key={run.runId}>
                      <td className="py-3 pr-4 font-semibold text-brand-navy">
                        {run.batchDateLA} ({run.dayOfWeekLA})
                      </td>
                      <td className="py-3 pr-4 capitalize">{run.mode}</td>
                      <td className="py-3 pr-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                          {run.status === "completed" ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                          )}
                          {run.status}
                        </span>
                      </td>
                      <td className="py-3 pr-4 font-bold text-emerald-700">
                        {run.publishedCount} / {run.targetCount}
                      </td>
                      <td className="py-3 pr-4 text-slate-600">
                        {run.heldForReviewCount} / {run.failedCount}
                      </td>
                      <td className="py-3 text-slate-600">
                        {run.sitemapUpdated ? "Updated" : "Unchanged"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Content Refresh Audit Status */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
          <div className="flex items-center gap-2 mb-3">
            <RefreshCw className="w-5 h-5 text-brand-teal" />
            <h2 className="text-lg font-extrabold text-brand-navy">
              Automated Content Refresh Audit
            </h2>
          </div>
          {refreshReport ? (
            <div className="text-sm text-slate-700 space-y-2">
              <p>
                Last audited <strong>{refreshReport.auditedAt.slice(0, 10)}</strong> —{" "}
                <strong>{refreshReport.totalArticlesAudited}</strong> articles scanned,{" "}
                <strong>{refreshReport.articlesNeedingUpdate}</strong> flagged for refresh,{" "}
                <strong>{refreshReport.brokenLinksFound}</strong> broken external links detected.
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">
              No content refresh audit has run yet. Run <code className="px-1.5 py-0.5 bg-slate-100 rounded text-xs">npm run blog:refresh-audit</code> to check older articles for outdated regulations, plan-year dates, and broken external links.
            </p>
          )}
        </section>

        <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
          <ShieldCheck className="w-4 h-4 text-brand-teal" />
          <FileCheck2 className="w-4 h-4 text-brand-teal" />
          <span>Schedule Policy: Single weekday batch Monday–Friday at 6:00 AM America/Los_Angeles. Saturday & Sunday strictly excluded.</span>
        </div>
      </div>
    </div>
  );
}
