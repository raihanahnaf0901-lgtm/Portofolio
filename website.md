# Spesifikasi Website CV & Portofolio: Mukhammad Raihan Ahnaf

Dokumen ini adalah panduan teknis dan visual untuk membangun website CV dan portofolio pribadi Mukhammad Raihan Ahnaf. Spesifikasi ini menyelaraskan data CV terbaru dengan prinsip desain editorial Swiss Modernism, keterbacaan tinggi, aksesibilitas WCAG 2.2 AA, serta standar anti-slop agar setiap keputusan visual dan interaksi memiliki alasan fungsional yang jelas.

---

## 1. Arah Desain & Dial Visual

* **Design Read:** Portofolio dan CV teknis personal bergaya *editorial engineering dossier* untuk rekruter teknologi, pembimbing industri/magang, panitia lomba atau beasiswa, dan mitra kolaborasi sekolah, dalam gaya visual **Swiss Modernism Editorial** (bersih, kontras tinggi, tipografi serif + sans terstruktur), dengan dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.
* **Karakter Visual (Identity Motif):** Sistem penomoran katalog editorial dua digit (`01`, `02`, `03`, `04`, `05`) berfont monospace di sisi judul serif setiap bagian, dipadukan dengan garis pemisah arsitektural `1px` dan tata letak asimetris. Pola ini mencerminkan gabungan identitas Raihan sebagai pengembang perangkat lunak sekaligus peraih medali Bahasa Indonesia dan Mas Duta Intelegensia.
* **Penjelasan Tiga Dial:**
  * **ENERGY 2 (Balanced):** Percaya diri, rapi, dan dewasa. Tidak hambar seperti dokumen polos, tetapi tidak berlebihan seperti situs eksperimental yang mengorbankan kecepatan baca.
  * **RHYTHM 3 (Varied):** Komposisi tiap bagian berubah sesuai jenis informasinya (split asimetris di Hero, sorotan studi kasus lebar penuh + daftar terstruktur di Proyek, matriks horizontal di Keahlian Teknis, dua kolom terpisah di Kepemimpinan dan Prestasi, narasi ringkas di Tentang Saya). Tidak ada pengulangan pola "judul rata tengah + 3 kartu identik".
  * **MOTION 2 (Purposeful Transitions):** Transisi responsif pada interaksi (hover, tekan, fokus, buka/tutup modal) berdurasi 150ms hingga 220ms dan animasi masuk satu kali saat scroll (`opacity` dan `translateY(12px)` saja). Tanpa preloader buatan yang memblokir layar, tanpa animasi melayang atau berdenyut tanpa henti, dan langsung statis pada mode `prefers-reduced-motion: reduce`.

---

## 2. Rekomendasi Tech Stack & Konvensi Implementasi

* **Framework:** Vite + React 19 + TypeScript (rekomendasi utama untuk performa statis yang cepat dan ringan). Jika kelak membutuhkan API Route sisi server (misalnya untuk pengiriman email atau asisten berbasis LLM), gunakan Next.js App Router dengan versi React minimal `19.2.1+`.
* **Styling:** Tailwind CSS v4 dengan deklarasi token semantik langsung di blok CSS `@theme` (bukan nilai warna hex tersebar di komponen).
* **Ikon Antarmuka:** Phosphor Icons (`@phosphor-icons/react`) dengan ketebalan seragam `weight="regular"` (optik 1.5px) agar konsisten dengan karakter editorial dan tidak mengulang gaya ikon default generik. Untuk logo teknologi (jika ditampilkan), gunakan SVG resmi monokrom atau tanpa ikon bila label teks sudah cukup jelas.
* **Animasi:** CSS Transitions bawaan untuk seluruh interaksi dasar (`transform` dan `opacity` saja). Jika memakai Framer Motion untuk transisi modal atau kemunculan elemen saat scroll, bungkus aplikasi dengan `<MotionConfig reducedMotion="user">`.
* **Tipografi (Google Fonts, `display=swap`):**
  * **Display & Heading (`--font-display`):** `Newsreader` (weights 400, 500, 600; italic 400). Memberikan karakter editorial dan otoritas literasi yang langsung membedakan portofolio ini dari template SaaS biasa.
  * **Body & UI (`--font-sans`):** `Plus Jakarta Sans` (weights 400, 500, 600, 700). Dirancang oleh studio tipografi Indonesia (Tokotype), nyaman dibaca pada teks Bahasa Indonesia panjang maupun pendek.
  * **Data & Metadata Teknis (`--font-mono`):** `IBM Plex Mono` (weights 400, 500). Dibatasi khusus pada data faktual berukuran 12px sampai 14px (nomor indeks bagian, periode tahun, nomor piagam resmi, dan label teknis). Dilarang memakai font monospace sebagai judul hero berukuran besar.

### Contoh Token CSS (`@theme` Tailwind v4)

```css
@theme {
  /* Warna inti dan permukaan (Light Mode Editorial) */
  --color-paper: #FCFCFA;
  --color-surface: #FFFFFF;
  --color-surface-subtle: #F3F4F6;
  --color-ink: #0E1116;
  --color-ink-body: #334155;
  --color-ink-muted: #475569;
  --color-divider: #E2E8F0;
  --color-border-control: #64748B;

  /* Identitas merek dan satu aksen terukur */
  --color-navy: #0F1E3D;
  --color-navy-hover: #1A2F5A;
  --color-navy-tint: #E8EDF5;
  --color-maroon: #7A1C24;
  --color-maroon-tint: #F9EFF0;

  /* Tipografi */
  --font-display: "Newsreader", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;

  /* Radius terukur (bukan serba kapsul) */
  --radius-control: 6px;
  --radius-card: 10px;
  --radius-media: 12px;
  --radius-pill: 9999px;
}
```

---

## 3. Sistem Warna & Verifikasi Kontras (WCAG 2.2 AA)

