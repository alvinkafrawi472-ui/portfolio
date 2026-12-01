export type Lang = 'en' | 'id';

export interface GalleryItem {
  src: string;
  title: { en: string; id: string };
  date: string;
  location: string;
  caption?: { en: string; id: string };
}

export interface SkillCardData {
  id: string;
  mockupType: 'frontend' | 'backend' | 'android' | 'uiux' | 'network' | 'management';
  badge: { en: string; id: string };
  badgeTone: 'amber' | 'blue' | 'emerald';
  title: { en: string; id: string };
  description: { en: string; id: string };
  skills: string[];
  extraSkills: string[];
}

export interface ProjectData {
  id: string;
  title: { en: string; id: string };
  subtitle: { en: string; id: string };
  description: { en: string; id: string };
  fullSummary: { en: string; id: string };
  category: string;
  year: string;
  coverImage: string;
  reportPdf: string;
  tags: string[];
  extraTags: string[];
  highlights: { en: string[]; id: string[] };
  screenshots: GalleryItem[];
  initialLikes: number;
}

export interface WorkExperienceData {
  id: string;
  role: { en: string; id: string };
  company: string;
  logo?: string;
  logoText: string;
  logoGradient: string;
  period: { en: string; id: string };
  location: string;
  type: { en: string; id: string };
  contributions: {
    en: { text: string; highlight?: string; suffix?: string }[];
    id: { text: string; highlight?: string; suffix?: string }[];
  };
  galleryTitle: { en: string; id: string };
  gallery: GalleryItem[];
}

export interface AchievementData {
  id: string;
  title: { en: string; id: string };
  issuer: string;
  date: string;
  category: { en: string; id: string };
  image: string;
  verified: boolean;
}

export interface TestimonialData {
  id: string;
  quote: { en: string; id: string };
  name: string;
  role: { en: string; id: string };
  initials: string;
  accent: string;
  likes: number;
}

export const UI_TEXT = {
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      achievements: 'Achievements',
      activities: 'Activities',
      roadmap: 'Roadmap',
      lounge: 'Lounge',
    },
    searchPlaceholder: 'Search or Press ⌘K',
    langSwitched: 'Language switched to English',
    themeSwitchedDark: 'Switched to Dark Mode',
    themeSwitchedLight: 'Switched to Light Mode',
    stats: {
      experience: 'Experience',
      services: 'Services',
      projects: 'Projects',
      achievements: 'Achievements',
      activities: 'Activities',
    },
    role: 'Information Systems & Digital Developer',
    location: 'Mataram, Lombok, Indonesia',
    bio: 'Information Systems graduate (GPA 3.52) from STMIK Syaikh Zainuddin NW Anjani with hands-on experience building full-stack web apps, IoT RFID automation, Android learning apps, and network infrastructure. Founder of Warung Digital, delivering tailored digital products and client-focused technical solutions.',
    skillsHeading: 'Skills & Services',
    skillsSub: 'Tailored digital solutions spanning full-stack web, IoT integration, mobile apps, and IT infrastructure.',
    projectsHeadingPrefix: 'Showcase of',
    projectsHeadingSuffix: 'my best works',
    projectsSub: 'A curated selection of documented projects across IoT automation, Speech Recognition web apps, Android learning, and Warung Digital.',
    viewAllProjects: 'View all projects',
    showLessProjects: 'Show featured projects',
    workHeading: 'Work experience',
    contributionsLabel: 'CONTRIBUTIONS:',
    galleryLabel: 'GALLERY:',
    educationHeading: 'Education',
    achievementsHeading: 'Achievements',
    viewAllAchievements: 'View all achievements',
    showLessAchievements: 'Show top 3 achievements',
    activitiesHeading: 'Activities & Milestones',
    activitiesSub: 'Documented campus leadership, national seminars, vocational training, and graduation moments.',
    testimonialsHeading: 'What they say',
    ctaEyebrow: 'Have a project in mind?',
    ctaHeading: "Let's build something great.",
    ctaButton: 'Start a Project',
    localTimeLabel: 'Local Time:',
    copyright: '© 2026 Alvin Kafrawi. All rights reserved.',
    commentsEmpty: 'No comments yet. Be the first to comment!',
    writeComment: 'Write a comment...',
    send: 'Send',
    viewDetails: 'View Details',
    viewReport: 'View PDF Report',
    close: 'Close',
  },
  id: {
    nav: {
      home: 'Beranda',
      projects: 'Proyek',
      achievements: 'Pencapaian',
      activities: 'Galeri',
      roadmap: 'Roadmap',
      lounge: 'Lounge',
    },
    searchPlaceholder: 'Cari atau Tekan ⌘K',
    langSwitched: 'Bahasa diubah ke Indonesia',
    themeSwitchedDark: 'Beralih ke Mode Gelap',
    themeSwitchedLight: 'Beralih ke Mode Terang',
    stats: {
      experience: 'Pengalaman',
      services: 'Layanan',
      projects: 'Proyek',
      achievements: 'Sertifikat',
      activities: 'Kegiatan',
    },
    role: 'Pengembang Sistem Informasi & Solusi Digital',
    location: 'Mataram, Lombok, Indonesia',
    bio: 'Lulusan S1 Sistem Informasi STMIK Syaikh Zainuddin NW Anjani (IPK 3,52) dengan pengalaman membangun aplikasi web full-stack, sistem otomasi IoT RFID, aplikasi Android, serta instalasi jaringan WiFi & fiber optik. Pendiri Warung Digital yang berpengalaman menangani proyek klien secara profesional dan tuntas.',
    skillsHeading: 'Keahlian & Layanan',
    skillsSub: 'Solusi digital terintegrasi mulai dari pengembangan web, otomasi IoT, aplikasi Android, hingga infrastruktur jaringan.',
    projectsHeadingPrefix: 'Etalase',
    projectsHeadingSuffix: 'karya terbaik saya',
    projectsSub: 'Kumpulan proyek terdokumentasi meliputi sistem absensi IoT RFID, aplikasi web Speech Recognition Al-Qur’an, aplikasi belajar Android, dan Warung Digital.',
    viewAllProjects: 'Lihat semua proyek',
    showLessProjects: 'Tampilkan 3 proyek utama',
    workHeading: 'Pengalaman Kerja',
    contributionsLabel: 'KONTRIBUSI:',
    galleryLabel: 'GALERI:',
    educationHeading: 'Pendidikan',
    achievementsHeading: 'Pencapaian & Sertifikat',
    viewAllAchievements: 'Lihat semua sertifikat',
    showLessAchievements: 'Tampilkan 3 sertifikat utama',
    activitiesHeading: 'Galeri Kegiatan',
    activitiesSub: 'Dokumentasi organisasi BEM, kepanitiaan PEKA24, seminar nasional, pelatihan vokasi, hingga momen wisuda.',
    testimonialsHeading: 'Kata Mereka',
    ctaEyebrow: 'Punya ide atau proyek digital?',
    ctaHeading: 'Mari bangun sesuatu yang hebat.',
    ctaButton: 'Mulai Proyek',
    localTimeLabel: 'Waktu Lokal:',
    copyright: '© 2026 Alvin Kafrawi. Seluruh hak cipta dilindungi.',
    commentsEmpty: 'Belum ada komentar. Jadilah yang pertama berkomentar!',
    writeComment: 'Tulis komentar...',
    send: 'Kirim',
    viewDetails: 'Detail Proyek',
    viewReport: 'Lihat Laporan PDF',
    close: 'Tutup',
  },
} as const;

