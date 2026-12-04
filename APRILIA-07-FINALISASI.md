# Rancangan Finalisasi Portfolio Aprilia

Dokumen ini menyimpan rancangan finalisasi untuk dikerjakan dengan Astra. Fokus utamanya adalah konsistensi desain, kualitas gerak, dan kemudahan pengunjung menemukan pengalaman yang relevan.

Status dokumen adalah rencana kerja. Pembuatan dokumen ini tidak menerapkan perubahan kode atau mengganti model ke Astra. Periksa kondisi implementasi terbaru sebelum mulai agar fitur yang sudah selesai tidak dikerjakan ulang.

## 1. Membuat alur halaman lebih terarah

Empat pilihan peran menjadi pintu masuk utama.

- Computer Engineering mengarah ke pengalaman teknis dan proyek terkait.
- Leadership & Collaboration mengarah ke pengalaman memimpin tim dan berkolaborasi.
- MC, Moderator & Speaker mengarah ke pengalaman di panggung.
- Model, Muse & Affiliate Creator mengarah ke galeri dan karya kreatif.

Saat dipilih, halaman menggulir ke pengalaman terkait dan memberi sorotan plum singkat agar pengunjung langsung mengetahui tujuan yang dibuka. Gunakan anchor di halaman yang sama dan perhitungkan tinggi navbar agar judul tujuan tetap terlihat.

## 2. Menyatukan karakter animasi Framer Motion

Semua transisi memakai ritme yang konsisten. Judul terbuka melalui mask, foto muncul perlahan, dan elemen interaktif memakai spring ringan.

- Buat pengaturan durasi, easing, dan spring yang dapat digunakan bersama.
- Jalankan animasi masuk sekali saat elemen terlihat.
- Hentikan animasi berulang saat elemen keluar layar atau tab tidak aktif.
- Hormati preferensi reduced motion dan pastikan konten tetap terbaca tanpa animasi.
- Hindari gerakan yang mengganggu pembacaan atau memperlambat navigasi.

## 3. Memoles Selected Work

Perhalus perpindahan kedalaman kartu dan sinkronkan perubahan judul serta caption dengan foto aktif. Sesuaikan crop setiap foto secara individual.

- Pertahankan presentasi landscape sesuai arahan desain.
- Pastikan wajah dan bagian penting foto terlihat pada desktop maupun ponsel.
- Buat swipe mengikuti gerakan tangan dengan respons yang terukur.
- Jaga navigasi panah, keyboard, indikator, judul, dan caption tetap sinkron.
- Arahkan tautan proyek ke pengalaman terkait dalam halaman yang sama.

## 4. Meningkatkan galeri Model & Muse

Pertahankan tema editorial yang selaras dengan portofolio, sambil memberi ruang yang cukup bagi foto modelling.

- Tambahkan perpindahan halus dari thumbnail ke foto penuh.
- Sediakan navigasi foto yang jelas serta strip thumbnail dalam viewer.
- Muat foto berikutnya lebih awal agar perpindahan terasa cepat.
- Pertahankan navigasi keyboard, swipe, Escape, dan pengembalian fokus ke thumbnail asal.
- Hindari transisi yang memotong wajah atau mengubah proporsi foto.

## 5. Meratakan kualitas visual seluruh halaman

Periksa ulang lebar teks, jarak antarbagian, ukuran judul, dan tampilan kartu pendek. Pastikan navbar transparan tetap terbaca ketika melewati foto atau latar gelap. Jadikan Contact sebagai penutup yang tegas.

- Gunakan hierarki tipografi dan jarak yang konsisten.
- Tonjolkan peran, lalu organisasi atau nama kegiatan sebagai konteks.
- Rapikan keseimbangan teks dan foto pada kartu pengalaman.
- Pertahankan deskripsi singkat pada kartu yang sebelumnya kosong.
- Periksa kontras pada tema terang dan gelap.
- Pertahankan branding teks APRILIA tanpa logo di navbar.
- Pertahankan Instagram di atas LinkedIn dan tombol Send a message menuju Instagram aaprilia.c.

## 6. Membersihkan kode dan mempercepat pemuatan

Gabungkan aturan CSS yang bertumpuk dari revisi sebelumnya, rapikan komponen, optimalkan gambar, dan kurangi animasi atau JavaScript yang tidak diperlukan.

- Audit aturan CSS sebelum menggabungkan atau menghapusnya agar hasil visual tetap terjaga.
- Gunakan komponen bersama untuk pola kartu, navigasi album, dan interaksi yang berulang.
- Pastikan ukuran gambar sesuai kebutuhan tampilannya.
- Prioritaskan gambar awal yang terlihat dan gunakan lazy loading untuk foto di bawahnya.
- Periksa pergeseran layout, hydration, dan error di browser.

## 7. Pemeriksaan akhir menyeluruh

Uji pada lebar 390, 768, dan 1440 px, kemudian periksa build produksi dan kelancaran scroll.

- [ ] Navigasi keyboard dan indikator fokus terlihat jelas.
- [ ] Swipe Selected Work dan galeri bekerja pada ponsel.
- [ ] Menu ponsel dapat dibuka, ditutup, dan digunakan untuk berpindah bagian.
- [ ] Preferensi tema tersimpan setelah halaman dimuat ulang.
- [ ] Dialog foto mendukung navigasi, Escape, dan pemulihan fokus.
- [ ] Instagram, LinkedIn, dan seluruh anchor menuju tujuan yang benar.
- [ ] All projects mengarah ke bagian Where I’ve contributed dalam halaman yang sama.
- [ ] Tidak ada overflow horizontal atau teks terpotong pada ketiga ukuran layar.
- [ ] Reduced motion tetap memberikan pengalaman yang lengkap dan nyaman.
- [ ] Tidak ada error runtime atau hydration.
- [ ] Typecheck dan build produksi berhasil.
- [ ] Scroll dan animasi terasa lancar pada halaman produksi.

## Prioritas pengerjaan

1. Audit kondisi terbaru serta konsistensi visual dan navigasi.
2. Tambahkan sorotan tujuan saat memilih peran.
3. Satukan pengaturan gerak dan poles Selected Work.
4. Tingkatkan transisi thumbnail ke foto penuh dan navigasi viewer.
5. Rapikan CSS, komponen, dan pemuatan gambar.
6. Jalankan pemeriksaan akhir serta dokumentasikan hasilnya.

Sorotan tujuan dan transisi thumbnail ke foto penuh menjadi dua tambahan utama karena membantu orientasi pengunjung sekaligus memperkuat karakter editorial portofolio.
