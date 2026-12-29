import type { TechLogoId } from '../components/TechLogo';

export type ProjectCategory = 'mobile-game' | 'web-backend';
export type VideoPlatform = 'tiktok' | 'instagram';

export interface ClientPartner {
  id: 'pelita-sbmps' | 'yuhlez';
  name: string;
  subtitle: string;
  collaborationScope: string;
  projectCountLabel: string;
  handle: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  logoAlt: string;
  logoShape: 'wide' | 'circle';
}

export interface AnimationWorkItem {
  id: string;
  clientId: ClientPartner['id'];
  clientName: string;
  clientHandle: string;
  shortLabel: string;
  title: string;
  categoryLabel: string;
  summary: string;
  captionExcerpt: string;
  platform: VideoPlatform;
  platformLabel: string;
  originalUrl?: string;
  previewVideo: string;
  poster: string;
  clipDuration: string;
  fullDuration: string;
  aspectRatio: '9:16';
  year?: string;
}

export interface ProjectPillar {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  category: ProjectCategory;
  featured?: boolean;
  summary: string;
  problem: string;
  solution: string;
  pillars?: ProjectPillar[];
  architectureLayers?: Array<{ layer: string; spec: string }>;
  previewMetrics?: Array<{ label: string; value: string }>;
  stack: string[];
  image?: string;
  imageAlt?: string;
  imagePlaceholderSlot: string;
  externalLink?: {
    label: string;
    shortLabel?: string;
    href: string;
  };
}

export interface SkillGroup {
  category: string;
  focus: string;
  items: Array<{ name: string; logoId: TechLogoId }>;
}

export interface LeadershipItem {
  period: string;
  role: string;
  organization: string;
  points: string[];
  tags: string[];
}

export interface AchievementItem {
  id: string;
  medal: string;
  predicate: string;
  field: string;
  event: string;
  level: string;
  date: string;
  location: string;
  organizer: string;
  foundation: string;
  certificateNumber: string;
  certificatePdf: string;
}