export const SKILLS_SERVICES: SkillCardData[] = [
  {
    id: 'frontend-web',
    mockupType: 'frontend',
    badge: { en: 'Core', id: 'Utama' },
    badgeTone: 'amber',
    title: { en: 'Web & Full-Stack Dev', id: 'Pengembangan Web Full-Stack' },
    description: {
      en: 'Building responsive, scalable web applications and admin dashboards with clean architecture.',
      id: 'Membangun aplikasi web responsif, dashboard admin real-time, dan antarmuka modern.',
    },
    skills: ['Laravel', 'PHP', 'JavaScript', 'HTML/CSS', 'Bootstrap'],
    extraSkills: ['Blade Engine', 'Tailwind CSS', 'REST API', 'PDF Export', 'Speech API'],
  },
  {
    id: 'iot-backend',
    mockupType: 'backend',
    badge: { en: 'Core', id: 'Utama' },
    badgeTone: 'amber',
    title: { en: 'IoT & Backend Systems', id: 'Sistem IoT & Backend' },
    description: {
      en: 'Integrating RFID hardware, NodeMCU sensors, databases, and automated WhatsApp notifications.',
      id: 'Mengintegrasikan perangkat RFID, NodeMCU, basis data MySQL, dan notifikasi WhatsApp otomatis.',
    },
    skills: ['NodeMCU / IoT', 'RFID', 'MySQL', 'Fonnte WA', 'API'],
    extraSkills: ['Real-Time Polling', 'Arduino IDE', 'Database Design', 'Auth Middleware'],
  },
  {
    id: 'android-dev',
    mockupType: 'android',
    badge: { en: 'Proficient', id: 'Berpengalaman' },
    badgeTone: 'blue',
    title: { en: 'Android & Mobile Apps', id: 'Aplikasi Android & Mobile' },
    description: {
      en: 'Crafting interactive mobile learning experiences and cross-platform Android applications.',
      id: 'Merancang aplikasi edukasi interaktif berbasis Android dengan antarmuka ramah pengguna.',
    },
    skills: ['Android Studio', 'Capacitor', 'Mobile UI', 'EdTech'],
    extraSkills: ['LocalStorage State', 'Quiz Logic', 'Audio & Visual Feedback', 'APK Build'],
  },
  {
    id: 'ui-design',
    mockupType: 'uiux',
    badge: { en: 'Proficient', id: 'Berpengalaman' },
    badgeTone: 'blue',
    title: { en: 'UI/UX & Graphic Design', id: 'Desain UI/UX & Grafis' },
    description: {
      en: 'Designing intuitive user interfaces, morph presentations, and visual assets tailored to clients.',
      id: 'Merancang antarmuka pengguna, desain grafis, dan presentasi PowerPoint interaktif.',
    },
    skills: ['Graphic Design', 'PowerPoint', 'UI Prototyping', 'Wireframe'],
    extraSkills: ['Morph Slides', 'Brand Visuals', 'User Flows', 'Typography'],
  },
  {
    id: 'network-fiber',
    mockupType: 'network',
    badge: { en: 'Proficient', id: 'Berpengalaman' },
    badgeTone: 'emerald',
    title: { en: 'Network & Fiber Optic', id: 'Jaringan & Fiber Optik' },
    description: {
      en: 'Field installation, fiber splicing, WiFi deployment, MikroTik configuration, and troubleshooting.',
      id: 'Instalasi jaringan WiFi, penyambungan fiber optik, konfigurasi MikroTik, dan troubleshooting.',
    },
    skills: ['MikroTik', 'Fiber Optic', 'WiFi Setup', 'Troubleshooting'],
    extraSkills: ['Fusion Splicing', 'ODP Maintenance', 'Router Config', 'Signal Diagnostics'],
  },
  {
    id: 'digital-ops',
    mockupType: 'management',
    badge: { en: 'Core', id: 'Utama' },
    badgeTone: 'amber',
    title: { en: 'Digital Services & Docs', id: 'Jasa Digital & Manajemen Proyek' },
    description: {
      en: 'End-to-end freelance delivery via Warung Digital: client discovery, negotiation, and documentation.',
      id: 'Pengelolaan proyek klien mandiri melalui Warung Digital hingga penyusunan dokumen profesional.',
    },
    skills: ['Warung Digital', 'MS Word', 'MS Excel', 'Client Ops'],
    extraSkills: ['Proposal Writing', 'Academic Docs', 'Requirement Analysis', 'Time Management'],
  },
];

