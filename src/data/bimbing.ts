export type ProgramName = "BIMBING STUDY" | "BIMBING CAREER";
export type FaqCategory = "all" | "umum" | "program" | "pendaftaran";
export type ExpertCategoryFilter = "all" | "career" | "study" | "psychology";

export const WHATSAPP_NUMBER = "6281319674736";
export const WHATSAPP_DISPLAY = "0813-1967-4736";
export const INSTAGRAM_URL =
  "https://www.instagram.com/bimbing.my?dmpr=ZndhM2R0am1hbWps";

export interface VideoItem {
  id: string;
  embedUrl: string;
  watchUrl: string;
  badge: string;
  title: string;
  description: string;
}

export interface VerticalVideoItem {
  id: string;
  badge: string;
  meta: string;
  title: string;
  description: string;
  highlights: readonly string[];
  embedUrl: string;
  watchUrl: string;
}

export const VIDEOS: readonly VideoItem[] = [
  {
    id: "Gv8qd40uoTY",
    embedUrl: "https://www.youtube.com/embed/Gv8qd40uoTY?rel=0",
    watchUrl: "https://youtu.be/Gv8qd40uoTY",
    badge: "Profil Layanan",
    title: "Get to Know BIMBING",
    description: "Mengenal layanan pendampingan dan dua program utama BIMBING.",
  },
  {
    id: "RkUH09d16fA",
    embedUrl: "https://www.youtube.com/embed/RkUH09d16fA?rel=0",
    watchUrl: "https://youtu.be/RkUH09d16fA",
    badge: "Video News Release",
    title: "Video News Release (VNR)",
    description: "Rilis berita video resmi pengenalan platform dan website bimbing.my.id.",
  },
  {
    id: "E4QpGJNmI60",
    embedUrl: "https://www.youtube.com/embed/E4QpGJNmI60?rel=0",
    watchUrl: "https://youtu.be/E4QpGJNmI60",
    badge: "Press Conference",
    title: "Video Press Conference BIMBING",
    description:
      "Rekaman lengkap presentasi Press Conference Product Launch BIMBING STUDY & BIMBING CAREER di Universitas Pembangunan Jaya.",
  },
  {
    id: "l-IdW7b7Mnc",
    embedUrl: "https://www.youtube.com/embed/l-IdW7b7Mnc?rel=0",
    watchUrl: "https://youtu.be/l-IdW7b7Mnc",
    badge: "News Release Presscon",
    title: "Video News Release — Press Conference BIMBING",
    description:
      "Liputan Video News Release resmi kegiatan Press Conference Product Launch BIMBING yang memuat gambaran acara, nilai berita peluncuran, serta kutipan narasumber.",
  },
];

export const VERTICAL_VIDEOS: readonly VerticalVideoItem[] = [
  {
    id: "x4ryTLwHy0c",
    badge: "Highlight Press Conference",
    meta: "YouTube Shorts • Dokumentasi Acara",
    title: "Video highlight Event Press Conference",
    description:
      "Cuplikan momen utama kegiatan Press Conference Product Launch BIMBING yang menampilkan suasana acara, kehadiran peserta serta tamu undangan, hingga sesi pemaparan program pendampingan pendidikan dan karier.",
    highlights: [
      "Rangkaian acara Press Conference Product Launch BIMBING pada 22 Desember 2026 di Gedung A Lantai 8 UPJ Bintaro.",
      "Momen kebersamaan tim, narasumber, dan tamu undangan selama kegiatan berlangsung.",
      "Sorotan sesi pengenalan platform bimbing.my.id serta program BIMBING STUDY dan BIMBING CAREER.",
    ],
    embedUrl: "https://www.youtube.com/embed/x4ryTLwHy0c?rel=0",
    watchUrl: "https://youtube.com/shorts/x4ryTLwHy0c",
  },
];

export const PRINCIPLES = [
  {
    number: "1",
    title: "Personalized",
    description:
      "Menyesuaikan arahan, materi, dan ritme belajar dengan kemampuan serta target tiap peserta.",
    badgeClass: "bg-blue-100 text-bimbing-blue dark:bg-blue-950 dark:text-sky-300",
  },
  {
    number: "2",
    title: "Accessible",
    description:
      "Menyediakan pendampingan secara online maupun pertemuan langsung sesuai layanan yang tersedia.",
    badgeClass: "bg-sky-100 text-bimbing-skyDark dark:bg-sky-950 dark:text-sky-300",
  },
  {
    number: "3",
    title: "Growth-Oriented",
    description:
      "Membantu peserta mengenali kekurangan, berlatih, dan mengukur perkembangan secara bertahap.",
    badgeClass: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  },
  {
    number: "4",
    title: "Collaborative",
    description:
      "Membangun ruang diskusi terbuka yang jujur dan terstruktur antara mentor dan peserta.",
    badgeClass: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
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
    summary:
      "Menerapkan materi lewat latihan soal, simulasi wawancara atau seleksi, serta masukan mentor.",
    detail:
      "Peserta mempraktikkan pemahaman melalui latihan terarah, bedah CV/portofolio, dan simulasi ujian atau wawancara dengan umpan balik langsung.",
  },
  {
    step: "05",
    title: "Cek Kesiapan Akhir",
    summary:
      "Meninjau perkembangan bertahap sebelum peserta menghadapi seleksi masuk kampus atau rekrutmen.",
    detail:
      "Evaluasi akhir untuk memastikan peserta memahami kekuatan dirinya, siap secara teknis maupun mental, dan yakin melangkah ke tahap seleksi.",
  },
] as const;

