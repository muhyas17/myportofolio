import type {
  ActivityItem,
  CertificateItem,
  EducationItem,
  JourneyStage,
  OwnerProfile,
  PklExperience,
  ProjectItem,
  QuizQuestion,
  SkillItem,
  WebTechItem,
} from '../types/portfolio';
import avatarRetroCreatorImg from '../assets/images/avatar_retro_creator_1795817929821.jpg';
import projectPixelExplorerImg from '../assets/images/project_pixel_explorer_1795817930724.jpg';
import projectRetroOsImg from '../assets/images/project_retro_os_1795817930285.jpg';
import projectRetroMailImg from '../assets/images/project_retromail_app_1795817931094.jpg';
import retroDeskHeroImg from '../assets/images/retro_desk_hero_1795817929268.jpg';

export const OWNER_PROFILE: OwnerProfile = {
  displayName: 'Kreator Portofolio',
  handle: '@kreator.retro',
  roleTitle: 'Frontend & UI Developer',
  location: 'Indonesia',
  currentStage: 'Lulusan SMK · Persiapan Kuliah',
  headline: 'Antarmuka web modern bernuansa komputasi klasik.',
  shortBio:
    'Lulusan SMK Rekayasa Perangkat Lunak yang berfokus pada pengembangan frontend, antarmuka retro-modern, dan produk web yang terstruktur.',
  extendedIntro:
    'Portofolio bergaya komputer klasik yang merangkum perjalanan belajar selama di SMK, pengalaman Praktik Kerja Lapangan (PKL), hingga persiapan studi lanjut di bidang teknologi web.',
  backgroundStory:
    'Ketertarikan pada antarmuka klasik berawal dari kejelasan, kesederhanaan, dan responsivitas aplikasi desktop lama, lalu dipadukan dengan teknologi web modern.',
  avatarUrl: avatarRetroCreatorImg,
  deskHeroUrl: retroDeskHeroImg,
  email: 'halo.portofolio@example.com',
  githubUrl: 'https://github.com/placeholder-username',
  githubHandle: 'github.com/kreator-retro',
  socialLinks: [
    {
      label: 'GitHub',
      handle: 'github.com/kreator-retro',
      url: 'https://github.com/placeholder-username',
      isPlaceholder: true,
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/kreator-retro',
      url: 'https://linkedin.com',
      isPlaceholder: true,
    },
    {
      label: 'Instagram',
      handle: '@kreator.retro',
      url: 'https://instagram.com',
      isPlaceholder: true,
    },
  ],
  isPlaceholder: true,
};

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'edu-smk',
    institution: 'SMK Negeri Kejuruan (RPL)',
    program: 'Rekayasa Perangkat Lunak',
    period: '2023 – 2026',
    status: 'SMK Kejuruan',
    highlights: [
      'Mempelajari pemrograman web modern, basis data relasional, serta perancangan UI/UX.',
      'Menyelesaikan proyek akhir pengembangan aplikasi web secara kolaboratif bersama tim.',
    ],
    isPlaceholder: true,
  },
  {
    id: 'edu-higher',
    institution: 'Persiapan Studi Lanjut',
    program: 'Informatika / Sistem Informasi',
    period: '2026 – Selanjutnya',
    status: 'Persiapan Kuliah',
    highlights: [
      'Memperdalam arsitektur frontend, aksesibilitas web, dan interaksi manusia-komputer.',
    ],
    isPlaceholder: true,
  },
];