Website menggunakan **Light Mode Editorial** sebagai mode tunggal yang matang. Alasan keputusan tema: portofolio ini berfungsi layaknya dossier teknis dan CV formal yang dibuka oleh guru, juri lomba, dan rekruter, serta siap dicetak ke PDF (`@media print`). Tidak menyertakan tombol dark mode setengah matang; apabila suatu saat dark mode ditambahkan, seluruh pasangan warna permukaan, teks, border, dan focus ring harus didefinisikan terpisah dan diverifikasi penuh (minimal 4.5:1 untuk teks dan 3:1 untuk komponen).

### Batas Penggunaan Palet
* **Warna Inti:** Netral kertas/tinta + Biru Navy (`#0F1E3D`).
* **Satu Aksen Terukur:** Maroon (`#7A1C24`). Digunakan secara hemat hanya pada 4 peran penting: penanda tautan navigasi aktif, indeks katalog bagian (`01`-`05`), penanda medali nasional atau proyek utama, dan status galat pada formulir. Dilarang menyebarkan Maroon ke semua border, tombol, bayangan, atau dekorasi latar.
* **Kepatuhan Tanpa Warna Liar:** Tidak memakai warna hijau, ungu gradien, neon, atau warna acak di luar palet. Status berhasil menggunakan pasangan Navy Tint (`#E8EDF5`) + teks Navy (`#0F1E3D`) + ikon `CheckCircle` + teks eksplisit. Status galat menggunakan Maroon Tint (`#F9EFF0`) + teks Maroon (`#7A1C24`) + ikon `WarningCircle` + teks eksplisit.

### Tabel Verifikasi Kontras (Terukur Rumus WCAG 2.x)

| Pasangan Warna | Teks / Elemen | Latar | Rasio Terukur | Status | Penggunaan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Primary Ink on Paper | `#0E1116` | `#FCFCFA` | `18.41:1` | Lulus AAA | Judul utama, nama proyek, nilai tabel |
| Body Ink on Paper | `#334155` | `#FCFCFA` | `10.08:1` | Lulus AAA | Paragraf utama dan deskripsi |
| Muted Ink on Paper | `#475569` | `#FCFCFA` | `7.38:1` | Lulus AAA | Metadata sekunder, tahun, label form |
| Muted Ink on Subtle | `#475569` | `#F3F4F6` | `6.89:1` | Lulus AA | Teks sekunder di atas kartu halus |
| White on Navy | `#FFFFFF` | `#0F1E3D` | `16.49:1` | Lulus AAA | Tombol CTA utama |
| White on Navy Hover | `#FFFFFF` | `#1A2F5A` | `13.14:1` | Lulus AAA | Hover tombol CTA utama |
| White on Maroon | `#FFFFFF` | `#7A1C24` | `10.40:1` | Lulus AAA | Badge status penting (bila latar solid) |
| Navy on Paper | `#0F1E3D` | `#FCFCFA` | `16.05:1` | Lulus AAA | Tautan teks, aksen identitas, focus ring |
| Maroon on Paper | `#7A1C24` | `#FCFCFA` | `10.13:1` | Lulus AAA | Indeks bagian, teks penanda aktif, error |
| Maroon on Maroon Tint | `#7A1C24` | `#F9EFF0` | `9.23:1` | Lulus AAA | Pesan galat dan badge medali |
| Navy on Navy Tint | `#0F1E3D` | `#E8EDF5` | `14.03:1` | Lulus AAA | Pesan sukses formulir dan tag kategori |
| Interactive Border | `#64748B` | `#FCFCFA` | `4.63:1` | Lulus UI (3:1+) | Garis tepi input form dan tombol outline |
| Structural Divider | `#E2E8F0` | `#FCFCFA` | `1.20:1` | Dekoratif saja | Garis pemisah non-interaktif antar baris |

---

## 4. Skala Tipografi, Elevasi, & Tata Letak Responsif

### Skala Tipografi Cair (`clamp()`)
Semua ukuran teks responsif mengikuti lebar layar dan mendukung pembesaran hingga 200% tanpa terpotong (`overflow: visible`, tinggi baris tanpa satuan).

* **Hero H1:** `clamp(2.25rem, 4.5vw, 3.75rem)`, `font-family: var(--font-display)`, `line-height: 1.08`, `letter-spacing: -0.02em`, `text-wrap: balance`.
* **Section H2:** `clamp(1.75rem, 3vw, 2.5rem)`, `font-family: var(--font-display)`, `line-height: 1.15`.
* **Card / Project H3:** `clamp(1.2rem, 1.8vw, 1.5rem)`, `font-family: var(--font-sans)`, `font-weight: 600`, `line-height: 1.3`.
* **Body Utama:** `1rem` (16px minimum di seluruh layar termasuk ponsel), `line-height: 1.65`, lebar baca dibatasi `max-w-[65ch]`.
* **Metadata & Label:** `0.875rem` (14px), `line-height: 1.5`. Nomor piagam dan kode teknis menggunakan `var(--font-mono)` ukuran `0.8125rem` (13px) dengan `overflow-wrap: anywhere` agar tidak memicu scroll horizontal di layar 320px-375px.

### Batas Elevasi, Radius, & Glassmorphism
* **Glassmorphism (maksimal 1 elemen):** Hanya digunakan pada header sticky saat halaman di-scroll (`bg-[#FCFCFA]/90 backdrop-blur-md border-b border-[#E2E8F0]`) agar teks di belakang navigasi tetap terpisah tanpa memutus konteks. Seluruh kartu, modal, dan panel lain memakai permukaan solid.
* **Bayangan (Shadow):** Mayoritas elemen duduk rata di atas bidang kertas dengan garis pemisah `1px`. Shadow halus hanya diberikan pada dua lapisan elevasi nyata: modal detail proyek dan panel asisten profil yang melayang di atas konten.
* **Glow:** Tidak digunakan di mana pun.
* **Border Radius:** Konsisten sesuai peran: tombol & input `6px`, kartu `10px`, bingkai media `12px`, chip filter atau tag ringkas `6px` atau `9999px` (bukan seluruh halaman serba kapsul).

