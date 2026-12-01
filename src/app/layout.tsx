import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BIMBING - Platform Pendampingan Pendidikan & Karier",
  description:
    "Platform pendampingan pendidikan dan pengembangan karier untuk pelajar dan lulusan baru melalui pendekatan personal mentoring secara online dan tatap muka.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="bg-slate-50 text-slate-800 antialiased selection:bg-bimbing-blue selection:text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
