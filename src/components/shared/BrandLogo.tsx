"use client";

import React from "react";
import { Language, TRANSLATIONS } from "@/lib/translations";

interface BrandLogoProps {
  variant?: "light" | "dark";
  lang?: Language;
  size?: "sm" | "md";
  className?: string;
}

export default function BrandLogo({
  variant = "light",
  lang = "en",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const t = TRANSLATIONS[lang];
  const src = variant === "dark" ? "/logo-dark.png" : "/logo-light.png";
  const imgSize =
    size === "sm"
      ? "h-5 sm:h-6 w-auto"
      : "h-5 sm:h-8 w-auto";
  const subTextColor =
    variant === "dark" ? "text-slate-300" : "text-slate-600";

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <img
        src={src}
        alt="Ultra Pro One Insurance Solutions"
        className={`${imgSize} object-contain transition-transform group-hover:scale-[1.01]`}
      />
      <span
        className={`text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] ${subTextColor} pl-0.5 mt-1 leading-none whitespace-nowrap`}
      >
        {t.tagline}
      </span>
    </div>
  );
}
