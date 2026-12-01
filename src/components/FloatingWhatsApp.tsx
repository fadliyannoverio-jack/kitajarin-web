"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WHATSAPP_NUMBER } from "@/data/bimbing";
import { CloseIcon, ExternalLinkIcon, WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const studyUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo tim BIMBING, saya ingin tanya tentang program BIMBING STUDY."
  )}`;
  const careerUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo tim BIMBING, saya ingin tanya tentang program BIMBING CAREER."
  )}`;
  const generalUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Halo tim BIMBING, saya ingin konsultasi pendaftaran dan jadwal."
  )}`;

  return (
    <div
      ref={containerRef}
      id="wa-widget"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="wa-popover"
            role="dialog"
            aria-labelledby="wa-popover-title"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", visualDuration: 0.22, bounce: 0.2 }}
            style={{ transformOrigin: "bottom right" }}
            className="w-[min(calc(100vw-2.5rem),20rem)] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl p-5"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p
                  id="wa-popover-title"
                  className="text-sm font-extrabold text-slate-900 dark:text-white"
                >
                  Hubungi Tim BIMBING
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 text-justify">
                  Pilih topik untuk langsung terhubung ke WhatsApp.
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setOpen(false)}
                aria-label="Tutup menu WhatsApp"
                className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
              >
                <CloseIcon className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="space-y-2">
              <motion.a
                href={studyUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:border-sky-300 text-xs font-bold text-slate-800 dark:text-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
              >
                <span>Tanya BIMBING STUDY</span>
                <ExternalLinkIcon className="w-3.5 h-3.5 text-bimbing-skyDark dark:text-sky-400" />
              </motion.a>

              <motion.a
                href={careerUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 hover:border-blue-300 text-xs font-bold text-slate-800 dark:text-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
              >
                <span>Tanya BIMBING CAREER</span>
                <ExternalLinkIcon className="w-3.5 h-3.5 text-bimbing-blue dark:text-sky-400" />
              </motion.a>

              <motion.a
                href={generalUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat via WhatsApp</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        id="wa-toggle-btn"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="wa-popover"
        aria-label={open ? "Tutup kontak WhatsApp BIMBING" : "Buka kontak WhatsApp BIMBING"}
        className="min-h-[48px] px-4 sm:px-5 py-3 rounded-full bg-green-700 hover:bg-green-800 text-white font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="hidden sm:inline">Konsultasi WhatsApp</span>
      </motion.button>
    </div>
  );
}