### Tiga Status Responsif (Content-Driven Breakpoints)
Layout dirancang mobile-first dan diverifikasi di seluruh rentang lebar layar (bukan sekadar desktop yang diperkecil):

1. **Ponsel (`< 640px`, diuji pada `320px` dan `375px`):**
   * Semua grid melipat menjadi 1 kolom penuh dengan padding ringkas (`px-4`, jarak antar bagian `py-12`).
   * Header menampilkan wordmark di kiri dan tombol `Menu` berlabel teks jelas (bukan ikon garis tiga tanpa label) di kanan yang membuka drawer navigasi vertikal.
   * Setiap tombol, tautan menu, dan chip filter memiliki area sentuh minimal `44x44px` dengan jarak antar kontrol minimal `8px`.
   * Tidak ada teks terpotong, tidak ada `100vh` kaku yang memaksa ruang kosong, dan nol scroll horizontal (`overflow-x` bersih).
2. **Tablet & Laptop Kecil (`640px - 1023px`, diuji pada `768px` dan `900px`):**
   * Transisi terencana ke grid 2 kolom untuk proyek sekunder, daftar keahlian, dan blok kontak, sehingga tidak ada kartu tunggal yang melar berlebihan maupun grid 3 kolom yang sempit.
3. **Desktop (`>= 1024px`, diuji pada `1024px`, `1280px`, `1440px`):**
   * Kontainer utama `max-w-6xl mx-auto px-8`, jarak antar bagian bervariasi (`py-20` hingga `py-24`) sesuai ritme visual, dan grid asimetris 12 kolom (rasio 7/5, 4/8, 5/7) aktif penuh.

---

## 5. Arsitektur Halaman & Urutan Konten

Urutan bagian disusun berdasarkan kebutuhan pembaca utama (rekruter dan penilai): **identitas langsung terlihat -> bukti karya nyata paling kuat -> keahlian teknis terstruktur -> rekam jejak kepemimpinan & prestasi resmi -> profil singkat -> kontak langsung**. Tidak ada preloader penghalang, tidak ada banner marquee berjalan, dan tidak ada pengulangan bagian yang mengisi template semata.

### A. Navigasi Utama (Sticky Editorial Header)
* **Skip Link:** Tautan `<a href="#main-content">Lewati ke konten utama</a>` yang muncul jelas saat difokuskan lewat keyboard (`Tab`).
* **Struktur Header:** Bar atas penuh (`h-16`, `sticky top-0 z-40`), latar `#FCFCFA` yang berubah menjadi `#FCFCFA/90 backdrop-blur-md` saat scroll melewati 16px, dibatasi garis bawah `1px solid #E2E8F0`.
* **Elemen Kiri:** Wordmark tipografis `Raihan Ahnaf` (`Newsreader`, font-weight 600, tautan ke `#top`). Tanpa kata generik `PORTFOLIO.` dan tanpa titik dekoratif tak bermakna.
* **Elemen Tengah (Desktop `>= 768px`):** 5 tautan yang semuanya menuju bagian nyata di halaman:
  * `Proyek` (`#proyek`)
  * `Keahlian` (`#keahlian`)
  * `Pengalaman` (`#pengalaman`)
  * `Tentang` (`#tentang`)
  * `Kontak` (`#kontak`)
  * Penanda lokasi aktif memakai warna teks Maroon (`#7A1C24`) disertai garis bawah `2px` (`aria-current="location"` atau status aktif berbasis Intersection Observer) sehingga status tidak bergantung pada warna saja.
* **Elemen Kanan:** Tombol aksi sekunder `Cetak CV` (memicu `window.print()` dengan stylesheet `@media print` yang rapi, atau mengunduh `public/files/CV-Mukhammad-Raihan-Ahnaf.pdf` begitu file PDF tersedia; tidak pernah menjadi tombol kosong).
* **Mobile Drawer (`< 768px`):** Tombol `<button type="button" aria-expanded aria-controls="mobile-nav">Menu</button>` dengan ikon `List` / `X` (`aria-hidden="true"`). Drawer dapat ditutup dengan tombol tutup, klik backdrop, atau tombol `Escape`, lalu mengembalikan fokus keyboard ke tombol `Menu`.
* **Kompensasi Scroll:** Tetapkan `html { scroll-behavior: smooth; scroll-padding-top: 5.5rem; }` agar judul bagian dan elemen fokus keyboard tidak pernah tertutup header sticky.

---

