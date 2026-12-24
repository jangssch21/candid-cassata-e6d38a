"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import CarrierShowcase from "@/components/home/CarrierShowcase";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import QuoteWizard from "@/components/home/QuoteWizard";
import FaqSection from "@/components/home/FaqSection";
import CtaBanner from "@/components/home/CtaBanner";
import ConsultationModal from "@/components/shared/ConsultationModal";
import { useLanguage } from "@/context/LanguageContext";

export default function HomePage() {
  const { lang, setLang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("Medicare");

  const handleOpenConsultation = (service = "Medicare") => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const handleCloseConsultation = () => {
    setModalOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation with English / 한국어 switcher */}
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero with value proposition and trust badges */}
        <Hero lang={lang} onOpenConsultation={handleOpenConsultation} />

        {/* 2. Deep Dive into 3 Core Consulting Pillars (Medicare, Covered CA, Group Health) */}
        <Pillars lang={lang} onOpenConsultation={handleOpenConsultation} />

        {/* 2b. Contracted California Carrier Network & Licensing Verification */}
        <CarrierShowcase lang={lang} />

        {/* 3. The Independent Broker Advantage vs. DIY */}
        <WhyChooseUs />

        {/* 4. Interactive 3-Step Plan Matcher / Quote Wizard */}
        <QuoteWizard />

        {/* 5. Frequently Asked Questions Accordion */}
        <FaqSection lang={lang} onOpenConsultation={() => handleOpenConsultation("General Consultation")} />

        {/* 7. Conversion Bottom Banner */}
        <CtaBanner lang={lang} onOpenConsultation={() => handleOpenConsultation("General Consultation")} />
      </main>

      {/* Footer with Mandatory CDI, CMS & Covered CA Disclaimers */}
      <Footer />

      {/* Shared Consultation Booking Dialog */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={handleCloseConsultation}
        defaultService={selectedService}
      />
    </div>
  );
}