export const PROJECTS: ProjectData[] = [
  {
    id: 'iot-attendance',
    title: {
      en: 'IoT Student Attendance System (RFID + WhatsApp)',
      id: 'Sistem Absensi Siswa IoT (RFID + WhatsApp)',
    },
    subtitle: {
      en: 'Undergraduate Thesis Project · MTs NM NW Jempong',
      id: 'Projek Tugas Akhir / Skripsi · MTs NM NW Jempong',
    },
    description: {
      en: 'Real-time IoT attendance platform pairing NodeMCU RFID hardware with a Laravel dashboard, automated Fonnte WhatsApp parent alerts, and PDF reports.',
      id: 'Sistem presensi siswa real-time yang menghubungkan perangkat RFID NodeMCU dengan dashboard Laravel, notifikasi WhatsApp otomatis ke orang tua, serta ekspor laporan PDF.',
    },
    fullSummary: {
      en: 'Designed and built as my S1 Information Systems final thesis project (2026). When a student taps their RFID card on the NodeMCU reader, the UID is captured in real time, synced via Laravel API polling every 5 seconds, logged to the database, and triggers an instant WhatsApp arrival notification to the parent/guardian via Fonnte Gateway. Also supports auto-pairing new RFID cards directly from the registration page and generating official printable A4 PDF attendance recaps.',
      id: 'Dirancang dan dikembangkan sebagai Proyek Tugas Akhir S1 Sistem Informasi (2026). Saat siswa menempelkan kartu RFID pada perangkat NodeMCU, UID terbaca otomatis dan tersinkron ke dashboard Laravel (auto-sync 5 detik), tersimpan ke database, serta langsung mengirim notifikasi WhatsApp ke orang tua/wali melalui Fonnte Gateway. Dilengkapi fitur Mode Daftar untuk pairing kartu RFID baru dan cetak rekapitulasi absensi PDF resmi.',
    },
    category: 'IoT & Full-Stack Web',
    year: '2026',
    coverImage: './assets/projects/iot/3.png',
    reportPdf: './assets/projects/iot/Projek Skripsi.pdf',
    tags: ['Laravel', 'RFID IoT', 'NodeMCU', 'WhatsApp API'],
    extraTags: ['MySQL', 'Blade', 'Auto-Sync Polling', 'PDF Generator', 'Bootstrap/CSS'],
    highlights: {
      en: [
        'Real-time NodeMCU + RFID UID detection with LCD status display',
        'Dual hardware mode: Attendance Mode & Card Registration Mode',
        'Automated WhatsApp notifications to parents via Fonnte Gateway',
        'Date-range filtering & official printable A4 PDF attendance reports',
      ],
      id: [
        'Deteksi UID kartu RFID real-time menggunakan NodeMCU dan layar LCD',
        'Dua mode perangkat otomatis: Mode Absensi & Mode Daftar kartu baru',
        'Notifikasi WhatsApp otomatis ke orang tua/wali via Fonnte Gateway',
        'Filter rekapitulasi berdasarkan tanggal & ekspor laporan PDF siap cetak',
      ],
    },
    initialLikes: 14,
    screenshots: [
      {
        src: './assets/projects/iot/3.png',
        title: { en: 'Real-Time Monitoring Dashboard', id: 'Dashboard Monitoring Real-Time' },
        date: '2026',
        location: 'MTs NM NW Jempong',
        caption: {
          en: 'Live attendance rate gauge, per-class tap distribution, IoT device status, and Fonnte gateway indicator.',
          id: 'Gauge tingkat kehadiran, sebaran tap per kelas, status perangkat IoT, dan indikator Fonnte gateway.',
        },
      },
      {
        src: './assets/projects/iot/1.jpeg',
        title: { en: 'Hardware Prototype & Login Portal', id: 'Prototipe Alat RFID & Halaman Login' },
        date: '2026',
        location: 'Hardware Integration',
        caption: {
          en: 'Physical NodeMCU RFID enclosure with LCD screen connected alongside the Absenku01 web login portal.',
          id: 'Perangkat keras NodeMCU RFID dengan layar LCD yang terhubung ke sistem web Absenku01.',
        },
      },
      {
        src: './assets/projects/iot/2.png',
        title: { en: 'Laravel Backend Architecture', id: 'Arsitektur Backend Laravel' },
        date: '2026',
        location: 'routes/web.php',
        caption: {
          en: 'Clean MVC controllers for Auth, Siswa, TmpRFID pairing, Absensi, and IoT Mode switching.',
          id: 'Struktur controller MVC untuk Auth, Data Siswa, TmpRFID, Absensi, dan Mode perangkat IoT.',
        },
      },
      {
        src: './assets/projects/iot/4.png',
        title: { en: 'Student Registration & Auto RFID Pairing', id: 'Pendaftaran Siswa & Scan RFID Otomatis' },
        date: '2026',
        location: '/siswa/tambah',
        caption: {
          en: 'Opening the page switches the IoT reader into Registration Mode and automatically populates the tapped card UID.',
          id: 'Saat halaman dibuka, alat otomatis masuk Mode Daftar dan mengisi UID kartu yang ditempel.',
        },
      },
      {
        src: './assets/projects/iot/5.png',
        title: { en: 'Student Directory & Confirmation', id: 'Data Siswa & Konfirmasi Simpan' },
        date: '2026',
        location: '/siswa',
        caption: {
          en: 'Class-grouped student roster with linked RFID UIDs and SweetAlert feedback.',
          id: 'Daftar siswa per kelas lengkap dengan UID RFID aktif dan notifikasi SweetAlert.',
        },
      },
      {
        src: './assets/projects/iot/6.png',
        title: { en: 'Parent Contacts & WhatsApp Gateway', id: 'Data Orang Tua & Gateway WhatsApp' },
        date: '2026',
        location: '/ortu',
        caption: {
          en: 'Active WhatsApp contact directory synced with Fonnte Gateway status.',
          id: 'Daftar nomor WhatsApp orang tua/wali yang terhubung langsung ke gateway notifikasi.',
        },
      },
      {
        src: './assets/projects/iot/7.png',
        title: { en: 'Attendance Recap & Date Filter', id: 'Rekapitulasi & Filter Periode' },
        date: '2026',
        location: '/absensi',
        caption: {
          en: 'Quick period shortcuts (Today, Last 7 Days, This Month) and custom date range filters.',
          id: 'Pintasan filter periode (Hari Ini, 7 Hari Terakhir, Bulan Ini) dan ekspor PDF A4.',
        },
      },
      {
        src: './assets/projects/iot/8.png',
        title: { en: 'Official Printable PDF Report', id: 'Laporan PDF Resmi Siap Cetak' },
        date: '2026',
        location: '/absensi/cetak',
        caption: {
          en: 'Formatted A4 attendance report generated dynamically for school administration.',
          id: 'Laporan rekapitulasi kehadiran resmi format A4 yang dibuat otomatis oleh sistem.',
        },
      },
    ],
  },
  {
    id: 'murojaah-speech',
    title: {
      en: "Muroja'ah Al-Qur'an Web (Speech Recognition)",
      id: "Web Muroja'ah Al-Qur'an (Speech Recognition)",
    },
    subtitle: {
      en: 'Freelance Client Project · Warung Digital',
      id: 'Projek Freelance Klien · Warung Digital',
    },
    description: {
      en: 'Interactive Qur’an memorization web app using browser Speech Recognition to listen automatically, verify each ayah in real time, and score accuracy.',
      id: 'Aplikasi web muroja’ah hafalan Al-Qur’an dengan teknologi Speech Recognition otomatis untuk mendeteksi ketepatan bacaan per ayat beserta skor akurasi.',
    },
    fullSummary: {
      en: 'Built independently through Warung Digital for a paying client. The web application guides users through Surah memorization (e.g., Al-Falaq, Al-Ikhlas, Al-Kafirun). Once the user starts reciting, the system listens automatically without needing button presses, blurs upcoming verses, validates each verse via Speech Recognition, highlights mistakes or repeats, and saves detailed per-ayah accuracy scores and memorization history.',
      id: 'Dikembangkan secara mandiri melalui Warung Digital untuk proyek klien berbayar. Aplikasi memandu pengguna melakukan muroja’ah surah (seperti Al-Falaq, Al-Ikhlas, Al-Kafirun). Saat mode hafalan dimulai, mikrofon mendengarkan otomatis, menyamarkan ayat berikutnya, mencocokkan pelafalan lewat Speech Recognition, menghitung pengulangan, dan menyimpan detail skor akurasi per ayat ke riwayat hafalan.',
    },
    category: 'Web App & Speech AI',
    year: '2025',
    coverImage: './assets/projects/speech/3.png',
    reportPdf: "./assets/projects/speech/Projek Freelance Web Muroja'ah Hafalan Surah Al-Qur'an.pdf",
    tags: ['Laravel', 'Speech API', 'Bootstrap 5', 'MySQL'],
    extraTags: ['Fraunces Typography', 'Plus Jakarta Sans', 'Real-time Mic', 'Accuracy Scoring', 'Blade'],
    highlights: {
      en: [
        'Hands-free automatic Speech Recognition listening mode per ayah',
        'Verse masking during recitation with golden underline progress indicator',
        'Per-ayah Arabic transcription comparison, similarity score (%), and repeat count',
        'User dashboard with completed sessions, average score, and memorization history',
      ],
      id: [
        'Deteksi suara otomatis tanpa menekan tombol berulang saat membaca ayat',
        'Penyamaran teks ayat saat diuji dengan indikator garis emas per ayat',
        'Perbandingan transkripsi Arab, skor kemiripan (%), dan jumlah pengulangan tiap ayat',
        'Dashboard pengguna berisi jumlah sesi selesai, rata-rata nilai, dan riwayat hafalan',
      ],
    },
    initialLikes: 11,
    screenshots: [
      {
        src: './assets/projects/speech/3.png',
        title: { en: 'Memorization Dashboard', id: 'Dashboard Muroja’ah Pengguna' },
        date: '2025',
        location: 'Warung Digital Client',
        caption: {
          en: 'Displays completed sessions, average accuracy score (97.37%), and surah selection cards.',
          id: 'Menampilkan sesi selesai, rata-rata nilai (97.37%), dan pilihan surah.',
        },
      },
      {
        src: './assets/projects/speech/1.png',
        title: { en: 'Blade Layout & Design Tokens', id: 'Struktur Layout & Token Desain' },
        date: '2025',
        location: 'app.blade.php',
        caption: {
          en: 'Custom Emerald & Warm Gold palette with Fraunces display headings and Plus Jakarta Sans UI.',
          id: 'Palet warna hijau zamrud dan emas dengan tipografi Fraunces dan Plus Jakarta Sans.',
        },
      },
      {
        src: './assets/projects/speech/2.png',
        title: { en: 'User Authentication View', id: 'Halaman Masuk Pengguna' },
        date: '2025',
        location: '/login',
        caption: {
          en: 'Clean geometric Islamic pattern header with account login and registration flow.',
          id: 'Tampilan login bersih dengan ornamen geometris Islami.',
        },
      },
      {
        src: './assets/projects/speech/4.png',
        title: { en: 'Pre-Test Surah Reading View', id: 'Pratinjau Ayat Sebelum Hafalan' },
        date: '2025',
        location: '/surah/3',
        caption: {
          en: 'Users review the full Arabic verses of Surah Al-Falaq before initiating voice testing.',
          id: 'Pengguna membaca seluruh ayat Surah Al-Falaq sebelum memulai uji hafalan.',
        },
      },
      {
        src: './assets/projects/speech/5.png',
        title: { en: 'Live Speech Recognition (Ayah 1)', id: 'Mode Mendengarkan Otomatis (Ayat 1)' },
        date: '2025',
        location: 'Microphone Active',
        caption: {
          en: 'Verses blur automatically while the microphone listens for the highlighted golden ayah.',
          id: 'Ayat disamarkan otomatis sementara mikrofon mendeteksi bacaan ayat bergaris emas.',
        },
      },
      {
        src: './assets/projects/speech/6.png',
        title: { en: 'Progressive Ayah Verification', id: 'Verifikasi Ayat Bertahap' },
        date: '2025',
        location: 'Ayah 2 of 5',
        caption: {
          en: 'Passed verses reveal clearly while the engine advances smoothly to the next ayah.',
          id: 'Ayat yang benar langsung terbuka jelas dan sistem lanjut ke ayat berikutnya.',
        },
      },
      {
        src: './assets/projects/speech/7.png',
        title: { en: 'Session Completed State', id: 'Penyelesaian Sesi Hafalan' },
        date: '2025',
        location: 'Save Result',
        caption: {
          en: 'All verses verified and ready to persist into the memorization history log.',
          id: 'Seluruh ayat selesai dibaca dan siap disimpan ke riwayat hafalan.',
        },
      },
      {
        src: './assets/projects/speech/8.png',
        title: { en: 'Detailed Per-Ayah Accuracy Breakdown', id: 'Detail Skor Akurasi Per Ayat' },
        date: '2025',
        location: '/riwayat/25',
        caption: {
          en: 'Shows Arabic text, last transcription, match score (100% / 89.47%), and repeat counts.',
          id: 'Menampilkan teks Arab, transkripsi terakhir, skor akurasi, dan jumlah pengulangan.',
        },
      },
      {
        src: './assets/projects/speech/9.png',
        title: { en: 'Memorization History Archive', id: 'Arsip Riwayat Hafalan' },
        date: '2025',
        location: '/riwayat',
        caption: {
          en: 'Historical log of completed and in-progress surah practice sessions.',
          id: 'Daftar riwayat sesi muroja’ah lengkap dengan status dan nilai akhir.',
        },
      },
    ],
  },
  {
    id: 'hewan-tk-android',
    title: {
      en: 'Ayo Kenal Hewan! — Kindergarten Android App',
      id: 'Ayo Kenal Hewan! — Aplikasi Belajar Anak TK',
    },
    subtitle: {
      en: 'Freelance Android App · TK Daruttamam NW Tampih',
      id: 'Projek Freelance Android · TK Daruttamam NW Tampih',
    },
    description: {
      en: 'Playful Android educational app for kindergarten learners featuring 5 animal categories, interactive quizzes, fun facts, and a collectible sticker notebook.',
      id: 'Aplikasi edukasi Android untuk anak usia dini (TK) dengan 5 kategori hewan, kuis tebak gambar interaktif, fakta edukatif, serta buku catatan progres belajar.',
    },
    fullSummary: {
      en: 'Developed via Warung Digital for TK Daruttamam NW Tampih using Capacitor and Android Studio. Designed specifically for early-childhood learners with cheerful sky-and-nature colors, large tactile buttons, audio/visual feedback, 5 categories (Fish, Amphibians, Reptiles, Birds, Mammals), mixed quiz mode, star rewards, and a "Buku Catatanku" collection book that unlocks each animal once recognized.',
      id: 'Dikembangkan melalui Warung Digital untuk TK Daruttamam NW Tampih menggunakan Capacitor dan Android Studio. Dirancang khusus untuk anak usia dini dengan palet warna ceria, tombol besar ramah sentuhan, 5 kategori hewan (Ikan, Amfibi, Reptil, Burung, Mamalia), kuis campuran, hadiah bintang, serta fitur "Buku Catatanku" yang membuka koleksi hewan yang telah dikenali anak.',
    },
    category: 'Android Mobile App',
    year: '2025',
    coverImage: './assets/projects/hewan/1.png',
    reportPdf: './assets/projects/hewan/Projek Freelance Aplikasi Belajar Hewan.pdf',
    tags: ['Android Studio', 'Capacitor', 'HTML5/CSS3', 'JavaScript'],
    extraTags: ['Pixel Emulator Tested', 'LocalStorage Progress', 'Gamification', 'EdTech UI'],
    highlights: {
      en: [
        '5 animal categories (20 animals) plus Mixed Quiz mode for comprehensive learning',
        'Instant kid-friendly feedback with fun animal facts on every correct answer',
        'Star rating completion screen & persistent "Buku Catatanku" unlockable collection',
        'Built with Capacitor & tested on Android Studio Pixel 4 API 31 emulator',
      ],
      id: [
        '5 kategori hewan (20 jenis hewan) serta mode Kuis Campuran',
        'Umpan balik ramah anak lengkap dengan fakta edukatif setiap jawaban benar',
        'Layar apresiasi bintang dan fitur koleksi "Buku Catatanku" yang tersimpan otomatis',
        'Dibangun dengan Capacitor dan diuji pada emulator Android Studio Pixel 4 API 31',
      ],
    },
    initialLikes: 9,
    screenshots: [
      {
        src: './assets/projects/hewan/1.png',
        title: { en: 'Home Screen & Capacitor Project', id: 'Beranda Aplikasi & Proyek Capacitor' },
        date: '2025',
        location: 'Android Studio (Pixel 4 API 31)',
        caption: {
          en: 'Welcoming home screen for TK Daruttamam NW Tampih with Play and Notebook buttons.',
          id: 'Tampilan beranda ceria untuk TK Daruttamam NW Tampih dengan tombol Ayo Bermain dan Buku Catatanku.',
        },
      },
      {
        src: './assets/projects/hewan/2.png',
        title: { en: 'Category Selection Menu', id: 'Menu Pilih Kategori Hewan' },
        date: '2025',
        location: 'Mobile UI',
        caption: {
          en: 'Color-coded cards for Fish, Amphibians, Reptiles, Birds, Mammals, and Mixed Quiz.',
          id: 'Kartu kategori Ikan, Amfibi, Reptil, Burung, Mamalia, serta Kuis Campuran.',
        },
      },
      {
        src: './assets/projects/hewan/3.png',
        title: { en: 'Interactive Quiz & Fun Fact Feedback', id: 'Kuis Interaktif & Fakta Hewan' },
        date: '2025',
        location: 'Amfibi Quiz',
        caption: {
          en: 'Correct answer highlights green with an encouraging message and educational animal fact.',
          id: 'Jawaban benar ditandai hijau beserta fakta edukatif singkat tentang hewan tersebut.',
        },
      },
      {
        src: './assets/projects/hewan/4.png',
        title: { en: 'Gentle Retry Guidance', id: 'Panduan Coba Lagi Ramah Anak' },
        date: '2025',
        location: 'Quiz Feedback',
        caption: {
          en: 'Soft coral prompt encourages children to try again when selecting an incorrect option.',
          id: 'Pesan lembut mengajak anak mencoba lagi saat jawaban belum tepat.',
        },
      },
      {
        src: './assets/projects/hewan/5.png',
        title: { en: 'Star Reward Summary Screen', id: 'Halaman Skor & Bintang Apresiasi' },
        date: '2025',
        location: 'Quiz Complete',
        caption: {
          en: 'Celebrates completion ("Kamu kenal 4 dari 4 hewan!") with 3 golden stars.',
          id: 'Merayakan pencapaian belajar anak dengan 3 bintang emas dan tombol navigasi mudah.',
        },
      },
      {
        src: './assets/projects/hewan/6.png',
        title: { en: 'Buku Catatanku — Animal Collection', id: 'Buku Catatanku — Koleksi Hewan' },
        date: '2025',
        location: 'Progress Tracker',
        caption: {
          en: 'Tracks total animals unlocked (8/20), correct/wrong counts, and category badges.',
          id: 'Mencatat progres hewan yang sudah dikenal (8/20), jumlah benar/salah, dan koleksi gambar.',
        },
      },
    ],
  },
];

