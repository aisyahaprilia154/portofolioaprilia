# Aprilia / 05 — Tentang Aprilia

[Panduan utama](APRILIA-REDESIGN.md) · [Tahap 04](APRILIA-04-EXPERTISE.md) · [About Richard](https://richardmiculob-portfolio.vercel.app/#about) · [Tentang Aprilia saat ini](http://127.0.0.1:3187/#tentang)

**Status — Tahap 05 sudah diimplementasikan dan siap ditinjau.** Dokumen ini memperbarui arahan tahap 05. Gunakan komposisi About Richard sebagai patokan utama. Pertahankan hasil tahap 01–04.

## 1. Apa yang menarik dari referensi

Setelah galeri dan kemampuan, Richard menurunkan skala foto. Pengunjung membaca satu pernyataan besar, mengenali wajah dan nama, memindai tiga fakta, lalu membaca bio. Di bawahnya ada aktivitas singkat dan satu elemen yang terus bergerak. Kartu kecil yang berganti membuat bagian ini terasa personal tanpa mengganggu bacaan.

Di website Aprilia saat ini, foto hero dipakai kembali dalam bidang besar di kiri. Bio, LinkedIn, dan banyak tautan riwayat berkumpul di kanan. Perubahan terbesar yang dibutuhkan adalah mengecilkan foto, memperlebar ruang baca, dan memberi bagian bawah interaksi tersendiri.

### Anatomi dan ukuran yang diamati

| Elemen referensi | Perilaku dan ukuran |
| --- | --- |
| Kanvas | Latar abu-abu menerus, garis gelombang SVG samar, navbar tetap melayang. Profil tidak dibungkus panel besar. |
| Pembuka | Label kecil kapital dengan spasi huruf lebar. Headline sans-serif tebal rata kiri. Pada 1440 px, tinggi baris judul sekitar 62 px. |
| Identitas | Foto bulat 120 × 120 px dengan garis tipis. Jarak 24 px ke kolom nama, fakta, bio, dan tautan resume. Nama sekitar 20 px. |
| Fakta | Tiga pasangan label dan nilai. Label mono kapital sekitar 11 px, nilai tebal 16 px. Jarak horizontal sekitar 32 px. |
| Aktivitas | Tiga ikon kecil dengan judul dan keterangan dua tingkat di kiri bawah. |
| Karakter | Tumpukan kartu tipografi di kanan bawah. Bidang 220 × 150 px, radius 16 px, bayangan lembut, label kecil di atas dan kata utama di bawah. |

Ukuran berikut berasal dari pengukuran elemen browser. Tinggi mengikuti panjang konten dan font yang dimuat. Gunakan sebagai pembanding, jangan menetapkan tinggi tetap.

| Viewport | Area profil Richard | Susunan |
| --- | --- | --- |
| 1440 × 900 | Lebar 1100 px, tinggi bagian sekitar 827 px | Foto kiri, informasi kanan. Aktivitas dan kartu berbagi satu baris. |
| 768 × 1024 | Lebar 728 px, tinggi bagian sekitar 901 px | Foto di atas informasi. Kelompok aktivitas lebih vertikal. |
| 390 × 844 | Lebar 350 px, tinggi bagian sekitar 1291 px | Judul membungkus. Profil mengalir vertikal. Kartu mengecil menjadi sekitar 180 × 120 px. |

### Teknologi yang teridentifikasi

Referensi berjalan di Vercel. Struktur aset menunjukkan Next.js App Router, React, Tailwind CSS 3.4.19, CSS khusus, SVG, dan ikon Lucide. Font yang dimuat mencakup Inter, JetBrains Mono, dan Great Vibes. About terutama memakai Inter untuk isi dan JetBrains Mono untuk label.

Efek About yang dapat dilacak memakai React state, timer, IntersectionObserver, variabel CSS, transform, dan opacity. Penggunaan Framer Motion atau GSAP pada efek ini belum terkonfirmasi. Untuk Aprilia, gunakan Framer Motion yang sudah terpasang.

Sumber pemeriksaan: [halaman About](https://richardmiculob-portfolio.vercel.app/#about), [stylesheet publik](https://richardmiculob-portfolio.vercel.app/_next/static/css/e8b59d712f00efcd.css), dan [JavaScript halaman](https://richardmiculob-portfolio.vercel.app/_next/static/chunks/app/page-2fb68e868c71c7da.js). Nama berkas hasil build dapat berubah. Tampilan desktop diperiksa secara visual. Ukuran tablet dan ponsel diperoleh dari DOM serta CSS. Tampilan akhir keduanya perlu dibandingkan lagi saat implementasi.

### Cara animasi Richard bekerja

1. Saat sekitar 10% elemen masuk viewport, konten naik 24 px sambil berubah dari transparan menjadi terlihat selama 600 ms. Kurva gerak memakai `cubic-bezier(.16,1,.3,1)`. Reveal berjalan sekali.
2. Kartu berganti otomatis setiap 1.500 ms. Hover menjeda timer. Klik memajukan satu kartu. Saat ditekan, kartu depan sedikit mengecil hingga 0,97 kali ukuran awal.
3. Tiga kartu tampak bertumpuk. Setiap lapisan bergeser sekitar 10 px ke kanan dan 8 px ke bawah. Skala berkurang 0,045 per lapisan. Rotasi tiap kartu sedikit berbeda.
4. Kartu terdepan keluar ke kanan atas sekitar 140 px dan 60 px, berputar tambahan 40°, mengecil hingga 0,85, lalu memudar. Dua kartu berikutnya maju. Transform berlangsung 550 ms dengan kurva `[.22,1,.36,1]`, opacity 450 ms.

## 2. Prompt implementasi siap pakai

> Kerjakan hanya tahap 05, bagian Tentang Aprilia di beranda. Buka referensi Richard pada #about dan cocokkan urutan baca, ukuran avatar, posisi headline, proporsi ruang kosong, kelompok aktivitas, serta gerakan kartu. Ikuti spesifikasi di bawah. Pertahankan anchor #tentang, navigasi, tema, hero, galeri proyek, dan Keahlian. Jalankan proyek, bandingkan hasil di browser, perbaiki perbedaan visual, dan sajikan bukti sebelum masuk tahap 06.

### Komposisi desktop yang dituju

```text
  TENTANG SAYA
  Dari pemrograman ke panggung.

  ( foto )   AISYAH APRILIANI PUTRI
             BIDANG             KAMPUS                  DOMISILI
             Teknik Komputer    Universitas Diponegoro   Jawa Tengah

             Bio singkat yang menghubungkan pengalaman teknis,
             kerja bersama masyarakat, dan pengalaman memandu acara.
             LinkedIn ↗      Unduh CV ↗ jika tersedia

  FOKUS SAYA                                          ╭──────────────╮
  ◉ Teknologi      ◉ Komunitas     ◉ Panggung          │ PERAN  01/04 │
    Web & GIS        SugarBridge     MC & moderator    │ Ketua tim    │
                                                      ╰──────────────╯
                                                        ←  Jeda  →
```

Gunakan lebar isi sekitar 1100–1120 px. Sejajarkan label, headline, avatar, dan kelompok fokus pada garis kiri yang sama. Sisakan 28–36 px setelah headline. Letakkan kartu di kanan bawah dengan ruang untuk rotasi. Biarkan tinggi bagian mengikuti isi.

Pertahankan krem hangat, plum, DM Sans, dan warna tema yang sudah ada. Gunakan bobot tebal pada headline dan aksen Fraunces italic hanya pada kata “panggung” bila keterbacaannya tetap baik. Pakai monospace sistem untuk label kecil. Batasi lebar bio sekitar 75–90 karakter per baris. Gunakan ukuran isi 16–18 px dan line-height sekitar 1,65.

Gunakan avatar dari potret transparan yang tersedia. Crop kepala dan bahu khusus untuk About. Jaga rambut dan dagu tetap terlihat. Jangan mengubah foto setengah badan di hero. Bila kelak ada foto candid milik Aprilia yang lebih sesuai, ganti lewat data profil.

Hindari panel biodata besar, kartu untuk setiap fakta, persentase kemampuan, marquee kedua, ikon verifikasi tiruan, dan paragraf motivasi generik. Bila memakai garis gelombang, gunakan maksimal dua garis SVG sangat samar dan statis. Hilangkan bila mengganggu teks.

### Usulan tulisan untuk ditinjau

**TENTANG SAYA**

**Dari pemrograman ke panggung.**

Aku Aprilia, mahasiswi Teknik Komputer Universitas Diponegoro. Aku mulai belajar pemrograman di SMKN 2 Semarang. Saat magang di Pertamina Patra Niaga, aku ikut mengembangkan WebGIS Sinergi untuk memetakan jaringan dan infrastruktur.

Di Desa Sriwulan, aku memimpin tim SugarBridge mendampingi produsen gula semut. Di kampus, aku juga sering memegang mikrofon sebagai MC dan moderator, dari Engineering Festival sampai diskusi DigiClass.

Gunakan fakta profil dari materi LinkedIn yang diberikan. “Jawa Tengah” mengikuti lokasi profil. Jika domisili belum dipastikan, gunakan label “Lokasi”. Tampilkan tautan LinkedIn dan CV hanya bila PDF valid. Jangan menebak jumlah sertifikat, status magang saat ini, atau tahun kelulusan.

### Adaptasi kartu karakter

Richard memakai kata sifat. Untuk Aprilia, gunakan **peran yang dapat ditelusuri ke kegiatan nyata**. Label kecil “PERAN” dan indeks berada di atas. Judul serta konteks singkat berada di bawah. Urutan awal yang disarankan:

| Kartu | Konteks |
| --- | --- |
| Mahasiswi | Teknik Komputer UNDIP |
| Ketua tim | SugarBridge, Desa Sriwulan |
| Pembawa acara | Seminar THE ACE 2026 |
| Moderator | DigiClass |

Di kiri, pertahankan tiga fokus dengan ikon garis kecil. Arahkan Teknologi ke `/work#webgis-sinergi`, Komunitas ke `/work#sugarbridge`, dan Panggung ke `#panggung`. Pastikan tautan pendidikan, pelatihan, sertifikasi, dan pengalaman yang kini ada di About tetap mudah dijangkau. Jika perlu, pindahkan tautan sekunder ke satu daftar ringkas “Riwayat” yang bisa dibuka.

### Urutan gerak Aprilia

| Waktu dari saat bagian terlihat | Gerakan |
| --- | --- |
| 0–600 ms | Label dan headline naik 20–24 px. Judul muncul sebagai satu kalimat utuh. |
| 100–700 ms | Avatar terbuka melalui masker halus. Nama dan fakta muncul berurutan dengan selisih 55 ms. |
| 180–780 ms | Bio dan tautan muncul bersama. Hindari animasi per huruf pada paragraf. |
| Saat baris bawah terlihat | Ikon masuk bergantian. Tiga kartu membuka tumpukan kecil dari posisi awal yang sejajar. |
| Setelah tumpukan terbentuk | Mulai pergantian otomatis. Gunakan lintasan dan durasi Richard sebagai patokan. |

Mulai dengan interval **3,5 detik** untuk memberi waktu membaca konteks dua baris. Jadikan interval satu konstanta agar mudah dibandingkan dengan versi 1,5 detik milik Richard. Saat mundur, balik arah lintasan. Pertahankan posisi halaman dan ukuran area kartu selama pergantian.

### Interaksi dan aksesibilitas

- Klik atau ketuk kartu depan untuk maju. Sediakan tombol sebelumnya, jeda atau lanjut, dan berikutnya. Gunakan target sentuh minimal 44 px dan fokus yang terlihat.
- Jeda saat hover, fokus masuk, tumpukan keluar viewport, atau tab tersembunyi. Hormati jeda manual setelah hover berakhir. Setelah interaksi keyboard, lanjutkan otomatis hanya atas permintaan pengguna.
- Gunakan tombol HTML, dukung Enter dan Space serta panah kiri dan kanan saat fokus di tumpukan. Jangan mengambil alih tombol panah di galeri proyek.
- Sembunyikan kartu latar dari pembaca layar. Umumkan perubahan manual secara sopan. Hindari pengumuman berulang saat autoplay.
- Saat reduced motion aktif, matikan autoplay, rotasi, dan gerak masuk. Pertahankan seluruh konten dan kontrol manual. Bila hanya ada satu peran, sembunyikan kontrol. Bila kosong, hilangkan tumpukan.
- Sediakan tampilan awal yang terbaca saat JavaScript lambat. Hindari timer ganda, urutan acak saat hydration, scroll horizontal, dan perubahan tinggi ketika kartu berganti.

### Responsif

**1440 × 900** — Dekatkan komposisi dengan referensi. Profil horizontal, fokus di kiri bawah, kartu kanan bawah. Navbar tidak menutupi label saat membuka anchor langsung.

**768 × 1024** — Pindahkan avatar ke atas bio. Pertahankan baris fokus dan kartu berdampingan selama keduanya muat. Periksa rotasi tablet dan navbar Aprilia yang sudah ada.

**390 × 844** — Margin sekitar 20 px, judul 34–40 px, avatar 104–120 px. Biarkan fakta panjang membungkus. Susun fokus dan kartu vertikal bila lebar tidak cukup. Batasi jarak lempar kartu berdasarkan ruang yang tersedia. Jangan memotong kontrol atau mengecilkan tulisan untuk memaksa dua kolom.

## 3. Langkah eksekusi

1. **Audit.** Baca aturan workspace dan panduan Next.js lokal. Simpan screenshot awal `/#tentang`. Buka [referensi](https://richardmiculob-portfolio.vercel.app/#about), tunggu animasi masuk selesai, lalu amati minimal dua siklus, hover, klik, dan pergantian tema.
2. **Data.** Periksa `content/portfolio.ts`. Pakai kembali nama, portrait, bio, sosial, dan CV. Tambahkan fakta, fokus, serta peran dengan ID stabil. Hindari duplikasi data dan tandai tulisan yang belum disetujui.
3. **Struktur.** Ganti blok About di `app/page.tsx`. Pertahankan `id="tentang"`, satu H2, dan urutan baca alami. Gunakan daftar definisi untuk fakta serta Next Image dengan ukuran eksplisit untuk avatar.
4. **Tampilan diam.** Kerjakan CSS pada `app/globals.css`, batasi selector ke About. Bandingkan screenshot dengan referensi sebelum menambahkan gerakan. Koreksi proporsi, ruang kosong, dan pemenggalan judul.
5. **Interaksi.** Pisahkan tumpukan ke `components/role-stack.tsx`. Gunakan React state, Motion, dan CSS. Terapkan rotasi deterministik, indeks melingkar, cleanup timer, serta kontrol jeda. Hindari dependensi animasi tambahan.
6. **Verifikasi.** Jalankan pengujian berikut, `npm.cmd run typecheck`, dan `npm.cmd run build`. Jalankan server produksi dan pastikan URL lokal merespons.
7. **Review.** Simpan screenshot sebelum dan sesudah, tema gelap, serta GIF satu putaran di `review-05/`. Laporkan perbedaan dengan referensi, hasil uji, batas aset, dan tautan lokal aktif. Perbarui Markdown hanya untuk pemeriksaan yang sudah lulus. Berhenti sebelum tahap 06.

## 4. Checklist penerimaan

- [x] Tiga ukuran dibandingkan dengan referensi. Tidak ada overflow saat kartu keluar.
- [x] Avatar, headline, fakta, bio, dan tautan tetap terbaca dalam kedua tema.
- [x] Timer, hover, jeda manual, klik cepat, navigasi mundur, dan putaran terakhir ke pertama berjalan benar.
- [x] Keyboard, sentuhan, fokus, reduced motion, dan perpindahan tab diuji.
- [ ] Verifikasi LinkedIn secara manual. Semua tujuan internal tersedia. CV disembunyikan karena PDF belum tersedia.
- [x] Hero, tema melingkar, galeri, accordion, navbar, dan anchor riwayat tetap berfungsi.
- [x] Build, TypeScript, konsol browser, dan bukti visual diperiksa.

## Hasil tahap 05

[Buka bagian Tentang](http://127.0.0.1:3187/#tentang) · [Animasi satu putaran](review-05/roles.gif)

| Lebar | Sebelum | Richard di kiri, Aprilia di kanan | Bagian lengkap | Tema gelap |
| --- | --- | --- | --- | --- |
| 390 px | [Awal](review-05/before-390.png) | [Bandingkan](review-05/compare-390.png) | [Terang](review-05/full-390.png) | [Gelap](review-05/dark-390.png) |
| 768 px | [Awal](review-05/before-768.png) | [Bandingkan](review-05/compare-768.png) | [Terang](review-05/full-768.png) | [Gelap](review-05/dark-768.png) |
| 1440 px | [Awal](review-05/before-1440.png) | [Bandingkan](review-05/compare-1440.png) | [Terang](review-05/full-1440.png) | [Gelap](review-05/dark-1440.png) |

Perbandingan menggunakan ukuran viewport yang sama. Avatar Richard belum termuat penuh pada beberapa tangkapan. Pada gambar bagian lengkap, navbar tetap disembunyikan khusus saat pengambilan gambar agar isi terlihat seluruhnya. GIF memperpendek jeda antarperan melalui perpindahan manual. Autoplay website memakai interval 3,5 detik.

Aprilia memakai aksen serif plum, latar polos, dan empat peran berdasarkan profil. Pada ponsel, tumpukan diletakkan setelah kelompok fokus. Bio baru dan headline masih dapat ditinjau. Ubah data di [portfolio.ts](content/portfolio.ts), struktur di [about.tsx](components/about.tsx), serta perilaku kartu di [role-stack.tsx](components/role-stack.tsx).

TypeScript dan build produksi lulus. Pengujian memakai Edge dengan simulasi sentuhan dan perubahan visibilitas tab. Tidak ada error konsol pada pengujian akhir. Safari, Firefox, dan perangkat fisik belum diuji. LinkedIn merespons HTTP 999 saat diperiksa otomatis, sehingga URL asli dipertahankan.

Tahap berikutnya adalah Pengalaman. Belum ada perubahan pada bagian tersebut.
