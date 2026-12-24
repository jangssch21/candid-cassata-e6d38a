"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Shield, Menu, X, Calendar, Globe2, Clock } from "lucide-react";
import { AGENCY_CONFIG } from "@/lib/data";
import { Language, TRANSLATIONS } from "@/lib/translations";
import { useLanguage } from "@/context/LanguageContext";
import BrandLogo from "@/components/shared/BrandLogo";

interface NavbarProps {
  onOpenConsultation: (service?: string) => void;
  lang?: Language;
  onLanguageChange?: (lang: Language) => void;
}

export default function Navbar({
  onOpenConsultation,
  lang: propLang,
  onLanguageChange,
}: NavbarProps) {
  const { lang: ctxLang, setLang: setCtxLang } = useLanguage();
  const pathname = usePathname();
  const lang = propLang ?? ctxLang;
  const handleLanguageChange = (nextLang: Language) => {
    setCtxLang(nextLang);
    onLanguageChange?.(nextLang);
  };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleConsultingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false);
    if (window.location.pathname === "/") {
      const servicesSection = document.getElementById("services");
      if (servicesSection) {
        e.preventDefault();
        window.history.pushState(null, "", "/#services");
        servicesSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const navLinkClass = (isActive: boolean) =>
    `px-3 py-2 rounded-lg transition whitespace-nowrap ${
      isActive
        ? "text-brand-teal bg-brand-teal-50/80 font-bold"
        : "text-slate-700 hover:text-brand-teal hover:bg-slate-50 font-semibold"
    }`;

  const isServicePage =
    pathname === "/medicare" ||
    pathname === "/covered-california" ||
    pathname === "/group-health";

  return (
    <>
      {/* Top Compliance & Quick Contact Bar (scrolls away naturally so sticky nav stays compact) */}
      <div className="bg-brand-navy text-slate-200 text-xs py-2 px-4 border-b border-brand-navy-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300 truncate">
              <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="hidden sm:inline">{t.licenseNotice}</span>
              <span className="sm:hidden">{AGENCY_CONFIG.licenseNumber}</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 shrink-0" />
              {t.officeHours}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Interactive Language Selector (English | 한국어) */}
            <div className="flex items-center gap-1 text-slate-200 bg-slate-900/70 px-2 py-0.5 rounded-lg border border-slate-700/80">
              <Globe2 className="w-3.5 h-3.5 text-brand-teal-400 shrink-0 hidden sm:block" />
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                className={`px-1.5 py-0.5 rounded text-xs transition cursor-pointer whitespace-nowrap ${
                  lang === "en"
                    ? "font-bold text-white bg-brand-teal/50 border border-brand-teal/70"
                    : "text-slate-300 hover:text-white"
                }`}
                title="Switch to English"
              >
                English
              </button>
              <span className="text-slate-500">|</span>
              <button
                type="button"
                onClick={() => handleLanguageChange("ko")}
                className={`px-1.5 py-0.5 rounded text-xs transition cursor-pointer whitespace-nowrap ${
                  lang === "ko"
                    ? "font-bold text-white bg-brand-teal/50 border border-brand-teal/70"
                    : "text-slate-300 hover:text-white"
                }`}
                title="한국어 버전으로 전환"
              >
                한국어
              </button>
            </div>

            <a
              href={`tel:${AGENCY_CONFIG.rawPhone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-teal-300 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-brand-teal-400 shrink-0" />
              <span className="hidden md:inline">{t.callDirect}</span>
              <span className="whitespace-nowrap">{AGENCY_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Compact Sticky Main Navigation Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[72px]">
            {/* Logo & Agency Identity */}
            <Link href="/" className="flex items-center group shrink-0">
              <BrandLogo variant="light" lang={lang} />
            </Link>

            {/* Desktop Navigation Links & CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <nav className="flex items-center gap-0.5 xl:gap-1 text-sm">
                <Link href="/" className={navLinkClass(pathname === "/")}>
                  {t.navHome}
                </Link>
                <Link
                  href="/#services"
                  onClick={handleConsultingClick}
                  className={navLinkClass(isServicePage)}
                >
                  {t.navConsulting}
                </Link>
                <Link href="/#why-us" className={navLinkClass(false)}>
                  {t.navWhyUs}
                </Link>
                <Link href="/#faqs" className={navLinkClass(false)}>
                  {t.navFaqs}
                </Link>
                <Link
                  href="/blog"
                  className={navLinkClass(pathname.startsWith("/blog"))}
                >
                  {t.navBlog}
                </Link>
                <Link
                  href="/contact"
                  className={navLinkClass(pathname === "/contact")}
                >
                  {t.navContact}
                </Link>
              </nav>

              <button
                onClick={() => onOpenConsultation()}
                className="inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-xl bg-brand-teal hover:bg-brand-teal-700 text-white font-semibold text-sm shadow-sm transition hover:shadow-md cursor-pointer ml-1 whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4 shrink-0" />
                {t.btnConsulting}
              </button>
            </div>

            {/* Mobile Action + Menu Trigger */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => onOpenConsultation()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-brand-teal hover:bg-brand-teal-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>{t.btnConsultingShort}</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl">
            <div className="flex flex-col gap-1.5 text-base font-medium text-slate-800">
              {/* Mobile Language Switcher */}
              <div className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-lg text-sm text-slate-600 mb-1">
                <span>{t.languagesLabel}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      handleLanguageChange("en");
                      setMobileMenuOpen(false);
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-semibold ${
                      lang === "en" ? "bg-brand-teal text-white" : "bg-white text-slate-700 border"
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => {
                      handleLanguageChange("ko");
                      setMobileMenuOpen(false);
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-semibold ${
                      lang === "ko" ? "bg-brand-teal text-white" : "bg-white text-slate-700 border"
                    }`}
                  >
                    한국어
                  </button>
                </div>
              </div>

              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg ${pathname === "/" ? "bg-brand-teal-50 text-brand-teal font-bold" : "hover:bg-slate-100"}`}
              >
                {t.navHome}
              </Link>
              <Link
                href="/medicare"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg ${pathname === "/medicare" ? "bg-brand-teal-50 text-brand-teal font-bold" : "hover:bg-slate-100"}`}
              >
                {lang === "ko" ? "메디케어 (Medicare)" : "Medicare Solutions"}
              </Link>
              <Link
                href="/covered-california"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg ${pathname === "/covered-california" ? "bg-brand-teal-50 text-brand-teal font-bold" : "hover:bg-slate-100"}`}
              >
                {lang === "ko" ? "커버드 캘리포니아 (ACA)" : "Covered California (ACA)"}
              </Link>
              <Link
                href="/group-health"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg ${pathname === "/group-health" ? "bg-brand-teal-50 text-brand-teal font-bold" : "hover:bg-slate-100"}`}
              >
                {lang === "ko" ? "기업 그룹 건강보험" : "Group Health Plans"}
              </Link>
              <Link
                href="/#why-us"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg hover:bg-slate-100"
              >
                {t.navWhyUs}
              </Link>
              <Link
                href="/#faqs"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg hover:bg-slate-100"
              >
                {t.navFaqs}
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg ${pathname.startsWith("/blog") ? "bg-brand-teal-50 text-brand-teal font-bold" : "hover:bg-slate-100"}`}
              >
                {t.navBlog}
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg font-semibold ${pathname === "/contact" ? "bg-brand-teal-50 text-brand-teal" : "hover:bg-slate-100 text-brand-teal"}`}
              >
                {t.navContact}
              </Link>

              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2 mt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation();
                  }}
                  className="w-full py-3 rounded-xl bg-brand-teal text-white font-semibold text-center flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  {t.btnConsulting}
                </button>
                <a
                  href={`tel:${AGENCY_CONFIG.rawPhone}`}
                  className="w-full py-3 rounded-xl border border-slate-300 text-slate-800 font-semibold text-center flex items-center justify-center gap-2 hover:bg-slate-50 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-brand-teal shrink-0" />
                  <span>{AGENCY_CONFIG.phone}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