export const WORK_EXPERIENCES: WorkExperienceData[] = [
  {
    id: 'warung-digital',
    role: {
      en: 'Founder & Freelance Developer',
      id: 'Pendiri & Pengembang Freelance',
    },
    company: 'Warung Digital (WD)',
    logo: './assets/logos/warung-digital.jpeg',
    logoText: 'WD',
    logoGradient: 'from-blue-600 to-indigo-600',
    period: { en: 'Jan 2025 - Present', id: 'Jan 2025 - Sekarang' },
    location: 'Kota Mataram, NTB',
    type: { en: 'Freelance', id: 'Freelance' },
    contributions: {
      en: [
        {
          text: 'Founded and independently manage ',
          highlight: 'Warung Digital',
          suffix: ', a digital service studio delivering websites, mobile apps, proposals, academic documents, and interactive presentations.',
        },
        {
          text: 'Engineered paying client applications including the ',
          highlight: "Muroja'ah Al-Qur'an Web App",
          suffix: ' powered by automated Speech Recognition and accuracy scoring.',
        },
        {
          text: 'Built and shipped ',
          highlight: 'Ayo Kenal Hewan! (Android)',
          suffix: ' for TK Daruttamam NW Tampih using Capacitor and Android Studio.',
        },
        {
          text: 'Led end-to-end client discovery, requirement scoping, pricing negotiation, iterative revisions, and final project handover.',
        },
      ],
      id: [
        {
          text: 'Membangun dan mengelola ',
          highlight: 'Warung Digital',
          suffix: ', usaha jasa digital mandiri untuk pengembangan website, aplikasi, proposal, dokumen akademik, dan desain presentasi.',
        },
        {
          text: 'Mengembangkan proyek klien berbayar termasuk ',
          highlight: "Web Muroja'ah Al-Qur'an",
          suffix: ' dengan fitur Speech Recognition untuk mendeteksi kesalahan hafalan.',
        },
        {
          text: 'Membangun aplikasi Android ',
          highlight: 'Ayo Kenal Hewan!',
          suffix: ' untuk anak TK menggunakan Capacitor dan Android Studio.',
        },
        {
          text: 'Menangani seluruh alur kerja secara mandiri: promosi layanan, konsultasi kebutuhan klien, negosiasi, revisi, hingga serah terima hasil.',
        },
      ],
    },
    galleryTitle: { en: 'Warung Digital Works', id: 'Dokumentasi Warung Digital' },
    gallery: [
      {
        src: './assets/projects/speech/3.png',
        title: { en: "Muroja'ah Al-Qur'an Web", id: "Web Muroja'ah Al-Qur'an" },
        date: '2025',
        location: 'Warung Digital',
      },
      {
        src: './assets/projects/hewan/1.png',
        title: { en: 'Ayo Kenal Hewan! Android', id: 'Aplikasi Android Hewan TK' },
        date: '2025',
        location: 'Warung Digital',
      },
      {
        src: './assets/activities/4.jpeg',
        title: { en: 'Presentation & Slide Design', id: 'Desain Presentasi & Dokumen' },
        date: '2025',
        location: 'Mataram, NTB',
      },
      {
        src: './assets/projects/iot/3.png',
        title: { en: 'IoT Attendance Dashboard', id: 'Dashboard Absensi IoT' },
        date: '2026',
        location: 'Mataram, NTB',
      },
    ],
  },
  {
    id: 'pkl-sbr',
    role: {
      en: 'Internship — WiFi & Fiber Optic Technician',
      id: 'Praktik Kerja Lapangan — Teknisi WIFI',
    },
    company: 'PT. Sinar Bintang Rinjani (SBR)',
    logo: './assets/logos/sbr.jpeg',
    logoText: 'SBR',
    logoGradient: 'from-cyan-500 to-blue-600',
    period: { en: 'Apr 2025 - May 2025', id: 'Apr 2025 - Mei 2025' },
    location: 'Kab. Lombok Timur, NTB',
    type: { en: 'Internship', id: 'PKL / Magang' },
    contributions: {
      en: [
        {
          text: 'Assisted field installation and routine maintenance of ',
          highlight: 'WiFi & Fiber Optic Networks',
          suffix: ' across residential and commercial customer sites.',
        },
        {
          text: 'Performed line inspection, fusion splicing support, and ',
          highlight: 'Network Troubleshooting',
          suffix: ' to resolve connectivity outages quickly.',
        },
        {
          text: 'Collaborated directly with senior technicians and customers to ensure reliable signal quality and clear technical communication.',
        },
      ],
      id: [
        {
          text: 'Membantu instalasi dan pemeliharaan lapangan ',
          highlight: 'Jaringan WiFi & Fiber Optik',
          suffix: ' pada pelanggan residensial maupun mitra.',
        },
        {
          text: 'Melakukan pemeriksaan jalur, dukungan penyambungan fiber optik, dan ',
          highlight: 'Identifikasi Gangguan Jaringan',
          suffix: ' untuk memastikan koneksi stabil.',
        },
        {
          text: 'Berkomunikasi langsung dengan pengguna untuk menyelesaikan permasalahan teknis secara teliti dan tepat.',
        },
      ],
    },
    galleryTitle: { en: 'PKL Field Documentation', id: 'Dokumentasi Lapangan PKL' },
    gallery: [
      {
        src: './assets/pkl/Teknisi WIFI 1.jpeg',
        title: { en: 'Pole & ODP Network Maintenance', id: 'Pengecekan Tiang & Box ODP Jaringan' },
        date: 'Apr 2025',
        location: 'Lombok Timur, NTB',
      },
      {
        src: './assets/pkl/Teknisi WIFI 2.jpeg',
        title: { en: 'Outdoor WiFi Line Installation', id: 'Instalasi Jalur Kabel WiFi Lapangan' },
        date: 'Apr 2025',
        location: 'Lombok Timur, NTB',
      },
      {
        src: './assets/pkl/Teknisi WIFI 3.jpeg',
        title: { en: 'Fiber Optic Preparation & Tooling', id: 'Persiapan Alat Splicing Fiber Optik' },
        date: 'May 2025',
        location: 'Lombok Timur, NTB',
      },
      {
        src: './assets/pkl/Teknisi WIFI 4.jpeg',
        title: { en: 'Team Fiber Optic Fusion Splicing', id: 'Penyambungan Kabel Fiber Optik Bersama Tim' },
        date: 'May 2025',
        location: 'Lombok Timur, NTB',
      },
    ],
  },
  {
    id: 'bem-peka',
    role: {
      en: 'BEM Board Member & PEKA24 Chief Organizer',
      id: 'Pengurus BEM & Ketua Panitia PEKA24',
    },
    company: 'STMIK Syaikh Zainuddin NW Anjani',
    logo: './assets/logos/bem.jpeg',
    logoText: 'BEM',
    logoGradient: 'from-rose-600 to-amber-500',
    period: { en: '2023 - 2025', id: '2023 - 2025' },
    location: 'Kab. Lombok Timur, NTB',
    type: { en: 'Organization', id: 'Organisasi' },
    contributions: {
      en: [
        {
          text: 'Served in the ',
          highlight: 'Ministry of Education & HR (2023–2025)',
          suffix: ' of BEM STMIK Syaikh Zainuddin NW Anjani, organizing student workshops including MikroTik Fundamental.',
        },
        {
          text: 'Led as Chief Committee Chairman for ',
          highlight: 'PEKA24 (Campus & Academic Orientation)',
          suffix: ', coordinating cross-team logistics, speakers, and campus leadership.',
        },
      ],
      id: [
        {
          text: 'Aktif sebagai pengurus ',
          highlight: 'Divisi Kementrian Pendidikan & SDM (2023–2025)',
          suffix: ' BEM STMIK Syaikh Zainuddin NW Anjani, termasuk penyelenggaraan Workshop MikroTik Fundamental.',
        },
        {
          text: 'Dipercaya sebagai Ketua Panitia ',
          highlight: 'PEKA24 (Pengenalan Kampus & Akademik)',
          suffix: ', mengoordinasikan tim panitia, jadwal acara, dan pimpinan kampus.',
        },
      ],
    },
    galleryTitle: { en: 'Organization & Campus Activities', id: 'Dokumentasi BEM & PEKA24' },
    gallery: [
      {
        src: './assets/activities/2.jpeg',
        title: { en: 'PEKA24 Opening Ceremony', id: 'Upacara Pembukaan PEKA24' },
        date: 'Aug 2024',
        location: 'STMIK SZ NW Anjani',
      },
      {
        src: './assets/activities/3.jpeg',
        title: { en: 'BEM Forum & Coordination', id: 'Forum & Koordinasi Pengurus BEM' },
        date: 'Aug 2024',
        location: 'STMIK SZ NW Anjani',
      },
    ],
  },
];