export const PKL_EXPERIENCES: PklExperience[] = [
  {
    id: 'pkl-01',
    company: 'Mitra Industri Digital',
    role: 'Junior Frontend & UI Intern (PKL)',
    division: 'Divisi Produk Web',
    period: '6 Bulan',
    summary:
      'Berkontribusi bersama tim engineering dalam membangun komponen antarmuka responsif dan menguji alur penggunaan aplikasi.',
    responsibilities: [
      'Mengimplementasikan rancangan antarmuka menjadi komponen React yang rapi dan konsisten.',
      'Menguji kesesuaian tampilan di berbagai ukuran layar desktop, tablet, dan mobile.',
      'Berkolaborasi menggunakan alur kerja Git dan tinjauan kode harian tim.',
    ],
    toolsUsed: ['HTML/CSS', 'TypeScript', 'React', 'Tailwind CSS', 'Git'],
    isPlaceholder: true,
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'stage-01',
    phase: 'STAGE 01',
    title: 'Fondasi Kejuruan SMK',
    period: 'Tahun 1 – 2',
    description:
      'Logika pemrograman, semantic HTML, tata letak CSS, dan dasar desain UI.',
    progressUnits: 5,
    statusLabel: 'Selesai',
  },
  {
    id: 'stage-02',
    phase: 'STAGE 02',
    title: 'Praktik Kerja Lapangan (PKL)',
    period: 'Tahun 2 – 3',
    description:
      'Disiplin kerja tim industri, basis kode nyata, dan kualitas responsif.',
    progressUnits: 5,
    statusLabel: 'Tercapai',
  },
  {
    id: 'stage-03',
    phase: 'STAGE 03',
    title: 'Eksplorasi Karya & Transisi Kuliah',
    period: 'Saat Ini',
    description:
      'Pendalaman TypeScript, arsitektur aplikasi web, dan persiapan studi lanjut.',
    progressUnits: 4,
    statusLabel: 'Berjalan',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {name: 'HTML5 & Semantic Markup', category: 'Frontend', levelUnits: 5, levelText: 'Mahir'},
  {name: 'CSS3 & Tailwind CSS', category: 'Frontend', levelUnits: 4, levelText: 'Nyaman'},
  {name: 'TypeScript & React', category: 'Frontend', levelUnits: 4, levelText: 'Nyaman'},
  {name: 'Node.js & Express API', category: 'Backend & Tools', levelUnits: 3, levelText: 'Praktik'},
  {name: 'Git & Kolaborasi', category: 'Backend & Tools', levelUnits: 4, levelText: 'Nyaman'},
  {name: 'REST API & Validasi', category: 'Backend & Tools', levelUnits: 3, levelText: 'Praktik'},
  {name: 'UI Layout & Design System', category: 'Design & Pixel', levelUnits: 4, levelText: 'Nyaman'},
  {name: 'Retro GUI & Pixel Art', category: 'Design & Pixel', levelUnits: 4, levelText: 'Eksplorasi'},
];

export const WEB_TECH_STACK: WebTechItem[] = [
  {
    id: 'stack-ts',
    name: 'TypeScript',
    group: 'Bahasa Utama',
    roleLabel: '.ts / .tsx',
    usage: 'Menjamin keamanan tipe data di komponen antarmuka, manajemen jendela OS, hingga backend server.',
    tone: 'teal',
  },
  {
    id: 'stack-html-css',
    name: 'HTML5 & CSS3',
    group: 'Markup & Style',
    roleLabel: 'Custom Vars',
    usage: 'Struktur semantik, efek bevel klasik Win95, scanline CRT, animasi 3D, serta tema Terang dan Gelap.',
    tone: 'yellow',
  },
  {
    id: 'stack-react',
    name: 'React 19',
    group: 'Library UI',
    roleLabel: 'SPA & State',
    usage: 'Mengelola jendela interaktif (drag, z-index, minimize), navigasi multi-halaman, dan state sesi.',
    tone: 'sage',
  },
  {
    id: 'stack-tailwind',
    name: 'Tailwind CSS v4',
    group: 'Styling Grid',
    roleLabel: 'Utility-First',
    usage: 'Menyusun grid adaptif, jarak konsisten, dan tata letak responsif antara desktop dan mobile.',
    tone: 'lavender',
  },
  {
    id: 'stack-node-express',
    name: 'Node.js & Express',
    group: 'Backend Server',
    roleLabel: 'REST API',
    usage: 'Melayani aplikasi dan memproses endpoint formulir kontak (/api/contact) dengan validasi dan rate-limit.',
    tone: 'pink',
  },
  {
    id: 'stack-vite-webapis',
    name: 'Vite, Motion & Browser API',
    group: 'Build & Native',
    roleLabel: 'Audio · Battery · Canvas',
    usage: 'Bundler cepat, animasi gerak, serta API native untuk synth 8-bit, baterai 3-hati, Pixel Paint, dan Snake.',
    tone: 'yellow',
  },
];

export const SELECTED_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-01',
    title: 'Komunitas IT Sekolah',
    category: 'Komunitas',
    period: '2024 – 2025',
    description:
      'Berbagi materi dasar pembuatan halaman web statis dan tata letak responsif kepada anggota baru.',
    isPlaceholder: true,
  },
  {
    id: 'act-02',
    title: 'Kompetisi & Desain Antarmuka',
    category: 'Kompetisi',
    period: '2025',
    description:
      'Merancang prototipe aplikasi layanan siswa bersama tim kecil dari tahap riset hingga antarmuka.',
    isPlaceholder: true,
  },
  {
    id: 'act-03',
    title: 'Riset Sistem Desain Retro & Pixel HUD',
    category: 'Riset Mandiri',
    period: '2026',
    description:
      'Menerapkan pola bevel klasik 90-an agar tetap aksesibel, ringan, dan nyaman di layar sentuh.',
    isPlaceholder: false,
  },
];

