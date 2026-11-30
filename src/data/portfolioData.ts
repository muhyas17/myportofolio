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
  displayName: 'Muhammad Yazdan',
  handle: '@my_btr17',
  age: 18,
  phone: '085692208315',
  roleTitle: 'Siswa SMK TKJ · Multimedia & Web',
  location: 'Cileungsi, Bogor — Indonesia',
  currentStage: 'SMK Al-Hadiid 1 Cileungsi · 18 Tahun',
  headline:
    'Memadukan keahlian jaringan TKJ, desain multimedia, dan pemrograman web.',
  shortBio:
    'Pelajar SMK Al-Hadiid 1 Cileungsi (18 tahun) jurusan TKJ dengan pengalaman PKL di bagian Multimedia Rodja TV (Hafava Travel).',
  extendedIntro:
    'Halo, saya Muhammad Yazdan (18 tahun), siswa di SMK Al-Hadiid 1 Cileungsi dengan minat di bidang jaringan komputer, multimedia, dan pengembangan web. Ruang portofolio ini merangkum perjalanan sekolah, pengalaman PKL di Rodja TV (Hafava Travel), keahlian teknis, serta CV yang bisa langsung dilihat atau dicetak.',
  backgroundStory:
    'Selama menempuh pendidikan TKJ di SMK, saya mendalami empat pilar utama: konfigurasi MikroTik memakai Winbox, pengelolaan server Debian dan Linux, desain grafis dengan Canva, serta pemrograman web dan dasar bahasa seperti HTML, CSS, PHP, Python, dan pengenalan Java. Pengalaman PKL di tim multimedia Rodja TV (Hafava Travel) juga melatih saya bekerja rapi dan komunikatif.',
  avatarUrl: avatarRetroCreatorImg,
  deskHeroUrl: retroDeskHeroImg,
  email: 'muhyazmybtr@gmail.com',
  githubUrl: 'https://github.com/repos',
  githubHandle: 'github.com/repos',
  socialLinks: [
    {
      label: 'Instagram',
      handle: '@my_btr17',
      url: 'https://www.instagram.com/my_btr17?avpt=MTVzeGtoamtwMzRsZg==',
      isPlaceholder: false,
    },
    {
      label: 'GitHub',
      handle: 'github.com/repos',
      url: 'https://github.com/repos',
      isPlaceholder: false,
    },
    {
      label: 'WhatsApp',
      handle: '0856-9220-8315',
      url: 'https://wa.me/6285692208315',
      isPlaceholder: false,
    },
  ],
  isPlaceholder: false,
};

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'edu-smk',
    institution: 'SMK Al-Hadiid 1 Cileungsi',
    program: 'Teknik Komputer & Jaringan (TKJ)',
    period: 'Sekarang',
    status: 'Siswa Aktif',
    highlights: [
      'Mempelajari 4 pilar TKJ: konfigurasi MikroTik (Winbox), administrasi server Debian & Linux, desain grafis, serta web.',
      'Mempelajari bahasa pemrograman PHP, HTML, CSS, Python, dan dasar-dasar Java.',
    ],
    isPlaceholder: false,
  },
  {
    id: 'edu-smp',
    institution: 'SMP Ponpes Darul Atsar Al-Islamy',
    program: 'Pendidikan Menengah Pertama & Pesantren',
    period: 'Alumni',
    status: 'Lulus',
    highlights: [
      'Menyelesaikan jenjang SMP di lingkungan pondok pesantren dengan pembinaan karakter, kedisiplinan, dan kemandirian.',
    ],
    isPlaceholder: false,
  },
];

