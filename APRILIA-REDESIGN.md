# Aprilia — Panduan redesign portofolio

**Tahap 06 selesai dan menunggu review visual.** [Buka hasil dan rekonsiliasi LinkedIn](review-06/REKONSILIASI.md).

## Prompt utama

Bertindak sebagai desainer visual, desainer interaksi, dan pengembang frontend. Revisi portofolio **Aprilia** di workspace yang sudah ada. Pertahankan konten terverifikasi, dokumentasi asli, rute, dan fitur yang berfungsi. Kerjakan satu tahap per sesi review.

Gunakan [beranda Richard Miculob](https://richardmiculob-portfolio.vercel.app/), [bagian penghargaan](https://richardmiculob-portfolio.vercel.app/#awards), dan [arsip karya](https://richardmiculob-portfolio.vercel.app/work) sebagai referensi. Buka versi desktop dan ponsel. Amati halaman saat diam, saat digulir, dan saat elemen dipilih. Jika akses terbatas, gunakan screenshot yang diberikan dan jelaskan apa yang belum bisa dibandingkan.

Prioritaskan tiga ciri visual referensi. Potret mendominasi layar, huruf outline bergerak di belakang tubuh, dan navbar melayang di atas komposisi. Pertahankan ketiganya saat menyesuaikan warna, monogram, tipografi, dan konten untuk Aprilia. Komposisi harus tetap kuat ketika animasi dijeda.

### Identitas dan materi

- Gunakan **Aprilia** sebagai nama tampilan dan **Aisyah Apriliani Putri** sebagai nama lengkap. Periksa juga metadata, teks alternatif, dan judul halaman.
- Soroti Teknik Komputer UNDIP, pengembangan web dan GIS, kepemimpinan komunitas, serta pengalaman sebagai MC dan moderator. Beauty dan fashion dapat muncul sebagai minat personal.
- Kelola profil, proyek, riwayat, dan tautan di `content/portfolio.ts`. Gunakan [profil LinkedIn](https://www.linkedin.com/in/aisyahaprilianiputri/) dan materi yang telah diberikan sebagai sumber. Abaikan statistik privat dan informasi akun.
- Gunakan potret transparan `public/images/aprilia-portrait.webp`. Pertahankan wajah dan proporsi asli. Jika berkas belum mencapai pinggang, jelaskan batas aset dan siapkan perluasan foto secara terpisah.
- Prioritaskan dokumentasi asli SugarBridge dan EduTech beserta kreditnya. Tandai gambar sementara dengan jelas. Jangan mengarang screenshot, jabatan, tanggal selesai, kemampuan, angka dampak, atau prestasi.
- Sembunyikan bagian kosong. Tampilkan CV, sertifikat, email, demo, dan repositori hanya jika berkas atau alamatnya tersedia. Tandai masa berlaku kredensial secara akurat.

## Arah visual

Gunakan komposisi editorial dengan ruang kosong yang disengaja. Variasikan ritme antarbab melalui skala foto, daftar tipografis, dan perubahan posisi teks. Batasi font utama menjadi dua keluarga. Pakai sans-serif untuk navigasi, isi, dan marquee. Gunakan serif untuk judul editorial tertentu. Buat monogram A khusus dalam SVG.

| Peran | Terang | Gelap |
| --- | --- | --- |
| Latar | `#E8E5E3` | `#171417` |
| Permukaan | `#FAF9F7` | `#242024` |
| Teks utama | `#211D21` | `#F6F1F3` |
| Teks sekunder | `#625B61` | `#BEB3BB` |
| Aksen plum | `#642F50` | `#DCABCA` |

Mulai dengan garis terang `#D3CCCF`. Sesuaikan warna garis tema gelap setelah menguji kontras. Gunakan plum pada detail yang perlu perhatian.

**Hindari pola generik.** Jangan gunakan hero dua kolom dengan foto dalam kotak, gradasi neon, dekorasi acak, kaca buram berlebihan, deretan kartu seragam, badge berulang, persentase kemampuan rekaan, slogan kosong, atau loading screen buatan. Hindari animasi masuk yang sama pada semua bagian.

## Perangkat implementasi

| Teknologi | Tanggung jawab |
| --- | --- |
| Next.js App Router, React, TypeScript | Rute, struktur konten, dan komponen interaktif |
| Tailwind CSS dan CSS custom properties | Tata letak responsif, warna, ukuran, dan tema |
| Motion for React / Framer Motion | Gesture, transisi posisi, urutan masuk, dan parallax |
| CSS keyframes | Marquee kontinu dan garis indikator scroll |
| SVG dan Lucide React | Monogram, garis lingkaran, dan ikon kontrol |
| Next Image | Ukuran gambar responsif dan ruang gambar yang stabil |
| View Transition API | Pergantian tema melingkar jika didukung |
| Playwright | Screenshot, interaksi, dan pemeriksaan regresi |

Periksa dependensi yang sudah terpasang. Gunakan satu paket Motion secara konsisten. Pertahankan scroll native. Pertimbangkan GSAP ScrollTrigger hanya jika ada koreografi kompleks yang memerlukannya. Hindari dua mesin animasi yang mengubah properti sama pada elemen sama.

## 01 · Hero dan navbar

**Tujuan review pertama** — Saat halaman dibuka tanpa menggulir, pengunjung langsung melihat Aprilia di tengah dengan nama bergerak melintasi layar di belakangnya.

### Susunan dari belakang ke depan

1. **Kanvas.** Gunakan lebar penuh dan tinggi sekitar `100svh`. Pastikan konten tetap muat pada layar pendek. Tambahkan garis lingkaran konsentris yang nyaris samar di belakang kepala. Hilangkan panel pembungkus hero.
2. **Marquee.** Ulangi `APRILIA PUTRI` dalam satu baris besar melintasi bagian tengah layar. Gunakan huruf kapital transparan, stroke 1–1,5 px, dan ukuran awal `clamp(120px, 22vw, 360px)`. Biarkan huruf keluar dari kedua sisi layar. Batasi overflow pada lapisan ini.
3. **Potret.** Posisikan tepat di tengah, menempel pada batas bawah. Tampilkan kepala hingga sekitar pinggang dengan kedua sisi lengan terlihat. Sesuaikan ukuran terhadap tinggi dan lebar layar serta ruang transparan berkas. Dekatkan kepala ke navbar tanpa menutupi kontrol. Hindari distorsi dan pemotongan otomatis.
4. **Keterangan.** Letakkan nama lengkap dan “Mahasiswi Teknik Komputer · UNDIP” di kiri bawah. Di kanan bawah, buat tautan vertikal “Scroll down” dengan garis bergerak menuju proyek. Pertahankan satu H1 bermakna. Sembunyikan salinan teks dekoratif dari pembaca layar.
5. **Navbar.** Gunakan posisi tetap di tengah, lebar maksimal sekitar 1200 px, jarak atas 22–30 px, tinggi 72–80 px, sudut 16–20 px, dan bayangan lembut. Sesuaikan angka setelah membandingkan screenshot.

### Navigasi dan ponsel

- Susun monogram A, APRILIA, Proyek, Keahlian, Tentang, Pengalaman, Pelatihan, Penghargaan, toggle tema, dan Kontak. Pertahankan anchor `#awards`. Gunakan satu bahasa secara konsisten untuk navigasi.
- Geser indikator aktif antaritem. Animasikan garis bawah saat hover dan fokus. Ringkaskan navbar setelah sekitar 50 px scroll. Beri jarak anchor agar judul tidak tertutup.
- Saat ruang menyempit, gunakan tombol menu berlabel dengan `aria-expanded`. Buka item berurutan, tutup melalui pilihan atau Escape, dan kelola fokus.
- Pada ponsel, pertahankan potret di tengah. Coba beberapa baris outline dengan arah bergantian dan ukuran awal `clamp(56px, 15vw, 140px)`. Tempatkan keterangan pada ruang yang tetap terbaca. Jangan menutupi wajah atau memotong sisi lengan.

### Urutan gerak hero

| Mulai | Peristiwa |
| --- | --- |
| 0 ms | Latar dan marquee langsung terlihat. Gerak horizontal tetap berjalan saat halaman diam. |
| 100 ms | Navbar turun perlahan ke posisi akhir. |
| 250 ms | Masker membuka potret dari bawah. Hindari zoom wajah. |
| 650 ms | Nama dan profesi muncul bergantian. |
| 900 ms | Garis indikator mulai bergerak turun dalam siklus sekitar dua detik. |
| 1.400 ms | Gerak pembuka selesai. Kontrol sudah dapat digunakan sejak awal. |

Untuk loop mulus, buat dua kelompok teks identik yang masing-masing minimal selebar layar. Geser trek dari 0 hingga −50% secara linear. Sertakan jarak akhir dalam setiap kelompok. Hitung durasi dari lebar satu kelompok dan kecepatan awal sekitar seperdelapan lebar viewport per detik. Perbarui setelah font dimuat atau ukuran layar berubah.

Saat scroll, gerakkan foto lebih pelan daripada teks dan pudarkan keterangan secara bertahap. Pisahkan pembungkus parallax dari trek marquee agar transformasi tidak bertabrakan.

### Kriteria review tahap 01

- [x] Hero penuh layar, potret dominan, kepala dan kedua sisi lengan terlihat.
- [x] Outline berada di belakang potret dan bergerak tanpa lompatan selama satu putaran penuh.
- [x] Navbar, menu ponsel, tema, dan indikator scroll dapat digunakan dengan keyboard.
- [ ] Tidak ada overflow horizontal, teks tertutup, atau pergeseran saat gambar dimuat.
- [x] Mode gerak terbatas menampilkan komposisi akhir yang lengkap.
- [x] Tersedia screenshot 390, 768, dan 1440 px serta bukti gerak berupa rekaman singkat atau rangkaian frame.
- [x] Bandingkan dengan referensi pada ukuran setara. Evaluasi skala kepala, lebar bahu, tinggi huruf, jarak navbar, dan posisi garis scroll.
- [x] Build produksi berhasil. Sajikan hasil dan berhenti untuk review tahap 01.

Hasil tahap 01 tersedia di [folder review](review-01/), termasuk [animasi](review-01/motion.gif) dan [perbandingan desktop](review-01/compare.jpg). Lebar halaman sesuai viewport pada ketiga ukuran. Pergeseran saat font dan gambar dimuat belum diukur secara terpisah. Foto asli berakhir di dada. Pada ponsel dan tablet, keterangan berada di atas potret.

## 02 · Gerak global dan tema

[Buka brief lengkap dan checklist tahap 02 →](APRILIA-02-MOTION.md)

Simpan pilihan tema lintas kunjungan dan cegah kilatan warna awal. Saat toggle ditekan, perluas lingkaran dari pusat tombol hingga sudut layar terjauh. Jika API tidak tersedia atau gerak dikurangi, ganti tema langsung. Animasikan ikon matahari dan bulan. Efek magnet pada Kontak hanya untuk pointer presisi dan tidak boleh menggeser area klik.

| Interaksi | Durasi awal |
| --- | --- |
| Respons tombol | 150–250 ms |
| Hover dan fokus | 250–400 ms |
| Perpindahan galeri | 550–750 ms |
| Pembukaan bagian | 650–900 ms |
| Pembukaan hero | 900–1.400 ms |

Gunakan easing `[0.22, 1, 0.36, 1]` untuk gerak masuk, linear untuk loop, dan spring untuk gesture. Utamakan transform dan opacity. Jeda animasi di luar viewport. Sediakan kontrol jeda untuk gerak otomatis yang terus berlangsung. Hormati `prefers-reduced-motion` sejak tahap pertama.

## 03 · Proyek pilihan

[Hasil implementasi dan preview →](APRILIA-03-GALLERY.md)

Bangun tumpukan dengan satu gambar dominan dan dua gambar samping jika jumlah proyek cukup. Bedakan kedalaman melalui skala, rotasi kecil, opacity, dan urutan lapisan. Klik gambar samping untuk membawanya ke depan. Sinkronkan gambar, judul, kategori, deskripsi, indeks, dan tautan dari satu indeks aktif. Hitung jumlah proyek dari data.

Di ponsel, dukung geser horizontal dan spring saat dilepas tanpa menghambat scroll vertikal. Sediakan tombol sebelumnya dan berikutnya, keyboard, serta tautan ke `/work`. Uji pergantian cepat agar tautan selalu sesuai dengan proyek aktif.

## 04 · Keahlian dan layanan

[Hasil implementasi dan preview →](APRILIA-04-EXPERTISE.md)

Gunakan daftar bernomor dengan garis pemisah tipis. Kelompokkan pengembangan web, GIS, media digital, public speaking, dan kepemimpinan komunitas. Buka detail melalui accordion. Geser judul sedikit saat hover atau fokus. Tampilkan ikon alat yang terverifikasi secara berurutan.

## 05 · Tentang Aprilia

[Buka analisis referensi, prompt, dan langkah eksekusi tahap 05](APRILIA-05-ABOUT.md). Ikuti komposisi About Richard dengan avatar kecil, headline besar, tiga fakta, bio, fokus kegiatan, dan tumpukan kartu peran interaktif.

## 06 · Pengalaman

[Buka analisis referensi, prompt, dan langkah eksekusi tahap 06](APRILIA-06-EXPERIENCE.md). Ikuti timeline Richard dengan tanggal di kiri pada desktop, kartu kontribusi yang langsung terbaca, dan tanggal di bawah kartu pada layar kecil. Pertahankan bagian panggung dan seluruh tautan riwayat.

## 07 · Pelatihan dan penghargaan

Sorot pencapaian tim SugarBridge dengan foto dan judul dominan. Bedakan penghargaan, pendanaan, pelatihan, dan sertifikasi. Gunakan tahun besar, garis yang terbuka horizontal, dan teks yang muncul bertahap. Sediakan dialog dokumen hanya bila berkas sesuai tersedia.

## 08 · Kontak dan footer

Akhiri dengan heading besar “Let's connect”, monogram, LinkedIn, dan tombol kembali ke atas. Tombol “Kirim Pesan” membuka dialog berisi kanal terverifikasi. Bila email belum tersedia, arahkan ke LinkedIn. Pastikan Escape menutup dialog, fokus tetap di dalam saat terbuka, lalu kembali ke pemicu.

## 09 · Arsip karya

Bangun `/work` dengan judul besar dan daftar proyek teknis berisi ringkasan, teknologi, serta tautan yang tersedia. Jika ada karya digital, tampilkan satu unggulan diikuti grid dengan variasi ukuran. Sediakan transisi halaman ringan, navigasi kembali, dan dukungan tombol Back browser.

## 10 · Pengujian dan penyelesaian

| Viewport awal | Hal yang diperiksa |
| --- | --- |
| 390 × 844 | Menu, gesture, ukuran sentuh, potret, dan keterbacaan |
| 768 × 1024 | Peralihan layout, ruang navbar, dan rotasi layar |
| 1440 × 900 | Proporsi hero, layering, hover, galeri, dan arsip |

- [ ] Uji juga layar pendek, kedua tema, reload, jeda animasi, dan reduced motion.
- [ ] Uji Tab, Shift+Tab, Enter, Space, Escape, indikator fokus, dan urutan baca.
- [ ] Uji anchor langsung, navigasi kembali, tautan proyek, dokumen, sosial, dan dialog.
- [ ] Periksa kesalahan konsol, gambar gagal dimuat, lonjakan layout, dan kelancaran scroll.
- [ ] Jalankan pemeriksaan yang tersedia di proyek serta build produksi. Uji ulang hasil build melalui server lokal.

## Prosedur eksekusi setiap tahap

1. Baca aturan workspace, dokumentasi Next.js lokal yang relevan, dan implementasi saat ini.
2. Jalankan proyek. Simpan tampilan awal dan catat perbedaan dengan referensi.
3. Ubah komponen sesuai tahap aktif. Pertahankan pekerjaan pengguna yang tidak berkaitan.
4. Buka hasil di browser, uji interaksi, dan ulangi perbaikan berdasarkan bukti visual.
5. Jalankan `npm.cmd run build`. Untuk preview produksi di Windows, jalankan `npm.cmd run start -- --hostname 127.0.0.1 --port 3187` bila port tersedia. Gunakan `npm.cmd run dev` selama pengembangan.
6. Laporkan URL lokal yang benar-benar aktif, file yang berubah, screenshot sebelum dan sesudah, bukti animasi, hasil pengujian, serta batas aset atau perbedaan yang masih ada.
7. Tandai hanya pemeriksaan yang benar-benar lulus. Berhenti untuk review visual sebelum tahap berikutnya.

## Perintah untuk memulai

> Tinjau hasil tahap 06, kemudian lanjut ke tahap 07 setelah review.
