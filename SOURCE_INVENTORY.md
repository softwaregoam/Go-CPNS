# Peta Sumber dan Audit Soal — AL FAIZ SKD CPNS & KEDINASAN 2026

## Penomoran halaman

- `pdfPage`: indeks halaman dokumen di PDF Reader, 1–420.
- `printedPage`: nomor yang tercetak di halaman buku.
- Untuk bagian isi yang diperiksa, hubungan halaman adalah `pdfPage = printedPage + 8` (contoh PDF 10 menampilkan halaman cetak 2; PDF 420 menampilkan halaman cetak 412).
- Rentang di bawah berasal dari daftar isi yang terlihat pada PDF halaman 6–7. Rentang isi tiap bab menggunakan halaman cetak yang tercantum pada daftar isi.

## Peta isi dari daftar isi

### TWK

| Topik | Materi cetak | Soal cetak | Pembahasan cetak | Materi PDF | Soal PDF | Pembahasan PDF |
|---|---:|---:|---:|---:|---:|---:|
| Implementasi Pancasila | 2–10 | 11–18 | 19–27 | 10–18 | 19–26 | 27–35 |
| Implementasi UUD 1945 | 28–30 | 31–40 | 41–49 | 36–38 | 39–48 | 49–57 |
| Nasionalisme | 50–56 | 57–65 | 66–73 | 58–64 | 65–73 | 74–81 |
| Pilar NKRI | 74–80 | 81–89 | 90–97 | 82–88 | 89–97 | 98–105 |
| Integritas | 98–102 | 103–111 | 112–118 | 106–110 | 111–119 | 120–126 |
| Bela Negara | 119–121 | 122–130 | 131–140 | 127–129 | 130–138 | 139–148 |
| Gagasan Utama | 141–145 | 146–152 | 153–156 | 149–153 | 154–160 | 161–164 |
| Kalimat Efektif | 157–164 | 165–170 | 171–174 | 165–172 | 173–178 | 179–182 |

### TIU

| Topik | Materi cetak | Soal cetak | Pembahasan cetak | Materi PDF | Soal PDF | Pembahasan PDF |
|---|---:|---:|---:|---:|---:|---:|
| Pecahan dan Desimal | 176–181 | 182–186 | 187–193 | 184–189 | 190–194 | 195–201 |
| Hubungan X dan Y | 194–195 | 196–202 | 203–212 | 202–203 | 204–210 | 211–220 |
| Analogi Kata dan Kalimat | 213–215 | 216–225 | 226–235 | 221–223 | 224–233 | 234–243 |
| Pola Kalimat | 236–238 | 239–243 | 244–248 | 244–246 | 247–251 | 252–256 |
| Silogisme | 249–254 | 255–262 | 263–274 | 257–262 | 263–270 | 271–282 |
| Pola Bilangan | 275–276 | 277–282 | 283–289 | 283–284 | 285–290 | 291–297 |
| Perbandingan Senilai dan Tak Senilai | 290–291 | 292–298 | 299–313 | 298–299 | 300–306 | 307–321 |
| Figural 9 Kotak | 314–317 | 318–324 | 325–337 | 322–325 | 326–332 | 333–345 |
| Figural | 338–341 | 342–346 | 347–358 | 346–349 | 350–354 | 355–366 |
| Penalaran Analitis | 359–361 | 362–370 | 371–383 | 367–369 | 370–378 | 379–391 |
| Tabel | 384 | 385–392 | 393–400 | 392 | 393–400 | 401–408 |

### TKP

| Topik | Mulai materi cetak | Soal cetak | Pembahasan cetak | Isi scan yang tersedia |
|---|---:|---:|---:|---|
| Pelayanan Publik | 402 | 404–410 | 411–412 (baru awal) | PDF 410–420 / cetak 402–412 |
| Profesionalisme | 421 | 423–429 | 430–438 | Belum ada di PDF |
| Jejaring Kerja | 439 | 440–445 | 446–454 | Belum ada di PDF |
| Teknologi Informasi dan Komunikasi | 455 | 456–461 | 462–470 | Belum ada di PDF |
| Sosial Budaya | 471 | 472–478 | 479–488 | Belum ada di PDF |
| Anti Radikalisme | 489 | 490–495 | 496 dan seterusnya | Belum ada di PDF |

