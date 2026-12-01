export type ProgramName = "BIMBING STUDY" | "BIMBING CAREER";
export type FaqCategory = "all" | "umum" | "program" | "pendaftaran";

// TODO: Ganti WHATSAPP_NUMBER dengan nomor WhatsApp resmi BIMBING jika 6281234567890 masih placeholder
export const WHATSAPP_NUMBER = "6281234567890";

export const VIDEOS = [
  {
    id: "Gv8qd40uoTY",
    embedUrl: "https://www.youtube.com/embed/Gv8qd40uoTY?rel=0",
    title: "Video Pengenalan BIMBING",
    description: "Gambaran pendampingan dan dua program utama BIMBING.",
  },
  {
    id: "yW6aWd_W6iI",
    embedUrl: "https://www.youtube.com/embed/yW6aWd_W6iI?rel=0",
    title: "Video Pengenalan Website BIMBING",
    description: "Panduan mengenal fitur dan informasi di website bimbing.my.id.",
  },
] as const;

export const PRINCIPLES = [
  {
    number: "1",
    title: "Personalized",
    description:
      "Menyesuaikan arahan, materi, dan ritme belajar dengan kemampuan serta target tiap peserta.",
    badgeClass: "bg-blue-100 text-bimbing-blue",
  },
  {
    number: "2",
    title: "Accessible",
    description:
      "Menyediakan pendampingan secara online maupun pertemuan langsung sesuai layanan yang tersedia.",
    badgeClass: "bg-sky-100 text-bimbing-skyDark",
  },
  {
    number: "3",
    title: "Growth-Oriented",
    description:
      "Membantu peserta mengenali kekurangan, berlatih, dan mengukur perkembangan secara bertahap.",
    badgeClass: "bg-amber-100 text-amber-800",
  },
  {
    number: "4",
    title: "Collaborative",
    description:
      "Membangun ruang diskusi terbuka yang jujur dan terstruktur antara mentor dan peserta.",
    badgeClass: "bg-indigo-100 text-indigo-700",
  },
] as const;

export const PROGRAMS: Array<{
  id: string;
  code: string;
  name: ProgramName;
  subtitle: string;
  description: string;
  bullets: string[];
  accent: "sky" | "blue";
}> = [
  {
    id: "study",
    code: "PROGRAM 01",
    name: "BIMBING STUDY",
    subtitle: "Persiapan Masuk Perguruan Tinggi",
    description:
      "Pendampingan bagi siswa SMA/SMK dan lulusan gap year yang mempersiapkan diri melanjutkan pendidikan ke perguruan tinggi, khususnya Perguruan Tinggi Negeri (PTN).",
    bullets: [
      "Pemetaan kemampuan akademik & strategi belajar personal",
      "Pengembangan kemampuan akademik, latihan soal & simulasi seleksi universitas/PTN",
      "Konsultasi pemilihan jurusan & perguruan tinggi sesuai minat dan kemampuan",
      "Evaluasi berkala kesiapan menghadapi seleksi",
    ],
    accent: "sky",
  },
  {
    id: "career",
    code: "PROGRAM 02",
    name: "BIMBING CAREER",
    subtitle: "Persiapan Masuk Dunia Profesional",
    description:
      "Pendampingan bagi mahasiswa tingkat akhir dan lulusan baru (fresh graduate) yang ingin meningkatkan keterampilan, kepercayaan diri, dan kesiapan memasuki dunia kerja.",
    bullets: [
      "Pemetaan potensi, keterampilan & perencanaan karier",
      "Persiapan CV ATS-friendly & pengembangan portofolio",
      "Optimalisasi LinkedIn & strategi personal branding",
      "Simulasi wawancara (mock interview), asesmen & pengenalan proses rekrutmen",
    ],
    accent: "blue",
  },
];