export const PKL_EXPERIENCES: PklExperience[] = [
  {
    id: 'pkl-rodja',
    company: 'Rodja TV · Unit Hafava Travel',
    role: 'Peserta PKL — Bagian Multimedia',
    division: 'Divisi Multimedia (Hafava Travel)',
    period: 'Program PKL',
    summary:
      'Menjalani Praktik Kerja Lapangan (PKL) di Rodja TV pada divisi multimedia, khususnya mendukung kebutuhan materi visual untuk unit travel umrah Hafava Travel.',
    responsibilities: [
      'Merancang dan mengolah desain publikasi serta materi visual informasi travel umrah Hafava Travel menggunakan Canva.',
      'Membantu penyiapan aset grafis dan dukungan produksi multimedia untuk kebutuhan publikasi tim.',
      'Menyesuaikan tata letak visual agar informasi jadwal, paket, dan pengumuman mudah dibaca oleh audiens.',
    ],
    toolsUsed: ['Canva', 'Desain Grafis', 'Multimedia', 'Konten Visual'],
    isPlaceholder: false,
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'stage-01',
    phase: 'STAGE 01',
    title: 'SMP Ponpes Darul Atsar Al-Islamy',
    period: 'SMP / Pesantren',
    description:
      'Menempuh pendidikan menengah pertama sekaligus membangun dasar kedisiplinan dan kemandirian.',
    progressUnits: 5,
    statusLabel: 'Lulus',
  },
  {
    id: 'stage-02',
    phase: 'STAGE 02',
    title: 'PKL Multimedia — Rodja TV (Hafava Travel)',
    period: 'Praktik Industri',
    description:
      'Terjun langsung di bagian multimedia Rodja TV untuk membantu kebutuhan visual unit travel umrah Hafava Travel.',
    progressUnits: 5,
    statusLabel: 'Tuntas',
  },
  {
    id: 'stage-03',
    phase: 'STAGE 03',
    title: 'SMK Al-Hadiid 1 Cileungsi (TKJ)',
    period: 'Sekarang',
    description:
      'Mendalami MikroTik (Winbox), Server Debian/Linux, desain grafis Canva, serta pemrograman PHP, HTML, CSS, Python, dan Java.',
    progressUnits: 4,
    statusLabel: 'Berjalan',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    name: 'Konfigurasi MikroTik (Winbox)',
    category: 'Jaringan & Linux',
    levelUnits: 4,
    levelText: 'Praktik',
  },
  {
    name: 'Server Debian & Sistem Linux',
    category: 'Jaringan & Linux',
    levelUnits: 4,
    levelText: 'Praktik',
  },
  {
    name: 'Dasar Jaringan & Manajemen IP',
    category: 'Jaringan & Linux',
    levelUnits: 4,
    levelText: 'Praktik',
  },
  {
    name: 'HTML & CSS (Web Design)',
    category: 'Pemrograman & Web',
    levelUnits: 4,
    levelText: 'Terbiasa',
  },
  {
    name: 'PHP (Web Dinamis)',
    category: 'Pemrograman & Web',
    levelUnits: 4,
    levelText: 'Praktik',
  },
  {
    name: 'Python & Dasar Java',
    category: 'Pemrograman & Web',
    levelUnits: 3,
    levelText: 'Dasar–Praktik',
  },
  {
    name: 'Desain Grafis (Canva)',
    category: 'Desain & Tools',
    levelUnits: 5,
    levelText: 'Mahir',
  },
  {
    name: 'Multimedia & Konten Publikasi',
    category: 'Desain & Tools',
    levelUnits: 4,
    levelText: 'Praktik PKL',
  },
  {
    name: 'Winbox & Terminal Debian',
    category: 'Desain & Tools',
    levelUnits: 4,
    levelText: 'Praktik',
  },
];

export const WEB_TECH_STACK: WebTechItem[] = [
  {
    id: 'stack-ts',
    name: 'TypeScript',
    group: 'Bahasa Utama',
    roleLabel: '.ts / .tsx',
    usage: 'Menjaga konsistensi tipe data dari komponen antarmuka hingga API server.',
    tone: 'teal',
  },
  {
    id: 'stack-html-css',
    name: 'HTML5 & CSS3',
    group: 'Markup & Style',
    roleLabel: 'Custom Vars',
    usage: 'Struktur semantik, bevel klasik ala desktop 90-an, efek CRT, serta tema Gelap dan Terang.',
    tone: 'yellow',
  },
  {
    id: 'stack-react',
    name: 'React 19',
    group: 'Library UI',
    roleLabel: 'SPA & State',
    usage: 'Mengatur jendela interaktif (geser, z-index, minimize), navigasi halaman, dan status sesi.',
    tone: 'sage',
  },
  {
    id: 'stack-tailwind',
    name: 'Tailwind CSS v4',
    group: 'Styling Grid',
    roleLabel: 'Utility-First',
    usage: 'Menyusun grid responsif, spasi rapi, dan tata letak yang pas di desktop maupun ponsel.',
    tone: 'lavender',
  },
  {
    id: 'stack-node-express',
    name: 'Node.js & Express',
    group: 'Backend Server',
    roleLabel: 'REST API',
    usage: 'Melayani aplikasi dan memproses pengiriman pesan di halaman kontak (/api/contact).',
    tone: 'pink',
  },
  {
    id: 'stack-vite-webapis',
    name: 'Vite, Motion & Browser API',
    group: 'Build & Native',
    roleLabel: 'Audio · Battery · Canvas',
    usage: 'Bundler cepat, animasi halus, serta API bawaan browser untuk Synth 8-bit, baterai, Pixel Paint, dan Snake.',
    tone: 'yellow',
  },
];