export const CERTIFICATES_LIST: CertificateItem[] = [
  {
    id: 'cert-01',
    title: 'Sertifikat Praktik Kerja Lapangan (PKL)',
    issuer: 'Mitra Industri Digital',
    year: '2025',
    category: 'Industri & PKL',
    credentialId: null,
    credentialUrl: null,
    summary:
      'Menyelesaikan program Praktik Kerja Lapangan bidang pengembangan frontend web responsif.',
    isPlaceholder: true,
  },
  {
    id: 'cert-02',
    title: 'Uji Kompetensi Keahlian (UKK) RPL',
    issuer: 'SMK Kejuruan / LSP',
    year: '2026',
    category: 'Kompetensi Kejuruan',
    credentialId: null,
    credentialUrl: null,
    summary:
      'Sertifikasi kompetensi perancangan basis data relasional dan pembangunan aplikasi web.',
    isPlaceholder: true,
  },
  {
    id: 'cert-03',
    title: 'Pelatihan Pemrograman Web Modern',
    issuer: 'Program Pelatihan / Kompetisi',
    year: '2025',
    category: 'Pelatihan & Prestasi',
    credentialId: null,
    credentialUrl: null,
    summary:
      'Pencapaian dalam pelatihan pengembangan antarmuka web modern dan kolaborasi tim.',
    isPlaceholder: true,
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'proj-01',
    slug: 'retro-digital-workspace',
    title: '[PLACEHOLDER] Retro Digital Workspace OS',
    category: 'UI / Pixel',
    year: '2026',
    summary:
      'Desktop portofolio berbasis web dengan manajemen jendela klasik, tema ganda Sage & Charcoal, serta 16-bit HUD.',
    problemAndGoal:
      'Menghadirkan portofolio berkarakter OS klasik yang tetap mudah dibaca dan nyaman di layar sentuh.',
    developmentProcess: [
      'Menyusun sistem warna ganda dengan uji kontras WCAG AA.',
      'Membangun state manager jendela (drag, fokus z-index, minimize, cascade).',
      'Menyesuaikan tata letak mobile agar rapi tanpa drag paksa.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Express'],
    imageUrl: projectRetroOsImg,
    liveDemoUrl: null,
    sourceCodeUrl: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: 'proj-02',
    slug: 'school-archive-explorer',
    title: '[PLACEHOLDER] Arsip Catatan & Tugas Kejuruan',
    category: 'School / PKL',
    year: '2025',
    summary:
      'Katalog proyek dan modul praktikum SMK bergaya File Explorer dengan filter kategori dan pencarian instan.',
    problemAndGoal:
      'Memudahkan penelusuran catatan praktikum dan tugas akhir dalam satu antarmuka terstruktur.',
    developmentProcess: [
      'Mengelompokkan dokumen per mata pelajaran dan semester.',
      'Menambahkan pencarian instan serta pratinjau metadata.',
    ],
    technologies: ['TypeScript', 'React', 'CSS Grid', 'JSON Data'],
    imageUrl: projectPixelExplorerImg,
    liveDemoUrl: null,
    sourceCodeUrl: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: 'proj-03',
    slug: 'retromail-client-concept',
    title: '[PLACEHOLDER] RetroMail Contact System',
    category: 'Web Dev',
    year: '2026',
    summary:
      'Klien komunikasi bergaya desktop klasik yang terhubung dengan endpoint Express untuk validasi dan pencatatan pesan.',
    problemAndGoal:
      'Menyediakan jalur validasi server nyata agar pesan pengunjung terverifikasi, bukan simulasi statis.',
    developmentProcess: [
      'Skema validasi input di frontend dan Express API.',
      'Tombol salin email dan fallback mailto: bawaan perangkat.',
    ],
    technologies: ['Express', 'TypeScript', 'React', 'REST API'],
    imageUrl: projectRetroMailImg,
    liveDemoUrl: null,
    sourceCodeUrl: null,
    featured: true,
    isPlaceholder: true,
  },
  {
    id: 'proj-04',
    slug: 'pkl-ui-component-kit',
    title: '[PLACEHOLDER] UI Component Kit PKL',
    category: 'School / PKL',
    year: '2025',
    summary:
      'Kumpulan komponen antarmuka (tombol, input, dialog, tabel responsif) yang disusun selama PKL.',
    problemAndGoal:
      'Menjaga konsistensi ukuran tombol, fokus keyboard, dan spasi antar komponen proyek tim.',
    developmentProcess: [
      'Audit status hover, active, disabled, dan focus-visible.',
      'Dokumentasi penggunaan komponen untuk tim.',
    ],
    technologies: ['React', 'Tailwind CSS', 'Accessibility'],
    imageUrl: retroDeskHeroImg,
    liveDemoUrl: null,
    sourceCodeUrl: null,
    featured: false,
    isPlaceholder: true,
  },
];