export const EDUCATION_DATA = {
  institution: 'STMIK Syaikh Zainuddin NW Anjani',
  degree: {
    en: "Bachelor's Degree (S1), Information Systems",
    id: 'Sarjana Komputer (S1), Sistem Informasi',
  },
  period: '2022 - 2026',
  location: 'Kab. Lombok Timur, Nusa Tenggara Barat',
  gpa: '3.52 / 4.00',
  highlights: {
    en: [
      'Completed undergraduate thesis: IoT-Based Student Attendance System using RFID and Web WhatsApp Notifications.',
      'Active Student Executive Board (BEM) member in the Education & HR Ministry (2023–2025) & Chief Organizer of PEKA24.',
      'Completed Workshop MikroTik Fundamental training (July 2024).',
    ],
    id: [
      'Menyelesaikan skripsi: Perancangan dan Pengembangan Sistem Absensi Siswa Berbasis IoT menggunakan RFID dan Notifikasi WhatsApp.',
      'Aktif di Badan Eksekutif Mahasiswa (BEM) Divisi Pendidikan & SDM (2023–2025) serta Ketua Panitia PEKA24.',
      'Mengikuti pelatihan Teknologi Informasi & Komunikasi: Workshop MikroTik Fundamental (Juli 2024).',
    ],
  },
  gallery: [
    {
      src: './assets/avatar/foto-wisuda.jpg',
      title: { en: 'Graduation Portrait — Alvin Kafrawi, S.Kom.', id: 'Potret Kelulusan — Alvin Kafrawi, S.Kom.' },
      date: '2026',
      location: 'STMIK Syaikh Zainuddin NW Anjani',
    },
    {
      src: './assets/activities/9.jpeg',
      title: { en: 'Bachelor Graduation Ceremony', id: 'Prosesi Wisuda Sarjana S1' },
      date: '2026',
      location: 'STMIK Syaikh Zainuddin NW Anjani',
    },
  ],
};

