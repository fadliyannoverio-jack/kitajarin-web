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
import {
  GALLERY_ITEMS,
  PROGRAMS,
  VERTICAL_VIDEOS,
  VIDEOS,
  type ProgramName,
} from "@/data/bimbing";
import { ArrowRightIcon, CheckCircleIcon, ExternalLinkIcon, PlayCircleIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

interface HeroAndVideosProps {
  onOpenRegister: (program: ProgramName) => void;
}

const SLIDE_TRACK = [...GALLERY_ITEMS, ...GALLERY_ITEMS];

export function HeroAndVideos({ onOpenRegister }: HeroAndVideosProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [previewProgram, setPreviewProgram] = useState<ProgramName>("BIMBING STUDY");

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const yPhotoBackdrop = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const yFrontSilhouette = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const yHeroContent = useTransform(scrollYProgress, [0, 1], [0, 22]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.8]);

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
      {/* Hero Section with Seamless Gliding Documentation Photos, Balanced Shadow & Cursor Tracking */}
      <section
        ref={heroRef}
        id="home"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-slate-900 relative overflow-hidden"
      >
        {/* Seamless GPU-Accelerated Horizontal Photo Glide */}
        <motion.div
          style={{ y: yPhotoBackdrop }}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-y-12 inset-x-0 z-0 overflow-hidden"
        >
          <div className="hero-marquee flex h-full w-[500%] md:w-[333.3333%]">
            {SLIDE_TRACK.map((photo, idx) => (
              <div
                key={`${photo.title}-${idx}`}
                className="relative w-[10%] shrink-0 h-full overflow-hidden"
              >
                <img
                  src={photo.src}
                  alt=""
                  width={900}
                  height={675}
                  fetchPriority={idx < 3 ? "high" : "auto"}
                  style={{ objectPosition: photo.objectPosition ?? "center" }}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Lighter Balanced Shadow / Scrim Layers (Photos Visible, Text Legible) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-slate-950/38"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-slate-950/78 via-slate-950/48 to-slate-900/20"
        />

        {/* Subtle Brand Blue & Amber Horizon Silhouettes at Bottom Edge */}
        <motion.div
          style={{ y: yFrontSilhouette }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
        >
          <svg
            className="w-full h-24 sm:h-32"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 95C210 45 420 55 640 92C860 129 1120 122 1440 65V160H0V95Z"
              fill="#00A3FF"
              fillOpacity="0.2"
            />
            <path
              d="M0 118C240 80 480 95 740 122C980 146 1220 126 1440 92V160H0V118Z"
              fill="#1E50D6"
              fillOpacity="0.3"
            />
            <path
              d="M0 102C225 56 440 68 670 104C910 140 1160 130 1440 76"
              stroke="#FFB800"
              strokeOpacity="0.5"
              strokeWidth="2"
            />
          </svg>
        </motion.div>

        {/* Left-Right Balanced Hero Grid */}
        <motion.div
          style={{ y: yHeroContent, opacity: heroOpacity }}
          className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 relative z-10"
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
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6 drop-shadow-sm">
                  Jangan Bimbang, <br />
                  <span className="text-sky-400">Kita Bimbing.</span>
                </h1>
              </motion.div>

              <p className="text-base sm:text-lg text-slate-100 max-w-3xl mb-8 leading-relaxed text-justify drop-shadow-sm">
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
                  className="px-7 py-3.5 bg-bimbing-blue hover:bg-blue-600 text-white font-bold rounded-full shadow-lg flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <span>Daftar Program</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </motion.button>

                <motion.a
                  href="#video"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-7 py-3.5 bg-white/95 hover:bg-white text-slate-900 font-bold rounded-full border border-white/30 shadow-md text-center flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <PlayCircleIcon className="w-5 h-5 text-bimbing-blue" />
                  <span>Tonton Video</span>
                </motion.a>

                <motion.a
                  href="#study"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-7 py-3.5 bg-slate-900/75 hover:bg-slate-900 text-white font-bold rounded-full border border-white/30 shadow-md text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
              <div className="bg-white/95 dark:bg-slate-900/95 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-bimbing-blue dark:text-sky-400">
                    Pilih Jalur Pendampingan
                  </span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Online &amp; Tatap Muka
                  </span>
                </div>

                {/* Program Switcher */}
                <div
                  className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 mb-5"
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
                          isActive
                            ? "text-white"
                            : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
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
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {activeProgramData.subtitle}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed mb-4 text-justify">
                      {activeProgramData.description}
                    </p>
                    <ul className="space-y-2 mb-5">
                      {activeProgramData.bullets.slice(0, 3).map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircleIcon className="w-4 h-4 text-bimbing-blue dark:text-sky-400 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onOpenRegister(activeProgramData.name)}
                      className="w-full py-3 rounded-xl bg-slate-900 dark:bg-bimbing-blue hover:bg-slate-800 dark:hover:bg-blue-600 text-white text-xs font-bold flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:focus-visible:outline-sky-400"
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
      <section
        id="video"
        className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900 border-t border-slate-200/70 dark:border-slate-800 transition-colors duration-200"
      >
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-bimbing-skyDark dark:text-sky-400 font-bold text-sm tracking-wider uppercase">
                Video Pengenalan &amp; Press Conference
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
                Kenali BIMBING Lebih Dekat
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed text-justify">
              Saksikan video pengenalan layanan, panduan website resmi, serta rekaman lengkap dan
              highlight acara Press Conference Product Launch BIMBING.
            </p>
          </ScrollReveal>

          {/* Landscape Videos (3-column balanced row on desktop, 2+1 span on tablet) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEOS.map((video, idx) => (
              <ScrollReveal
                key={video.id}
                delay={idx * 0.07}
                className="[&:last-child]:md:col-span-2 [&:last-child]:lg:col-span-1"
              >
                <div className="bg-white dark:bg-slate-800/80 p-3.5 sm:p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm h-full flex flex-col">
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
                  <div className="px-1.5 pt-3.5 pb-1 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-bimbing-blue dark:bg-blue-950/80 dark:text-sky-300 mb-2">
                        {video.badge}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {video.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed text-justify">
                        {video.description}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-700/70">
                      <a
                        href={video.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-bold text-bimbing-blue dark:text-sky-400 hover:underline"
                      >
                        <span>Buka di YouTube</span>
                        <ExternalLinkIcon className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Vertical Highlight Press Conference Spotlight Card */}
          <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800">
            <ScrollReveal className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                Highlight Event Press Conference (YouTube Shorts)
              </h3>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Format Vertikal 9:16
              </span>
            </ScrollReveal>

            <div className="space-y-6">
              {VERTICAL_VIDEOS.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 0.08}>
                  <div className="bg-white dark:bg-slate-800/80 p-5 sm:p-6 lg:p-8 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(0,1fr)] gap-6 lg:gap-10 items-center">
                    <div className="w-full max-w-[260px] md:max-w-none mx-auto aspect-[9/16] rounded-xl overflow-hidden bg-slate-950 border border-slate-200/60 dark:border-slate-700 shadow-md">
                      <iframe
                        className="w-full h-full"
                        src={item.embedUrl}
                        title={item.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>

                    <div className="min-w-0 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-bimbing-skyDark dark:bg-sky-950/80 dark:text-sky-300">
                            {item.badge}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {item.meta}
                          </span>
                        </div>
                        <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 leading-relaxed text-justify">
                          {item.description}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {item.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                            >
                              <CheckCircleIcon className="w-5 h-5 text-bimbing-blue dark:text-sky-400 shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70 flex flex-wrap items-center gap-3">
                        <a
                          href={item.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-bimbing-blue hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                          <span>Tonton di YouTube Shorts</span>
                          <ExternalLinkIcon className="w-4 h-4" />
                        </a>
                        <a
                          href="#siaran-pers"
                          className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold transition-colors"
                        >
                          <span>Baca Siaran Pers Resmi</span>
                          <ArrowRightIcon className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