export const SELECTED_ACTIVITIES: ActivityItem[] = [];

export const CERTIFICATES_LIST: CertificateItem[] = [
  {
    id: 'cert-01',
    title: 'Sertifikat Praktik Kerja Lapangan (PKL)',
    issuer: 'Rodja TV — Unit Hafava Travel',
    year: '2025',
    category: 'PKL Multimedia',
    credentialId: null,
    credentialUrl: null,
    summary:
      'Menyelesaikan Praktik Kerja Lapangan (PKL) di divisi multimedia Rodja TV dengan fokus pembuatan desain dan publikasi visual Hafava Travel.',
    isPlaceholder: false,
  },
  {
    id: 'cert-02',
    title: 'Sertifikat Kompetensi Kejuruan TKJ (1)',
    issuer: 'SMK Al-Hadiid 1 Cileungsi',
    year: '2025',
    category: 'Jaringan & Server',
    credentialId: null,
    credentialUrl: null,
    summary:
      'Sertifikat pencapaian praktik kejuruan meliputi konfigurasi jaringan MikroTik (Winbox) dan administrasi server Debian Linux.',
    isPlaceholder: false,
  },
  {
    id: 'cert-03',
    title: 'Sertifikat Kompetensi Kejuruan TKJ (2)',
    issuer: 'SMK Al-Hadiid 1 Cileungsi',
    year: '2025',
    category: 'Web & Desain',
    credentialId: null,
    credentialUrl: null,
    summary:
      'Sertifikat pencapaian praktik pembuatan desain grafis dan pengembangan halaman web dasar di program keahlian TKJ.',
    isPlaceholder: false,
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'proj-01',
    slug: 'retro-arcade-portfolio',
    title: 'Website Portofolio & CV Interaktif',
    category: 'Web Dev',
    year: '2026',
    summary:
      'Website portofolio pribadi Muhammad Yazdan bergaya komputer retro lengkap dengan fitur CV siap cetak, mini-app, dan tema Gelap/Terang.',
    problemAndGoal:
      'Menyatukan profil pribadi, riwayat sekolah, pengalaman PKL, koleksi karya, serta CV dalam satu website yang unik namun tetap nyaman dibuka di HP maupun laptop.',
    developmentProcess: [
      'Menyusun tampilan desktop retro klasik di layar besar dan tata letak ringkas khusus pengguna ponsel.',
      'Menghubungkan data profil, pendidikan, keahlian TKJ, PKL, dan halaman CV yang bisa langsung dicetak ke PDF.',
      'Menambahkan mini-app interaktif: Pixel Paint, Snake, Kuis Teknis, dan 8-Bit Synth.',
    ],
    technologies: ['HTML', 'CSS', 'TypeScript', 'React', 'Tailwind CSS'],
    imageUrl: projectRetroOsImg,
    liveDemoUrl: null,
    sourceCodeUrl: 'https://github.com/repos',
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'proj-02',
    slug: 'pkl-multimedia-hafava-travel',
    title: 'Karya Desain & Multimedia Hafava Travel (PKL)',
    category: 'School / PKL',
    year: '2025',
    summary:
      'Dokumentasi dan hasil karya desain visual untuk layanan travel umrah Hafava Travel selama PKL di bagian multimedia Rodja TV.',
    problemAndGoal:
      'Menyajikan informasi program dan layanan Hafava Travel dalam format visual yang jelas, rapi, dan menarik untuk dipublikasikan.',
    developmentProcess: [
      'Mengolah materi promosi, poster informasi, dan aset konten menggunakan Canva.',
      'Menjaga keselarasan warna, tipografi, dan hierarki informasi bersama tim multimedia Rodja TV.',
    ],
    technologies: ['Canva', 'Desain Grafis', 'Multimedia'],
    imageUrl: projectPixelExplorerImg,
    liveDemoUrl: null,
    sourceCodeUrl: null,
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'proj-03',
    slug: 'lab-mikrotik-debian-tkj',
    title: 'Praktikum MikroTik (Winbox) & Server Debian',
    category: 'School / PKL',
    year: '2025',
    summary:
      'Rangkaian praktik konfigurasi router MikroTik lewat Winbox serta layanan jaringan dasar menggunakan server Debian Linux di SMK.',
    problemAndGoal:
      'Memahami manajemen alamat IP, routing dasar, firewall/NAT, serta pengaturan layanan server berbasis Linux dari nol.',
    developmentProcess: [
      'Melakukan konfigurasi antarmuka, DHCP, NAT, dan manajemen bandwidth dasar pada MikroTik via Winbox.',
      'Menginstalasi serta mengonfigurasi layanan jaringan dan web server dasar pada sistem operasi Debian Linux.',
    ],
    technologies: ['MikroTik', 'Winbox', 'Debian Linux', 'Networking'],
    imageUrl: retroDeskHeroImg,
    liveDemoUrl: null,
    sourceCodeUrl: null,
    featured: true,
    isPlaceholder: false,
  },
  {
    id: 'proj-04',
    slug: 'latihan-pemrograman-web-smk',
    title: 'Latihan Pemrograman Web & Dasar Aplikasi',
    category: 'Web Dev',
    year: '2025',
    summary:
      'Kumpulan latihan coding dan pembuatan halaman web menggunakan HTML, CSS, PHP, Python, serta pengenalan dasar bahasa Java.',
    problemAndGoal:
      'Melatih logika pemrograman terstruktur serta memahami alur pembuatan antarmuka hingga pemrosesan data di web.',
    developmentProcess: [
      'Membangun halaman web statis dan dinamis sederhana menggunakan HTML, CSS, dan PHP.',
      'Mempelajari logika pemrograman dengan Python serta pengenalan konsep dasar di Java.',
    ],
    technologies: ['HTML', 'CSS', 'PHP', 'Python', 'Java'],
    imageUrl: projectRetroMailImg,
    liveDemoUrl: null,
    sourceCodeUrl: 'https://github.com/repos',
    featured: false,
    isPlaceholder: false,
  },
];