export const ACHIEVEMENTS: AchievementData[] = [
  {
    id: 'peka24',
    title: {
      en: 'Chief Committee — PEKA24 Campus & Academic Orientation',
      id: 'Ketua Panitia Pelaksana — PEKA24',
    },
    issuer: 'STMIK Syaikh Zainuddin NW Anjani',
    date: 'Aug 2024',
    category: { en: 'Leadership', id: 'Kepemimpinan' },
    image: './assets/certificates/Sertifikat Panitia PEKA24.jpeg',
    verified: true,
  },
  {
    id: 'bem-board',
    title: {
      en: 'Student Executive Board (BEM) Appreciation Charter',
      id: 'Piagam Penghargaan Pengurus BEM (2023–2025)',
    },
    issuer: 'STMIK Syaikh Zainuddin NW Anjani',
    date: 'Feb 2025',
    category: { en: 'Organization', id: 'Organisasi' },
    image: './assets/certificates/Sertifikat Pengurus BEM.jpeg',
    verified: true,
  },
  {
    id: 'mikrotik',
    title: {
      en: 'Workshop MikroTik Fundamental — ICT Training',
      id: 'Workshop MikroTik Fundamental',
    },
    issuer: 'BEM STMIK Syaikh Zainuddin NW Anjani',
    date: 'Jul 2024',
    category: { en: 'Networking', id: 'Jaringan' },
    image: './assets/certificates/Sertifikat Mikrotik.jpeg',
    verified: true,
  },
  {
    id: 'barista-bpvp',
    title: {
      en: 'Competency Training — Coffee Beverage Crafting (180 Hours)',
      id: 'Pelatihan Berbasis Kompetensi — Barista (180 JP)',
    },
    issuer: 'BPVP Lombok Timur · Kemnaker RI',
    date: 'Oct 2026',
    category: { en: 'Vocational', id: 'Vokasi Kemnaker' },
    image: './assets/certificates/Sertifikat Pelatihan Barista.jpeg',
    verified: true,
  },
  {
    id: 'content-creator',
    title: {
      en: 'West Nusa Tenggara YouTube Content Creator Competition',
      id: 'Lomba Konten Kreator YouTube Se-NTB',
    },
    issuer: 'YouTuber Lotim Community (YLC)',
    date: 'Aug 2022',
    category: { en: 'Creative Media', id: 'Kreatif' },
    image: './assets/certificates/Sertifikat Lomba Konten Kreator.jpeg',
    verified: true,
  },
];