export const MENTORING_STEPS = [
  {
    step: "01",
    title: "Pemetaan Awal",
    summary: "Mengidentifikasi kemampuan, kekurangan, kebutuhan, dan tujuan spesifik peserta.",
    detail:
      "Mentor memetakan kondisi awal peserta, baik kemampuan akademik maupun kesiapan keterampilan karier, agar arah pendampingan sesuai kebutuhan pribadi.",
  },
  {
    step: "02",
    title: "Rencana Belajar Personal",
    summary: "Menyusun langkah dan jadwal pendampingan yang sesuai dengan target peserta.",
    detail:
      "Peserta mendapatkan rencana pengembangan bertahap yang realistis, menyesuaikan target jurusan, kampus, atau bidang kerja yang dituju.",
  },
  {
    step: "03",
    title: "Bimbingan & Diskusi",
    summary: "Melaksanakan konsultasi, penyampaian materi, dan diskusi langsung bersama mentor.",
    detail:
      "Sesi interaktif secara online maupun tatap muka untuk membahas materi inti, strategi belajar atau karier, dan kendala yang ditemui peserta.",
  },
  {
    step: "04",
    title: "Latihan & Evaluasi",
    summary: "Menerapkan materi lewat latihan soal, simulasi wawancara atau seleksi, serta masukan mentor.",
    detail:
      "Peserta mempraktikkan pemahaman melalui latihan terarah, bedah CV/portofolio, dan simulasi ujian atau wawancara dengan umpan balik langsung.",
  },
  {
    step: "05",
    title: "Cek Kesiapan Akhir",
    summary: "Meninjau perkembangan bertahap sebelum peserta menghadapi seleksi masuk kampus atau rekrutmen.",
    detail:
      "Evaluasi akhir untuk memastikan peserta memahami kekuatan dirinya, siap secara teknis maupun mental, dan yakin melangkah ke tahap seleksi.",
  },
] as const;

export const MENTORS = [
  {
    name: "Fiona Alya, S.Psi.",
    role: "Lead Mentor BIMBING STUDY",
    bio: "Mendampingi strategi seleksi masuk perguruan tinggi, psikologi pendidikan, dan konsultasi pemilihan jurusan.",
    tag: "Persiapan PTN & Jurusan",
    image: "images/fiona.jpg",
    fallback:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80",
    borderClass: "border-bimbing-skyDark",
    roleClass: "text-bimbing-blue",
    tagClass: "bg-sky-100 text-bimbing-skyDark",
  },
  {
    name: "Adrian Ghezta, M.M.",
    role: "Senior Career Consultant",
    bio: "Praktisi HR yang mendampingi review CV ATS, pengenalan proses rekrutmen, dan simulasi wawancara kerja.",
    tag: "Karier & Mock Interview",
    image: "images/adrian.jpg",
    fallback:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&auto=format&fit=crop&q=80",
    borderClass: "border-bimbing-blue",
    roleClass: "text-bimbing-skyDark",
    tagClass: "bg-blue-100 text-bimbing-blue",
  },
  {
    name: "Nadia Putri, S.I.Kom.",
    role: "Personal Branding Specialist",
    bio: "Berfokus pada penyusunan profil LinkedIn, portofolio, serta komunikasi profesional bagi lulusan baru.",
    tag: "LinkedIn & Personal Branding",
    image: "images/nadia.jpg",
    fallback:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&auto=format&fit=crop&q=80",
    borderClass: "border-amber-500",
    roleClass: "text-amber-700",
    tagClass: "bg-amber-100 text-amber-900",
  },
] as const;

export const GALLERY_ITEMS = [
  {
    title: "Pendampingan Tatap Muka",
    alt: "Sesi pendampingan tatap muka",
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&auto=format&fit=crop&q=80",
  },
  {
    title: "Workshop CV & Karier",
    alt: "Workshop CV dan persiapan karier",
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&auto=format&fit=crop&q=80",
  },
  {
    title: "Sesi Belajar Online",
    alt: "Kelas pendampingan online",
    src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=500&auto=format&fit=crop&q=80",
  },
  {
    title: "Konsultasi 1-on-1",
    alt: "Konsultasi personal bersama mentor",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=80",
  },
] as const;

