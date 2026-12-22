"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BIMBING_FOUNDERS,
  EXPERT_LIST,
  FEATURED_LEADERS,
  GALLERY_ITEMS,
  LEADERS_SECTION_HEADER,
  type ExpertCategoryFilter,
  type LeaderProfile,
  type ProgramName,
} from "@/data/bimbing";
import { CloseIcon, ExternalLinkIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

interface MentorsAndMediaProps {
  onOpenRegister: (program: ProgramName) => void;
}

const EXPERT_FILTERS: Array<{ id: ExpertCategoryFilter; label: string }> = [
  { id: "all", label: "Semua Pakar (7)" },
  { id: "study", label: "Pendidikan & EdTech (3)" },
  { id: "career", label: "Karier & Coaching (2)" },
  { id: "psychology", label: "Psikologi & Konseling (2)" },
];

function LeaderRowItem({
  person,
  delay = 0,
}: {
  person: LeaderProfile;
  delay?: number;
}) {
  return (
    <ScrollReveal delay={delay}>
      <article className="flex flex-col sm:flex-row items-start gap-6">
        <img
          src={person.image}
          alt={person.name}
          width={128}
          height={128}
          loading="lazy"
          className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover object-top shrink-0 border border-slate-200 dark:border-slate-700 shadow-sm bg-slate-100 dark:bg-slate-800"
        />
        <div className="min-w-0">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-lg leading-snug">
            {person.name}
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-bimbing-blue dark:text-sky-400 mt-0.5 mb-3">
            {person.role}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
            {person.bio}
          </p>
          {person.linkedin && (
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold text-bimbing-blue dark:text-sky-400 hover:underline"
            >
              <span>Profil LinkedIn</span>
              <ExternalLinkIcon className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </article>
    </ScrollReveal>
  );
}

export function MentorsAndMedia({ onOpenRegister }: MentorsAndMediaProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const [expandedArticle, setExpandedArticle] = useState<"press" | "edu" | null>(null);
  const [expertFilter, setExpertFilter] = useState<ExpertCategoryFilter>("all");

  const filteredExperts =
    expertFilter === "all"
      ? EXPERT_LIST
      : EXPERT_LIST.filter((expert) => expert.filterGroup === expertFilter);

  return (
    <>
      {/* Leaders, Founders & Expert List Section (2-column editorial layout with center divider) */}
      <section
        id="mentors"
        className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200"
      >
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight max-w-2xl">
              {LEADERS_SECTION_HEADER.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed text-justify max-w-xl">
              {LEADERS_SECTION_HEADER.subtitle}
            </p>
          </ScrollReveal>

          {/* 2-Column Featured Leaders with Vertical Center Divider */}
          <div className="relative grid md:grid-cols-2 gap-x-14 lg:gap-x-20 gap-y-12">
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -translate-x-1/2"
            />
            {FEATURED_LEADERS.map((leader, idx) => (
              <LeaderRowItem key={leader.name} person={leader} delay={idx * 0.08} />
            ))}
          </div>

          {/* Tim Kepemimpinan BIMBING (CEO & Co-Founder) */}
          <div className="mt-16 pt-14 border-t border-slate-200 dark:border-slate-800">
            <ScrollReveal className="mb-10">
              <span className="text-bimbing-blue dark:text-sky-400 font-bold text-xs uppercase tracking-wider">
                Kepemimpinan BIMBING
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                CEO &amp; Co-Founder BIMBING
              </h3>
            </ScrollReveal>

            <div className="relative grid md:grid-cols-2 gap-x-14 lg:gap-x-20 gap-y-12">
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -translate-x-1/2"
              />
              {BIMBING_FOUNDERS.map((founder, idx) => (
                <LeaderRowItem key={founder.role} person={founder} delay={idx * 0.08} />
              ))}
            </div>
          </div>

          {/* Full Expert List Directory with Vertical Center Divider */}
          <div className="mt-16 pt-14 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-bimbing-skyDark dark:text-sky-400 font-bold text-xs uppercase tracking-wider">
                  Daftar Pakar (Expert List)
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                  Direktori Pakar &amp; Praktisi BIMBING
                </h3>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter kategori pakar"
              >
                {EXPERT_FILTERS.map((f) => {
                  const isActive = expertFilter === f.id;
                  return (
                    <motion.button
                      key={f.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setExpertFilter(f.id)}
                      aria-pressed={isActive}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue ${
                        isActive
                          ? "bg-bimbing-blue text-white"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                      }`}
                    >
                      {f.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="relative grid md:grid-cols-2 gap-x-14 lg:gap-x-20 gap-y-8">
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -translate-x-1/2"
              />
              <AnimatePresence mode="popLayout">
                {filteredExperts.map((expert) => (
                  <motion.div
                    key={expert.no}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ type: "spring", visualDuration: 0.22, bounce: 0.1 }}
                    className="py-5 border-b border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-extrabold text-bimbing-blue dark:text-sky-300 bg-blue-50 dark:bg-blue-950 px-2.5 py-1 rounded-md">
                          {expert.category}
                        </span>
                        <a
                          href={expert.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-bimbing-blue dark:hover:text-sky-400"
                        >
                          <span>LinkedIn</span>
                          <ExternalLinkIcon className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-2">
                        {expert.name}
                      </h4>
                      <p className="text-xs font-semibold text-bimbing-skyDark dark:text-sky-400 mt-0.5">
                        {expert.role}
                      </p>
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-200 mt-2 text-justify">
                        <strong>Bidang Keahlian:</strong> {expert.expertise}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed text-justify">
                        {expert.bio}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Pusat Media */}
      <section
        id="pusat-media"
        className="py-24 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200"
      >
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-bimbing-blue dark:text-sky-400 font-bold text-sm tracking-wider uppercase">
                Pusat Media Resmi
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
                Pusat Informasi &amp; Publikasi
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed text-justify">
              Rilis berita resmi, siaran pers, pengumuman pendaftaran, dan dokumentasi kegiatan
              BIMBING.
            </p>
          </ScrollReveal>

          {/* Pengumuman */}
          <div id="pengumuman" className="mb-12">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Pengumuman Program
            </h3>
            <div className="bg-white dark:bg-slate-800/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-950 text-bimbing-blue dark:text-sky-300 text-xs font-bold rounded-md">
                  BATCH I 2026/2027
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                  Pendaftaran Program BIMBING STUDY &amp; BIMBING CAREER
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed text-justify">
                  Informasi jadwal kelas, biaya, dan ketentuan pendaftaran terbaru disampaikan
                  langsung oleh tim BIMBING setelah pengisian formulir.
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenRegister("BIMBING STUDY")}
                className="px-5 py-2.5 bg-bimbing-blue hover:bg-blue-700 text-white text-xs font-bold rounded-xl shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
              >
                Daftar Sekarang
              </motion.button>
            </div>
          </div>

          {/* Siaran Pers & Artikel Edukasi */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div
              id="siaran-pers"
              className="bg-white dark:bg-slate-800/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Siaran Pers Resmi
                </h3>
                <article className="border-b border-slate-100 dark:border-slate-700 pb-4 mb-4">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Jadwal rilis kegiatan: 13 Desember 2026 | Jakarta
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1.5 leading-snug">
                    BIMBING Luncurkan Layanan Personal Mentoring Online dan Tatap Muka untuk Pelajar
                    dan Lulusan Baru
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed text-justify">
                    Untuk membantu adaptasi menuju perguruan tinggi dan dunia kerja, BIMBING
                    menggabungkan sesi konsultasi daring serta pendampingan langsung.
                  </p>
                  <AnimatePresence>
                    {expandedArticle === "press" && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ overflow: "hidden" }}
                        className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed pt-3 border-t border-slate-100 dark:border-slate-700 text-justify"
                      >
                        Melalui dua jalur utama BIMBING STUDY dan BIMBING CAREER, peserta
                        memperoleh ruang diskusi terstruktur bersama mentor untuk pemetaan potensi,
                        latihan seleksi, hingga persiapan masuk dunia profesional.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </article>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    setExpandedArticle((prev) => (prev === "press" ? null : "press"))
                  }
                  className="text-xs font-bold text-bimbing-blue dark:text-sky-400 hover:underline"
                >
                  {expandedArticle === "press" ? "Tutup Ringkasan" : "Baca Ringkasan Lengkap"}
                </motion.button>
                <a
                  href="#contact"
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-bimbing-blue dark:hover:text-sky-400"
                >
                  Kontak Humas
                </a>
              </div>
            </div>

            <div
              id="berita"
              className="bg-white dark:bg-slate-800/80 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Artikel Edukasi
                </h3>
                <article className="border-b border-slate-100 dark:border-slate-700 pb-4 mb-4">
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    01 November 2026
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1.5 leading-snug">
                    5 Hal yang Perlu Disiapkan Calon Mahasiswa Sebelum Seleksi Masuk Perguruan
                    Tinggi
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed text-justify">
                    Selain menguasai materi ujian, pemetaan pilihan jurusan, latihan soal rutin,
                    dan evaluasi mingguan membantu menjaga kesiapan belajar.
                  </p>
                  <AnimatePresence>
                    {expandedArticle === "edu" && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ overflow: "hidden" }}
                        className="text-xs text-slate-600 dark:text-slate-300 mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 space-y-1.5 list-disc pl-4 text-justify"
                      >
                        <li>Petakan kemampuan awal pada materi inti seleksi.</li>
                        <li>Tentukan target jurusan dan kampus sesuai minat.</li>
                        <li>Susun jadwal latihan soal dan evaluasi berkala bersama mentor.</li>
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </article>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setExpandedArticle((prev) => (prev === "edu" ? null : "edu"))}
                  className="text-xs font-bold text-bimbing-skyDark dark:text-sky-400 hover:underline"
                >
                  {expandedArticle === "edu" ? "Tutup Poin Artikel" : "Baca Poin Persiapan"}
                </motion.button>
                <a
                  href="#study"
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-bimbing-blue dark:hover:text-sky-400"
                >
                  Lihat BIMBING STUDY
                </a>
              </div>
            </div>
          </div>

          {/* Galeri Dokumentasi Kegiatan */}
          <div id="galeri">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Galeri Dokumentasi Kegiatan
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {GALLERY_ITEMS.map((photo) => (
                <motion.button
                  key={photo.title}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedPhoto(photo)}
                  className="overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 group relative text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={500}
                    height={320}
                    loading="lazy"
                    style={{ objectPosition: photo.objectPosition ?? "center" }}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-3">
                    <span className="text-white text-xs font-semibold">{photo.title}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 bg-slate-900/75 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl"
            >
              <div className="relative">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  width={640}
                  height={420}
                  style={{ objectPosition: selectedPhoto.objectPosition ?? "center" }}
                  className="w-full max-h-96 object-cover"
                />
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setSelectedPhoto(null)}
                  aria-label="Tutup pratinjau foto"
                  className="absolute top-3 right-3 min-w-[40px] min-h-[40px] rounded-full bg-slate-900/75 text-white inline-flex items-center justify-center hover:bg-slate-900"
                >
                  <CloseIcon className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="p-5">
                <h4 className="font-bold text-slate-900 dark:text-white text-base">
                  {selectedPhoto.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 text-justify">
                  {selectedPhoto.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
