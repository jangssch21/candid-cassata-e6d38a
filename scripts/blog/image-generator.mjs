import fs from "fs";
import path from "path";
import { PATHS } from "./config.mjs";

const PALETTES = {
  medicare: { bg1: "#0C1F38", bg2: "#1A4062", accent: "#0D9488", badge: "#38BDF8" },
  aca: { bg1: "#071324", bg2: "#0F766E", accent: "#14B8A6", badge: "#5EEAD4" },
  employer: { bg1: "#0C1F38", bg2: "#22527D", accent: "#F59E0B", badge: "#FDE68A" },
  costs: { bg1: "#0B2239", bg2: "#134E4A", accent: "#2DD4BF", badge: "#99F6E4" },
  rules: { bg1: "#0C1F38", bg2: "#1E293B", accent: "#0284C7", badge: "#7DD3FC" },
};

function pickPalette(categorySlug) {
  if (categorySlug.includes("medicare") || categorySlug.includes("senior")) return PALETTES.medicare;
  if (categorySlug.includes("business") || categorySlug.includes("employer") || categorySlug.includes("job")) return PALETTES.employer;
  if (categorySlug.includes("deductible") || categorySlug.includes("cost") || categorySlug.includes("copay") || categorySlug.includes("out-of-pocket")) return PALETTES.costs;
  if (categorySlug.includes("claim") || categorySlug.includes("eob") || categorySlug.includes("regulation") || categorySlug.includes("network")) return PALETTES.rules;
  return PALETTES.aca;
}

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapLines(text, maxChars = 34, maxLines = 3) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length <= maxChars) {
      current = (current + " " + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

/**
 * Generates a crisp, lightweight 1200x630 branded SVG featured image for an article.
 * Guarantees optimal Core Web Vitals (small file size, zero broken external URLs, exact OG ratio).
 */
export function generateFeaturedImage({ slug, title, categoryName, categorySlug, applicableYear }) {
  fs.mkdirSync(PATHS.blogImagesDir, { recursive: true });
  const palette = pickPalette(categorySlug);
  const titleLines = wrapLines(title, 34, 3);
  const fileName = `${slug}.svg`;
  const filePath = path.join(PATHS.blogImagesDir, fileName);

  const titleSvg = titleLines
    .map(
      (line, idx) =>
        `<text x="72" y="${258 + idx * 62}" fill="#FFFFFF" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="48" font-weight="800" letter-spacing="-0.8">${escapeXml(
          line
        )}</text>`
    )
    .join("\n  ");

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(
    title
  )}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bg1}"/>
      <stop offset="100%" stop-color="${palette.bg2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="18%" r="55%">
      <stop offset="0%" stop-color="${palette.accent}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${palette.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Subtle architectural grid -->
  <g stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1">
    <line x1="0" y1="126" x2="1200" y2="126"/>
    <line x1="0" y1="252" x2="1200" y2="252"/>
    <line x1="0" y1="378" x2="1200" y2="378"/>
    <line x1="0" y1="504" x2="1200" y2="504"/>
    <line x1="940" y1="0" x2="940" y2="630"/>
  </g>

  <!-- Right decorative healthcare shield emblem -->
  <g transform="translate(930, 145)">
    <rect x="0" y="0" width="205" height="250" rx="28" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.14"/>
    <path d="M102.5 46 L160 70 V124 C160 165 135 196 102.5 210 C70 196 45 165 45 124 V70 Z" fill="${palette.accent}" fill-opacity="0.22" stroke="${palette.badge}" stroke-width="4"/>
    <rect x="92.5" y="96" width="20" height="62" rx="5" fill="#FFFFFF"/>
    <rect x="71.5" y="117" width="62" height="20" rx="5" fill="#FFFFFF"/>
  </g>

  <!-- Top Category Pill -->
  <rect x="72" y="88" width="${Math.min(540, Math.max(220, categoryName.length * 11 + 60))}" height="44" rx="22" fill="${palette.accent}" fill-opacity="0.24" stroke="${palette.badge}" stroke-opacity="0.55"/>
  <text x="98" y="116" fill="${palette.badge}" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="18" font-weight="700" letter-spacing="0.6">${escapeXml(
    categoryName.toUpperCase()
  )}</text>

  <!-- Headline -->
  ${titleSvg}

  <!-- Accent divider -->
  <rect x="72" y="458" width="110" height="6" rx="3" fill="${palette.accent}"/>

  <!-- Footer Attribution -->
  <text x="72" y="520" fill="#E2E8F0" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="22" font-weight="700">Ultra Pro One Insurance Solutions</text>
  <text x="72" y="552" fill="#94A3B8" font-family="system-ui, -apple-system, Segoe UI, Roboto, sans-serif" font-size="17" font-weight="500">Medical Insurance Resource Center • Fact-Checked Guide (${applicableYear}) • CA License CDI #6020496</text>
</svg>
`;

  fs.writeFileSync(filePath, svg, "utf-8");

  return {
    url: `/blog-images/${fileName}`,
    alt: `${categoryName} guide illustration: ${title} — Ultra Pro One Insurance Solutions`,
    width: 1200,
    height: 630,
    caption: `Fact-checked ${applicableYear} consumer guide covering ${categoryName}.`,
  };
}