**Catatan penting:** daftar isi pada PDF halaman 7 menunjukkan bab-bab TKP berikutnya baru mulai pada halaman cetak 421 dan seterusnya. PDF yang tersedia berakhir pada halaman dokumen 420 (halaman cetak 412). Jadi lima bab TKP setelah Pelayanan Publik tidak ada dalam file scan yang dikirim.

## Hasil audit 85 soal yang sebelumnya berlabel adaptasi

| Kategori | Tetap sebagai adaptasi yang bisa ditelusuri | Dipindahkan ke pelengkap | Catatan |
|---|---:|---:|---|
| TWK | 30 | 0 | Materi dan pola latihan tiap topik tercantum pada bagian isi; rentang bab/perlatihan dicatat per soal. |
| TIU | 35 | 0 | Soal dipetakan per tema dan halaman latihan; dua soal implikasi dikoreksi kategorinya menjadi Silogisme. |
| TKP | 19 | 1 | Soal privasi data (TKP-059) tidak ditemukan dasar eksplisitnya pada materi/latihan TKP yang tersedia. |
| **Total** | **84** | **1** | 84 merupakan soal orisinal yang diadaptasi dari konsep/pola yang dapat ditelusuri, bukan salinan soal buku. |

### Batasan dan definisi audit

- **Adaptasi** berarti soal baru ditulis dengan redaksi/skenario berbeda, tetapi konsep, kompetensi, atau pola penalarannya ditelusuri ke materi atau bagian latihan buku yang tercantum. Ini bukan klaim bahwa kalimat/opsi soal sama dengan buku.
- Untuk TWK, rujukan per soal menunjukkan rentang bab (materi dan/atau bagian latihan). Rincian alasan adaptasi tercantum pada `src/questions.js` dan `QUESTION_SOURCE_AUDIT.md`.
- Untuk TIU, rujukan per soal menunjuk rentang latihan topiknya. Untuk soal figural, pola visual disederhanakan menjadi notasi simbol/teks pada website sehingga bukan replika format gambar buku.
- Untuk TKP, 19 soal adaptasi merujuk ke lima prinsip yang benar-benar tampak di halaman cetak 402–403 (berorientasi pelayanan, kualitas, responsif, tidak diskriminatif, keselamatan kerja) dan/atau soal Pelayanan Publik pada halaman cetak 404–410. Satu soal privasi data (TKP-059) dipindahkan ke pelengkap.
- Lima tema TKP yang hanya terlihat di daftar isi tidak diberi label adaptasi isi buku. Soal-soalnya ditandai sebagai latihan pelengkap berdasarkan judul tema, sampai scan bab terkait tersedia.

## Dokumen sumber tambahan — Latihan Soal CPNS 2024

Dokumen ini memiliki 49 halaman PDF. Pemetaan kasar yang digunakan untuk soal adaptasi baru:

| Bagian dokumen | Halaman PDF | Jenis materi yang terdeteksi |
|---|---:|---|
| Pengantar dan contoh penalaran TIU | 1–5 | Logika, deret, silogisme, perbandingan kuantitatif, analogi |
| Contoh TWK dan latihan wawasan kebangsaan | 5–16 | Pancasila, UUD 1945, nasionalisme, sejarah, lembaga negara |
| Latihan verbal/numerik dan penalaran TIU | 17–39 | Analogi, kosakata, hitungan, deret, hubungan kuantitatif, wacana dan data |
| Latihan TKP | 39–49 | Sikap kerja, integritas, disiplin, layanan, kerja sama, dan kewaspadaan terhadap ajakan kekerasan |

Dokumen tersebut memiliki beberapa nomor soal yang melompat, sebagian opsi atau skor yang tidak lengkap, dan satu contoh perbandingan kuantitatif yang teks/opsinya tidak selaras. Karena itu soal yang diintegrasikan ke aplikasi adalah adaptasi orisinal, bukan salinan teks sumber. Skor TKP untuk set baru disusun khusus untuk latihan Ruang SKD dan tidak diklaim sebagai bobot resmi atau salinan skor dokumen.
