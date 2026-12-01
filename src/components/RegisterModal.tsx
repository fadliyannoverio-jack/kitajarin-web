"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WHATSAPP_NUMBER, type ProgramName } from "@/data/bimbing";
import { CheckIcon, CloseIcon, WhatsAppIcon } from "./Icons";

interface RegisterModalProps {
  isOpen: boolean;
  initialProgram: ProgramName;
  onClose: () => void;
}

export function RegisterModal({ isOpen, initialProgram, onClose }: RegisterModalProps) {
  const [program, setProgram] = useState<ProgramName>(initialProgram);
  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [instansi, setInstansi] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setProgram(initialProgram);
    setSubmitted(false);
  }, [initialProgram, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waMessage = `Halo tim BIMBING, saya ${nama.trim()} (${instansi.trim()}) ingin mendaftar program ${program}.`;
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="register-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-program-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/65 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", visualDuration: 0.24, bounce: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-md w-full p-7 sm:p-8 shadow-2xl relative"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={onClose}
              aria-label="Tutup formulir pendaftaran"
              className="absolute top-4 right-4 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              <CloseIcon className="w-5 h-5" />
            </motion.button>

            <span className="text-xs font-bold text-bimbing-blue dark:text-sky-400 uppercase tracking-wider">
              Formulir Pendaftaran
            </span>
            <h2
              className="text-xl font-extrabold text-slate-900 dark:text-white mt-1 mb-2"
              id="modal-program-title"
            >
              Daftar {program}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 text-justify">
              Isi data singkat berikut agar tim BIMBING dapat menghubungimu untuk informasi jadwal,
              biaya, dan langkah pendaftaran selanjutnya.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="form-program"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Pilihan Program
                  </label>
                  <select
                    id="form-program"
                    value={program}
                    onChange={(e) => setProgram(e.target.value as ProgramName)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:outline-none focus:border-bimbing-blue focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900"
                  >
                    <option value="BIMBING STUDY">
                      BIMBING STUDY (Siswa SMA/SMK &amp; Gap Year)
                    </option>
                    <option value="BIMBING CAREER">
                      BIMBING CAREER (Mahasiswa Akhir &amp; Lulusan Baru)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="form-nama"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="form-nama"
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Nama lengkap Anda"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-bimbing-blue focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-wa"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Nomor WhatsApp Aktif
                  </label>
                  <input
                    id="form-wa"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-bimbing-blue focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="form-instansi"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1"
                  >
                    Asal Sekolah / Universitas
                  </label>
                  <input
                    id="form-instansi"
                    type="text"
                    required
                    value={instansi}
                    onChange={(e) => setInstansi(e.target.value)}
                    placeholder="Nama sekolah atau universitas"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-bimbing-blue focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full py-3 bg-bimbing-blue hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                >
                  Kirim Pendaftaran
                </motion.button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-4 space-y-3"
                role="status"
                aria-live="polite"
              >
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 flex items-center justify-center mx-auto">
                  <CheckIcon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Data Pendaftaran Diterima
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                  Terima kasih, {nama.trim()}. Pilihan program {program} sudah tercatat. Silakan
                  konfirmasi via WhatsApp untuk info jadwal dan proses selanjutnya.
                </p>
                <div className="pt-2 flex flex-col gap-2">
                  <motion.a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 bg-green-700 hover:bg-green-800 text-white font-bold rounded-xl text-xs inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Lanjutkan via WhatsApp</span>
                  </motion.a>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={onClose}
                    className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold rounded-xl text-xs"
                  >
                    Tutup
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
