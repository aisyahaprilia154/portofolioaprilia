# Aprilia / 02 — Gerak dan transisi tema

[← Panduan utama](APRILIA-REDESIGN.md) · [Preview tahap 01](review-01/motion.gif) · [Berikutnya: Proyek pilihan →](APRILIA-REDESIGN.md#03--proyek-pilihan)

**Status — Implementasi dan pengujian tahap 02 selesai. Menunggu review visual.** Hero dan navbar tahap 01 sudah disetujui secara visual.

## Prompt eksekusi

Kerjakan tahap 02 di proyek Next.js Aprilia yang sudah berjalan. Pertahankan ukuran dan posisi potret, marquee, monogram, navbar, serta komposisi mobile. Gunakan screenshot di `review-01/` sebagai pembanding. Fokus pada pengalaman saat pengguna mengganti tema, mengarahkan pointer, membuka menu, dan berpindah bagian. Terapkan perilaku yang konsisten di beranda dan `/work`.

Pertahankan identitas editorial dengan latar hangat, aksen plum, dan garis tipis. Saat halaman diam, tampilannya harus tetap familier. Setiap gerakan perlu menunjukkan perubahan keadaan atau arah navigasi. Hindari efek berulang pada semua elemen, kursor khusus, kilatan cahaya, dan animasi yang menghambat scroll.

## Adegan utama — Pergantian tema

Bayangkan pengguna menekan ikon bulan. Warna gelap muncul tepat dari tombol, menyapu tulisan besar dan potret, lalu mencapai sudut layar terjauh. Ikon berubah menjadi matahari. Posisi halaman, fokus, dan putaran marquee tetap terjaga.

| Waktu awal | Perilaku |
| --- | --- |
| 0 ms | Baca pusat tombol dari bounding box. Gunakan titik yang sama untuk mouse, sentuhan, dan keyboard. |
| 0–220 ms | Ikon lama mengecil dan berputar sedikit. Ikon baru muncul pada tempat yang sama. |
| 0–680 ms | Buka tema baru melalui bidang lingkaran yang membesar dengan perlambatan halus. |
| Setelah selesai | Lepaskan lapisan transisi. Semua kontrol tetap dapat digunakan. |

- Gunakan `document.startViewTransition` jika tersedia. Terapkan tema di callback sebelum browser mengambil tampilan baru.
- Hitung radius akhir dengan `Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))`. Perbarui koordinat pada setiap aktivasi.
- Animasikan `clip-path` pada tampilan baru. Nonaktifkan crossfade bawaan khusus selama transisi tema. Hindari perubahan warna CSS kedua yang membuat layar tampak berkedip.
- Kedua arah berawal dari tombol. Jika pengguna menekan berulang kali, selesaikan atau lewati transisi aktif dan hormati pilihan terakhir.
- Jika API tidak tersedia, transisi gagal, atau pengguna memilih reduced motion, terapkan tema langsung. Jangan menyembunyikan konten sambil menunggu animasi.
- Pertahankan kunci `aprilia-theme`, kompatibilitas preferensi lama, dan pembacaan tema sebelum render pertama. Tema tetap berfungsi bila penyimpanan browser dibatasi.

## Interaksi pendukung

| Elemen | Respons yang diinginkan | Batas |
| --- | --- | --- |
| Kontak | Teks mengikuti pointer secara halus, lalu kembali dengan spring | Maksimum 4 px. Area klik tetap. Hanya pointer presisi. |
| Navigasi | Garis aktif berpindah mengikuti bagian yang sedang dibaca | Bedakan hover, fokus keyboard, dan lokasi aktif. |
| Navbar | Pertahankan perubahan ukuran saat melewati ambang scroll | Hindari loncatan saat pengguna berbalik arah. |
| Menu ponsel | Tautan muncul berurutan dan menutup dengan cepat | Escape mengembalikan fokus. Item tersembunyi tidak menerima Tab. |
| Marquee | Pertahankan arah, kecepatan, dan posisi ketika tema berubah | Hormati tombol jeda dan hentikan kerja saat di luar layar. |
| Tautan bagian | Gulir ke judul dengan jarak aman dari navbar | Hormati anchor langsung, tombol Back, dan reduced motion. |

Gunakan Motion for React yang sudah terpasang untuk spring, transisi ikon, dan perpindahan indikator. Gunakan CSS untuk respons sederhana. Mulai dengan easing `[0.22, 1, 0.36, 1]`, durasi 150–250 ms untuk kontrol dan 250–400 ms untuk perubahan tata letak. Hindari dua animasi yang menulis transform pada elemen yang sama.

## Urutan kerja

1. Baca aturan workspace dan dokumentasi Next.js lokal. Rekam keadaan awal di beranda dan arsip.
2. Periksa `app/layout.tsx` untuk inisialisasi tema dan `components/navigation.tsx` untuk toggle, menu, dan indikator aktif. Gunakan kembali perilaku yang sudah benar.
3. Implementasikan transisi lingkaran dan fallback. Selaraskan warna kedua tema melalui variabel di `app/globals.css`. Periksa keterbacaan setelah melewati hero.
4. Sempurnakan interaksi pendukung. Periksa `components/interactions.tsx` bila perlu untuk mempertahankan jeda marquee dan parallax.
5. Uji hasil, simpan bukti di `review-02/`, dan perbarui checklist sesuai hasil aktual. Jangan menimpa bukti tahap 01.
6. Jalankan `npm.cmd run typecheck` dan `npm.cmd run build`. Jalankan server produksi dan verifikasi URL yang akan dibagikan.

## Kriteria penerimaan

- [x] Preview 390 × 844, 768 × 1024, dan 1440 × 900 dalam kedua tema.
- [x] Bandingkan hero dengan tahap 01. Potret, tipografi, dan navbar tidak bergeser selama transisi.
- [x] Uji terang ke gelap dan sebaliknya di awal halaman, setelah scroll, dan di arsip.
- [x] Uji lima aktivasi cepat, reload, serta perjalanan beranda → arsip → beranda. Pilihan terakhir konsisten tanpa kilatan tema awal.
- [x] Uji Tab, Enter, Space, Escape, sentuhan, fokus terlihat, dan label aksesibel tombol tema.
- [x] Uji tanpa View Transition API, dengan reduced motion, dan saat penyimpanan tidak tersedia.
- [x] Pastikan jeda marquee tetap berlaku setelah mengganti tema. Periksa pergeseran tata letak saat font dan foto dimuat.
- [x] Typecheck dan build berhasil. Tidak ada error baru di konsol browser.

## Bukti pengujian

[Animasi dua arah](review-02/theme.gif) · [Enam preview](review-02/preview.png) · [Sebelum revisi](review-02/before-home.png) · [Arsip sebelum revisi](review-02/before-work.png)

Pengujian memakai Edge melalui Playwright, termasuk simulasi sentuhan. GIF disusun dari frame transisi browser dengan marquee dijeda agar batas lingkaran mudah dilihat. Posisi hero dan navbar sama sebelum dan sesudah toggle. Pergeseran kecil saat pemuatan awal masih terukur dengan CLS sekitar 0,0018 pada 390 px, 0,0041 pada 768 px, dan 0,0016 pada 1440 px.

Pilihan tema bertahan setelah reload dan kunjungan ke arsip. Mode gerak terbatas, kegagalan API, penyimpanan diblokir, dan preferensi lama juga diuji. Saat penyimpanan diblokir, pilihan hanya berlaku selama dokumen aktif. Build produksi dan pemeriksaan TypeScript lulus. Perangkat fisik, Safari, dan Firefox belum diuji.

## Hasil untuk review

Bagikan URL lokal aktif, rekaman singkat pergantian tema dua arah, preview desktop dan ponsel, hasil pengujian, serta keterbatasan yang tersisa. Sertakan frame awal, tengah, dan akhir bila rekaman tidak tersedia.

**Berhenti setelah tahap 02.** Galeri proyek bertumpuk dan gesture geser masuk tahap 03. Pertahankan isi proyek dan struktur arsip selama tahap ini.
