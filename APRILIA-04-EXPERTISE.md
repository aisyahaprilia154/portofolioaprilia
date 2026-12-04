# Aprilia / 04 — Keahlian dan layanan

[Panduan utama](APRILIA-REDESIGN.md) · [Tahap 03](APRILIA-03-GALLERY.md) · [Buka website lokal](http://127.0.0.1:3187/#kemampuan)

**Implementasi selesai dan menunggu review visual.**

[Lihat animasi lima kategori](review-04/skills.gif) · [Desktop sebelumnya](review-04/before-1440.png) · [Ponsel sebelumnya](review-04/before-390.png)

| Ukuran | Tema terang | Tema gelap |
| --- | --- | --- |
| 390 × 844 | [Web](review-04/skills-390.png) | [Media digital](review-04/dark-390.png) |
| 768 × 1024 | [Web](review-04/skills-768.png) | [Media digital](review-04/dark-768.png) |
| 1440 × 900 | [Web](review-04/skills-1440.png) | [Media digital](review-04/dark-1440.png) |

## Interaksi

Pilih kategori untuk melihat pengalaman, kemampuan, dan tautan terkait. Pilih kembali untuk menutupnya. Ilustrasi terdiri dari 32 elips SVG yang berubah bentuk mengikuti kategori melalui Framer Motion. Ikon mewakili aktivitas dan kemampuan yang tercantum di profil.

Gunakan Tab untuk berpindah ke tautan aktif, Enter atau Space untuk membuka panel, panah atas dan bawah untuk berpindah judul, serta Home dan End untuk menuju ujung daftar.

Konten berada di [data portofolio](content/portfolio.ts), interaksi di [komponen Expertise](components/expertise.tsx), dan tampilan di [CSS](app/globals.css).

## Verifikasi

- [x] Lima kategori dan lima tautan menuju proyek atau pengalaman yang sesuai.
- [x] Navigasi keyboard, fokus, panel tertutup, dan tombol Back.
- [x] Simulasi sentuhan, kedua tema, dan tata letak pada tiga lebar layar.
- [x] Reduced motion menampilkan bentuk akhir tanpa animasi.
- [x] TypeScript dan build produksi berhasil.

Pengujian menggunakan Edge melalui Playwright. Perangkat fisik, Firefox, dan Safari belum diuji.

Tahap berikutnya adalah Tentang Aprilia.
