# Panduan Ukuran & Warna Banner Card Proyek

Dokumen ini adalah acuan ukuran piksel, rasio aspek, palet warna, *safe zone*, dan penamaan file untuk membuat foto atau banner 4 card proyek di bagian **Selected Works** ([src/components/ProjectsSection.tsx](src/components/ProjectsSection.tsx)).

---

## 1. Ringkasan Cepat (Rekomendasi Paling Praktis)

Jika ingin memakai **Opsi 1 (bingkai gambar bersih tanpa teks menumpuk di atas foto)** untuk seluruh 4 proyek, cukup gunakan **1 ukuran seragam**:

* **Ukuran kanvas:** `1280 × 800 px` (rasio **`16:10`**) atau `1280 × 720 px` (rasio **`16:9`**)
* **Format ekspor:** `.webp` (kualitas 85%-90%, target ukuran `< 300 KB`), atau `.png` / `.jpg`
* **Warna kanvas latar belakang:** Deep Navy `#0B1325` atau `#0F1E3D` (atau Charcoal `#0E1116`)
* **Margin aman (*safe zone*):** sisakan ruang kosong minimal `10%-12%` di keempat sisi agar objek utama tidak terpotong `object-cover`

---

## 2. Detail Ukuran Masing-Masing Card

Kontainer utama halaman adalah `max-w-6xl` (`1152 px`, lebar isi desktop `1088 px`).

### A. Card 1: Aplikasi Rainara (Proyek Utama)
Panel kiri Rainara di layar desktop memiliki lebar total `~453 px` (area konten dalam `~389 px` setelah padding `32 px`) dan tinggi total `~780–820 px` karena mengikuti tinggi 4 blok rincian di kolom kanan, sehingga bentuk **keseluruhan panel kirinya memang memanjang ke bawah (vertikal)**.

| Pilihan Penempatan | Bentuk & Rasio | Ukuran File (2x Tajam) | Keterangan & Safe Zone |
| :--- | :--- | :--- | :--- |
| **Opsi 1 (Rekomendasi): Kotak gambar khusus di celah kosong tengah** (antara subjudul *Creator* dan kotak *Arsitektur End-to-End*) | Sedikit melebar / hampir kotak (`4:3` atau `16:10`) | **`1200 × 900 px`** (`4:3`, paling pas mengisi celah `~389 × 300 px`) atau `1280 × 800 px` (`16:10`) | Gambar berada di bingkai sendiri, 100% bebas tabrakan teks, dan pas untuk menampilkan mockup HP Rainara + cuplikan *Desa Kita*. |
| **Opsi 2: Full background seluruh panel kiri yang memanjang ke bawah** (di belakang judul dan kotak *Arsitektur End-to-End*) | Vertikal memanjang (`9:16` atau `3:5`) | **`900 × 1600 px`** (`9:16`) atau **`900 × 1500 px`** (`3:5`) | **Safe zone wajib:** 20% atas (area judul) dan 42% bawah (area kotak *Arsitektur End-to-End*) harus gelap/tenang. Fokuskan visual utama aplikasi di **area tengah (20%-58% dari atas)**. |

### B. Card 2, 3, & 4: SINTAS, Website Pemilihan Ketua OSIS, & Website Voting Gelar Siswa Kelas
Lebar masing-masing card konsisten pada `~343–348 px` di desktop (3 kolom), tablet (2 kolom), dan ponsel (1 kolom).

| Pilihan Penempatan | Rasio Aspek | Ukuran File (2x-3x Tajam) | Keterangan |
| :--- | :--- | :--- | :--- |
| **Opsi 1 (Rekomendasi): Banner bersih di bagian paling atas card** (tanpa teks menumpuk di atas foto) | `16:10` atau `16:9` | `1200 × 750 px` atau `1280 × 720 px` | Tangkapan layar UI/mockup tampil utuh dan bersih. Detail metrik tetap dapat diakses penuh di modal `VIEW DETAILS` atau ditempatkan terpisah di bawah gambar. |
| **Opsi 2: Background di balik header Navy yang sekarang ada** (di belakang tahun, badge role, dan 3 baris metrik) | `16:9` (mendekati blok `~346 × 180 px`) | `1280 × 720 px` | Seluruh bidang gambar wajib bernuansa gelap dengan kontras rendah agar tulisan kecil tidak tenggelam. |

