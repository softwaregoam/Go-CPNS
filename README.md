# Ruang SKD — CPNS BPK Pemeriksa Ahli Pertama

Aplikasi latihan SKD berbasis React + Vite. Siap di-commit ke GitHub dan dideploy ke Vercel.

## Isi versi ini
- **220 soal**: 60 TWK, 70 TIU, 90 TKP.
- **2 paket CAT lengkap** yang dapat dipilih kapan saja.
- Masing-masing tryout terdiri dari TWK 30, TIU 35, TKP 45 (total 110 soal).
- Timer tunggal 100 menit, navigasi maju/mundur/lompat nomor, dan submit otomatis ketika waktu habis.
- Tidak ada soal yang dipakai ulang antar Tryout 01 dan Tryout 02. Paket dibagi tanpa pengulangan antartryout: masing-masing mendapat 15 soal adaptasi TWK; TIU mendapat 18 dan 17; TKP mendapat 10 dan 9. Sisa kuota dilengkapi dari bank soal pelengkap.
- Latihan per topik, pembahasan, rincian skor per kategori, dan riwayat di localStorage.
- Skor TWK/TIU 5 untuk jawaban benar; TKP menggunakan bobot 1–5.
- Setiap soal mempunyai keterangan dasar sumber: adaptasi rentang scan atau latihan pelengkap; metadata dibedakan dari status sebagai soal asli/soal yang disalin.

## Inventarisasi dokumen AL FAIZ
File PDF yang diperiksa berjumlah **420 halaman dokumen PDF**. Nomor halaman cetak pada scan berbeda dari nomor halaman PDF. Sampel yang diperiksa menunjukkan selisih sekitar 8 halaman pada bagian isi (misalnya PDF halaman 420 menampilkan halaman cetak 412).

| Bagian | Halaman cetak buku | Halaman dokumen PDF | Keterangan |
|---|---:|---:|---|
| Daftar isi | iv–v | 6–7 | Memuat daftar 8 topik TWK, 11 topik TIU, dan 6 topik TKP |
| TWK | 1–174 | sekitar 9–182 | Delapan tema TWK dari Implementasi Pancasila sampai Kalimat Efektif |
| TIU | 175–400 | sekitar 183–408 | Sebelas tema TIU, termasuk numerik, verbal, figural, penalaran analitis, dan tabel |
| TKP | 401–412 yang terlihat | 409–420 | Scan berisi materi dan latihan Pelayanan Publik; pembahasan yang terlihat baru sebagian |

**Batas sumber TKP:** daftar isi PDF halaman 7 mencantumkan enam tema TKP: Pelayanan Publik, Profesionalisme, Jejaring Kerja, Teknologi Informasi dan Komunikasi, Sosial Budaya, serta Anti Radikalisme. Namun scan dokumen berakhir pada PDF halaman 420/halaman cetak 412, di bagian Pelayanan Publik. Karena itu, lima bab TKP lainnya belum tersedia sebagai isi bab dalam file yang diperiksa.

## Peta bagian TIU berdasarkan sampel halaman dan nomor cetak

Nomor di bawah merupakan peta kerja perkiraan dari daftar isi dan judul bagian yang terlihat pada sampel scan; gunakan nomor PDF untuk membuka file yang diunggah.

| Topik TIU | Halaman cetak perkiraan | Halaman PDF perkiraan |
|---|---:|---:|
| Pecahan dan Desimal | 182–193 | 190–201 |
| Hubungan X dan Y | 194–213 | 202–221 |
| Analogi Kata dan Kalimat | 214–235 | 222–243 |
| Pola Kalimat | 236–251 | 244–259 |
| Silogisme | 252–274 | 260–282 |
| Pola Bilangan | 275–291 | 283–299 |
| Perbandingan Senilai dan Tak Senilai | 292–308 | 300–316 |
| Figural 9 Kotak | 309–341 | 317–349 |
| Figural | 342–361 | 350–369 |
| Penalaran Analitis | 362–391 | 370–399 |
| Tabel | 392–400 | 400–408 |