### B. Hero Section (`#top`)
* **Tujuan:** Dalam 3 detik pertama, pengunjung langsung tahu siapa Raihan, apa spesialisasinya, bukti kredibilitas utamanya, dan ke mana harus klik. Tanpa preloader, tanpa efek ketik berulang (typewriter), dan tanpa kartu melayang yang menumpuk di atas foto.
* **Komposisi Desktop (Grid 12 Kolom Asimetris, 7 : 5):**
  * **Kolom Kiri (7 kolom):**
    * Baris konteks ringkas (tanpa kapsul pil, tanpa titik menyala): `Kelas XII RPL, SMKN 1 Dukuhturi · Tegal, Jawa Tengah` (`14px`, `#475569`).
    * Heading Utama (`<h1>`): `Mukhammad Raihan Ahnaf` (`Newsreader`, `#0E1116`), diikuti sub-judul tegas satu baris: `Web, Mobile & Backend Developer` (`Plus Jakarta Sans`, 600, `#0F1E3D`).
    * Paragraf pembuka singkat (maksimal 2 kalimat, langsung ke inti dari CV):
      *"Saya merancang dan membangun perangkat lunak dari persoalan nyata di sekitar saya, mulai dari sistem e-voting sekolah dan manajemen akademik berbasis web hingga aplikasi Android privat dengan integrasi smartwatch BLE dan permainan 2D real-time."*
    * **2 Tombol CTA Spesifik (bukan label generik):**
      1. CTA Utama: `Lihat Proyek Pilihan` (`<a href="#proyek">`, latar `#0F1E3D`, teks `#FFFFFF`, hover `#1A2F5A`, radius `6px`, tinggi minimal `44px`). Tanpa panah dekoratif berlebih.
      2. CTA Sekunder: `Hubungi Saya` (`<a href="#kontak">`, latar transparan, border `1px solid #64748B`, teks `#0F1E3D`, hover latar `#E8EDF5`).
    * **Lajur Fakta Terverifikasi (di bawah CTA, dipisah garis atas `1px solid #E2E8F0`):** 3 kolom data nyata dari CV (bukan angka buatan):
      * `4 Proyek Nyata` / `Rainara, SINTAS, E-Voting OSIS & Kelas`
      * `2 Medali Nasional` / `Emas Bahasa Indonesia & Perak Informatika 2025`
      * `Kepemimpinan Aktif` / `Mas Duta Intelegensia & Wakil Ketua OSIS`
  * **Kolom Kanan (5 kolom):**
    * Bingkai foto potret rasio `4:5` (`rounded-[12px]`, `border border-[#E2E8F0]`, latar `#F3F4F6`) dengan aksen garis sudut tipis Navy/Maroon yang rapi (tanpa badge melayang menutupi wajah).
    * Tag `<img src="/images/profile-raihan.jpg" alt="Potret studio Mukhammad Raihan Ahnaf..." width="1440" height="1920" fetchpriority="high">` dengan `object-cover object-[50%_20%]` (wajib tanpa `loading="lazy"` agar LCP cepat).
    * **Foto Terpilih:** `prestasi.jpeg` disalin ke `public/images/profile-raihan.jpg` (rasio asli 3:4, diframing rapi 4:5 dengan aksen vignette bawah sangat tipis menuju warna Navy agar menyatu dengan palet editorial).

---

### C. Proyek Pilihan (`#proyek`, Indeks `01`)
* **Header Bagian:** Indeks `01` (`IBM Plex Mono`, `#7A1C24`) + `<h2>Proyek Pilihan</h2>` (`Newsreader`) + filter kategori interaktif yang benar-benar menyaring daftar (`Semua`, `Mobile & Game`, `Web & Backend`) menggunakan `<button type="button" aria-pressed>`.
* **Hierarki Visual (Anti Copy-Paste Cards):** Karena bobot teknis Aplikasi Rainara jauh lebih luas dibandingkan tiga proyek web sekolah, tampilan proyek sengaja dibuat berjenjang:

#### 1. Proyek Utama (Featured Case Study, Lebar Penuh 12 Kolom)
* **Aplikasi Rainara** (2026 · Creator, Full-Stack Mobile & Backend Developer)
* **Tata Letak:** Split 6 : 6 di atas permukaan `#FFFFFF` dengan border `1px solid #E2E8F0` (`rounded-[10px]`). Penanda teks kecil di atas judul: `PROYEK UTAMA` (`IBM Plex Mono`, 12px, `#7A1C24`, latar `#F9EFF0`, tanpa glow/dot).
* **Kiri (Visual):** Pratinjau layar aplikasi / tangkapan layar nyata rasio `16:10` (`public/images/projects/rainara.webp`, explicit `width`/`height`, `loading="lazy"`, dengan fallback state rapi jika aset belum tersedia).
* **Kanan (Ringkasan Arsitektur Nyata):**
  * Ringkasan 2 kalimat: Aplikasi mobile Android privat dan REST API untuk dua pengguna terisolasi yang menggabungkan ruang komunikasi, pelacakan kesehatan smartwatch, penyimpanan kenangan, dan permainan kooperatif 2D real-time (*Desa Kita*).
  * 4 poin ringkas kontribusi nyata (disusun dalam grid 2x2 tanpa kotak bersarang):
    * **Backend & Keamanan:** Laravel Sanctum, verifikasi SMTP TLS, sharing grants per kategori, ekspor ZIP terisolasi, transaksi atomik + idempotency key, PHPUnit.
    * **Mobile & Perangkat:** Flutter + modul native Kotlin untuk Bluetooth Low Energy (BLE) smartwatch (detak jantung, tidur, langkah, sambung ulang otomatis) dan Health Connect terenkripsi.
    * **Game 2D & Suara Real-Time:** Peta *Desa Kita* (Flame Engine) 5 zona, joystick, ekonomi bersama, siklus siang-malam, dekorasi drag-and-drop, obrolan suara WebRTC (STUN & TURN).
    * **Deployment Privat:** Server Apache, MariaDB, penjadwal Laravel, Tailscale Serve HTTPS tanpa ekspos publik, skrip operasional PowerShell, dan rilis APK bertanda tangan v2.
  * Daftar teknologi utama (maksimal 8 tag ringkas yang tampil awal + rincian penuh di modal): `Flutter`, `Kotlin BLE`, `Flame Engine`, `WebRTC`, `Laravel`, `MariaDB`, `Tailscale HTTPS`, `PHPUnit`.
  * Tombol Aksi: `Baca Rincian Arsitektur` (membuka modal `<dialog>` studi kasus lengkap).

#### 2. Proyek Web & Sistem Sekolah (Grid 3 Kolom di Desktop, 2 Kolom di Tablet, 1 Kolom di Ponsel)
Setiap kartu tampil bersih dengan thumbnail `16:10` di atas, metadata tahun + peran, judul, deskripsi spesifik, daftar teknologi (`flex-wrap`), dan aksi yang berfungsi nyata:

1. **SINTAS: Sistem Informasi Nilai Tugas dan Aktivitas Siswa**
   * Peran: `Backend Developer`
   * Deskripsi: Aplikasi web manajemen akademik kolaboratif berbasis Laravel dan React untuk memusatkan pengelolaan nilai tugas dan aktivitas siswa. Raihan merancang struktur basis data lewat migrations, menyusun seeders uji, dan membangun autentikasi API untuk pertukaran data yang aman dengan frontend.
   * Teknologi: `Laravel`, `MySQL`, `REST API`
   * Aksi: `Lihat Rincian Teknis` (buka modal).
