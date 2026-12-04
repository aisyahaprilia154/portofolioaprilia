# Aprilia / 03 — Proyek pilihan

[Panduan utama](APRILIA-REDESIGN.md) · [Tahap sebelumnya](APRILIA-02-MOTION.md) · [Buka galeri lokal](http://127.0.0.1:3187/#proyek)

**Implementasi selesai. Menunggu review visual.**

## Hasil

[Animasi pergantian kartu](review-03/gallery.gif) · [Perbandingan tampilan](review-03/check.png) · [Desktop sebelum revisi](review-03/before-1440.png)

| Lebar | SugarBridge | WebGIS Sinergi | EduTech, tema gelap |
| --- | --- | --- | --- |
| 390 px | [Buka](review-03/gallery-390.png) | [Buka](review-03/gis-390.png) | [Buka](review-03/dark-390.png) |
| 768 px | [Buka](review-03/gallery-768.png) | [Buka](review-03/gis-768.png) | [Buka](review-03/dark-768.png) |
| 1440 px | [Buka](review-03/gallery-1440.png) | [Buka](review-03/gis-1440.png) | [Buka](review-03/dark-1440.png) |

Pilih sisi tumpukan, tekan tombol panah, atau geser foto. Saat fokus berada di galeri, tombol keyboard kiri dan kanan juga bisa digunakan. Judul, kategori, deskripsi, nomor, kredit, dan tujuan tautan mengikuti satu indeks aktif.

**Detail proyek** membuka entri terkait di arsip. **Semua proyek** membuka awal halaman arsip. SugarBridge dan EduTech memakai dokumentasi BEM FT UNDIP. Kontur pada WebGIS Sinergi merupakan ilustrasi dekoratif. Untuk menggantinya, isi properti `image` dan `imageAlt` pada entri proyek di `content/portfolio.ts`.

## Verifikasi

- [x] Preview tiga ukuran, tema terang dan gelap.
- [x] Klik sisi, tombol panah, keyboard, pergantian cepat, dan putaran indeks.
- [x] Simulasi swipe dua arah dan scroll vertikal pada 390 dan 768 px.
- [x] Navigasi dengan reduced motion, tautan detail ketiga proyek, tombol Back, dan arsip.
- [x] Kedua sumber foto merespons HTTP 200.
- [x] TypeScript dan build produksi lulus.

Pengujian menggunakan Edge melalui Playwright. Perangkat fisik, Safari, dan Firefox belum diuji.

Tahap berikutnya adalah Keahlian dan Layanan. Pertahankan hero, tema, dan galeri saat mengerjakannya.
