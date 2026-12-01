"use client";

import React from "react";
import { motion } from "motion/react";
import { VIDEOS, type ProgramName } from "@/data/bimbing";
import { ArrowRightIcon, PlayCircleIcon } from "./Icons";

interface HeroAndVideosProps {
  onOpenRegister: (program: ProgramName) => void;
}

export function HeroAndVideos({ onOpenRegister }: HeroAndVideosProps) {
  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="pt-36 pb-20 lg:pt-44 lg:pb-28 bg-gradient-to-b from-sky-50/70 via-white to-slate-50 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", visualDuration: 0.35, bounce: 0.1 }}
          >
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto mb-6">
              Jangan Bimbang, <br className="hidden sm:inline" />
              <span className="text-bimbing-blue">Kita Bimbing.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Platform pendampingan pendidikan dan pengembangan karier. Kami mendampingi siswa
              dan lulusan baru mempersiapkan diri menuju perguruan tinggi maupun dunia kerja
              melalui <em>personal mentoring</em> secara online dan tatap muka.
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenRegister("BIMBING STUDY")}
              className="w-full sm:w-auto px-8 py-3.5 bg-bimbing-blue hover:bg-blue-700 text-white font-bold rounded-full shadow-sm flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              <span>Daftar Program</span>
              <ArrowRightIcon className="w-4 h-4" />
            </motion.button>

            <motion.a
              href="#video"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-full border border-slate-200 text-center flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              <PlayCircleIcon className="w-5 h-5 text-bimbing-blue" />
              <span>Tonton Video</span>
            </motion.a>

            <motion.a
              href="#study"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-full border border-slate-200 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              Lihat Pilihan Program
            </motion.a>
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section id="video" className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-bimbing-skyDark font-bold text-sm tracking-wider uppercase">
              Video Pengenalan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              Kenali BIMBING Lebih Dekat
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Putar kedua video berikut untuk mengenal layanan pendampingan BIMBING dan panduan
              menjelajahi website resmi kami.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {VIDEOS.map((video) => (
              <div
                key={video.id}
                className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-sm"
              >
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
