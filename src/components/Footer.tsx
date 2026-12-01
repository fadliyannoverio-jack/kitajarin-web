"use client";

import React from "react";
import { motion } from "motion/react";
import { INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from "@/data/bimbing";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-slate-900 dark:bg-slate-950 text-slate-300 pt-16 pb-24 sm:pb-16 border-t border-slate-800 transition-colors duration-200"
    >
      <div className="max-w-[1720px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            {/* White container preserves full-color BIMBING logo without white-box invert bug */}
            <a
              href="#home"
              aria-label="Kembali ke atas"
              className="inline-flex items-center overflow-hidden bg-white px-4 py-2 rounded-2xl shadow-sm mb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <img
                src="/images/logo.png"
                alt="Logo BIMBING"
                width={200}
                height={72}
                className="h-14 sm:h-16 w-auto object-contain scale-125"
              />
            </a>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed mb-5 text-justify">
              Platform pendampingan personal untuk persiapan masuk perguruan tinggi dan kesiapan
              memasuki dunia kerja. Jangan Bimbang, Kita Bimbing.
            </p>
            <div className="flex gap-3 text-white">
              <motion.a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram resmi BIMBING"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-bimbing-blue transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <InstagramIcon className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="mailto:halo.bimbing@gmail.com"
                aria-label="Email resmi BIMBING"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-bimbing-blue transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MailIcon className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp resmi BIMBING"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Navigasi Utama
            </h3>
            <ul className="space-y-2.5 text-xs">
              {[
                { href: "#profil", label: "Tentang BIMBING" },
                { href: "#study", label: "BIMBING STUDY" },
                { href: "#career", label: "BIMBING CAREER" },
                { href: "#mentors", label: "Experts & Leaders" },
                { href: "#pusat-media", label: "Pusat Media" },
                { href: "#faq", label: "FAQ BIMBING" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Media Relations &amp; Kontak
            </h3>
            <div className="text-xs space-y-2 text-slate-300">
              <p>
                <strong>Narahubung:</strong> Divisi Humas BIMBING
              </p>
              <p>
                <strong>Email:</strong> halo.bimbing@gmail.com
              </p>
              <p>
                <strong>WhatsApp:</strong>{" "}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-2"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </p>
              <p>
                <strong>Instagram:</strong>{" "}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-2"
                >
                  @bimbing.my
                </a>
              </p>
              <p>
                <strong>Website:</strong> bimbing.my.id
              </p>
              <p>
                <strong>Kampus Mitra:</strong> Universitas Pembangunan Jaya
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-300 gap-2">
          <p>&copy; 2026 BIMBING (PT Bimbing Edukasi Nusantara). All rights reserved.</p>
          <p>Tugas Besar: Media Releases &amp; Centres (Dosen Pengampu: Bu Reni Dyanasari)</p>
        </div>
      </div>
    </footer>
  );
}