export const RETRO_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-01',
    topic: 'MikroTik & Winbox',
    question:
      'Menu apa di Winbox yang digunakan untuk membuat aturan NAT (masquerade) agar jaringan lokal bisa terhubung ke internet?',
    options: [
      'IP → Firewall → tab NAT',
      'System → Identity → Reboot',
      'Files → Backup → Restore',
    ],
    correctIndex: 0,
    explanation:
      'Aturan srcnat dengan action masquerade diatur melalui menu IP > Firewall > NAT di Winbox.',
  },
  {
    id: 'q-02',
    topic: 'Server Debian & Linux',
    question:
      'Perintah dasar di terminal Debian/Linux untuk memperbarui daftar paket repositori sebelum menginstal aplikasi server adalah?',
    options: [
      'sudo apt update',
      'ipconfig /flushdns',
      'mkdir /etc/network',
    ],
    correctIndex: 0,
    explanation:
      'Perintah apt update menyinkronkan indeks paket terbaru dari repositori Debian sebelum instalasi atau upgrade.',
  },
  {
    id: 'q-03',
    topic: 'HTML, CSS & PHP',
    question:
      'Di antara HTML, CSS, dan PHP, mana yang dijalankan di sisi server (server-side) sebelum hasilnya dikirim ke browser?',
    options: [
      'CSS',
      'PHP',
      'HTML',
    ],
    correctIndex: 1,
    explanation:
      'PHP diproses oleh web server (seperti Apache/Nginx), sedangkan HTML dan CSS ditafsirkan langsung oleh browser.',
  },
  {
    id: 'q-04',
    topic: 'Python & Logika',
    question:
      'Hal khas apa dalam bahasa pemrograman Python yang menentukan blok kode di dalam if, for, atau fungsi?',
    options: [
      'Indentasi (spasi/tab di awal baris)',
      'Tanda titik koma wajib di setiap akhir baris',
      'Tag pembuka <?php dan ?>',
    ],
    correctIndex: 0,
    explanation:
      'Python memakai indentasi yang konsisten untuk menandai blok kode, bukan tanda kurung kurawal.',
  },
  {
    id: 'q-05',
    topic: 'Desain Grafis & Canva',
    question:
      'Mengapa kontras warna antara teks dan latar belakang sangat penting saat membuat poster di Canva?',
    options: [
      'Agar informasi utama mudah dibaca sekilas baik di layar HP maupun cetak',
      'Supaya ukuran file gambar otomatis berubah menjadi audio',
      'Karena Canva hanya mengizinkan satu jenis font per proyek',
    ],
    correctIndex: 0,
    explanation:
      'Kontras yang jelas menjaga pesan tetap terbaca nyaman dan terlihat profesional oleh pembaca.',
  },
];