export const RETRO_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-01',
    topic: 'Profil & Tahap Belajar',
    question:
      'Apa fokus utama perjalanan belajar pemilik pada portofolio Retro Digital Workspace ini?',
    options: [
      'Transisi dari pendidikan SMK & PKL menuju pendidikan tinggi di bidang teknologi web',
      'Pengembangan sistem operasi kernel C++ untuk server mainframe',
      'Jasa fotografi komersial pernikahan dan studio cetak',
    ],
    correctIndex: 0,
    explanation:
      'Portofolio ini mendokumentasikan fondasi SMK, pengalaman Praktik Kerja Lapangan (PKL), dan persiapan studi lanjut.',
  },
  {
    id: 'q-02',
    topic: 'Desain Retro GUI',
    question:
      'Mengapa desain tombol klasik Windows 95 mudah dikenali saat ditekan?',
    options: [
      'Menggunakan efek shadow neon melingkar dan blur transparan',
      'Membalik sudut bevel terang-gelap dan menggeser posisi konten 1-2px',
      'Menghilangkan seluruh border saat kursor diarahkan ke tombol',
    ],
    correctIndex: 1,
    explanation:
      'Efek raised dan sunken bevel membalik sisi highlight serta shadow sehingga memberi kesan tombol fisik yang benar-benar tertekan.',
  },
  {
    id: 'q-03',
    topic: 'Web Accessibility',
    question:
      'Dalam antarmuka modern yang inklusif, mengapa status benar atau salah tidak boleh hanya mengandalkan warna merah/hijau?',
    options: [
      'Agar pengguna dengan gangguan penglihatan warna tetap memahami status lewat teks dan ikon',
      'Karena CSS tidak mendukung warna merah dan hijau secara bersamaan',
      'Supaya ukuran file HTML menjadi lebih kecil dari 1 KB',
    ],
    correctIndex: 0,
    explanation:
      'Menggabungkan warna dengan label teks dan ikon memastikan aksesibilitas WCAG bagi semua pengunjung.',
  },
  {
    id: 'q-04',
    topic: 'Web Audio 8-Bit',
    question:
      'Gelombang suara dasar mana yang paling identik dengan suara chiptune konsol game 8-bit klasik?',
    options: [
      'Sub-bass sinematik multi-layer Dolby',
      'Square wave dan triangle wave dari oscillator sederhana',
      'Rekaman orkestra akustik beresolusi 24-bit',
    ],
    correctIndex: 1,
    explanation:
      'Chip suara klasik menghasilkan nada khas menggunakan gelombang Square, Triangle, Pulse, dan Noise.',
  },
  {
    id: 'q-05',
    topic: 'Arsitektur Aplikasi',
    question:
      'Apa alasan formulir kontak pada halaman /contact terhubung ke endpoint backend Express?',
    options: [
      'Agar pesan divalidasi dan dicatat secara nyata, bukan sekadar simulasi pesan sukses palsu',
      'Karena browser tidak bisa merender tag <form> tanpa Express',
      'Untuk menggantikan seluruh fungsi CSS di frontend',
    ],
    correctIndex: 0,
    explanation:
      'Validasi server memastikan setiap pesan terverifikasi dengan ID referensi dan timestamp asli sebelum dikonfirmasi.',
  },
];
