# SPEC PetaCapaian (MVP Web App)

Bangun aplikasi web React lengkap bernama PetaCapaian langsung di direktori ini (`LOMBA`).

## 1. Setup & Penyimpanan
- Inisialisasi Vite React (`npm create vite@latest . -- --template react`), install `lucide-react`, dan tambahkan `script src=httpscdn.tailwindcss.comscript` di `head` pada `index.html`.
- Simpan seluruh state di `localStorage` key `petacapaian_data_v1`.
- Setelah selesai, jalankan `npm run dev` dan tampilkan URL localhost.

## 2. Desain UIUX (Modern Cloud Workspace)
- Layout 2 Kolom Sidebar kiri Royal Blue (`#1A65D6`) dengan sudut kanan atas melengkung (`rounded-tr-[32px]`), area utama putih (`#FFFFFF`) dan abu-abu lembut (`#F3F5F9`).
- Header Kiri Atas (Putih) Logo + judul PetaCapaian (Analisis Ketercapaian Pembelajaran SD).
- Sidebar Biru
  - Tombol pil putih `+ Input Siswa Baru`
  - Navigasi 3 Langkah `1. Perencanaan (CP & TP)`, `2. Input Asesmen Siswa`, `3. Hasil Analisis AI`
  - Tombol menu `Pratinjau Laporan (Kepsek & Wali)`
  - Widget bawah Ringkasan Progres Kelas (Progres CP & Jumlah Siswa) + tombol `Reset ke Nol (0)`.
- Header Atas Kanvas Info konteks aktif, tombol Panduan Juri (``), dan lencana `Guru Kelas SD`.

## 3. Alur Inti Start From Zero (Base = 0) & Input Satu-per-Satu
 Kondisi awal & setelah klik `Reset ke Nol (0)` semua data kosong (`0 CP`, `0 TP`, `0 Siswa`), layar otomatis membuka Langkah 1.

### Langkah 1 Perencanaan (CP & TP)
- Input teks Capaian Pembelajaran (CP) + tombol bantu `Gunakan Contoh CP` (mengisi contoh CP Matematika Fase B Kelas IV materi Bilangan Pecahan).
- Tombol `Analisis CP dengan AI` membedah teks CP menjadi daftar Kompetensi Inti, Lingkup Materi, dan menurunkan 2–3 kartu Tujuan Pembelajaran (TP) operasional + indikatornya.
- Tiap kartu TP dapat diedit teksnya dan memiliki sakelar verifikasi guru (`Belum Diverifikasi` ↔ `Disetujui Guru`).
- Tersedia tombol lanjut ke Langkah 2.

### Langkah 2 Input Asesmen Hibrida (1 Siswa per Input)
- Form input 1 siswa Nama Siswa + penilaian tiap TP aktif
  - Asesmen Formatif Pilihan rubrik (`Perlu Bimbingan`, `Cukup`, `Baik`, `Sangat Baik`) + catatan singkat.
  - Asesmen Sumatif Angka `0–100` (KKTP default `75`).
- Klik `Simpan & Lihat Analisis AI` → otomatis pindah ke Langkah 3 untuk menampilkan hasil analisis siswa yang baru diinput.

### Langkah 3 Hasil Analisis AI & Human-in-the-Loop
- Aturan Status per TP
  - `Tuntas` (Hijau) Sumatif ≥ 75 DAN Formatif (`Baik`  `Sangat Baik`).
  - `Perlu Penguatan` (Kuning) Salah satu memenuhi syarat dan salah satu di bawah syarat.
  - `Perlu Remedial` (Merah) Sumatif  75 DAN Formatif (`Perlu Bimbingan`  `Cukup`).
- Progres CP Siswa `((Jumlah Tuntas  1 + Jumlah Penguatan  0.5)  Total TP)  100%`.
- Tampilan Layar
  1. Kartu sorotan analisis siswa yang baru saja diinput + daftar seluruh siswa yang sudah masuk.
  2. Pengelompokan tindak lanjut (Remedial  Penguatan  Pengayaan).
  3. Kotak lipat `Lihat Dasar Data AI (Transparansi)` berisi bukti skor & rubrik spesifik.
  4. Kotak `Pertanyaan Refleksi Guru` (muncul otomatis jika ada siswa belum tuntas).
  5. Kontrol verifikasi guru tombol `Setujui`, `Edit Saran`, `Tolak`.
  6. Tombol utama `+ Input Siswa Berikutnya`.

## 4. Modal Pratinjau Lintas Peran
- Modal 2 tab Tampilan Kepala Sekolah (ringkasan ketercapaian per TP di kelas & status verifikasi guru) dan Tampilan Wali Murid (pilih nama siswa untuk melihat laporan perkembangan anak secara personal dan santun).