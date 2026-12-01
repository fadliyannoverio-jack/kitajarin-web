"use client";

import React, { useState } from "react";
import type { ProgramName } from "@/data/bimbing";
import { FaqSection } from "@/components/FaqSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { HeroAndVideos } from "@/components/HeroAndVideos";
import { MentorsAndMedia } from "@/components/MentorsAndMedia";
import { Navbar } from "@/components/Navbar";
import { ProgramsAndMethod } from "@/components/ProgramsAndMethod";
import { RegisterModal } from "@/components/RegisterModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<ProgramName>("BIMBING STUDY");

  const handleOpenRegister = (program: ProgramName) => {
    setSelectedProgram(program);
    setModalOpen(true);
  };

  return (
    <>
      <Navbar onOpenRegister={handleOpenRegister} />
      <main id="main-content">
        <HeroAndVideos onOpenRegister={handleOpenRegister} />
        <ProgramsAndMethod onOpenRegister={handleOpenRegister} />
        <MentorsAndMedia onOpenRegister={handleOpenRegister} />
        <FaqSection onOpenRegister={handleOpenRegister} />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <RegisterModal
        isOpen={modalOpen}
        initialProgram={selectedProgram}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