export interface LeaderProfile {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin?: string;
}

export const LEADERS_SECTION_HEADER = {
  title: "Meet the Leaders Behind Education & Career Empowerment.",
  subtitle:
    "Mengenal para inovator dan profesional muda yang menghadirkan wawasan, pengalaman, dan terobosan untuk mendukung pengembangan sumber daya manusia Indonesia.",
} as const;

export const FEATURED_LEADERS: LeaderProfile[] = [
  {
    name: "Adamas Belva Syah Devara, M.P.A., M.B.A.",
    role: "Pendiri dan CEO Ruangguru",
    bio: "Adamas Belva Syah Devara, M.P.A., M.B.A. merupakan pengusaha teknologi dan aktivis sosial yang memiliki perhatian khusus pada bidang pendidikan serta pengembangan talenta digital. Setelah menyelesaikan gelar ganda sarjana di bidang Ilmu Komputer dan Bisnis dari Nanyang Technological University (NTU) Singapura pada 2011 dan melanjutkan pendidikan pascasarjana gelar ganda di Universitas Harvard serta Universitas Stanford pada 2016, ia aktif mendorong transformasi akses pembelajaran di Indonesia. Ia mendirikan Ruangguru, sebuah perusahaan teknologi pendidikan terbesar di Asia Tenggara yang berfokus pada pemerataan kualitas pendidikan berbasis teknologi, serta sempat mengemban amanah sebagai Staf Khusus Presiden Bidang Inovasi.",
    image: "/images/experts/adamas-belva.jpg",
    linkedin: "https://id.linkedin.com/in/belvadevara",
  },
  {
    name: "Vina Andhiani Muliana, S.P., M.I.Kom.",
    role: "Profesional BUMN, HR Practitioner & Kreator Konten Edukasi Karier",
    bio: "Beliau merupakan profesional di bidang komunikasi korporasi dan pengembangan sumber daya manusia yang memiliki pengalaman panjang dalam dunia media serta ketenagakerjaan. Sepanjang kariernya, lulusan Universitas Padjadjaran dan London School of Public Relations ini pernah berkiprah sebagai jurnalis bisnis sebelum akhirnya bergabung dan menduduki posisi strategis di lingkungan Badan Usaha Milik Negara (BUMN), termasuk di MIND ID. Selain aktif menjalankan peran profesionalnya di sektor korporasi, beliau juga secara konsisten membagikan edukasi seputar dunia kerja dan pengembangan karier bagi generasi muda melalui platform digital, hingga meraih penghargaan Best of Learning & Education di TikTok Awards Indonesia serta masuk dalam daftar Forbes Indonesia 30 Under 30.",
    image: "/images/experts/vina-muliana.jpg",
    linkedin: "https://id.linkedin.com/in/vinamuliana",
  },
];

export const BIMBING_FOUNDERS: LeaderProfile[] = [
  {
    name: "Tyas Fatih Patria",
    role: "Chief Executive Officer (CEO) BIMBING",
    bio: "Memimpin visi, pengembangan program pendampingan pendidikan dan karier, serta kemitraan strategis BIMBING bagi pelajar dan lulusan baru.",
    image: "/images/experts/ceo-bimbing.jpg",
  },
  {
    name: "Violetta Evrosina Wullur",
    role: "Co-Founder BIMBING",
    bio: "Berperan dalam perancangan kurikulum personal mentoring, operasional pendampingan, dan kolaborasi bersama mentor serta mitra.",
    image: "/images/experts/co-founder-bimbing.jpg",
  },
];

export interface ExpertEntry {
  no: number;
  name: string;
  role: string;
  expertise: string;
  category: string;
  filterGroup: Exclude<ExpertCategoryFilter, "all">;
  linkedin: string;
  bio: string;
}

