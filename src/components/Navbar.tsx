"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import type { ProgramName } from "@/data/bimbing";
import { ArrowRightIcon, ChevronDownIcon, CloseIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";
import { useTheme } from "./ThemeProvider";

interface NavbarProps {
  onOpenRegister: (program: ProgramName) => void;
}

type DropdownId = "tentang" | "media" | "daftar" | null;
type MobileSectionId = "tentang" | "media" | null;

const TENTANG_ITEMS = [
  { href: "#profil", label: "Profil BIMBING", desc: "Latar belakang & prinsip" },
  { href: "#visi-misi", label: "Visi & Misi", desc: "Arah & komitmen pendampingan" },
  { href: "#study", label: "BIMBING STUDY", desc: "Persiapan perguruan tinggi" },
  { href: "#career", label: "BIMBING CAREER", desc: "Persiapan dunia kerja" },
  { href: "#metode", label: "Metode Pendampingan", desc: "Alur 5 tahap mentoring" },
] as const;

const MEDIA_ITEMS = [
  { href: "#video", label: "Video & Press Conference", desc: "Profil, VNR, Presscon & Highlight" },
  { href: "#pengumuman", label: "Pengumuman", desc: "Info batch pendaftaran" },
  { href: "#siaran-pers", label: "Siaran Pers", desc: "Rilis resmi media" },
  { href: "#galeri", label: "Galeri Kegiatan", desc: "Dokumentasi pendampingan" },
  { href: "#berita", label: "Artikel Edukasi", desc: "Tips & wawasan persiapan" },
] as const;

export function Navbar({ onOpenRegister }: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownId>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MobileSectionId>("tentang");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const toggleDropdown = (id: Exclude<DropdownId, null>) => {
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-950/90 backdrop-blur-md border-b transition-colors duration-200 ${
        scrolled
          ? "border-slate-200 dark:border-slate-800 shadow-sm"
          : "border-slate-200/80 dark:border-slate-800/80"
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-bimbing-sky via-bimbing-blue to-bimbing-yellow pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a
            href="#home"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="h-14 sm:h-16 overflow-hidden flex items-center rounded-xl dark:bg-white dark:px-2.5 dark:my-2 dark:h-12 sm:dark:h-14 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bimbing-blue"
            aria-label="Beranda BIMBING"
          >
            <img
              src="/images/logo.png"
              alt="Logo BIMBING"
              width={216}
              height={96}
              className="h-20 sm:h-24 w-auto object-contain scale-125"
            />
          </motion.a>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center space-x-5 text-sm font-semibold text-slate-700 dark:text-slate-200"
            aria-label="Navigasi utama"
          >
            <motion.a
              href="#home"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="py-2 px-2 hover:text-bimbing-blue dark:hover:text-sky-400 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              Home
            </motion.a>

            {/* Dropdown: Tentang BIMBING */}
            <div className="relative">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleDropdown("tentang")}
                aria-expanded={openDropdown === "tentang"}
                aria-controls="menu-tentang"
                className={`flex items-center gap-1.5 py-2 px-3 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue ${
                  openDropdown === "tentang"
                    ? "bg-sky-50 dark:bg-slate-800 text-bimbing-blue dark:text-sky-400"
                    : "hover:text-bimbing-blue dark:hover:text-sky-400 hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                <span>Tentang BIMBING</span>
                <ChevronDownIcon
                  className={`w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${
                    openDropdown === "tentang" ? "rotate-180 text-bimbing-blue dark:text-sky-400" : ""
                  }`}
                />
              </motion.button>
              <AnimatePresence>
                {openDropdown === "tentang" && (
                  <motion.div
                    id="menu-tentang"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ type: "spring", visualDuration: 0.18, bounce: 0.2 }}
                    className="absolute left-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-2"
                  >
                    <div className="px-3 py-1.5 mb-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-bimbing-blue dark:text-sky-400">
                        Tentang BIMBING
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      {TENTANG_ITEMS.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-slate-800 dark:text-slate-100 hover:bg-sky-50/90 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                        >
                          <div>
                            <span className="block text-sm font-bold group-hover:text-bimbing-blue dark:group-hover:text-sky-400 transition-colors">
                              {item.label}
                            </span>
                            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              {item.desc}
                            </span>
                          </div>
                          <ArrowRightIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-bimbing-blue dark:group-hover:text-sky-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.a
              href="#mentors"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="py-2 px-2 hover:text-bimbing-blue dark:hover:text-sky-400 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              Experts &amp; Leaders
            </motion.a>

            {/* Dropdown: Pusat Media */}
            <div className="relative">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleDropdown("media")}
                aria-expanded={openDropdown === "media"}
                aria-controls="menu-media"
                className={`flex items-center gap-1.5 py-2 px-3 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue ${
                  openDropdown === "media"
                    ? "bg-sky-50 dark:bg-slate-800 text-bimbing-blue dark:text-sky-400"
                    : "hover:text-bimbing-blue dark:hover:text-sky-400 hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                <span>Pusat Media</span>
                <ChevronDownIcon
                  className={`w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${
                    openDropdown === "media" ? "rotate-180 text-bimbing-blue dark:text-sky-400" : ""
                  }`}
                />
              </motion.button>
              <AnimatePresence>
                {openDropdown === "media" && (
                  <motion.div
                    id="menu-media"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ type: "spring", visualDuration: 0.18, bounce: 0.2 }}
                    className="absolute left-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-2"
                  >
                    <div className="px-3 py-1.5 mb-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-bimbing-blue dark:text-sky-400">
                        Pusat Media Resmi
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      {MEDIA_ITEMS.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenDropdown(null)}
                          className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-slate-800 dark:text-slate-100 hover:bg-sky-50/90 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
                        >
                          <div>
                            <span className="block text-sm font-bold group-hover:text-bimbing-blue dark:group-hover:text-sky-400 transition-colors">
                              {item.label}
                            </span>
                            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              {item.desc}
                            </span>
                          </div>
                          <ArrowRightIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-bimbing-blue dark:group-hover:text-sky-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.a
              href="#faq"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className="py-2 px-2 hover:text-bimbing-blue dark:hover:text-sky-400 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              FAQ
            </motion.a>

            {/* Dark Mode Toggle Button */}
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              title={isDark ? "Mode Terang" : "Mode Gelap"}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </motion.button>

            {/* Dropdown: Daftar Sekarang */}
            <div className="relative">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleDropdown("daftar")}
                aria-expanded={openDropdown === "daftar"}
                aria-controls="menu-daftar"
                className="bg-bimbing-blue hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-full shadow-sm flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
              >
                <span>Daftar Sekarang</span>
                <ChevronDownIcon
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openDropdown === "daftar" ? "rotate-180" : ""
                  }`}
                />
              </motion.button>
              <AnimatePresence>
                {openDropdown === "daftar" && (
                  <motion.div
                    id="menu-daftar"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ type: "spring", visualDuration: 0.18, bounce: 0.2 }}
                    className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-2"
                  >
                    <div className="px-3 py-1.5 mb-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Pilih Program Pendaftaran
                      </span>
                    </div>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setOpenDropdown(null);
                        onOpenRegister("BIMBING STUDY");
                      }}
                      className="group w-full flex items-center justify-between gap-3 text-left px-3 py-3 rounded-xl hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 transition-colors"
                    >
                      <div>
                        <span className="font-bold text-[11px] block text-bimbing-skyDark dark:text-sky-400">
                          Siswa SMA/SMK &amp; Gap Year
                        </span>
                        <span className="text-sm font-extrabold group-hover:text-bimbing-blue dark:group-hover:text-sky-400">
                          BIMBING STUDY
                        </span>
                      </div>
                      <ArrowRightIcon className="w-4 h-4 text-bimbing-skyDark dark:text-sky-400 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                    </motion.button>
                    <div className="border-t border-slate-100 dark:border-slate-800 my-1" />
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setOpenDropdown(null);
                        onOpenRegister("BIMBING CAREER");
                      }}
                      className="group w-full flex items-center justify-between gap-3 text-left px-3 py-3 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 transition-colors"
                    >
                      <div>
                        <span className="font-bold text-[11px] block text-bimbing-blue dark:text-sky-400">
                          Mahasiswa Akhir &amp; Lulusan Baru
                        </span>
                        <span className="text-sm font-extrabold group-hover:text-bimbing-blue dark:group-hover:text-sky-400">
                          BIMBING CAREER
                        </span>
                      </div>
                      <ArrowRightIcon className="w-4 h-4 text-bimbing-blue dark:text-sky-400 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Controls: Theme Toggle + Hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-bimbing-blue dark:hover:text-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bimbing-blue"
            >
              {mobileOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with Styled Collapsible Dropdown Lists */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", visualDuration: 0.24, bounce: 0.1 }}
            style={{ overflow: "hidden" }}
            className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800"
          >
            <div className="px-5 py-4 space-y-2.5">
              <a
                href="#home"
                className="block font-semibold text-slate-700 dark:text-slate-200 px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900"
                onClick={() => setMobileOpen(false)}
              >
                Home
              </a>

              {/* Mobile Collapsible: Tentang BIMBING */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection((prev) => (prev === "tentang" ? null : "tentang"))
                  }
                  aria-expanded={mobileSection === "tentang"}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 text-sm font-bold text-slate-800 dark:text-slate-100"
                >
                  <span>Tentang BIMBING</span>
                  <ChevronDownIcon
                    className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                      mobileSection === "tentang" ? "rotate-180 text-bimbing-blue dark:text-sky-400" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileSection === "tentang" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: "hidden" }}
                      className="p-1.5 space-y-1 bg-white dark:bg-slate-950"
                    >
                      {TENTANG_ITEMS.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-900 hover:text-bimbing-blue dark:hover:text-sky-400"
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#mentors"
                className="block font-semibold text-slate-700 dark:text-slate-200 px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900"
                onClick={() => setMobileOpen(false)}
              >
                Experts &amp; Leaders
              </a>

              {/* Mobile Collapsible: Pusat Media */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileSection((prev) => (prev === "media" ? null : "media"))}
                  aria-expanded={mobileSection === "media"}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 text-sm font-bold text-slate-800 dark:text-slate-100"
                >
                  <span>Pusat Media</span>
                  <ChevronDownIcon
                    className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                      mobileSection === "media" ? "rotate-180 text-bimbing-blue dark:text-sky-400" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileSection === "media" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: "hidden" }}
                      className="p-1.5 space-y-1 bg-white dark:bg-slate-950"
                    >
                      {MEDIA_ITEMS.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-sky-50 dark:hover:bg-slate-900 hover:text-bimbing-blue dark:hover:text-sky-400"
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#faq"
                className="block font-semibold text-slate-700 dark:text-slate-200 px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900"
                onClick={() => setMobileOpen(false)}
              >
                FAQ
              </a>

              <div className="pt-2 pb-1">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenRegister("BIMBING STUDY");
                  }}
                  className="w-full text-center bg-bimbing-blue hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-sm"
                >
                  Daftar Program
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
