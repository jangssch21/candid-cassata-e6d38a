import crypto from "crypto";
import fs from "fs";
import path from "path";
import { CATEGORIES, PATHS } from "./config.mjs";

function base64UrlEncode(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getGoogleAccessToken(serviceAccountJson, scopes) {
  const creds =
    typeof serviceAccountJson === "string"
      ? JSON.parse(serviceAccountJson)
      : serviceAccountJson;

  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: creds.client_email,
      scope: scopes.join(" "),
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const signer = crypto.createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const signature = signer
    .sign(creds.private_key, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const assertion = `${header}.${claim}.${signature}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  if (!res.ok) {
    throw new Error(`Google OAuth token exchange failed (${res.status})`);
  }
  const data = await res.json();
  return data.access_token;
}

async function fetchGa4Metrics(accessToken, propertyId) {
  const res = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(
      propertyId
    )}:runReport`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
        dimensions: [{ name: "pagePath" }, { name: "pageTitle" }],
        metrics: [{ name: "screenPageViews" }, { name: "sessions" }, { name: "conversions" }],
        dimensionFilter: {
          filter: {
            fieldName: "pagePath",
            stringFilter: { matchType: "BEGINS_WITH", value: "/blog/" },
          },
        },
        orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
        limit: 15,
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`GA4 Data API error (${res.status})`);
  }
  const data = await res.json();
  const rows = data.rows || [];

  let totalSessions = 0;
  let totalConversions = 0;
  const topArticles = [];

  for (const row of rows) {
    const pagePath = row.dimensionValues?.[0]?.value || "";
    const title = row.dimensionValues?.[1]?.value || pagePath;
    const views = Number(row.metricValues?.[0]?.value || 0);
    const sessions = Number(row.metricValues?.[1]?.value || 0);
    const conversions = Number(row.metricValues?.[2]?.value || 0);

    totalSessions += sessions;
    totalConversions += conversions;

    const slugMatch = pagePath.match(/^\/blog\/([^/?#]+)/);
    if (slugMatch && !["category", "analytics"].includes(slugMatch[1])) {
      topArticles.push({ slug: slugMatch[1], title, views });
    }
  }

  return {
    status: "connected",
    lastSyncedAt: new Date().toISOString(),
    organicSessions30d: totalSessions,
    leadConversions30d: totalConversions,
    topArticles: topArticles.slice(0, 10),
  };
}

async function fetchGscMetrics(accessToken, siteUrl) {
  const endDate = new Date().toISOString().slice(0, 10);
  const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
      siteUrl
    )}/searchAnalytics/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: ["query"],
        rowLimit: 25,
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`GSC Search Analytics API error (${res.status})`);
  }

  const data = await res.json();
  const rows = data.rows || [];
  let totalClicks = 0;
  let totalImpressions = 0;
  const topQueries = rows.map((r) => {
    totalClicks += r.clicks || 0;
    totalImpressions += r.impressions || 0;
    return {
      query: r.keys?.[0] || "",
      clicks: r.clicks || 0,
      impressions: r.impressions || 0,
      ctr: r.ctr || 0,
      position: r.position || 0,
    };
  });

  // Also check unique blog pages receiving impressions as proxy for active indexed blog URLs
  const pageRes = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
      siteUrl
    )}/searchAnalytics/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        startDate,
        endDate,
        dimensions: ["page"],
        dimensionFilterGroups: [
          {
            filters: [{ dimension: "page", operator: "contains", expression: "/blog/" }],
          },
        ],
        rowLimit: 500,
      }),
    }
  );

  let indexedArticlesCount = 0;
  if (pageRes.ok) {
    const pageData = await pageRes.json();
    indexedArticlesCount = (pageData.rows || []).length;
  }

  return {
    status: "connected",
    lastSyncedAt: new Date().toISOString(),
    organicImpressions30d: totalImpressions,
    organicClicks30d: totalClicks,
    indexedArticlesCount,
    topQueries,
  };
}

/**
 * Syncs real GA4 and Google Search Console telemetry if credentials are provided.
 * NEVER fabricates traffic, impressions, clicks, or conversions.
 */
export async function syncAnalytics() {
  const serviceAccountJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const ga4PropertyId = process.env.GA4_PROPERTY_ID;
  const gscSiteUrl = process.env.GSC_SITE_URL;

  const snapshot = {
    generatedAt: new Date().toISOString(),
    ga4Configured: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
    gscConfigured: Boolean(process.env.NEXT_PUBLIC_GSC_VERIFICATION || gscSiteUrl),
    totalCategories: CATEGORIES.length,
    ga4: {
      status: "not_configured",
      lastSyncedAt: null,
      organicSessions30d: null,
      leadConversions30d: null,
      topArticles: [],
    },
    gsc: {
      status: "not_configured",
      lastSyncedAt: null,
      organicImpressions30d: null,
      organicClicks30d: null,
      indexedArticlesCount: null,
      topQueries: [],
    },
  };

  if (serviceAccountJson && ga4PropertyId) {
    try {
      const token = await getGoogleAccessToken(serviceAccountJson, [
        "https://www.googleapis.com/auth/analytics.readonly",
      ]);
      snapshot.ga4 = await fetchGa4Metrics(token, ga4PropertyId);
    } catch (err) {
      console.warn("[analytics-sync] GA4 sync error:", err.message);
      snapshot.ga4.status = "error";
    }
  }

  if (serviceAccountJson && gscSiteUrl) {
    try {
      const token = await getGoogleAccessToken(serviceAccountJson, [
        "https://www.googleapis.com/auth/webmasters.readonly",
      ]);
      snapshot.gsc = await fetchGscMetrics(token, gscSiteUrl);
    } catch (err) {
      console.warn("[analytics-sync] GSC sync error:", err.message);
      snapshot.gsc.status = "error";
    }
  }

  fs.mkdirSync(PATHS.analyticsDir, { recursive: true });
  const outPath = path.join(PATHS.analyticsDir, "snapshot.json");
  fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2), "utf-8");
  console.log(
    `[analytics-sync] Snapshot saved (${outPath}) — GA4: ${snapshot.ga4.status}, GSC: ${snapshot.gsc.status}`
  );
  return snapshot;
}

if (process.argv[1] && process.argv[1].endsWith("analytics-sync.mjs")) {
  syncAnalytics().catch((err) => {
    console.error("[analytics-sync] Fatal error:", err);
    process.exitCode = 1;
  });
}