2. **Website Pemilihan Ketua OSIS SMKN 1 Dukuhturi (2026/2027)**
   * Peran: `Web Developer`
   * Deskripsi: Platform e-voting web untuk menggantikan rekapitulasi manual pemilihan Ketua OSIS. Dilengkapi validasi NIS serta pencatatan suara real-time berbasis Firebase Firestore agar hasil terverifikasi dan transparan.
   * Teknologi: `HTML`, `CSS`, `JavaScript`, `Firebase Firestore`
   * Aksi Utama: `Lihat Rincian Teknis` (buka modal) + Tautan Eksternal Nyata: `Baca Liputan Sekolah` menuju `https://smknegeri1dukuhturi.sch.id/karya-anak-osis-smk-negeri-1-dukuhturi-warnai-pemilihan-ketua-osis-berbasis-digital/` (`target="_blank" rel="noopener noreferrer"`, dilengkapi ikon `ArrowSquareOut` `aria-hidden="true"` dan teks layar `(buka di tab baru)`).
3. **Website Voting Gelar Siswa Kelas (2026)**
   * Peran: `Web Developer`
   * Deskripsi: Aplikasi e-voting untuk 19 kategori gelar apresiasi bagi 36 siswa dengan portal pemilih dan dashboard admin terpisah. Menerapkan validasi nama lengkap dan NIS, penyaringan kandidat otomatis berdasarkan gender tiap kategori, serta logika penentuan pemenang berjenjang (*cascading*) agar satu siswa tidak meraih gelar ganda.
   * Teknologi: `HTML`, `CSS`, `JavaScript`, `Firebase Hosting`, `Firebase Database`
   * Aksi: `Lihat Rincian Teknis` (buka modal).

#### 3. Modal Detail Proyek (`<dialog>` Aksesibel)
* Menggunakan elemen native `<dialog>` atau dialog dengan focus trap lengkap (`Tab`/`Shift+Tab` berputar di dalam dialog, `Escape` menutup dialog, klik luar menutup dialog, fokus kembali ke tombol pemicu saat ditutup).
* Isi modal terstruktur: Peran & Periode, Konteks Permasalahan, Solusi & Arsitektur yang Dibangun, Daftar Teknologi Lengkap, serta tautan eksternal bila tersedia (misalnya tautan liputan resmi SMKN 1 Dukuhturi pada proyek e-voting OSIS).
* **State Filter Kosong (R-27):** Jika suatu saat kategori filter tidak memiliki proyek, tampilkan pesan jelas *"Belum ada proyek pada kategori ini."* disertai tombol `Tampilkan Semua Proyek`.

---

### D. Keahlian Teknis (`#keahlian`, Indeks `02`)
* **Tujuan:** Menyajikan seluruh cakupan teknis dari CV terbaru secara cepat dipindai tanpa kotak bersarang berlapis (menghindari *Nested Boxes*).
* **Komposisi:** Matriks horizontal 4 baris di atas bidang kertas `#FCFCFA`, tiap baris dipisahkan garis tipis `1px solid #E2E8F0`. Pada desktop, tiap baris dibagi menjadi kolom kiri (4 kolom: nama kategori dan fokus penerapan) dan kolom kanan (8 kolom: daftar teknologi dalam `flex flex-wrap gap-2`).

| Kategori (Kolom Kiri) | Fokus Penerapan | Teknologi & Perangkat (Kolom Kanan) |
| :--- | :--- | :--- |
| **Backend & Database** | Perancangan arsitektur basis data, autentikasi dan keamanan API, transaksi atomik, penyimpanan real-time, serta eksplorasi pemrograman sistem dengan Rust. | `Laravel`, `PHP`, `MariaDB / MySQL`, `REST API`, `OpenAPI`, `Firebase`, `Rust` |
| **Mobile & Game Development** | Pengembangan aplikasi Android responsif, integrasi sensor/perangkat BLE, permainan 2D real-time, dan komunikasi suara lintas jaringan (STUN/TURN). | `Flutter`, `Dart`, `Flame Engine`, `Kotlin (Android BLE & Health Connect)`, `WebRTC` |
| **Frontend Web** | Pengembangan antarmuka web yang bersih, responsif, dan nyaman diakses di berbagai ukuran layar. | `HTML`, `CSS`, `JavaScript` |
| **DevOps, Testing & AI** | Pengelolaan self-hosted deployment privat, pengujian otomatis terarah, rilis APK bertanda tangan, serta alur kerja pengembangan berbantuan AI. | `Tailscale Serve (HTTPS)`, `Apache`, `PHPUnit`, `Flutter Test`, `PowerShell`, `Laragon`, `AI Development` |

---

### E. Kepemimpinan & Prestasi Nasional (`#pengalaman`, Indeks `03`)
* **Tujuan:** Menggantikan timeline zig-zag kiri-kanan (yang mematahkan alur baca mata dan sempit di layar tablet) dengan **layout 2 kolom editorial** yang memisahkan rekam jejak organisasi dan bukti prestasi nasional berpiagam.
* **Kolom Kiri (7 kolom): Pengalaman Organisasi & Kepemimpinan**
  Disusun kronologis vertikal satu sumbu (periode tahun monospace di sisi kiri baris, jabatan & aksi nyata di kanan):
  1. **`2026/2027` · Mas Duta Intelegensia SMKN 1 Dukuhturi**
     * Merepresentasikan citra intelektual, literasi, dan karakter pelajar SMKN 1 Dukuhturi dalam agenda internal maupun kegiatan publik.
     * Membangun komunikasi aktif untuk mendorong budaya belajar, pola pikir kritis, dan partisipasi positif di lingkungan siswa.
  2. **`2025/2026` · Wakil Ketua OSIS SMKN 1 Dukuhturi**
     * Mengoordinasikan program kerja lintas divisi, jadwal tugas pengurus, serta eksekusi agenda sekolah hingga turnamen antarkelas.
     * Menjadi penghubung antara aspirasi siswa, tim pengurus, dan pihak sekolah agar setiap program berjalan terukur.
     * Mendorong digitalisasi alur kerja organisasi untuk menggantikan proses operasional yang sebelumnya manual.
  3. **`2024/2025` · Anggota OSIS Divisi K3 (Kreativitas, Kewirausahaan, dan Keterampilan)**
     * Merancang dan menjalankan program kreativitas serta kewirausahaan siswa untuk mengasah kemandirian dan keterampilan praktis.
     * Berkolaborasi mengelola aktivitas unit usaha siswa dan kegiatan pengembangan bakat.

