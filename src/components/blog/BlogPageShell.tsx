"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/shared/ConsultationModal";
import { Language } from "@/lib/translations";
import { useLanguage } from "@/context/LanguageContext";

interface BlogPageShellProps {
  children: (props: {
    openConsultation: (service?: string) => void;
    lang: Language;
  }) => React.ReactNode;
  defaultService?: string;
}

export default function BlogPageShell({
  children,
  defaultService = "General Insurance Question",
}: BlogPageShellProps) {
  const { lang, setLang } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(defaultService);

  const openConsultation = (service = defaultService) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFCFE]">
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        onOpenConsultation={openConsultation}
      />
      <main className="flex-grow">{children({ openConsultation, lang })}</main>
      <Footer />
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultService={selectedService}
      />
    </div>
  );
}
