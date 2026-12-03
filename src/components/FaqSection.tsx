"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory, type ProgramName } from "@/data/bimbing";
import { ChevronDownIcon } from "./Icons";
import { ScrollReveal } from "./ScrollReveal";

interface FaqSectionProps {
  onOpenRegister: (program: ProgramName) => void;
}

export function FaqSection({ onOpenRegister }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");
  const [openNumbers, setOpenNumbers] = useState<string[]>(["01"]);

  const visibleFaqs =
    activeCategory === "all"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const handleSelectCategory = (cat: FaqCategory) => {
    setActiveCategory(cat);
    const firstMatch =
      cat === "all" ? FAQ_ITEMS[0] : FAQ_ITEMS.find((item) => item.category === cat);
    if (firstMatch && !openNumbers.includes(firstMatch.number)) {
      setOpenNumbers((prev) => [...prev, firstMatch.number]);
    }
  };

  const toggleFaq = (num: string) => {
    setOpenNumbers((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  return (
    <section
      id="faq"
      className="py-24 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Intro Column */}
          <ScrollReveal className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="text-bimbing-blue dark:text-sky-400 font-bold text-sm tracking-wider uppercase">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2 leading-tight">
              Pertanyaan Seputar BIMBING
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-4 leading-relaxed text-justify">
              Temukan jawaban lengkap mengenai program, metode personal mentoring, pelaksanaan
              online dan tatap muka, serta alur pendaftaran di BIMBING.
            </p>

            <div className="mt-8 p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                Butuh informasi lebih lanjut?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4 text-justify">
                Kunjungi kanal resmi{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  bimbing.my.id
                </span>{" "}
                atau hubungi tim kami untuk konsultasi program yang paling sesuai.
              </p>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenRegister("BIMBING STUDY")}
                  className="w-full px-4 py-2.5 bg-bimbing-blue hover:bg-blue-700 text-white text-xs font-bold rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                >
                  Daftar Program Sekarang
                </motion.button>
                <motion.a
                  href="#contact"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="w-full text-center px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                >
                  Hubungi Kontak Resmi
                </motion.a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter kategori FAQ">
              {FAQ_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleSelectCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`relative px-4 py-2.5 rounded-full text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue ${
                      isActive
                        ? "text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="faq-active-tab"
                        transition={{ type: "spring", visualDuration: 0.25, bounce: 0.2 }}
                        className="absolute inset-0 rounded-full bg-bimbing-blue -z-0"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </motion.button>
                );
              })}
            </div>

            <div className="space-y-3" id="faq-list">
              <AnimatePresence initial={false}>
                {visibleFaqs.map((item) => {
                  const isOpen = openNumbers.includes(item.number);
                  return (
                    <motion.div
                      key={item.number}
                      layout
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ type: "spring", visualDuration: 0.22, bounce: 0.1 }}
                      className={`rounded-2xl border transition-all ${
                        isOpen
                          ? "border-bimbing-blue/40 dark:border-sky-500/40 bg-slate-50/70 dark:bg-slate-800/80 shadow-sm"
                          : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.99 }}
                        onClick={() => toggleFaq(item.number)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${item.number}`}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                      >
                        <span className="flex items-start gap-3.5">
                          <span className="text-xs font-extrabold text-bimbing-blue dark:text-sky-300 bg-blue-100 dark:bg-blue-950 px-2.5 py-1 rounded-lg shrink-0 mt-0.5">
                            {item.number}
                          </span>
                          <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-snug">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDownIcon
                          className={`w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform duration-200 shrink-0 ${
                            isOpen ? "rotate-180 text-bimbing-blue dark:text-sky-400" : ""
                          }`}
                        />
                      </motion.button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-answer-${item.number}`}
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ type: "spring", visualDuration: 0.24, bounce: 0.05 }}
                            style={{ overflow: "hidden" }}
                          >
                            <p className="px-5 pb-5 pl-14 text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                              {item.hasLink ? (
                                <>
                                  Informasi mengenai program, layanan pendampingan, serta kegiatan
                                  BIMBING dapat diperoleh melalui website resmi{" "}
                                  <a
                                    href="https://bimbing.my.id"
                                    className="font-semibold text-bimbing-blue dark:text-sky-400 hover:underline"
                                  >
                                    bimbing.my.id
                                  </a>
                                  . Calon peserta dapat mengunjungi website tersebut untuk memahami
                                  program yang tersedia dan menentukan layanan yang sesuai dengan
                                  kebutuhan mereka. Apabila terdapat pertanyaan lebih lanjut, calon
                                  peserta dapat menghubungi kontak resmi BIMBING yang tercantum
                                  pada website.
                                </>
                              ) : (
                                item.answer
                              )}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