export const EXPERT_LIST: ExpertEntry[] = [
  {
    no: 1,
    name: "Challida Hikmarani",
    role: "Certified Career and Self-Growth Coach",
    expertise: "Career coaching, transisi karier, persiapan studi lanjut dan beasiswa",
    category: "Career Development & Coaching",
    filterGroup: "career",
    linkedin: "https://id.linkedin.com/in/coachrani",
    bio: "Punya pengalaman 15 tahun di pengembangan karier, bergelar S1 dan S2 Communication Studies, dan bersertifikat Certified Professional Career Coach. Pernah menjadi career coach di RevoU dan Randstad RiseSmart.",
  },
  {
    no: 2,
    name: "Yuni Herdy Yanti, M.Psi., Psikolog",
    role: "Adult Clinical Psychologist & Career Counselor",
    expertise: "Konseling karier, asesmen psikologis, penyusunan CV, LinkedIn, dan portofolio",
    category: "Psychology & Assessment",
    filterGroup: "psychology",
    linkedin: "https://id.linkedin.com/in/yuni-herdy",
    bio: "Psikolog klinis dewasa dan konselor karier di Jakarta. Menjadi career coach di RevoU selama sekitar 4 tahun 9 bulan, membimbing peserta menyusun CV, profil LinkedIn, dan portofolio, serta pernah menjadi konselor di Fakultas Psikologi Unika Atma Jaya.",
  },
  {
    no: 3,
    name: "Shakira Amirah",
    role: "Alumni Fakultas Kedokteran Universitas Indonesia, Content Creator, dan pembicara",
    expertise: "Prestasi akademik, strategi belajar, pengembangan diri, dan motivasi pendidikan",
    category: "BIMBING Study",
    filterGroup: "study",
    linkedin: "https://www.linkedin.com/in/shakiraamirah/",
    bio: "Shakira Amirah dikenal sebagai salah satu mahasiswa berprestasi Universitas Indonesia yang meraih penghargaan Mahasiswa Berprestasi Utama UI 2023. Ia juga dikenal melalui kompetisi Clash of Champions yang diselenggarakan Ruangguru, berpengalaman dalam penelitian dan publikasi ilmiah, serta pernah menjadi pembicara di TEDxUNDIP 3.0.",
  },
  {
    no: 4,
    name: "Vina Muliana",
    role: "HR Practitioner, Career Content Creator, dan Co-Founder BEBASKERJA.co",
    expertise:
      "Pengembangan karier, persiapan dunia kerja, Human Resources, dan personal branding",
    category: "BIMBING Career",
    filterGroup: "career",
    linkedin: "https://id.linkedin.com/in/vinamuliana",
    bio: "Vina Muliana merupakan praktisi Human Resources sekaligus kreator konten edukasi karier dan dunia kerja. Ia memiliki pengalaman di bidang Human Resources, khususnya pengembangan talenta dan pengalaman karyawan, serta pernah berkarier di Mining Industry Indonesia dan Kementerian BUMN.",
  },
  {
    no: 5,
    name: "Rina Nurhudi Ramdhani",
    role: "Assistant Professor, Universitas Pendidikan Indonesia",
    expertise: "Konseling karier, bimbingan konseling, pendidikan tinggi",
    category: "Academic (Career Counseling)",
    filterGroup: "psychology",
    linkedin: "https://id.linkedin.com/in/rinanurhudir",
    bio: "Dosen dan peneliti di bidang bimbingan konseling, pengembangan karier, dan pendidikan tinggi, dengan fokus pada pendekatan indigenous dalam konseling karier.",
  },
  {
    no: 6,
    name: "Sabda PS",
    role: "Co-founder & CEO Zenius Group",
    expertise: "Edtech, pembelajaran K-12, persiapan UTBK",
    category: "Education Technology",
    filterGroup: "study",
    linkedin: "https://www.linkedin.com/in/sabda-ps-40bb1383",
    bio: "Memulai Zenius pada 2004 lewat bimbingan belajar offline bersama Medy Suharta, lalu Zenius berbadan hukum pada 2007. Zenius beroperasi kembali sejak Juli 2024 di bawah Zenius Group.",
  },
  {
    no: 7,
    name: "Adamas Belva Syah Devara",
    role: "Co-founder & CEO Ruangguru",
    expertise: "Edtech, platform tutor dan pembelajaran online",
    category: "Education Technology",
    filterGroup: "study",
    linkedin: "https://id.linkedin.com/in/belvadevara",
    bio: "Lulusan NTU di bidang ilmu komputer dan manajemen bisnis, pernah menjadi konsultan McKinsey, lalu menempuh studi master di Stanford dan Harvard. Mendirikan Ruangguru bersama Iman Usman pada 2014.",
  },
];

export type GalleryItem = {
  title: string;
  alt: string;
  src: string;
  objectPosition?: string;
};

export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    title: "Pendampingan Tatap Muka",
    alt: "Sesi pendampingan belajar tatap muka bersama mentor BIMBING",
    src: "/images/galeri/pendampingan-tatap-muka.jpg",
  },
  {
    title: "Workshop CV & Karier",
    alt: "Diskusi materi dan peninjauan catatan bersama website BIMBING",
    src: "/images/galeri/workshop-cv-karier.jpg",
  },
  {
    title: "Sesi Belajar Online",
    alt: "Sesi belajar dan konsultasi online melalui video meeting bersama mentor",
    src: "/images/galeri/sesi-belajar-online.jpg",
  },
  {
    title: "Konsultasi 1-on-1",
    alt: "Konsultasi personal 1-on-1 bersama mentor menggunakan laptop",
    src: "/images/galeri/konsultasi-1on1.jpg",
  },
  {
    title: "Kesiapan Mentor BIMBING",
    alt: "Potret mentor BIMBING yang siap mendampingi persiapan pendidikan dan karier peserta",
    src: "/images/galeri/profil-mentor-bimbing.jpg",
    objectPosition: "50% 38%",
  },
];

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