* **Kolom Kanan (5 kolom): Prestasi Nasional Terverifikasi**
  Ditempatkan dalam panel ringan `#FFFFFF` dengan border `1px solid #E2E8F0` (`rounded-[10px]`, `p-6`) agar piagam resmi menonjol sebagai bukti kredibilitas yang dapat diverifikasi:
  1. **Medali Emas (Predikat A+): Bidang Bahasa Indonesia**
     * Waktu & Tingkat: Januari 2025 · Tingkat Nasional (Jenjang SMA/MA/SMK)
     * Ajang: Kompetisi Sains Indonesia - Hari Ulang Tahun Puskanas (KSI-HP) 2025
     * Penyelenggara: Pusat Kejuaraan Sains Nasional (Puskanas.id), Yayasan Berlian Hati Mulia
     * No. Piagam (`IBM Plex Mono`, `wrap-anywhere`): `1751277/BHM-PUSKANAS/KSNI-HP/I/2025`
  2. **Medali Perak (Predikat A): Bidang Informatika**
     * Waktu & Tingkat: Januari 2025 · Tingkat Nasional (Jenjang SMA/MA/SMK)
     * Ajang: Olimpiade Sains Nasional Awal Tahun (OSN-AT) 2025
     * Penyelenggara: Festival Olimpiade Sains Nasional (FOSNAS), Yayasan Berlian Hati Mulia
     * No. Piagam (`IBM Plex Mono`, `wrap-anywhere`): `1758569/BHM-FOSNAS/OSN-AT-P/I/2025`

---

### F. Tentang Saya & Pendidikan (`#tentang`, Indeks `04`)
* **Tujuan:** Menyediakan ringkasan latar belakang personal dan pendidikan tanpa mengulang foto kedua dan tanpa garis vertikal dekoratif di samping judul.
* **Komposisi Desktop (Grid 12 Kolom Asimetris, 5 : 7):**
  * **Kolom Kiri (5 kolom): Biodata & Pendidikan**
    Daftar definisi (`<dl>`) bergaya editorial dengan pemisah garis horizontal `1px`:
    * `Nama Lengkap`: Mukhammad Raihan Ahnaf
    * `Tempat, Tanggal Lahir`: Tegal, Jawa Tengah, 13 April 2009
    * `Domisili`: Tegal, Jawa Tengah, Indonesia
    * `Pendidikan`: SMKN 1 Dukuhturi (2024-2027), Kelas XII Rekayasa Perangkat Lunak (RPL)
  * **Kolom Kanan (7 kolom): Narasi & Cara Kerja**
    Dua paragraf singkat dalam prosa natural (tanpa buzzword AI, batas lebar `max-w-[65ch]`):
    * Paragraf 1 (Latar Belakang): Menjelaskan posisi Raihan di kelas XII RPL SMKN 1 Dukuhturi yang memadukan pengembangan perangkat lunak dan kepemimpinan organisasi. Fokus pendidikannya mencakup pengembangan aplikasi web dan mobile (frontend & backend), perancangan basis data relasional, keamanan API, serta penerapan sistem digital untuk kebutuhan organisasi dan akademik.
    * Paragraf 2 (Prinsip Pengerjaan): Menekankan pendekatan end-to-end yang terukur, mulai dari perancangan skema data, validasi ketat dan pengujian otomatis, hingga deployment privat dan antarmuka yang langsung bermanfaat bagi penggunanya.

---

