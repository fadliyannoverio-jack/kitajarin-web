"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { PROGRAMS, VIDEOS, type ProgramName } from "@/data/bimbing";
import { ArrowRightIcon, CheckCircleIcon, PlayCircleIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

interface HeroAndVideosProps {
  onOpenRegister: (program: ProgramName) => void;
}

export function HeroAndVideos({ onOpenRegister }: HeroAndVideosProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [previewProgram, setPreviewProgram] = useState<ProgramName>("BIMBING STUDY");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const yBackSilhouette = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const yFrontSilhouette = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const yHeroContent = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.72]);

  // Cursor-tracking MotionValues for smooth 3D headline look & parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 130, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 130, damping: 20 });

  const headlineRotateY = useTransform(smoothX, [-1, 1], [-5, 5]);
  const headlineRotateX = useTransform(smoothY, [-1, 1], [4, -4]);
  const headlineShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const headlineShiftY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const cardShiftX = useTransform(smoothX, [-1, 1], [8, -8]);
  const cardShiftY = useTransform(smoothY, [-1, 1], [6, -6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const activeProgramData =
    PROGRAMS.find((item) => item.name === previewProgram) ?? PROGRAMS[0];

  return (
    <>
      {/* Hero Section with Layered Blue Silhouettes, Cursor Tracking & Left-Right Layout */}
      <section
        ref={heroRef}
        id="home"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-gradient-to-b from-sky-50 via-white to-slate-50 relative overflow-hidden"
      >
        {/* Back Silhouette Layer */}
        <motion.div
          style={{ y: yBackSilhouette }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <svg
            className="absolute -top-12 -left-24 w-[420px] sm:w-[580px] h-auto text-bimbing-sky/20"
            viewBox="0 0 600 420"
            fill="none"
          >
            <path
              d="M-40 40C90 10 190 95 270 165C350 235 450 250 560 195V-20H-40V40Z"
              fill="currentColor"
            />
            <path
              d="M-20 120C110 85 215 160 305 225C385 282 475 295 570 250"
              stroke="#1E50D6"
              strokeOpacity="0.16"
              strokeWidth="2"
            />
          </svg>

          <svg
            className="absolute -top-8 -right-20 w-[440px] sm:w-[640px] h-auto"
            viewBox="0 0 640 460"
            fill="none"
          >
            <path
              d="M680 0H210C255 95 340 165 445 190C535 212 615 268 680 350V0Z"
              fill="#00A3FF"
              fillOpacity="0.14"
            />
            <path
              d="M680 0H325C365 82 435 138 522 158C592 174 645 212 680 268V0Z"
              fill="#1E50D6"
              fillOpacity="0.14"
            />
            <path
              d="M285 24C340 112 425 168 532 186C590 196 635 222 670 258"
              stroke="#FFB800"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        {/* Front Silhouette Layer */}
        <motion.div
          style={{ y: yFrontSilhouette }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
        >
          <svg
            className="w-full h-36 sm:h-48 lg:h-56"
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 165C180 95 360 110 540 155C720 200 910 215 1110 155C1245 114 1355 115 1440 140V240H0V165Z"
              fill="#00A3FF"
              fillOpacity="0.13"
            />
            <path
              d="M0 195C210 140 410 155 620 192C830 229 1060 215 1260 160C1330 141 1390 138 1440 148V240H0V195Z"
              fill="#1E50D6"
              fillOpacity="0.14"
            />
            <path
              d="M0 218C260 185 510 205 760 218C1010 231 1240 202 1440 185V240H0V218Z"
              fill="#0F172A"
              fillOpacity="0.06"
            />
            <path
              d="M0 176C195 118 375 130 560 172C755 216 945 218 1135 162C1255 126 1360 124 1440 144"
              stroke="#FFB800"
              strokeOpacity="0.4"
              strokeWidth="2"
            />
          </svg>
        </motion.div>

        {/* Left-Right Balanced Hero Grid */}
        <motion.div
          style={{ y: yHeroContent, opacity: heroOpacity }}
          className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10"
        >
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Cursor-Following Headline & Primary CTAs */}
            <div className="lg:col-span-7 text-left" style={{ perspective: 900 }}>
              <motion.div
                style={{
                  rotateX: headlineRotateX,
                  rotateY: headlineRotateY,
                  x: headlineShiftX,
                  y: headlineShiftY,
                }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", visualDuration: 0.35, bounce: 0.1 }}
              >
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                  Jangan Bimbang, <br />
                  <span className="text-bimbing-blue">Kita Bimbing.</span>
                </h1>
              </motion.div>

              <p className="text-base sm:text-lg text-slate-700 max-w-2xl mb-8 leading-relaxed">
                Platform pendampingan pendidikan dan pengembangan karier. Kami mendampingi siswa
                dan lulusan baru mempersiapkan diri menuju perguruan tinggi maupun dunia kerja
                melalui <em>personal mentoring</em> secara online dan tatap muka.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenRegister(previewProgram)}
                  className="px-7 py-3.5 bg-bimbing-blue hover:bg-blue-700 text-white font-bold rounded-full shadow-sm flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                >
                  <span>Daftar Program</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </motion.button>

                <motion.a
                  href="#video"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-7 py-3.5 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-full border border-slate-200 shadow-sm text-center flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                >
                  <PlayCircleIcon className="w-5 h-5 text-bimbing-blue" />
                  <span>Tonton Video</span>
                </motion.a>

                <motion.a
                  href="#study"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-7 py-3.5 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-full border border-slate-200 shadow-sm text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                >
                  Lihat Pilihan Program
                </motion.a>
              </div>
            </div>

            {/* Right Column: Interactive Program Selector Card */}
            <motion.div
              style={{ x: cardShiftX, y: cardShiftY }}
              className="lg:col-span-5"
            >
              <div className="bg-white/95 rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-bimbing-blue">
                    Pilih Jalur Pendampingan
                  </span>
                  <span className="text-xs font-semibold text-slate-600">
                    Online &amp; Tatap Muka
                  </span>
                </div>

                {/* Program Switcher */}
                <div
                  className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-100 mb-5"
                  role="group"
                  aria-label="Pratinjau program BIMBING"
                >
                  {PROGRAMS.map((prog) => {
                    const isActive = previewProgram === prog.name;
                    return (
                      <motion.button
                        key={prog.id}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setPreviewProgram(prog.name)}
                        aria-pressed={isActive}
                        className={`relative py-2.5 px-3 rounded-lg text-xs font-extrabold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue ${
                          isActive ? "text-white" : "text-slate-700 hover:text-slate-900"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-program-pill"
                            transition={{ type: "spring", visualDuration: 0.24, bounce: 0.2 }}
                            className="absolute inset-0 rounded-lg bg-bimbing-blue"
                          />
                        )}
                        <span className="relative z-10">{prog.name}</span>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProgramData.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ type: "spring", visualDuration: 0.2, bounce: 0.1 }}
                  >
                    <p className="text-sm font-bold text-slate-900">
                      {activeProgramData.subtitle}
                    </p>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed mb-4">
                      {activeProgramData.description}
                    </p>
                    <ul className="space-y-2 mb-5">
                      {activeProgramData.bullets.slice(0, 3).map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircleIcon className="w-4 h-4 text-bimbing-blue shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onOpenRegister(activeProgramData.name)}
                      className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                    >
                      <span>Daftar {activeProgramData.name}</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </motion.button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Video Showcase Section */}
      <section id="video" className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-bimbing-skyDark font-bold text-sm tracking-wider uppercase">
                Video Pengenalan
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                Kenali BIMBING Lebih Dekat
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Putar kedua video berikut untuk mengenal layanan pendampingan BIMBING dan panduan
              menjelajahi website resmi kami.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {VIDEOS.map((video, idx) => (
              <ScrollReveal key={video.id} delay={idx * 0.08}>
                <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-sm h-full">
                  <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900">
                    <iframe
                      className="w-full h-full"
                      src={video.embedUrl}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <div className="px-2 pt-3 pb-1">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">{video.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{video.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
