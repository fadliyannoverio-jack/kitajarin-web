"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GALLERY_ITEMS, MENTORS, type ProgramName } from "@/data/bimbing";
import { CloseIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

interface MentorsAndMediaProps {
  onOpenRegister: (program: ProgramName) => void;
}

function getInitials(name: string) {
  return name
    .split(",")[0]
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function MentorsAndMedia({ onOpenRegister }: MentorsAndMediaProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const [expandedArticle, setExpandedArticle] = useState<"press" | "edu" | null>(null);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* Mentors Section */}
      <section id="mentors" className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-bimbing-blue font-bold text-sm tracking-wider uppercase">
                Tim Mentor
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Mentor Pendamping Program
              </h2>
            </div>
            <p className="text-slate-600 text-sm max-w-xl leading-relaxed">
              Para mentor berperan memberi arahan, membantu memahami materi, memberi masukan dan
              evaluasi, serta membuka ruang diskusi selama program berlangsung.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {MENTORS.map((mentor, idx) => (
              <ScrollReveal key={mentor.name} delay={idx * 0.08} className="flex">
                <div className="w-full bg-slate-50 rounded-2xl p-7 text-center border border-slate-200 flex flex-col justify-between">
                  <div>
                    {failedAvatars[mentor.name] ? (
                      <div
                        aria-label={`Inisial ${mentor.name}`}
                        className={`w-28 h-28 rounded-full mx-auto bg-slate-200 text-slate-800 font-extrabold text-2xl flex items-center justify-center border-4 mb-4 ${mentor.borderClass}`}
                      >
                        {getInitials(mentor.name)}
                      </div>
                    ) : (
                      <img
                        src={mentor.image}
                        alt={`Foto profil ${mentor.name}`}
                        width={112}
                        height={112}
                        loading="lazy"
                        onError={(e) => {
                          const target = e.currentTarget;
                          if (target.src !== mentor.fallback) {
                            target.src = mentor.fallback;
                          } else {
                            setFailedAvatars((prev) => ({ ...prev, [mentor.name]: true }));
                          }
                        }}
                        className={`w-28 h-28 rounded-full mx-auto object-cover border-4 mb-4 ${mentor.borderClass}`}
                      />
                    )}
                    <h3 className="font-extrabold text-slate-900 text-lg">{mentor.name}</h3>
                    <span className={`text-xs font-semibold block mb-3 ${mentor.roleClass}`}>
                      {mentor.role}
                    </span>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{mentor.bio}</p>
                  </div>
                  <div>
                    <span
                      className={`inline-block px-3 py-1 text-xs font-bold rounded-full ${mentor.tagClass}`}
                    >
                      {mentor.tag}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pusat Media */}
      <section id="pusat-media" className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-bimbing-blue font-bold text-sm tracking-wider uppercase">
                Pusat Media Resmi
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                Pusat Informasi &amp; Publikasi
              </h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Rilis berita resmi, siaran pers, pengumuman pendaftaran, dan dokumentasi kegiatan
              BIMBING.
            </p>
          </ScrollReveal>

          {/* Pengumuman */}
          <div id="pengumuman" className="mb-12">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Pengumuman Program</h3>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="px-2.5 py-1 bg-blue-100 text-bimbing-blue text-xs font-bold rounded-md">
                  BATCH I 2026/2027
                </span>
                <h4 className="text-base font-bold text-slate-900 mt-2">
                  Pendaftaran Program BIMBING STUDY &amp; BIMBING CAREER
                </h4>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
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
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Siaran Pers Resmi</h3>
                <article className="border-b border-slate-100 pb-4 mb-4">
                  <span className="text-xs font-medium text-slate-600">
                    04 November 2026 | Jakarta
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-1.5 leading-snug">
                    BIMBING Luncurkan Layanan Personal Mentoring Online dan Tatap Muka untuk Pelajar
                    dan Lulusan Baru
                  </h4>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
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
                        className="text-sm text-slate-600 mt-3 leading-relaxed pt-3 border-t border-slate-100"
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
                  className="text-xs font-bold text-bimbing-blue hover:underline"
                >
                  {expandedArticle === "press" ? "Tutup Ringkasan" : "Baca Ringkasan Lengkap"}
                </motion.button>
                <a
                  href="#contact"
                  className="text-xs font-semibold text-slate-600 hover:text-bimbing-blue"
                >
                  Kontak Humas
                </a>
              </div>
            </div>

            <div
              id="berita"
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">Artikel Edukasi</h3>
                <article className="border-b border-slate-100 pb-4 mb-4">
                  <span className="text-xs font-medium text-slate-600">01 November 2026</span>
                  <h4 className="text-base font-bold text-slate-900 mt-1.5 leading-snug">
                    5 Hal yang Perlu Disiapkan Calon Mahasiswa Sebelum Seleksi Masuk Perguruan
                    Tinggi
                  </h4>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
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
                        className="text-xs text-slate-600 mt-3 pt-3 border-t border-slate-100 space-y-1.5 list-disc pl-4"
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
                  className="text-xs font-bold text-bimbing-skyDark hover:underline"
                >
                  {expandedArticle === "edu" ? "Tutup Poin Artikel" : "Baca Poin Persiapan"}
                </motion.button>
                <a
                  href="#study"
                  className="text-xs font-semibold text-slate-600 hover:text-bimbing-blue"
                >
                  Lihat BIMBING STUDY
                </a>
              </div>
            </div>
          </div>

          {/* Galeri Kegiatan */}
          <div id="galeri">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Galeri Dokumentasi Kegiatan
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {GALLERY_ITEMS.map((photo) => (
                <motion.button
                  key={photo.title}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedPhoto(photo)}
                  className="overflow-hidden rounded-2xl bg-slate-200 group relative text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={500}
                    height={320}
                    loading="lazy"
                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-3">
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
              className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
            >
              <div className="relative">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  width={500}
                  height={320}
                  className="w-full h-72 object-cover"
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
                <h4 className="font-bold text-slate-900 text-base">{selectedPhoto.title}</h4>
                <p className="text-sm text-slate-600 mt-1">{selectedPhoto.alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
