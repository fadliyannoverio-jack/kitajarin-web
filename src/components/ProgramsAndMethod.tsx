"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MENTORING_STEPS,
  PRINCIPLES,
  PROGRAMS,
  type ProgramName,
} from "@/data/bimbing";
import {
  BriefcaseIcon,
  CheckCircleIcon,
  CheckIcon,
  GraduationCapIcon,
} from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

interface ProgramsAndMethodProps {
  onOpenRegister: (program: ProgramName) => void;
}

export function ProgramsAndMethod({ onOpenRegister }: ProgramsAndMethodProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = MENTORING_STEPS[activeStepIndex];

  return (
    <>
      {/* Tentang Kami & Prinsip Pendampingan */}
      <section
        id="profil"
        className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200"
      >
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <span className="text-bimbing-skyDark dark:text-sky-400 font-bold text-sm tracking-wider uppercase">
                Tentang Kami
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 mb-6 leading-snug">
                Pendampingan Personal Sesuai Potensi dan Tujuan
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4 text-justify">
                <strong>BIMBING</strong> adalah platform pendampingan pendidikan dan pengembangan
                karier yang membantu peserta menentukan tujuan serta mengembangkan potensi diri untuk
                menghadapi tantangan akademik dan dunia kerja.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 text-justify">
                Karena setiap peserta memiliki kemampuan, kebutuhan, dan target yang berbeda, kami
                menerapkan metode <em>Personal Mentoring</em> secara <strong>Online</strong> maupun{" "}
                <strong>tatap muka (Offline)</strong> agar proses persiapan berjalan terarah.
              </p>
              <div className="p-4 bg-sky-50 dark:bg-slate-900 border border-sky-200 dark:border-sky-800 rounded-xl">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 text-justify leading-relaxed">
                  &ldquo;Jangan Bimbang, Kita Bimbing. Setiap langkah menuju masa depan perlu
                  dipersiapkan dengan arahan yang jelas dan pendampingan yang tepat.&rdquo;
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={0.1}
              className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                Prinsip Pendampingan Kami
              </h3>
              <div className="space-y-5">
                {PRINCIPLES.map((item) => (
                  <div key={item.number} className="flex items-start gap-4">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${item.badgeClass}`}
                    >
                      {item.number}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed text-justify">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section
        id="visi-misi"
        className="py-20 bg-slate-100/70 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200"
      >
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-bimbing-blue dark:text-sky-400 font-bold text-sm tracking-wider uppercase">
                Arah &amp; Komitmen
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
                Visi &amp; Misi BIMBING
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed text-justify">
              Landasan pendampingan BIMBING dalam membantu peserta memahami kemampuan diri dan
              menyusun langkah persiapan yang terukur.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal className="bg-white dark:bg-slate-800/80 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  Visi Kami
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                  Menjadi platform pendampingan pendidikan dan pengembangan karier yang terpercaya,
                  inklusif, dan relevan dalam membantu generasi muda mengenali potensi serta
                  mempersiapkan masa depannya.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-700 text-xs text-bimbing-skyDark dark:text-sky-400 font-semibold">
                Fokus pada kesiapan nyata peserta
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={0.1}
              className="bg-white dark:bg-slate-800/80 p-8 rounded-2xl border border-slate-200 dark:border-slate-700"
            >
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Misi Kami</h3>
              <ul className="space-y-3.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                {[
                  "Menyelenggarakan pendampingan pendidikan dan karier lewat pendekatan personal mentoring yang menyesuaikan kebutuhan setiap peserta.",
                  "Menghadirkan layanan bimbingan fleksibel secara online maupun tatap muka bersama mentor yang siap memberi arahan dan masukan.",
                  "Membantu peserta memahami penerapan materi melalui latihan, diskusi, dan evaluasi berkala hingga siap menghadapi seleksi.",
                ].map((misi, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckIcon className="w-4 h-4 text-bimbing-blue dark:text-sky-400 mt-1 shrink-0" />
                    <span>{misi}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Dua Program Layanan Utama */}
      <section className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-bimbing-skyDark dark:text-sky-400 font-bold text-sm tracking-wider uppercase">
                Program Utama
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
                Dua Jalur Fokus Pendampingan
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed text-justify">
              Pilih jalur yang sesuai kebutuhan Anda, mulai dari persiapan masuk perguruan tinggi
              hingga kesiapan menghadapi rekrutmen kerja.
            </p>
          </ScrollReveal>

          <div className="grid lg:grid-cols-2 gap-8">
            {PROGRAMS.map((program, idx) => {
              const isSky = program.accent === "sky";
              return (
                <ScrollReveal key={program.id} delay={idx * 0.1} className="flex">
                  <div
                    id={program.id}
                    className={`w-full p-8 sm:p-10 rounded-2xl border flex flex-col justify-between ${
                      isSky
                        ? "bg-sky-50/60 dark:bg-slate-900 border-sky-200 dark:border-sky-900/70"
                        : "bg-blue-50/60 dark:bg-slate-900 border-blue-200 dark:border-blue-900/70"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <span
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold ${
                            isSky
                              ? "bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300"
                              : "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-sky-300"
                          }`}
                        >
                          {program.code}
                        </span>
                        {isSky ? (
                          <GraduationCapIcon className="w-8 h-8 text-bimbing-skyDark dark:text-sky-400" />
                        ) : (
                          <BriefcaseIcon className="w-8 h-8 text-bimbing-blue dark:text-sky-400" />
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-1.5">
                        {program.name}
                      </h3>
                      <p
                        className={`font-bold text-sm mb-4 ${
                          isSky
                            ? "text-bimbing-skyDark dark:text-sky-400"
                            : "text-bimbing-blue dark:text-sky-400"
                        }`}
                      >
                        {program.subtitle}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 text-justify">
                        {program.description}
                      </p>

                      <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200 font-medium mb-8 leading-relaxed">
                        {program.bullets.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2.5">
                            <CheckCircleIcon
                              className={`w-5 h-5 mt-0.5 shrink-0 ${
                                isSky
                                  ? "text-bimbing-skyDark dark:text-sky-400"
                                  : "text-bimbing-blue dark:text-sky-400"
                              }`}
                            />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onOpenRegister(program.name)}
                      className={`w-full py-3.5 text-white font-bold rounded-xl shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        isSky
                          ? "bg-bimbing-skyDark hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 focus-visible:outline-bimbing-skyDark"
                          : "bg-bimbing-blue hover:bg-blue-700 focus-visible:outline-bimbing-blue"
                      }`}
                    >
                      Daftar {program.name}
                    </motion.button>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Metode Pendampingan */}
      <section
        id="metode"
        className="py-24 bg-slate-900 dark:bg-slate-950 text-white border-t border-slate-800"
      >
        <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-sky-400 font-bold text-sm tracking-wider uppercase">
                Metode Pendampingan
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Alur Personal Mentoring
              </h2>
            </div>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed text-justify">
              Klik salah satu tahap di bawah untuk melihat detail proses pendampingan bersama
              mentor.
            </p>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MENTORING_STEPS.map((item, idx) => {
              const isSelected = idx === activeStepIndex;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveStepIndex(idx)}
                  aria-pressed={isSelected}
                  className={`relative text-left p-6 rounded-2xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                    isSelected
                      ? "bg-slate-800 border-sky-400"
                      : "bg-slate-800/60 border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-mentoring-step"
                      className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-sky-400/20 text-sky-300 text-[11px] font-bold"
                    >
                      Aktif
                    </motion.span>
                  )}
                  <span className="text-sky-400 font-bold text-xl block mb-2">{item.step}</span>
                  <h3 className="font-bold text-white text-base mb-2">{item.title}</h3>
                  <p className="text-[13px] text-slate-300 leading-relaxed text-justify">
                    {item.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-6 bg-slate-800/90 border border-slate-700 rounded-2xl p-6 sm:p-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.step}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ type: "spring", visualDuration: 0.18, bounce: 0.1 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">
                    Detail Tahap {activeStep.step}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1">{activeStep.title}</h4>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed max-w-3xl text-justify">
                    {activeStep.detail}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <span className="px-4 py-2 bg-slate-700 rounded-xl text-xs font-semibold text-sky-300 border border-slate-600">
                    Online Mentoring
                  </span>
                  <span className="px-4 py-2 bg-slate-700 rounded-xl text-xs font-semibold text-white border border-slate-600">
                    Tatap Muka (Offline)
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