export const ACTIVITIES_GALLERY: GalleryItem[] = [
  {
    src: './assets/activities/9.jpeg',
    title: { en: 'Bachelor Graduation Ceremony (S.Kom.)', id: 'Prosesi Wisuda Sarjana S.Kom.' },
    date: '2026',
    location: 'STMIK Syaikh Zainuddin NW Anjani',
    caption: { en: 'Receiving Bachelor of Computer Science diploma on stage.', id: 'Penyerahan ijazah Sarjana Sistem Informasi di panggung wisuda.' },
  },
  {
    src: './assets/activities/8.jpeg',
    title: { en: 'BPVP Lombok Timur Cohort Graduation', id: 'Kelulusan Pelatihan BPVP Lombok Timur' },
    date: 'Oct 2026',
    location: 'BPVP Lombok Timur, Kemnaker RI',
    caption: { en: 'Graduating with national competency certification from Kemnaker RI.', id: 'Foto bersama kelulusan pelatihan berbasis kompetensi BPVP Lotim.' },
  },
  {
    src: './assets/activities/1.jpeg',
    title: { en: 'BPVP National Vocational Selection', id: 'Seleksi Pelatihan Vokasi Nasional BPVP' },
    date: '2026',
    location: 'BPVP Lombok Timur',
    caption: { en: 'Attending national vocational training selection at BPVP Auditorium.', id: 'Mengikuti seleksi calon peserta pelatihan vokasi nasional.' },
  },
  {
    src: './assets/activities/2.jpeg',
    title: { en: 'PEKA24 Chief Committee Duties', id: 'Ketua Panitia Acara PEKA24' },
    date: 'Aug 2024',
    location: 'STMIK Syaikh Zainuddin NW Anjani',
    caption: { en: 'Standing alongside campus leadership during PEKA 2024 opening.', id: 'Bersama jajaran pimpinan kampus pada pembukaan PEKA 2024.' },
  },
  {
    src: './assets/activities/3.jpeg',
    title: { en: 'BEM Leadership & Discussion Panel', id: 'Panel Diskusi & Kepengurusan BEM' },
    date: 'Aug 2024',
    location: 'STMIK Syaikh Zainuddin NW Anjani',
    caption: { en: 'Speaking during student organization briefing and academic event.', id: 'Menyampaikan arahan pada kegiatan organisasi mahasiswa.' },
  },
  {
    src: './assets/activities/5.jpeg',
    title: { en: 'National Seminar — Gen Z Digital Investment', id: 'Seminar Nasional — Generasi Z Cerdas Berinvestasi' },
    date: '2023',
    location: 'Gedung Dome Universitas Mataram',
    caption: { en: 'Participating in national digital literacy & investment seminar.', id: 'Menghadiri seminar nasional literasi digital di Universitas Mataram.' },
  },
  {
    src: './assets/activities/6.jpeg',
    title: { en: 'Workshop Digital For Milenial', id: 'Workshop Digital For Milenial' },
    date: 'Jun 2022',
    location: 'Lombok Timur, NTB',
    caption: { en: 'IT & multimedia youth workshop: Muda Gemar IT, Berkarya Untuk Negeri.', id: 'Kegiatan workshop teknologi informasi dan multimedia.' },
  },
  {
    src: './assets/activities/4.jpeg',
    title: { en: 'Academic & Presentation Design (Warung Digital)', id: 'Desain Presentasi & Dokumen (Warung Digital)' },
    date: '2025',
    location: 'Mataram, NTB',
    caption: { en: 'Crafting custom PowerPoint morph slides and client deliverables.', id: 'Pengerjaan proyek desain presentasi PowerPoint klien.' },
  },
  
];