### G. Kontak & Kolaborasi (`#kontak`, Indeks `05`)
* **Tujuan:** Menyediakan kanal komunikasi yang benar-benar bekerja (bukan formulir palsu yang hanya memunculkan alert).
* **Komposisi Desktop (Grid 12 Kolom Asimetris, 5 : 7):**
  * **Kolom Kiri (5 kolom): Kanal Langsung**
    * Teks pengantar langsung: *"Terbuka untuk diskusi proyek perangkat lunak, peluang magang, kompetisi teknologi, maupun kolaborasi kegiatan pelajar."*
    * **Daftar Kanal (diatur terpusat di file konfigurasi `src/data/profile.ts`):**
      * Email: `[LENGKAPI_EMAIL_PROFESIONAL]` (dilengkapi tautan `mailto:` dan tombol `Salin Email` yang benar-benar menyalin ke clipboard dan mengumumkan `"Alamat email berhasil disalin"` lewat `aria-live="polite"`).
      * GitHub: `[LENGKAPI_URL_GITHUB]` (`target="_blank" rel="noopener noreferrer"`).
      * LinkedIn: `[LENGKAPI_URL_LINKEDIN]` (`target="_blank" rel="noopener noreferrer"`).
    * **Aturan Anti Tautan Mati (R-24, R-26, R-38):** Sebelum publikasi, tautan yang masih kosong atau berisi placeholder tidak boleh dirender sebagai `<a href="#">` mati. Tampilkan penanda status konfigurasi di mode development, atau sembunyikan kanal yang belum diisi saat produksi.
  * **Kolom Kanan (7 kolom): Formulir Pesan Fungsional**
    * **Integrasi Pengiriman Nyata (Wajib Dipilih Salah Satu Saat Implementasi):**
      1. **Endpoint Form Statis (Rekomendasi untuk Vite):** Integrasi Formspree / Web3Forms dengan endpoint environment variable (`VITE_CONTACT_ENDPOINT`).
      2. **API Route Server (jika memakai Next.js):** `POST /api/contact` dengan Resend atau SMTP di sisi server (kunci API tidak boleh masuk ke kode client).
      3. **Fallback Tanpa Backend:** Jika belum menyambungkan layanan form, ganti tombol kirim menjadi pembuka klien email `mailto:` yang terisi otomatis dari input pengguna, dan beri label jujur `"Buka di Aplikasi Email"` agar tidak menipu pengguna.
    * **Field Formulir (Setiap field wajib punya `<label htmlFor>` terlihat, bukan placeholder saja):**
      * `Nama Lengkap` (`type="text"`, `autocomplete="name"`, `required`, placeholder: `Nama kamu`)
      * `Alamat Email` (`type="email"`, `autocomplete="email"`, `required`, placeholder: `nama@email.com`)
      * `Pesan` (`<textarea rows={4}>`, `required`, placeholder: `Tulis keperluan atau detail proyek yang ingin didiskusikan...`)
      * Tombol Kirim: `Kirim Pesan` (latar `#0F1E3D`, teks `#FFFFFF`, lebar otomatis/penuh di ponsel, tinggi minimal `44px`).
    * **Validasi & Seluruh State UI (R-27, R-32, R-39):**
      * Validasi per field saat `onBlur` dan saat submit: pasang `aria-invalid="true"` dan `aria-describedby` yang menunjuk ke teks galat spesifik di bawah input.
      * Jika lebih dari satu field gagal saat submit, tampilkan ringkasan galat di atas formulir (`role="alert"`, `tabIndex={-1}`) dengan tautan ke masing-masing field bermasalah lalu pindahkan fokus ke sana.
      * **Loading State:** Saat mengirim, tombol berstatus `disabled` dan `aria-busy="true"` dengan teks `"Mengirim pesan..."` untuk mencegah pengiriman ganda.
      * **Success State:** Tampilkan blok konfirmasi bernuansa Navy Tint (`#E8EDF5`) dengan ikon `CheckCircle` dan teks `"Pesan terkirim. Terima kasih sudah menghubungi saya."` disertai tombol `Kirim Pesan Lain`.
      * **Error State:** Tampilkan blok galat bernuansa Maroon Tint (`#F9EFF0`) dengan ikon `WarningCircle`, penjelasan singkat penyebab kegagalan, tombol `Coba Kirim Ulang`, dan alternatif email langsung.

---

### H. Footer Editorial (Ringkas, Bukan Template 4 Kolom)
* Satu baris terstruktur di desktop (menumpuk rapi di ponsel) dipisahkan garis atas `1px solid #E2E8F0`:
  * Kiri: `Mukhammad Raihan Ahnaf · Tegal, Jawa Tengah`
  * Tengah: Tautan cepat nyata (`Proyek`, `Keahlian`, `Pengalaman`, `Kontak`)
  * Kanan: Tautan `Kembali ke atas` (`href="#top"`)

---

### I. Fitur Opsional (Fase 2): Asisten Profil Raihan
Fitur ini ditempatkan sebagai modul opsional terpisah (`ENABLE_PROFILE_ASSISTANT`) agar website inti dapat dirilis cepat, ringan, dan bebas risiko halusinasi. Bila diaktifkan, wajib mengikuti batasan berikut:

* **Transparansi & Tanpa Status Palsu:** Label judul `Asisten Profil Raihan` disertai keterangan eksplisit `Respon otomatis berbasis data CV` (tanpa titik hijau `Online` palsu, tetap memakai palet Navy dan Maroon).
* **Basis Pengetahuan Terbatas pada Fakta CV:** Menggunakan pencocokan lokal deterministik (atau endpoint server-side terpisah tanpa API key di browser) yang hanya menjawab berdasarkan data terverifikasi di `src/data/profile.ts`: pendidikan, 4 proyek, 4 kategori keahlian, pengalaman OSIS/Duta, prestasi & nomor piagam, serta cara kontak. Jika pertanyaan di luar data CV, jawab jujur: *"Informasi tersebut belum tersedia di portofolio ini. Silakan hubungi Raihan melalui bagian Kontak."*
* **Pertanyaan Cepat (Quick Prompts):** 3 tombol siap klik di state awal kosong (Empty State): `Ringkas Aplikasi Rainara`, `Lihat Prestasi Nasional`, `Keahlian Backend & Mobile`.
* **Aksesibilitas & Tata Letak Aman:**
  * Tombol pemicu `<button type="button" aria-expanded aria-controls="assistant-panel" aria-label="Buka Asisten Profil Raihan">` dengan ukuran minimal `48x48px` di sudut kanan bawah (`bottom-5 right-5`, `z-40`).
  * Tambahkan ruang bawah ekstra pada halaman (`pb-24`) dan `scroll-padding-bottom` agar tombol mengambang tidak pernah menutupi tombol `Kirim Pesan` atau elemen yang sedang difokuskan keyboard di layar ponsel.
  * Panel dialog mendukung tombol `Escape` untuk menutup, mengumumkan balasan baru lewat `aria-live="polite"`, serta memiliki state `Idle`, `Memproses`, dan `Galat` yang jelas.

---

## 6. Kontrak Aksesibilitas, Performa, & Aset

### Aksesibilitas & HTML Semantik
* Dokumen HTML wajib memuat `<!doctype html>`, `<html lang="id">`, `<title>` unik (`Mukhammad Raihan Ahnaf | Web, Mobile & Backend Developer`), `<meta name="description">`, serta `<meta name="viewport" content="width=device-width, initial-scale=1">` (dilarang memakai `user-scalable=no` atau `maximum-scale=1`).
* Gunakan landmark semantik (`<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>`, `<footer>`), tepat satu `<h1>`, dan urutan heading berjenjang (`h1 -> h2 -> h3`).
* Tetapkan base-layer CSS untuk kursor interaktif agar tidak tertimpa reset Tailwind:
  ```css
  a[href], button, summary, select, label[for], [role="button"], [role="tab"] {
    cursor: pointer;
  }
  :disabled, [aria-disabled="true"] {
    cursor: not-allowed;
  }
  ```
