# DESIGN PRD — PetaCapaian (Unified Desktop & Mobile UI)

## 1. Visi Visual & Karakter Aplikasi
PetaCapaian adalah aplikasi analisis ketercapaian pembelajaran (CP/TP) berbasis AI untuk guru SD pada Kurikulum Merdeka. Antarmuka dirancang agar terasa **hidup, ramah, modern, dan taktil seperti aplikasi mobile native** (terinspirasi dari gaya *soft-depth card*, warna cerah terukur, dan kapsul interaktif), serta 100% seragam antara layar Desktop dan HP.

## 2. Sistem Warna & Tekstur (Color Palette & Surface)
- **Kanvas Utama:** `#F4F7FC` (Soft Ice Blue) — membuat kartu putih menonjol alami.
- **Permukaan Kartu:** `#FFFFFF` (Pure White), sudut membulat lega (`rounded-2xl` / `16px–20px`), border sangat tipis `#E8EEF7`, dan bayangan ambient lembut (`0 4px 20px -4px rgba(37, 99, 235, 0.06)`).
- **Aksen Primer (Interaktif):** `#2563EB` (Vibrant Royal Blue), hover `#1D4ED8`, active `#1E40AF`. Digunakan secara terukur pada Hero Card, kapsul tab aktif, dan tombol aksi utama.
- **Palet Pastel Semantik (Colorful & Terukur):**
  - **Tuntas / Pengayaan / Setujui:** Latar `#E6F9F0` (Mint Soft), teks/ikon `#059669` (aktif penuh `#059669` teks putih).
  - **Penguatan / Cukup / Menunggu:** Latar `#FEF3C7` (Warm Amber), teks/ikon `#D97706`.
  - **Remedial / Perlu Bimbingan / Tolak:** Latar `#FFE4E6` (Soft Rose), teks/ikon `#E11D48` (aktif penuh `#E11D48` teks putih).
  - **Kode TP / Info / Kategori:** Latar `#EFF6FF` (Sky Tint), teks/ikon `#1D4ED8`.

## 3. Tipografi & Identitas Merek
- **Logo:** Gunakan `vektorlogo.png` secara konsisten di Sidebar (Desktop), Header ringkas (HP), dan Favicon.
- **Heading, Nama Brand, Tombol:** `Plus Jakarta Sans` (500, 600, 700; tracking `-0.015em`).
- **Teks Isi, Deskripsi CP/TP, Form:** `Inter` (400, 500, 600).
- **Angka Skor, Persentase, KKTP, Kode TP (`TP.01`):** `JetBrains Mono` (`tabular-nums`).

## 4. Arsitektur Navigasi & Header (Desktop vs. Mobile)
### A. Mobile (`< lg`)
- **Top Header (Ringkas & Tematik):**
  - Tinggi ringkas, latar menyatu dengan kanvas (`bg-[#F4F7FC]/90 backdrop-blur-md`).
  - Kiri: Logo `vektorlogo.png` dalam wadah membulat lembut + teks `PetaCapaian` (bold) dan sub-label langkah aktif yang sangat ringkas.
  - Kanan: Tombol kapsul `+ Siswa` (`bg-[#2563EB] text-white rounded-full`) + tombol ikon bulat `Panduan` (`bg-white border border-[#E8EEF7] rounded-full`).
- **Floating Bottom Navigation Bar (Expanding Active Pill):**
  - Posisi tetap di bawah layar, latar putih bersih dengan sudut membulat (`rounded-2xl` / `rounded-t-3xl`) dan bayangan halus.
  - 4 Tab Utama dengan label singkat (maks. 1 kata):
    1. **`CP`** (Langkah 1: Perencanaan CP & TP)
    2. **`Asesmen`** (Langkah 2: Input Asesmen Siswa)
    3. **`Analisis`** (Langkah 3: Hasil Analisis AI & Verifikasi Guru)
    4. **`Laporan`** (Pratinjau Laporan Kepsek & Wali Murid)
  - **Interaksi:** Tab tidak aktif hanya menampilkan ikon abu-abu lembut (+ lencana angka kecil bila ada). Saat ditekan, tab aktif melebar halus menjadi **kapsul biru penuh (`#2563EB`, `rounded-full`)** berisi ikon putih + label teks putih.
  - Konten utama wajib memiliki `pb-24` agar tidak tertutup navigasi bawah.

### B. Desktop (`lg+`)
- **Sidebar Kiri:** Berlatar putih bersih (`#FFFFFF`) di atas kanvas `#F4F7FC`, berisi logo `vektorlogo.png`, tombol aksi utama kapsul `+ Input Siswa Baru` (`#2563EB`), 4 menu alur kerja dengan gaya **kapsul biru penuh (`rounded-full`)** untuk item aktif, serta kartu ringkasan progres kelas di bawah.
- **Header Desktop:** Ringkas sejajar di atas konten utama (judul langkah + tombol pill `Panduan` dan badge `Guru`).

## 5. Pola Komponen & Interaksi Kunci
- **Tactile Feedback:** Semua tombol, chip rubrik, dan tab memakai `transition-all duration-150 active:scale-[0.97]`.
- **Langkah 1 (`CP`):** Kartu TP bersih dengan lencana `TP.01` berwarna Sky Tint dan tombol persetujuan guru interaktif yang menyala hijau (`#059669`) saat disetujui.
- **Langkah 2 (`Asesmen`):** Input nama siswa (placeholder: `"Contoh: Chalvin Marcellius Lahagu"`), pilihan rubrik formatif berbentuk *chip* membulat (2×2 di HP) yang langsung menyala sesuai warna tingkatannya saat disentuh.
- **Langkah 3 (`Analisis`):**
  - **Hero Card Biru (`#2563EB`):** Menampilkan nama siswa aktif secara besar dan jelas, status capaian, ringkasan Tuntas/Penguatan/Remedial, dan progress bar CP (`%`).
  - **Rincian per TP & Saran Tindak Lanjut:** Kartu putih bersih dengan tombol verifikasi guru (**Setujui**, **Edit Saran**, **Tolak**) yang menyala penuh saat aktif, plus panel buka-tutup **Lihat Dasar Data AI (Transparansi)**.
  - **Pengelompokan Tindak Lanjut:** 3 blok kategori (*Remedial*, *Penguatan*, *Pengayaan*) menggunakan ubin ikon pastel lembut (bukan garis atas tebal), menumpuk 1 kolom di HP dan 3 kolom di desktop.
- **Prinsip Fungsional Wajib:** Seluruh logika perhitungan CP/TP, verifikasi guru (Setujui/Edit/Tolak), transparansi dasar data AI, dan pratinjau laporan 3 peran (Guru, Kepala Sekolah, Wali Murid) tetap berjalan utuh tanpa ada event handler yang terputus.