export const TESTIMONIALS: TestimonialData[] = [
  {
    id: 't1',
    quote: {
      en: "Alvin built our Muroja'ah web app with Speech Recognition beyond expectations. He listened patiently to every revision and delivered a smooth, ready-to-use system.",
      id: "Alvin membangun aplikasi web Muroja'ah berbasis Speech Recognition melebihi ekspektasi kami. Sangat komunikatif menerima masukan revisi hingga sistem berjalan lancar.",
    },
    name: 'Najma H.',
    role: { en: "Client · Muroja'ah Al-Qur'an Web", id: "Klien · Web Muroja'ah Al-Qur'an" },
    initials: 'NH',
    accent: 'bg-emerald-600',
    likes: 5,
  },
  {
    id: 't2',
    quote: {
      en: 'The Ayo Kenal Hewan Android app made learning fun and interactive for our kindergarten students. Clean design, responsive buttons, and easy for kids to navigate.',
      id: 'Aplikasi Android Ayo Kenal Hewan membuat pembelajaran anak TK jauh lebih menyenangkan dan interaktif. Tampilannya cerah dan mudah digunakan anak-anak.',
    },
    name: 'Guru TK Daruttamam',
    role: { en: 'Client · TK Daruttamam NW Tampih', id: 'Mitra · TK Daruttamam NW Tampih' },
    initials: 'TD',
    accent: 'bg-blue-600',
    likes: 4,
  },
  {
    id: 't3',
    quote: {
      en: 'Reliable, fast learner, and disciplined both in field network troubleshooting and campus organization leadership. Always sees every responsibility through to completion.',
      id: 'Cepat belajar, teliti, dan bertanggung jawab baik saat menangani gangguan jaringan di lapangan maupun saat memimpin kepanitiaan kampus hingga tuntas.',
    },
    name: 'Rekan Tim SBR & BEM',
    role: { en: 'Field & Organization Partner', id: 'Rekan Lapangan & Organisasi' },
    initials: 'SB',
    accent: 'bg-indigo-600',
    likes: 6,
  },
];

export const ROADMAP_ITEMS = [
  {
    year: '2022',
    title: { en: 'Started B.Sc. in Information Systems', id: 'Memulai S1 Sistem Informasi' },
    desc: {
      en: 'Enrolled at STMIK Syaikh Zainuddin NW Anjani and joined creative digital workshops & content creator competitions.',
      id: 'Masuk STMIK Syaikh Zainuddin NW Anjani serta aktif mengikuti workshop IT dan lomba konten kreator Se-NTB.',
    },
    status: 'done' as const,
  },
  {
    year: '2023 - 2024',
    title: { en: 'BEM Leadership & MikroTik Training', id: 'Kepengurusan BEM & Pelatihan MikroTik' },
    desc: {
      en: 'Joined BEM Education & HR Ministry, completed Workshop MikroTik Fundamental, and led PEKA24 as Chief Committee Chairman.',
      id: 'Menjadi pengurus BEM Divisi Pendidikan & SDM, mengikuti Workshop MikroTik Fundamental, dan menjadi Ketua Panitia PEKA24.',
    },
    status: 'done' as const,
  },
  {
    year: '2025',
    title: { en: 'Warung Digital & WiFi Technician PKL', id: 'Pendirian Warung Digital & PKL Teknisi WiFi' },
    desc: {
      en: 'Launched Warung Digital freelance studio (Speech Recognition web & Android apps) while completing PKL at PT. Sinar Bintang Rinjani.',
      id: 'Mendirikan usaha jasa digital Warung Digital (aplikasi web Speech Recognition & Android) sekaligus PKL Teknisi WiFi di PT. Sinar Bintang Rinjani.',
    },
    status: 'done' as const,
  },
  {
    year: '2026',
    title: { en: 'IoT Thesis, Graduation (GPA 3.52) & BPVP', id: 'Skripsi IoT, Wisuda (IPK 3,52) & Sertifikasi BPVP' },
    desc: {
      en: 'Delivered IoT RFID + WhatsApp Attendance System, graduated with GPA 3.52, and completed 180-hour BPVP Kemnaker training.',
      id: 'Menyelesaikan skripsi Sistem Absensi IoT RFID + WhatsApp, lulus S.Kom. dengan IPK 3,52, dan lulus pelatihan kompetensi BPVP Kemnaker.',
    },
    status: 'done' as const,
  },
  {
    year: 'Next',
    title: { en: 'MagangHub / Full-Stack & IT Career', id: 'Program MagangHub & Karier Profesional IT' },
    desc: {
      en: 'Ready to contribute in software development, IT systems, IoT integration, and network operations.',
      id: 'Siap berkontribusi profesional di bidang pengembangan aplikasi, sistem informasi, integrasi IoT, dan operasional TI.',
    },
    status: 'active' as const,
  },
];