---

## 3. Warna Teks & Elemen yang Sudah Ada di Card

Gunakan tabel ini sebagai acuan agar elemen grafis di dalam banner tidak bertabrakan dengan warna teks website:

| Elemen pada Card | Kode Hex | Lokasi |
| :--- | :--- | :--- |
| Judul & nilai metrik | `#FFFFFF` | Panel Rainara & header 3 card proyek |
| Tahun & deskripsi singkat | `#CBD5E1` | Panel Rainara & header 3 card proyek |
| Sub-role & label metrik | `#93B4F5` | Panel Rainara & header 3 card proyek |
| Badge `PROYEK UTAMA` | Latar `#7A1C24`, teks `#FFFFFF` | Kiri atas panel Rainara |
| Label `ARSITEKTUR END-TO-END` | `#E89AA2` | Kotak arsitektur Rainara |
| Permukaan card (Light Mode) | `#FFFFFF` (border `#E2E8F0`) | Seluruh card |
| Permukaan card (Dark Mode) | `#121A2B` (border `#24314A`) | Seluruh card |

---

## 4. Ketentuan Warna & Komposisi Desain Banner

### Wajib / Disarankan
1. **Gunakan kanvas dasar gelap (Deep Navy / Charcoal):**
   * Pilih `#0B1325`, `#0F1E3D`, `#121A2B`, atau `#0E1116` sebagai warna latar kanvas.
   * Latar gelap memastikan banner tetap menyatu di **Dark Mode**, sekaligus memiliki batas tepi yang tegas di atas kartu putih **Light Mode**.
2. **Bingkai screenshot aplikasi terang dengan mockup:**
   * Jika tangkapan layar aplikasi aslinya berlatar terang atau penuh warna alami (misalnya UI web SINTAS/OSIS/Voting Kelas atau peta 2D *Desa Kita* pada Rainara), letakkan tangkapan layar di dalam bingkai browser/HP di tengah kanvas Deep Navy.
3. **Batasi warna aksen tambahan sesuai palet website:**
   * Gunakan **Biru Navy** (`#1D3566`, `#93B4F5`), **Maroon** (`#7A1C24`, `#E89AA2`), dan **Putih** (`#FFFFFF`) untuk aksen garis, glow tipis, atau dekorasi mockup.
4. **Patuhi *safe zone*:**
   * Jaga teks, logo, atau detail utama tetap berada di dalam 75%-80% area tengah (`10%-12%` margin di setiap tepi).

### Hindari
* **Latar belakang terang polos (putih, krem, kuning cerah, pastel terang):** tepi banner akan menyatu dengan kartu Light Mode dan menghancurkan keterbacaan jika ada teks putih di atasnya.
* **Warna luar palet sebagai latar dominan:** hindari gradien ungu-cyan, neon hijau, atau oranye mencolok sebagai kanvas utama.
* **Detail ramai di belakang teks (khusus Opsi 2):** hindari garis putih tajam, tulisan kecil, atau elemen kontras tinggi tepat di area belakang teks; saat diintegrasikan pada Opsi 2, kode juga akan menambahkan lapisan *scrim* gelap Navy (`rgba(11, 19, 37, 0.72)`) agar kontras teks tetap memenuhi WCAG AA (>= 4.5:1).

---

## 5. Penamaan & Lokasi Penyimpanan File

Simpan hasil akhir di folder `public/images/projects/` dengan nama berikut:

* `public/images/projects/rainara.webp` (atau `.png` / `.jpg`)
* `public/images/projects/sintas.webp` (atau `.png` / `.jpg`)
* `public/images/projects/voting-osis.webp` (atau `.png` / `.jpg`)
* `public/images/projects/voting-kelas.webp` (atau `.png` / `.jpg`)

Setelah file disimpan, beri tahu pilihan tata letaknya (**Opsi 1** atau **Opsi 2**) agar langsung dipasang di [src/data/profile.ts](src/data/profile.ts) dan [src/components/ProjectsSection.tsx](src/components/ProjectsSection.tsx).