export const PROFILE = {
  fullName: 'Mukhammad Raihan Ahnaf',
  shortName: 'Raihan',
  wordmark: 'RAIHAN',
  role: 'Web, Mobile & Backend Developer',
  heroRoles: [
    'Web & Backend Developer',
    'Mobile & Game Developer',
    'XII RPL Student',
    'AI Development Enthusiast',
  ],
  schoolShort: 'Kelas XII RPL, SMKN 1 Dukuhturi',
  locationShort: 'Tegal, Jawa Tengah',
  birthPlaceDate: 'Tegal, 13 April 2009',
  birthPlaceDateFull: 'Tegal, Jawa Tengah, 13 April 2009',
  domicile: 'Tegal, Jawa Tengah, Indonesia',
  education: {
    school: 'SMKN 1 Dukuhturi',
    period: '2024-2027',
    major: 'Rekayasa Perangkat Lunak (RPL), Kelas XII',
    focus:
      'Pengembangan aplikasi web dan mobile (frontend & backend), perancangan basis data relasional, keamanan API, serta implementasi teknologi modern untuk kebutuhan organisasi dan akademik.',
  },
  heroSummary:
    'Siswa kelas XII Rekayasa Perangkat Lunak (RPL) di SMKN 1 Dukuhturi yang terbiasa mengubah persoalan sehari-hari menjadi solusi digital yang fungsional, rapi, dan langsung terasa manfaatnya, mulai dari sistem e-voting sekolah hingga aplikasi Android privat dengan integrasi smartwatch BLE dan game 2D real-time.',
  whoAmI:
    'Saya adalah siswa kelas XII jurusan Rekayasa Perangkat Lunak (RPL) di SMKN 1 Dukuhturi yang bergerak di titik temu antara pengembangan perangkat lunak dan kepemimpinan organisasi.',
  myApproach:
    'Saya mengutamakan struktur basis data dan keamanan API yang rapi, antarmuka yang nyaman dipakai di berbagai layar, pengujian otomatis terarah, serta pemanfaatan teknologi AI untuk membangun solusi yang nyata.',
  heroPortrait: {
    src: '/images/hero-raihan.jpg',
    width: 900,
    height: 1600,
    alt: 'Potret Mukhammad Raihan Ahnaf berseragam SMKN 1 Dukuhturi',
  },
  portrait: {
    src: '/images/profile-raihan.jpg',
    width: 1440,
    height: 1920,
    alt: 'Potret studio Mukhammad Raihan Ahnaf mengenakan seragam SMKN 1 Dukuhturi, jaket hitam, selempang Mitramuda, dan medali dengan beberapa piagam penghargaan nasional',
    caption: 'Mukhammad Raihan Ahnaf · Peraih Medali Nasional KSI-HP & OSN-AT 2025',
  },
  heroBadges: [
    {
      id: 'dev',
      title: 'Web, Mobile & Backend Dev',
      subtitle: 'Laravel · Flutter · Kotlin · Rust',
      accent: 'navy' as const,
    },
    {
      id: 'olympiad',
      title: '2x National Olympiad Medalist',
      subtitle: 'Emas KSI-HP & Perak OSN-AT 2025',
      accent: 'maroon' as const,
    },
    {
      id: 'leadership',
      title: 'Wakil Ketua OSIS & Duta Intelegensia',
      subtitle: 'SMKN 1 Dukuhturi (2025-2027)',
      accent: 'navy' as const,
    },
  ],
  contact: {
    email: 'raihanahnaf0901@gmail.com',
    github: 'https://github.com/raihanahnaf0901-lgtm',
    githubHandle: 'raihanahnaf0901-lgtm',
    linkedin: '',
    linkedinName: 'Raihan',
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rainara',
    title: 'Aplikasi Rainara',
    subtitle: 'Aplikasi Mobile Privat, Smartwatch BLE & Game 2D Real-Time (Desa Kita)',
    role: 'Creator · Full-Stack Mobile & Backend Developer',
    period: '2026',
    category: 'mobile-game',
    featured: true,
    summary:
      'Aplikasi mobile privat berbasis Android dan REST API yang dirancang khusus untuk ruang komunikasi, pelacakan kesehatan, penyimpanan kenangan, serta permainan kooperatif 2D real-time (Desa Kita) bagi dua pengguna secara aman dan terisolasi.',
    problem:
      'Kebutuhan ruang digital privat bagi dua pengguna yang menyatukan pelacakan kesehatan wearable, arsip kenangan, komunikasi real-time, serta aktivitas bermain bersama secara aman tanpa ketergantungan pada server publik terbuka.',
    solution:
      'Memegang peran end-to-end mulai dari perancangan produk (PRD), REST API Laravel Sanctum, aplikasi Android Flutter + modul native Kotlin BLE/Health Connect, game kooperatif 2D Flame Engine + suara WebRTC (STUN/TURN), uji otomatis PHPUnit, hingga deployment server privat Apache/MariaDB lewat Tailscale Serve HTTPS dan rilis APK bertanda tangan v2.',
    pillars: [
      {
        label: 'Backend & Keamanan Data',
        detail:
          'REST API Laravel Sanctum, verifikasi & pemulihan akun via SMTP TLS, kontrol izin berbagi data per kategori (sharing grants), penyimpanan media privat & ekspor arsip ZIP terisolasi, transaksi atomik + idempotency key, serta uji otomatis PHPUnit.',
      },
      {
        label: 'Mobile & Integrasi Perangkat',
        detail:
          'Antarmuka Android Flutter (Beranda, Check-in Mood, Kesehatan & Rekap mingguan/bulanan, Kenangan, Pengingat, Profil) dan modul native Kotlin untuk koneksi BLE smartwatch (detak jantung, tidur, langkah otomatis, sambung ulang otomatis) serta Health Connect terenkripsi.',
      },
      {
        label: 'Game 2D & Suara Real-Time (Desa Kita)',
        detail:
          'Peta desa 2D landscape dengan Flame Engine, kendali joystick, 5 zona eksplorasi, ekonomi & inventaris bersama, memancing, sinkronisasi gerak live, emote & balon chat terenkripsi di cache, siklus siang-sore-malam, dekorasi drag-and-drop, peliharaan desa, dan suara WebRTC (STUN & TURN).',
      },
      {
        label: 'Deployment Privat & Operasional',
        detail:
          'Server produksi privat Apache, MariaDB, penjadwal Laravel, dan Tailscale Serve HTTPS tanpa ekspos publik, dilengkapi skrip PowerShell untuk pengelolaan server, konfigurasi SMTP/TURN, pemeriksaan rilis, dan build APK bertanda tangan v2.',
      },
    ],
    architectureLayers: [
      {
        layer: 'Android Client',
        spec: 'Flutter · Dart · Kotlin BLE & Health Connect · Encrypted Cache',
      },
      {
        layer: 'Game & Voice',
        spec: 'Flame Engine (5 Zona Desa Kita) · Live Sync · WebRTC (STUN/TURN)',
      },
      {
        layer: 'Backend API',
        spec: 'Laravel Sanctum · OpenAPI · MariaDB · Atomic Tx + Idempotency · PHPUnit',
      },
      {
        layer: 'Private Ops',
        spec: 'Apache · Tailscale Serve HTTPS · PowerShell Ops · Signed APK v2',
      },
    ],
    stack: [
      'Flutter',
      'Dart',
      'Flame Engine',
      'Kotlin (BLE & Health Connect)',
      'WebRTC (STUN/TURN)',
      'Laravel',
      'PHP',
      'MariaDB/MySQL',
      'REST API (OpenAPI)',
      'Tailscale Serve (HTTPS)',
      'PHPUnit',
    ],
    image: '/images/projects/rainara.jpg',
    imageAlt: 'Banner Aplikasi Rainara dengan lambang hati konstelasi biru di atas latar Deep Navy',
    imagePlaceholderSlot: 'public/images/projects/rainara.jpg',
  },
  {
    id: 'sintas',
    title: 'SINTAS',
    subtitle: 'Sistem Informasi Nilai Tugas dan Aktivitas Siswa',
    role: 'Backend Developer',
    period: '2025/2026',
    category: 'web-backend',
    summary:
      'Aplikasi web manajemen akademik berbasis Laravel dan React yang dikembangkan secara kolaboratif untuk mendigitalisasi pengelolaan nilai tugas dan aktivitas siswa secara terpusat.',
    problem:
      'Pengelolaan nilai tugas dan catatan aktivitas siswa yang tersebar menyulitkan pemantauan terpusat antara pengajar dan antarmuka akademik.',
    solution:
      'Bertanggung jawab di sisi backend, mencakup perancangan struktur basis data melalui migrations, penyediaan data uji (seeders), serta implementasi autentikasi API agar pertukaran data dengan frontend React berjalan aman dan terstruktur.',
    previewMetrics: [
      { label: 'Cakupan Peran', value: 'Database Migrations & Seeders' },
      { label: 'Keamanan', value: 'REST API Authentication' },
      { label: 'Arsitektur', value: 'Laravel Backend + React Client' },
    ],
    stack: ['Laravel', 'MySQL', 'REST API'],
    image: '/images/projects/sintas.jpg',
    imageAlt: 'Banner proyek SINTAS Belajar Lebih Terarah pada latar Deep Navy',
    imagePlaceholderSlot: 'public/images/projects/sintas.jpg',
    externalLink: {
      label: 'Tonton Demo SINTAS (YouTube)',
      shortLabel: 'Tonton Demo (YouTube)',
      href: 'https://youtu.be/gbctXhlfGEg',
    },
  },
  {
    id: 'voting-osis',
    title: 'Website Pemilihan Ketua OSIS',
    subtitle: 'SMKN 1 Dukuhturi · Periode 2026/2027',
    role: 'Web Developer',
    period: '2026/2027',
    category: 'web-backend',
    summary:
      'Platform e-voting berbasis web untuk mendigitalisasi pemilihan Ketua OSIS dengan validasi NIS dan pencatatan suara real-time menggunakan Firebase Firestore.',
    problem:
      'Rekapitulasi manual pemilihan Ketua OSIS menyita waktu lama dan rawan kesalahan hitung serta kerumitan verifikasi pemilih.',
    solution:
      'Membangun platform e-voting web dengan validasi Nomor Induk Siswa (NIS) dan pengelolaan data real-time Firebase Firestore agar setiap suara tercatat akurat, terverifikasi, dan transparan.',
    previewMetrics: [
      { label: 'Verifikasi', value: 'Validasi NIS Pemilih' },
      { label: 'Data', value: 'Real-Time Firebase Firestore' },
      { label: 'Publikasi', value: 'Liputan Resmi SMKN 1 Dukuhturi' },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Firebase Firestore'],
    image: '/images/projects/voting-osis.jpg',
    imageAlt: 'Banner KPO Komisi Pemilihan OSIS untuk Website Pemilihan Ketua OSIS SMKN 1 Dukuhturi',
    imagePlaceholderSlot: 'public/images/projects/voting-osis.jpg',
    externalLink: {
      label: 'Baca Liputan Resmi SMKN 1 Dukuhturi',
      shortLabel: 'Liputan Resmi Sekolah',
      href: 'https://smknegeri1dukuhturi.sch.id/karya-anak-osis-smk-negeri-1-dukuhturi-warnai-pemilihan-ketua-osis-berbasis-digital/',
    },
  },
  {
    id: 'voting-kelas',
    title: 'Website Voting Gelar Siswa Kelas',
    subtitle: 'E-Voting 19 Kategori Gelar untuk 36 Siswa (2026)',
    role: 'Web Developer',
    period: '2026',
    category: 'web-backend',
    summary:
      'Aplikasi e-voting dengan portal pemilih dan dashboard admin terpisah, validasi nama lengkap & NIS, filter kandidat otomatis sesuai gender, serta logika penentuan pemenang berjenjang (cascading).',
    problem:
      'Pemilihan banyak kategori gelar kelas sering menimbulkan pemenang ganda dan sulit dikontrol tanpa pemisahan portal pemilih serta admin.',
    solution:
      'Mengembangkan portal pemilih dan dashboard admin terpisah di atas Firebase Hosting & Database, menerapkan validasi nama lengkap serta NIS, penyaringan kandidat otomatis berdasarkan gender, hingga algoritma cascading winner agar satu siswa tidak meraih gelar ganda.',
    previewMetrics: [
      { label: 'Skala', value: '19 Kategori · 36 Siswa' },
      { label: 'Akses', value: 'Portal Pemilih & Dashboard Admin' },
      { label: 'Algoritma', value: 'Gender Filter + Cascading Winner' },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Firebase Hosting', 'Firebase Database'],
    image: '/images/projects/voting-kelas.jpg',
    imageAlt: 'Banner XII RPL 2026-2027 untuk Website Voting Gelar Siswa Kelas',
    imagePlaceholderSlot: 'public/images/projects/voting-kelas.jpg',
    externalLink: {
      label: 'Buka Website Voting Gelar Siswa Kelas',
      shortLabel: 'Buka Website Live',
      href: 'https://voting-kelas-2026.web.app/index.html',
    },
  },
];

export const CLIENT_PARTNERS: ClientPartner[] = [
  {
    id: 'pelita-sbmps',
    name: 'Pelita Indonesia (SBMPS)',
    subtitle: 'Perkumpulan Politeknik Swasta Indonesia',
    collaborationScope: 'Video Animasi Promosi & Informasi',
    projectCountLabel: '1 Karya Video',
    handle: '@sbmps.id',
    logo: '/images/clients/pelita-logo.png',
    logoWidth: 800,
    logoHeight: 286,
    logoAlt: 'Logo resmi Pelita Indonesia Perkumpulan Politeknik Swasta Indonesia',
    logoShape: 'wide',
  },
  {
    id: 'yuhlez',
    name: 'YUHLEZ Software House',
    subtitle: 'Software House & Layanan Platform Digital',
    collaborationScope: 'Konten Animasi 3D Edukasi & Promosi Digital',
    projectCountLabel: '5 Karya Video',
    handle: '@yuhlez',
    logo: '/images/clients/yuhlez-logo.png',
    logoWidth: 512,
    logoHeight: 512,
    logoAlt: 'Logo resmi YUHLEZ Software House',
    logoShape: 'circle',
  },
];

export const ANIMATION_WORKS: AnimationWorkItem[] = [
  {
    id: 'sbmps-pelita-pendaftaran',
    clientId: 'pelita-sbmps',
    clientName: 'Pelita Indonesia (SBMPS)',
    clientHandle: '@sbmps.id',
    shortLabel: 'SBMPS',
    title: 'Kampanye Informasi Pendaftaran SBMPS',
    categoryLabel: 'Promosi Pendidikan',
    summary:
      'Video animasi informasi pendaftaran terpadu 80+ politeknik swasta di seluruh Indonesia melalui satu portal resmi SBMPS milik Pelita Indonesia.',
    captionExcerpt:
      'Mau coba 3 politeknik swasta, masa harus daftar 3 kali? Pakai SBMPS aja. 80+ politeknik swasta satu Indonesia.',
    platform: 'tiktok',
    platformLabel: 'TikTok',
    originalUrl:
      'https://www.tiktok.com/@sbmps.id/video/7723853096203341077?is_from_webapp=1&sender_device=pc&web_id=7696824955316651540',
    previewVideo: '/videos/sbmps-pelita.mp4',
    poster: '/images/videos/sbmps-pelita.jpg',
    clipDuration: '00:20',
    fullDuration: '00:45',
    aspectRatio: '9:16',
    year: '2026',
  },
  {
    id: 'yuhlez-rust',
    clientId: 'yuhlez',
    clientName: 'YUHLEZ Software House',
    clientHandle: '@yuhlez',
    shortLabel: 'Serba Rust',
    title: 'Kenapa Sekarang Serba Rust?',
    categoryLabel: 'Tren Tech 2026',
    summary:
      'Video animasi karakter 3D dan motion graphics yang membahas adopsi bahasa pemrograman Rust di Discord, Cloudflare, Bun, hingga Claude.',
    captionExcerpt:
      'Tren Tech 2026: Kenapa sekarang serba Rust? Padahal Rust sudah versi stabil sejak 2015.',
    platform: 'instagram',
    platformLabel: 'Instagram Reels',
    originalUrl:
      'https://www.instagram.com/reel/DhZVZYNoYRi/?cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    previewVideo: '/videos/yuhlez-rust.mp4',
    poster: '/images/videos/yuhlez-rust.jpg',
    clipDuration: '00:15',
    fullDuration: '01:26',
    aspectRatio: '9:16',
    year: '2026',
  },
  {
    id: 'yuhlez-laravel',
    clientId: 'yuhlez',
    clientName: 'YUHLEZ Software House',
    clientHandle: '@yuhlez',
    shortLabel: 'Laravel + Go',
    title: 'Laravel + Rust + Go Sekarang Hadir',
    categoryLabel: 'Edukasi Backend',
    summary:
      'Video animasi edukasi mengenai perkembangan ekosistem PHP dan Laravel berdampingan dengan Rust serta Go untuk audiens developer YUHLEZ.',
    captionExcerpt:
      'Anak PHP jangan panik dulu! Laravel sekarang ada Rust & Go. Kalian tim PHP, Rust, apa Go?',
    platform: 'instagram',
    platformLabel: 'Instagram Reels',
    originalUrl:
      'https://www.instagram.com/reel/Dg9Z8uGxliA/?jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    previewVideo: '/videos/yuhlez-laravel.mp4',
    poster: '/images/videos/yuhlez-laravel.jpg',
    clipDuration: '00:15',
    fullDuration: '01:21',
    aspectRatio: '9:16',
    year: '2026',
  },
  {
    id: 'yuhlez-ui',
    clientId: 'yuhlez',
    clientName: 'YUHLEZ Software House',
    clientHandle: '@yuhlez',
    shortLabel: 'UI vs Fungsi',
    title: 'Tampilan Bagus != Aplikasi Bagus?',
    categoryLabel: 'Arsitektur Sistem',
    summary:
      'Animasi 3D beserta mockup perangkat yang mengulas pentingnya keseimbangan antara desain UI dan fondasi arsitektur aplikasi di YUHLEZ.',
    captionExcerpt:
      'Tampilan vs Fungsi: Tampilan bagus belum tentu aplikasi bagus. Yuh buat aplikasi di YUHLEZ Software House.',
    platform: 'instagram',
    platformLabel: 'Instagram Reels',
    originalUrl:
      'https://www.instagram.com/reel/DhB52kQNT9J/?bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    previewVideo: '/videos/yuhlez-ui.mp4',
    poster: '/images/videos/yuhlez-ui.jpg',
    clipDuration: '00:15',
    fullDuration: '01:30',
    aspectRatio: '9:16',
    year: '2026',
  },
  {
    id: 'yuhlez-ai',
    clientId: 'yuhlez',
    clientName: 'YUHLEZ Software House',
    clientHandle: '@yuhlez',
    shortLabel: 'Tech Alert AI',
    title: 'Hacker iPhone Ngaku Kalah & AI Nolak Dimatiin',
    categoryLabel: 'Tech Alert 2026',
    summary:
      'Konten animasi 3D reflektif mengenai pesatnya kemampuan AI modern serta pentingnya kendali manusia dalam pemanfaatan teknologi.',
    captionExcerpt:
      'AI ada untuk mengkultivasi pengetahuan. Kendalinya tetap pada manusia.',
    platform: 'instagram',
    platformLabel: 'Instagram Reels',
    originalUrl:
      'https://www.instagram.com/reel/DhJoy5BtFW0/?avpt=MzRlODBiNWFlZA==',
    previewVideo: '/videos/yuhlez-ai.mp4',
    poster: '/images/videos/yuhlez-ai.jpg',
    clipDuration: '00:15',
    fullDuration: '01:12',
    aspectRatio: '9:16',
    year: '2026',
  },
  {
    id: 'yuhlez-vibe-coding',
    clientId: 'yuhlez',
    clientName: 'YUHLEZ Software House',
    clientHandle: '@yuhlez',
    shortLabel: 'Vibe Coding',
    title: 'Era Vibe Coding: Akses Project Terancam',
    categoryLabel: 'Keamanan Dev',
    summary:
      'Video animasi 3D peringatan keamanan di era vibe coding agar pengembang tetap memegang kendali penuh atas akses proyek, tidak sepenuhnya diserahkan ke AI.',
    captionExcerpt:
      'Lagi asik vibe coding? Hati-hati, akses project terancam! Jangan cuma AI yang punya akses project.',
    platform: 'instagram',
    platformLabel: 'Karya Klien',
    previewVideo: '/videos/yuhlez-vibe-coding.mp4',
    poster: '/images/videos/yuhlez-vibe-coding.jpg',
    clipDuration: '00:15',
    fullDuration: '01:30',
    aspectRatio: '9:16',
    year: '2026',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Backend & Database',
    focus:
      'Merancang arsitektur basis data, autentikasi dan keamanan API, transaksi atomik, penyimpanan real-time, serta eksplorasi pemrograman sistem dengan Rust.',
    items: [
      { name: 'Laravel', logoId: 'laravel' },
      { name: 'PHP', logoId: 'php' },
      { name: 'MariaDB / MySQL', logoId: 'mariadb-mysql' },
      { name: 'REST API', logoId: 'rest-api' },
      { name: 'OpenAPI', logoId: 'openapi' },
      { name: 'Firebase', logoId: 'firebase' },
      { name: 'Rust', logoId: 'rust' },
    ],
  },
  {
    category: 'Mobile & Game Development',
    focus:
      'Membangun aplikasi Android responsif, integrasi sensor/perangkat BLE, permainan 2D real-time, dan komunikasi suara lintas jaringan (STUN/TURN).',
    items: [
      { name: 'Flutter', logoId: 'flutter' },
      { name: 'Dart', logoId: 'dart' },
      { name: 'Flame Engine', logoId: 'flame' },
      { name: 'Kotlin BLE & Health Connect', logoId: 'kotlin' },
      { name: 'WebRTC', logoId: 'webrtc' },
    ],
  },
  {
    category: 'Frontend Web',
    focus:
      'Mengembangkan antarmuka web yang responsif, bersih, dan nyaman digunakan di berbagai ukuran layar.',
    items: [
      { name: 'HTML', logoId: 'html' },
      { name: 'CSS', logoId: 'css' },
      { name: 'JavaScript', logoId: 'javascript' },
    ],
  },
  {
    category: 'DevOps, Testing & AI',
    focus:
      'Mengelola self-hosted deployment privat, pengujian otomatis terarah, rilis APK bertanda tangan, serta alur kerja pengembangan modern berbasis AI.',
    items: [
      { name: 'Tailscale Serve HTTPS', logoId: 'tailscale' },
      { name: 'Apache', logoId: 'apache' },
      { name: 'PHPUnit', logoId: 'phpunit' },
      { name: 'Flutter Test', logoId: 'flutter-test' },
      { name: 'PowerShell', logoId: 'powershell' },
      { name: 'Laragon', logoId: 'laragon' },
      { name: 'AI Development', logoId: 'ai-dev' },
    ],
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    period: '2026/2027',
    role: 'Mas Duta Intelegensia',
    organization: 'SMKN 1 Dukuhturi',
    points: [
      'Merepresentasikan citra intelektual, literasi, dan karakter pelajar SMKN 1 Dukuhturi dalam berbagai agenda internal maupun kegiatan publik.',
      'Membangun komunikasi aktif untuk mendorong budaya belajar, pola pikir kritis, serta partisipasi positif di lingkungan siswa.',
    ],
    tags: ['Public Speaking', 'Literasi', 'Kepemimpinan'],
  },
  {
    period: '2025/2026',
    role: 'Wakil Ketua OSIS',
    organization: 'SMKN 1 Dukuhturi',
    points: [
      'Mengoordinasikan jalannya program kerja lintas divisi, jadwal tugas pengurus, serta eksekusi berbagai agenda sekolah hingga turnamen antarkelas.',
      'Menjadi penghubung antara aspirasi siswa, tim pengurus, dan pihak sekolah agar setiap program berjalan terukur dan tepat sasaran.',
      'Mendorong modernisasi alur kerja organisasi lewat pemanfaatan teknologi digital guna menggantikan proses operasional manual.',
    ],
    tags: ['Koordinasi Lintas Divisi', 'Digitalisasi', 'Manajemen Program'],
  },
  {
    period: '2024/2025',
    role: 'Anggota OSIS Divisi K3',
    organization: 'Kreativitas, Kewirausahaan, dan Keterampilan · SMKN 1 Dukuhturi',
    points: [
      'Merancang dan menjalankan program berbasis kreativitas serta kewirausahaan siswa untuk mengasah kemandirian dan keterampilan praktis di sekolah.',
      'Berkolaborasi dalam pengelolaan aktivitas unit usaha siswa serta kegiatan pengembangan bakat agar berjalan tertata rapi.',
    ],
    tags: ['Kreativitas', 'Kewirausahaan', 'Unit Usaha Siswa'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ksi-hp-2025',
    medal: 'Medali Emas',
    predicate: 'Predikat A+',
    field: 'Bidang Bahasa Indonesia',
    event: 'Kompetisi Sains Indonesia - Hari Ulang Tahun Puskanas (KSI-HP) 2025',
    level: 'Tingkat Nasional (SMA/MA/SMK)',
    date: '26 Januari 2025',
    location: 'Yogyakarta',
    organizer: 'Pusat Kejuaraan Sains Nasional (Puskanas.id)',
    foundation: 'Yayasan Berlian Hati Mulia',
    certificateNumber: '1751277/BHM-PUSKANAS/KSNI-HP/I/2025',
    certificatePdf: '/certificates/piagam-ksi-hp-2025-bahasa-indonesia.pdf',
  },
  {
    id: 'osn-at-2025',
    medal: 'Medali Perak',
    predicate: 'Predikat A',
    field: 'Bidang Informatika',
    event: 'Olimpiade Sains Nasional Awal Tahun (OSN-AT) 2025',
    level: 'Tingkat Nasional (SMA/MA/SMK)',
    date: '05 Januari 2025',
    location: 'Sumatera Utara',
    organizer: 'Festival Olimpiade Sains Nasional (FOSNAS)',
    foundation: 'Yayasan Berlian Hati Mulia',
    certificateNumber: '1758569/BHM-FOSNAS/OSN-AT-P/I/2025',
    certificatePdf: '/certificates/piagam-osn-at-2025-informatika.pdf',
  },
];

export const NAV_ITEMS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'tentang', label: 'About', href: '#tentang' },
  { id: 'pengalaman', label: 'Experience', href: '#pengalaman' },
  { id: 'proyek', label: 'Projects', href: '#proyek' },
  { id: 'kontak', label: 'Contact', href: '#kontak' },
] as const;