Peta ini adalah rentang navigasi berdasarkan daftar isi dan halaman sampel, bukan indeks semua halaman yang telah ditranskripsi satu per satu.

Detail inventaris halaman dan status setiap kelompok materi tersedia pada [SOURCE_INVENTORY.md](./SOURCE_INVENTORY.md).

## Asal bank soal
- **84 soal adaptasi yang dapat ditelusuri ke bagian isi/latihan yang terbaca (hasil audit dari 85 kandidat awal):** 30 TWK, 35 TIU, dan 19 TKP Pelayanan Publik. Soal ditulis ulang sebagai latihan orisinal; bukan salinan redaksi buku. Referensi PDF dan halaman cetak, topik sumber, dasar, dan alasan adaptasi tersedia per soal di `QUESTION_SOURCE_AUDIT.md`.
- **136 latihan pelengkap orisinal:** 30 TWK, 35 TIU, dan 71 TKP. Satu soal TKP privasi data dari 85 kandidat awal dipindahkan ke kategori pelengkap karena tidak ditemukan dasar eksplisit pada isi scan. Soal untuk lima tema TKP yang isi babnya belum tersedia juga tetap berstatus pelengkap.

Dengan bank sekarang, sistem dapat membuat dua paket CAT 110 soal tanpa pengulangan antarpaket. Paket tambahan baru akan muncul otomatis setelah bank soal ditambah dan jumlah unik di setiap kategori mencukupi. Rumus kapasitas adalah nilai minimum dari `jumlah TWK / 30`, `jumlah TIU / 35`, dan `jumlah TKP / 45` (dibulatkan ke bawah).

## Topik latihan

**TWK (8):** Implementasi Pancasila; Implementasi UUD 1945; Nasionalisme; Pilar NKRI; Integritas; Bela Negara; Gagasan Utama; Kalimat Efektif.

**TIU (11):** Pecahan dan Desimal; Hubungan X dan Y; Analogi Kata dan Kalimat; Pola Kalimat; Silogisme; Pola Bilangan; Perbandingan Senilai dan Tak Senilai; Figural 9 Kotak; Figural; Penalaran Analitis; Tabel.

**TKP (6):** Pelayanan Publik; Profesionalisme; Jejaring Kerja; Teknologi Informasi dan Komunikasi; Sosial Budaya; Anti Radikalisme.

## Menjalankan lokal
```bash
npm install
npm run dev
```

## Validasi bank soal
```bash
npm run validate
```
Perintah ini memeriksa jumlah bank, kelengkapan opsi/kunci, metadata sumber untuk soal adaptasi, kuota tryout, dan pengulangan antar paket.

## Build produksi
```bash
npm run build
npm run preview
```

Catatan verifikasi: bank soal dan pembagian paket telah lolos `npm run validate`. Sintaks JS/JSX diperiksa secara statis. Build Vite belum dapat dijalankan di lingkungan penyusunan karena instalasi dependensi npm timeout; jalankan perintah build setelah `npm install` berhasil di komputer atau pipeline Vercel.

## Deploy ke Vercel
1. Ekstrak ZIP.
2. Commit dan push isi folder `skd-cpns-website` ke repository GitHub.
3. Import repository di Vercel.
4. Framework preset: Vite; Build command: `npm run build`; Output directory: `dist`.
5. Tidak diperlukan environment variables.

`vercel.json` mengarahkan route SPA ke `index.html`.


## Audit sumber per soal
Lihat `SOURCE_INVENTORY.md` untuk peta bab dan rentang halaman dari daftar isi, serta `QUESTION_SOURCE_AUDIT.md` untuk audit 85 kandidat soal yang sebelumnya berlabel adaptasi. Metadata soal di `src/questions.js` menyimpan `sourceTopic`, `pdfPages`, `printedPages`, dan `rationale`. Dua soal TIU yang menguji implikasi/modus ponens telah dipindahkan ke topik Silogisme. Satu soal TKP privasi data dipindahkan ke latihan pelengkap karena tidak ditemukan dasar eksplisit pada scan.
