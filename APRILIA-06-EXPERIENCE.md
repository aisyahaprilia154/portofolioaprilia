# Aprilia / 06 — Pengalaman

[Panduan utama](APRILIA-REDESIGN.md) · [Tahap 05](APRILIA-05-ABOUT.md) · [Referensi Richard](https://richardmiculob-portfolio.vercel.app/#current-work) · [Versi Aprilia saat ini](http://127.0.0.1:3187/#pengalaman)

**Status — Implementasi selesai dan siap review.** Dokumen ini menggantikan arahan awal tahap 06 tentang accordion dan foto yang mengikuti scroll. Tahap ini mencakup pengalaman kerja, organisasi, dan kegiatan panggung. Pertahankan tahap 01–05.

## 1. Yang terlihat di website Richard

Setelah kartu karakter di About yang terus bergerak, Richard memberi pengunjung ruang untuk membaca. Mata mengikuti urutan yang sederhana. Label kecil memperkenalkan bagian, judul besar menyampaikan topik, lalu satu kalimat mengantar pembaca ke riwayat kerja.

Pada desktop, tanggal membentuk kolom sempit di kiri. Nama organisasi, status, jabatan, lokasi, kontribusi, dan keterampilan berada dalam satu bidang terang di kanan. Setiap pengalaman langsung terbaca. Jarak dan perataan tanggal membentuk timeline tanpa garis vertikal atau titik dekoratif.

### Cuplikan referensi

Gambar berikut merupakan tangkapan browser dari website Richard yang diperkecil untuk dokumentasi. Gunakan hanya sebagai pembanding internal. Jangan memasukkannya ke aset publik Aprilia.

![Referensi Experience pada viewport 1440 × 900](review-06/reference/desktop.jpg)

| Tablet · 768 × 1024 | Ponsel · 390 × 844 |
| --- | --- |
| ![Tablet](review-06/reference/tablet.jpg) | ![Ponsel](review-06/reference/mobile.jpg) |

**Perbedaan dengan Aprilia saat ini.** Judul Pengalaman mengambil hampir separuh lebar halaman Aprilia. Tanggal dan organisasi masih digabung dalam satu baris kecil di atas jabatan. Pindahkan judul ke atas, pisahkan tanggal, lalu beri ruang lebih besar untuk kontribusi. Pengunjung bisa memindai waktunya terlebih dahulu dan membaca pekerjaan yang menarik perhatian mereka.

## 2. Teknologi dan cara kerjanya

Temuan berasal dari pengamatan browser, pengukuran DOM, [CSS publik](https://richardmiculob-portfolio.vercel.app/_next/static/css/e8b59d712f00efcd.css), dan [JavaScript halaman](https://richardmiculob-portfolio.vercel.app/_next/static/chunks/app/page-2fb68e868c71c7da.js). Nama berkas hasil build dapat berubah.

| Lapisan | Richard | Pilihan untuk Aprilia |
| --- | --- | --- |
| Aplikasi | Next.js App Router, React, hosting Vercel | Pertahankan Next.js, React, TypeScript, dan struktur proyek lokal |
| Tata letak | Tailwind CSS 3.4.19 teridentifikasi di bundle. Timeline menggunakan CSS khusus, Grid, Flexbox, dan media query | Gunakan versi Tailwind proyek dan CSS terbatas pada komponen pengalaman |
| Tipografi | Inter untuk teks utama, JetBrains Mono untuk tanggal dan metadata | DM Sans, monospace sistem, dan aksen Fraunces italic yang sudah dipakai Aprilia |
| Animasi masuk | IntersectionObserver mengaktifkan perubahan opacity dan transform | Gunakan Motion for React yang sudah terpasang untuk reveal sekali saat terlihat |
| Hover | Transisi CSS pada posisi, warna garis, dan opacity | Gunakan CSS untuk hover dan fokus. Pertahankan keterbacaan teks |
| Latar | Abu-abu dengan garis SVG gelombang tipis | Krem hangat, permukaan terang, dan plum. Uji komposisi tanpa dekorasi terlebih dahulu |

Tidak ada bukti yang cukup untuk menyatakan Richard memakai Framer Motion atau GSAP pada timeline ini. Efek yang diperiksa dapat dijelaskan melalui observer dan CSS. Tidak perlu menambah library, scroll engine, atau canvas.

## 3. Frame, proporsi, dan ritme

Angka di bawah merupakan hasil pengukuran referensi. Gunakan sebagai titik awal. Tinggi kartu harus mengikuti isi.

| Elemen | Ukuran dan perilaku referensi |
| --- | --- |
| Pembuka desktop | Lebar sekitar 1120 px. Pada layar 1440 px, tepi kiri di x ≈ 160 px |
| Label | Mono 11 px, kapital, jarak huruf 0,3 em, jarak bawah 16 px |
| Judul | Sans tebal 700, ukuran `clamp(36px, 5vw, 56px)`, tinggi baris 1,1, jarak huruf −0,02 em |
| Pengantar | 14 px, tinggi baris 1,6, lebar maksimum 640 px |
| Timeline | Maksimum 1000 px, terpusat, mulai sekitar 40 px setelah pengantar. Pada 1440 px, tepi kiri di x ≈ 220 px |
| Baris desktop | Kolom tanggal 150 px, celah 48 px, kartu 802 px. Jarak antarbaris 32 px |
| Kartu | Garis 1 px, radius 14 px, padding 24 px. Dua entri Richard kebetulan setinggi sekitar 403 dan 404 px |
| Hierarki isi | Organisasi 17 px tebal, unit 13 px, posisi 15 px semibold, metadata mono 12 px |
| Kontribusi | Teks 14 px, tinggi baris 1,6, jarak antarbutir 10 px, penanda kecil |
| Label kemampuan | 11 px, kapital, garis tipis, radius 6 px, celah 8 px, membungkus sesuai lebar |
| Batas responsif | Pada lebar **768 px dan lebih kecil**, satu kolom. Kartu tampil dahulu, tanggal di bawah dengan celah 16 px. Padding kartu 20 px |
| Lebar aktual | Kartu 728 px pada viewport 768 px dan 350 px pada viewport 390 px. Margin samping 20 px |

Pada 390 px, kartu pertama Richard mencapai sekitar 680 px. Ini konsekuensi teks yang membungkus. Hindari menyalin tinggi itu jika materi Aprilia lebih singkat.

## 4. Gerakan yang benar-benar diamati

| Pemicu | Gerak Richard |
| --- | --- |
| Sekitar 10% blok masuk viewport | Bergerak dari Y +24 px ke 0 sambil muncul dari opacity 0 ke 1. Durasi 600 ms. Kurva posisi `[.16, 1, .3, 1]` |
| Pembuka terlihat | Label, judul, dan pengantar muncul sebagai kelompok. Judul juga mendapat kelas visibilitas |
| Timeline terlihat | Pembungkus daftar memakai reveal yang sama dengan delay 100 ms. Referensi menampilkan dua entri kerja |
| Pointer masuk kartu | Garis menjadi lebih tegas, kartu naik 2 px, opacity menjadi 0,9. Durasi 300 ms dengan ease. Nilai akhir dikonfirmasi melalui computed style |
| Pointer keluar | Kartu kembali ke posisi awal secara halus |
| Scroll balik | Reveal selesai sekali. Isi tetap tersedia untuk dibaca |

Bagian ini tidak membutuhkan autoplay, carousel, foto sticky, atau pembukaan setiap kartu lewat klik. Gerak utama terjadi ketika mata berpindah dari pembuka menuju riwayat.

## 5. Master prompt implementasi

> Kerjakan hanya tahap 06 pada portofolio Aprilia di workspace ini. Gunakan bagian Professional Experience Richard Miculob sebagai referensi utama. Buka tautan langsung dan bandingkan dengan tiga cuplikan di dokumen ini. Pertahankan rasio kolom, urutan informasi, kepadatan tulisan, dan waktu transisi. Sesuaikan bahasa, warna, serta isi dengan Aprilia.
>
> Bangun timeline yang mudah dipindai untuk pengalaman industri dan organisasi. Pertahankan bagian MC dan Moderator sebagai lanjutan yang lebih ringkas dengan gaya tanggal yang sama. Semua data lama harus tetap bisa ditemukan. Pertahankan anchor #pengalaman dan #panggung, rute /work, navbar, tema, dan perilaku tahap 01–05.
>
> Buat implementasi nyata, jalankan di browser, dan koreksi berdasarkan perbandingan visual. Gunakan sumber data lokal serta dokumentasi terverifikasi. Jangan menambahkan pengalaman, angka dampak, status aktif, logo, foto, atau durasi yang belum didukung data. Berhenti sebelum tahap 07.

### Komposisi desktop Aprilia

```text
PENGALAMAN
Tempat aku berkontribusi.
Dari pengembangan WebGIS di Pertamina hingga pendampingan
produsen gula semut di Desa Sriwulan.

      MULAI JULI 2026      ┌────────────────────────────────────────────┐
                           │ PT Pertamina Patra Niaga             MAGANG │
                           │ Shared Service Center ICT                  │
                           │ SSC ICT Intern                             │
                           │ Jawa Tengah                                │
                           │                                            │
                           │ Kontribusi yang dapat diverifikasi          │
                           │ JavaScript    GIS    WebGIS                │
                           │ Lihat proyek WebGIS Sinergi ↗              │
                           └────────────────────────────────────────────┘

      2026                 ┌────────────────────────────────────────────┐
                           │ BEM FT Universitas Diponegoro              │
                           │ Ketua tim SugarBridge                      │
                           │ Sriwulan, Kendal                            │
                           │ Kontribusi dan tautan proyek               │
                           └────────────────────────────────────────────┘
```

Ini contoh proporsi. Urutan akhir mengikuti pengelompokan data di bawah. Gunakan satu heading H2. Usulan headline adalah **Tempat aku berkontribusi.** Uji aksen plum italic hanya pada kata terakhir. Jaga judul terbaca pada 320 px dan 390 px.

### Isi dan prioritas editorial

Richard memiliki dua entri kerja. Data Aprilia berisi tujuh entri pengalaman dan tujuh entri panggung. Menyalin empat butir dan sederet label pada setiap entri akan membuat halaman terlalu panjang. Sesuaikan kedalaman setiap entri dengan bukti yang tersedia.

1. **Industri.** Tampilkan magang SSC ICT di PT Pertamina Patra Niaga terlebih dahulu. Gunakan tanggal “Mulai Juli 2026”. Profil yang diberikan memuat keterangan mantan peserta magang sekaligus tanggal berstatus berjalan. Jangan menyimpulkan tanggal selesai atau menampilkan label “Saat ini”. “Magang” adalah jenis pengalaman.
2. **Organisasi dan pengabdian.** Tampilkan kepemimpinan SugarBridge, ketua proposal Masterplan USA, dan Kepala Divisi Pengabdian Masyarakat. Pertahankan PSDM Himpunan Mahasiswa Teknik Komputer, Informasi dan Komunikasi, serta Community Development Officer. Kelompokkan menurut konteks, lalu urutkan dari tanggal terbaru yang dapat dipastikan.
3. **MC dan moderator.** Pertahankan semua kegiatan pada data panggung. Beri ruang lebih pada THE ACE dan DigiClass karena konteksnya tersedia. Gunakan baris tanggal, acara, dan peran yang lebih singkat untuk entri lain. Letakkan kegiatan tanpa tanggal setelah yang bertanggal.
4. **Pendidikan, pelatihan, sertifikasi, dan penghargaan.** Pertahankan isi dan tampilan yang sudah ada. Hindari pengulangan uraian penghargaan SugarBridge di timeline.

Contoh tulisan yang dapat dipakai setelah dicocokkan dengan data:

- **WebGIS Sinergi.** “Saat magang di tim SSC ICT, aku ikut mengembangkan WebGIS Sinergi untuk menampilkan informasi jaringan, peralatan, dan infrastruktur berdasarkan lokasi.” Hubungkan ke `/work#webgis-sinergi`.
- **SugarBridge.** “Aku mengoordinasikan tim mahasiswa dan mitra Desa Sriwulan untuk mendampingi produsen gula semut. Kami bekerja bersama dalam pengenalan mesin ayakan dan pemasaran produk.” Hubungkan ke `/work#sugarbridge` dan pertahankan kredit dokumentasi.
- **THE ACE.** “Aku memandu seminar tentang edge computing dan Industrial IoT, memperkenalkan pembicara, dan menjaga alur perpindahan sesi.” Pertahankan tautan resmi jika valid.

Satu kalimat cukup untuk entri yang datanya terbatas. Gunakan daftar hanya bila ada sedikitnya dua kontribusi berbeda. Tampilkan maksimal empat label kemampuan yang relevan. Jangan menampilkan kotak kosong, status palsu, atau label “selengkapnya” tanpa tujuan.

### Adaptasi motion untuk Aprilia

Gunakan ritme referensi dengan perubahan kecil untuk daftar yang lebih panjang.

| Tahap | Spesifikasi |
| --- | --- |
| Pembuka | Reveal sekali, Y 24 → 0 px, opacity 0 → 1, 600 ms |
| Entri pertama | Delay 100 ms jika muncul bersama pembuka |
| Entri berikutnya | Pantau setiap baris secara mandiri. Jika beberapa terlihat bersamaan, beri selang 60–80 ms dengan total delay maksimal 160 ms |
| Tanggal | Muncul bersama kartu yang sesuai agar hubungan waktunya jelas |
| Hover desktop | Naik 2 px, garis berubah plum dalam 300 ms. Pertahankan opacity teks penuh jika 0,9 mengurangi kontras |
| Tautan | Panah bergerak 2 px ke kanan atas ketika hover atau fokus. Hanya tautan yang memakai kursor klik |
| Ponsel | Reveal cukup 12–16 px. Seluruh isi tersedia tanpa hover dan tanpa geser horizontal |
| Reduced motion | Tampilkan kondisi akhir langsung. Matikan translasi dan penundaan. Jangan menunggu observer untuk membaca konten |

Gunakan pembungkus luar untuk reveal dan elemen dalam untuk hover agar transform tidak saling menimpa. Jangan menganimasikan tiap kata atau butir secara terpisah. Jangan menjalankan timer berulang atau memaksa posisi scroll.

### Detail responsif dan aksesibilitas

- Pada desktop lebar, pusatkan timeline di bawah pembuka. Tanggal panjang boleh membungkus secara alami. Pastikan rentang seperti “September 2025 – Januari 2026” tidak bertabrakan dengan kartu.
- Pada 769–1024 px, cek kebutuhan memperkecil celah sebelum pindah ke satu kolom. Pada 768 px dan lebih kecil, ikuti urutan visual kartu lalu tanggal. Pertahankan keduanya dalam satu elemen daftar semantik.
- Pada 390 px, gunakan margin 20 px, judul sekitar 36 px, dan isi minimal 14 px. Biarkan nama panjang serta label jenis pengalaman turun baris. Jangan memotong judul.
- Gunakan `ol`, `li`, `article`, heading berurutan, dan `time` hanya jika tanggal dapat direpresentasikan dengan benar. Hindari tab stop pada kartu informatif. Beri indikator fokus pada tautan dan jarak anchor dari navbar.
- Gunakan variabel tema yang sudah tersedia. Periksa kontras teks sekunder, tanggal, garis, dan label di kedua tema. Pertahankan isi yang terbaca saat JavaScript lambat.

## 6. Langkah eksekusi di workspace

### A. Audit dan baseline

1. Baca aturan proyek dan dokumentasi Next.js lokal. Periksa perubahan pengguna sebelum menyunting.
2. Jalankan website saat ini. Simpan screenshot `/#pengalaman` dan `/#panggung` di `review-06/before/`. Jangan menimpa `review-06/reference/`.
3. Buka [Experience Richard](https://richardmiculob-portfolio.vercel.app/#current-work). Amati scroll masuk, hover, scroll balik, dan responsif. Jika halaman lambat, tunggu isi muncul sebelum mengambil screenshot.

### B. Data dan struktur

4. Periksa [data portofolio](content/portfolio.ts). Pisahkan organisasi, unit, jabatan, lokasi, periode, jenis pengalaman, kontribusi, keterampilan, dan tautan ke field bertipe. Gunakan ID stabil. Migrasikan isi secara eksplisit karena kolom periode lama kadang berisi nama organisasi saja.
5. Pastikan semua entri lama dan sumbernya tetap tersedia. Jangan mengubah tipe umum secara sembarangan karena pendidikan, sertifikasi, dan penghargaan juga memakainya. Pertahankan daftar tautan Riwayat di About.
6. Buat komponen timeline khusus, misalnya `components/experience.tsx`. Render konten statis di server. Pisahkan pembungkus animasi klien bila diperlukan.
7. Di [beranda](app/page.tsx), ganti hanya render pengalaman dan panggung. Keluarkan kedua entri dari loop generik yang mencetak bagian di halaman agar tidak muncul dua kali. Pertahankan keduanya pada indeks navigasi [About](components/about.tsx). Periksa juga [navbar](components/navigation.tsx) dan tautan dari Keahlian.

### C. Visual dahulu, kemudian animasi

8. Tambahkan CSS yang dibatasi ke timeline di [stylesheet proyek](app/globals.css). Buat tampilan diam dan cocokkan x judul, lebar kolom tanggal, awal kartu, jarak antarentri, dan panjang baris dengan screenshot Richard.
9. Setelah proporsi sesuai, tambahkan reveal, hover, serta transisi fokus. Gunakan Motion `useInView` atau `whileInView` dengan pemicu sekali. Hindari menambah dependensi.
10. Uji perubahan tema saat timeline terlihat. Pastikan transisi lingkaran tetap bekerja, tidak terjadi lompatan saat font siap, dan bagian tidak kembali transparan ketika pengguna menekan Back.

### D. Pengujian terpisah

| Pemeriksaan | Kriteria lulus |
| --- | --- |
| Desktop 1440 × 900 | Tanggal berada di kiri dan sejajar bagian atas kartu. Isi dan label tidak bertabrakan |
| Tablet 768 × 1024 | Satu kolom, tanggal bawah, navbar tidak menutupi pembuka |
| Ponsel 390 × 844 | Kartu sekitar 350 px, tidak ada overflow, semua tautan dapat disentuh |
| Ukuran batas | Periksa 320, 767, 768, dan 769 px serta zoom 200% |
| Navigasi | Anchor langsung, menu ponsel, Riwayat About, Keahlian, detail proyek, dan Back berfungsi |
| Animasi | Reveal sekali, hover kembali normal, gerak terbatas langsung menampilkan isi |
| Data | Semua pengalaman dan kegiatan panggung terwakili. Tidak ada klaim status aktif yang belum pasti |
| Regresi | Hero, tema, galeri, accordion, kartu peran, /work, dan kontak tetap berfungsi |
| Produksi | Jalankan `npm.cmd run typecheck` dan `npm.cmd run build`. Jalankan hasil build, cek HTTP dan konsol browser |

### E. Hasil untuk review

- [x] Berikan URL lokal aktif untuk kedua anchor.
- [x] Simpan screenshot sebelum dan sesudah pada tiga ukuran serta contoh tema gelap di `review-06/`.
- [x] Buat perbandingan berdampingan dengan label Richard dan Aprilia pada skala viewport yang sama. Ambil ulang referensi beresolusi penuh bila dibutuhkan.
- [x] Sertakan GIF atau video singkat yang memperlihatkan reveal, hover, dan scroll balik.
- [x] Catat hasil pengujian, perbedaan yang disengaja, sumber yang belum terverifikasi, dan file yang diubah.
- [x] Perbarui panduan utama dan berhenti untuk review sebelum tahap 07.

## English revision with personal documentation

[View the latest image mapping, previews, and verification](review-06-refined/README.md). All interface and portfolio copy now use English. Thirteen supplied photos have been added to their corresponding experience and speaking entries.

## Hasil implementasi

[Lihat pengalaman](http://127.0.0.1:3187/#pengalaman) · [Lihat panggung](http://127.0.0.1:3187/#panggung) · [Rekonsiliasi data dan hasil uji](review-06/REKONSILIASI.md) · [Animasi](review-06/timeline.gif)

Tiga kelompok ditampilkan mengikuti materi pengguna. Tujuh sertifikasi kini mencantumkan tanggal terbit, tanggal berakhir yang tersedia, serta ID kredensial. Foto atau PDF sertifikat tidak dibuat dari teks.

## Perintah singkat saat siap

> Baca APRILIA-06-EXPERIENCE.md. Eksekusi tahap 06 saja di workspace. Gunakan bagian #current-work Richard sebagai patokan. Pertahankan seluruh riwayat Aprilia dan navigasi yang ada. Jalankan website, bandingkan tiga ukuran, lalu tampilkan rekaman interaksi dan hasil build.