* Setiap kontrol interaktif wajib memiliki indikator fokus jelas (`:focus-visible { outline: 2px solid #0F1E3D; outline-offset: 2px; }`), status hover (`@media (hover: hover)`), active/tekan yang terasa pada layar sentuh, disabled yang tegas (bukan warna semata), serta operasi penuh lewat keyboard (`Tab`, `Enter`, `Space`, `Escape`).
* Pada perangkat ponsel, input formulir yang sedang difokuskan harus otomatis bergulir ke area pandang dengan ruang bawah memadai agar tidak tertutup keyboard layar.
* Semua ikon dekoratif di sebelah teks wajib diberi `aria-hidden="true"`. Tombol khusus ikon wajib memiliki `aria-label` yang deskriptif.
* Seluruh animasi non-esensial dimatikan saat `@media (prefers-reduced-motion: reduce)`.

### Performa & Kebersihan Aset
* Setiap elemen `<img>` dan `<svg>` wajib memiliki dimensi eksplisit (`width`/`height` atau container `aspect-ratio`) untuk mencegah pergeseran tata letak (CLS).
* Foto Hero wajib dirender sebagai `<img>` di HTML awal dengan `fetchpriority="high"` dan tanpa `loading="lazy"`. Gambar proyek di bawah lipatan layar menggunakan `loading="lazy"` dan format modern `.webp`.
* Tidak memuat skrip pihak ketiga yang memblokir render di `<head>`.
* **Struktur Folder Aset yang Perlu Dilengkapi Pengguna Sebelum Publikasi:**
  * `public/images/profile-raihan.jpg` (terpasang dari `prestasi.jpeg`, rasio 3:4 diframing 4:5 dengan `object-[50%_20%]`)
  * `public/certificates/piagam-ksi-hp-2025-bahasa-indonesia.pdf` (terpasang, piagam resmi Medali Emas Bahasa Indonesia KSI-HP 2025)
  * `public/certificates/piagam-osn-at-2025-informatika.pdf` (terpasang, piagam resmi Medali Perak Informatika OSN-AT 2025)
  * `public/images/projects/rainara.webp` (tangkapan layar nyata Aplikasi Rainara / Desa Kita, rasio 16:10)
  * `public/images/projects/sintas.webp` (tangkapan layar nyata SINTAS, rasio 16:10)
  * `public/images/projects/voting-osis.webp` (tangkapan layar nyata Web Pemilihan Ketua OSIS, rasio 16:10)
  * `public/images/projects/voting-kelas.webp` (tangkapan layar nyata Web Voting Gelar Siswa Kelas, rasio 16:10)
  * `public/files/CV-Mukhammad-Raihan-Ahnaf.pdf` (opsional, jika ingin tombol unduh PDF terpisah selain mode `@media print`)
  * `src/data/profile.ts` (lengkapi alamat email profesional, URL GitHub, dan URL LinkedIn sebelum deploy).

---

## 7. Catatan Alasan Keputusan Desain (R-31 Rationale Log)

Setiap keputusan utama dalam spesifikasi ini memiliki alasan terukur:

| Keputusan | Alasan Satu Baris |
| :--- | :--- |
| **Palet Paper `#FCFCFA` + Navy `#0F1E3D` + Maroon `#7A1C24`** | Menjaga identitas warna pilihan Raihan dengan kontras AAA, sekaligus membatasi Maroon pada 4 peran kunci agar aksen tetap bermakna dan tidak membanjiri halaman. |
| **Light Mode Editorial tanpa Dark Toggle setengah matang** | Selaras dengan fungsi CV dan dossier teknis yang ramah baca maupun cetak A4, sekaligus menghindari dark mode yang belum terverifikasi penuh. |
| **Tipografi `Newsreader` + `Plus Jakarta Sans` + `IBM Plex Mono`** | Memadukan karakter literasi (Medali Emas Bahasa Indonesia & Duta Intelegensia), keterbacaan Bahasa Indonesia (font buatan Tokotype), dan ketepatan data teknis tanpa mengulang font default AI. |
| **Menghapus Preloader 3 detik, Typewriter, dan Marquee** | Ketiganya memperlambat tampilan konten utama (LCP), mengganggu keterbacaan rekruter, dan melanggar standar kontrol gerak/animasi tanpa henti. |
| **Urutan Hero -> Proyek -> Keahlian -> Pengalaman -> Tentang -> Kontak** | Mendahulukan bukti karya teknis terkuat (Aplikasi Rainara & sistem sekolah) tepat setelah perkenalan, sesuai alur baca rekruter dan juri. |
| **Rainara sebagai Featured Case Study + 3 kartu proyek sekunder** | Mencerminkan skala nyata proyek full-stack end-to-end dibanding proyek web sekolah, sekaligus mematahkan pola kartu seragam. |
| **Pengalaman & Prestasi dipisah dalam 2 kolom (bukan timeline zig-zag)** | Memudahkan pemindaian kronologi kepemimpinan di satu sumbu sambil menonjolkan dua piagam nasional beserta nomor resminya di kolom terpisah. |
| **Keahlian Teknis berbentuk matriks baris hairline (tanpa kartu bersarang)** | Menyajikan 4 kategori teknologi secara padat dan rapi tanpa tumpukan border di dalam border. |
| **Phosphor Icons `regular` sebagai pengganti Lucide default** | Menjaga konsistensi ketebalan garis optik yang serasi dengan tipografi editorial dan menghindari tampilan ikon standar template AI. |
| **Kontak dengan validasi nyata & opsi Asisten Profil berbasis data CV** | Menjamin tidak ada kontrol kosong/placebo, seluruh state error/loading/sukses tersedia, dan asisten tidak mengarang fakta di luar CV. |