export const FAQ_CATEGORIES: Array<{
  id: FaqCategory;
  label: string;
}> = [
  { id: "all", label: "Semua (12)" },
  { id: "umum", label: "Tentang & Metode (6)" },
  { id: "program", label: "Program (4)" },
  { id: "pendaftaran", label: "Pendaftaran & Info (2)" },
];

export const FAQ_ITEMS: Array<{
  number: string;
  category: Exclude<FaqCategory, "all">;
  question: string;
  answer: string;
  hasLink?: boolean;
}> = [
  {
    number: "01",
    category: "umum",
    question: "Apa itu BIMBING?",
    answer:
      "BIMBING merupakan platform pendampingan yang membantu individu dalam mempersiapkan pendidikan dan pengembangan karier. BIMBING hadir untuk memberikan arahan, bimbingan, serta dukungan kepada peserta dalam menentukan tujuan dan mengembangkan potensi diri. Melalui pendekatan personal, BIMBING berupaya membantu setiap individu agar lebih siap menghadapi tantangan akademik maupun dunia profesional.",
  },
  {
    number: "02",
    category: "program",
    question: "Apa saja program yang tersedia di BIMBING?",
    answer:
      "BIMBING memiliki dua program utama, yaitu BIMBING STUDY dan BIMBING CAREER. BIMBING STUDY berfokus pada pendampingan bagi siswa yang ingin mempersiapkan diri memasuki perguruan tinggi. Sementara itu, BIMBING CAREER ditujukan bagi individu yang ingin mempersiapkan diri memasuki dunia kerja melalui pengembangan keterampilan dan perencanaan karier.",
  },
  {
    number: "03",
    category: "umum",
    question: "Apa yang dimaksud dengan personal mentoring di BIMBING?",
    answer:
      "Personal mentoring merupakan metode pendampingan yang dilakukan dengan menyesuaikan kebutuhan dan tujuan setiap peserta. Melalui metode ini, peserta mendapatkan arahan yang lebih personal dalam proses belajar maupun pengembangan diri. Pendampingan tersebut bertujuan membantu peserta memahami kemampuan yang dimiliki, mengidentifikasi kekurangan, serta menentukan langkah yang sesuai untuk mencapai tujuan mereka.",
  },
  {
    number: "04",
    category: "umum",
    question: "Apa manfaat mengikuti program BIMBING?",
    answer:
      "Mengikuti program BIMBING dapat membantu peserta memperoleh arahan yang lebih jelas dalam menentukan tujuan pendidikan maupun karier. Peserta mendapatkan pendampingan untuk mengenali potensi diri, meningkatkan kemampuan, serta mempersiapkan diri menghadapi berbagai tantangan. Dengan adanya proses mentoring, peserta diharapkan dapat menjalani persiapan secara lebih terstruktur dan sesuai dengan kebutuhan masing-masing.",
  },
  {
    number: "05",
    category: "program",
    question: "Siapa saja yang dapat mengikuti program BIMBING?",
    answer:
      "Program BIMBING ditujukan kepada individu yang membutuhkan pendampingan dalam mempersiapkan pendidikan maupun karier. BIMBING STUDY ditujukan bagi siswa yang ingin melanjutkan pendidikan ke perguruan tinggi, sedangkan BIMBING CAREER dapat dimanfaatkan oleh mahasiswa tingkat akhir dan lulusan baru yang ingin mempersiapkan diri memasuki dunia profesional.",
  },
  {
    number: "06",
    category: "umum",
    question: "Bagaimana sistem pembelajaran atau pendampingan di BIMBING?",
    answer:
      "Sistem pendampingan BIMBING dilakukan melalui pendekatan yang menyesuaikan kebutuhan peserta. Prosesnya dapat mencakup konsultasi, penyampaian materi, latihan, evaluasi, serta diskusi bersama mentor. Pendekatan ini memungkinkan peserta tidak hanya memperoleh informasi, tetapi juga memahami penerapannya sehingga dapat meningkatkan kemampuan dan kesiapan mereka secara bertahap.",
  },
  {
    number: "07",
    category: "umum",
    question: "Apakah program BIMBING dapat dilakukan secara online?",
    answer:
      "BIMBING menyediakan pendampingan yang dapat disesuaikan dengan kebutuhan dan metode belajar peserta. Pelaksanaan program dapat memanfaatkan sistem online maupun pertemuan secara langsung sesuai layanan yang tersedia. Hal ini memberikan fleksibilitas bagi peserta untuk mengikuti proses pendampingan tanpa mengabaikan kebutuhan belajar dan pengembangan diri mereka.",
  },
  {
    number: "08",
    category: "program",
    question: "Apa yang dipelajari dalam program BIMBING STUDY?",
    answer:
      "BIMBING STUDY membantu peserta mempersiapkan diri untuk melanjutkan pendidikan ke perguruan tinggi. Pendampingan dapat mencakup strategi belajar, persiapan seleksi masuk universitas, pengembangan kemampuan akademik, serta konsultasi mengenai pilihan jurusan dan perguruan tinggi. Program ini membantu peserta memahami proses persiapan dan menentukan pilihan pendidikan yang sesuai dengan minat serta kemampuan mereka.",
  },
  {
    number: "09",
    category: "program",
    question: "Apa yang dipelajari dalam program BIMBING CAREER?",
    answer:
      "BIMBING CAREER berfokus pada pengembangan kemampuan dan kesiapan peserta dalam menghadapi dunia kerja. Pendampingan dapat mencakup persiapan CV, pengembangan portofolio, personal branding, LinkedIn, simulasi wawancara, serta pengenalan proses rekrutmen. Melalui program ini, peserta diharapkan dapat meningkatkan kepercayaan diri dan memahami kebutuhan dunia profesional.",
  },
  {
    number: "10",
    category: "umum",
    question: "Siapa yang akan mendampingi peserta selama program berlangsung?",
    answer:
      "Peserta akan memperoleh pendampingan dari mentor yang berperan memberikan arahan, masukan, serta evaluasi selama proses pengembangan. Mentor membantu peserta memahami materi, mengidentifikasi hal yang perlu ditingkatkan, dan memberikan saran berdasarkan kebutuhan pendampingan. Dengan adanya mentor, peserta memiliki ruang untuk berdiskusi dan memperoleh panduan selama mengikuti program BIMBING.",
  },
  {
    number: "11",
    category: "pendaftaran",
    question: "Bagaimana cara mendaftar program BIMBING?",
    answer:
      "Calon peserta dapat melakukan pendaftaran melalui website resmi BIMBING dengan memilih program yang sesuai dengan kebutuhan mereka. Setelah mengisi informasi pendaftaran, calon peserta dapat mengikuti proses selanjutnya sesuai arahan tim BIMBING. Informasi mengenai program, jadwal, biaya, dan ketentuan pendaftaran dapat diperoleh melalui kanal resmi BIMBING agar calon peserta mendapatkan informasi yang sesuai.",
  },
  {
    number: "12",
    category: "pendaftaran",
    question: "Di mana calon peserta dapat memperoleh informasi lebih lanjut mengenai BIMBING?",
    answer:
      "Informasi mengenai program, layanan pendampingan, serta kegiatan BIMBING dapat diperoleh melalui website resmi bimbing.my.id. Calon peserta dapat mengunjungi website tersebut untuk memahami program yang tersedia dan menentukan layanan yang sesuai dengan kebutuhan mereka. Apabila terdapat pertanyaan lebih lanjut, calon peserta dapat menghubungi kontak resmi BIMBING yang tercantum pada website.",
    hasLink: true,
  },
];
