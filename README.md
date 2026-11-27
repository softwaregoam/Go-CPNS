# Ruang SKD V3.2 — CPNS BPK Pemeriksa Ahli Pertama

Aplikasi latihan SKD berbasis React + Vite, siap di-commit ke GitHub dan dideploy ke Vercel.

## Isi versi ini
- **333 soal**: 90 TWK, 108 TIU, dan 135 TKP.
- **3 paket CAT lengkap** yang dapat dipilih kapan saja.
- Setiap paket terdiri dari TWK 30, TIU 35, dan TKP 45 (total 110 soal).
- Timer tunggal 100 menit, navigasi maju/mundur/lompat nomor, serta submit otomatis ketika waktu habis.
- Pembagian paket tidak mengulang ID soal antar-Tryout 01, 02, dan 03.
- Latihan per topik, pembahasan, rincian skor per kategori, analisis topik, dan riwayat di localStorage.
- Skor TWK/TIU 5 untuk jawaban benar; TKP dinilai 1–5.

## Sumber bank soal

| Sumber/status | TWK | TIU | TKP | Total |
|---|---:|---:|---:|---:|
| Adaptasi AL FAIZ yang dapat ditelusuri | 30 | 35 | 19 | 84 |
| Adaptasi orisinal dari dokumen tambahan “Latihan Soal CPNS 2024” | 30 | 38 | 45 | 113 |
| Latihan pelengkap orisinal Ruang SKD | 30 | 35 | 71 | 136 |
| **Total** | **90** | **108** | **135** | **333** |

### 1. Buku AL FAIZ SKD CPNS & KEDINASAN 2026

File PDF yang diperiksa berjumlah **420 halaman dokumen PDF**. Nomor halaman cetak pada scan berbeda dari nomor halaman PDF.

| Bagian | Halaman cetak buku | Halaman dokumen PDF | Keterangan |
|---|---:|---:|---|
| Daftar isi | iv–v | 6–7 | 8 topik TWK, 11 topik TIU, 6 topik TKP |
| TWK | 1–174 | sekitar 9–182 | Delapan tema TWK |
| TIU | 175–400 | sekitar 183–408 | Sebelas tema TIU |
| TKP | 401–412 yang terlihat | 409–420 | Bagian yang terbaca berisi materi dan latihan Pelayanan Publik |

**Batas sumber TKP AL FAIZ:** daftar isi memuat enam tema TKP: Pelayanan Publik, Profesionalisme, Jejaring Kerja, Teknologi Informasi dan Komunikasi, Sosial Budaya, serta Anti Radikalisme. Namun scan yang tersedia berakhir pada PDF halaman 420/halaman cetak 412, di bagian Pelayanan Publik. Lima tema TKP lainnya belum tersedia sebagai isi bab pada scan ini. Karena itu, soal untuk tema tersebut tetap berstatus pelengkap dan tidak diklaim sebagai adaptasi AL FAIZ.

Rincian audit atas 85 kandidat awal tersedia pada `QUESTION_SOURCE_AUDIT.md` dan `question-source-audit.csv`. Hasil audit menetapkan 84 soal sebagai adaptasi yang dapat ditelusuri dan memindahkan satu soal ke pelengkap. Setiap soal adaptasi AL FAIZ memiliki topik sumber, rentang halaman PDF, halaman cetak, dan alasan adaptasi.

### 2. Dokumen tambahan “Latihan Soal CPNS 2024”

Dokumen tambahan berjumlah **49 halaman PDF**. Bagian awal menjelaskan komposisi SKD 110 butir dan pembobotan; kelompok TWK ada pada PDF sekitar halaman 5–16, TIU tersebar pada halaman 1–5 dan 17–39, serta TKP pada halaman 39–49.

**Perlakuan di Ruang SKD:** 113 soal baru ditulis dengan mengadaptasi kompetensi dan tipe penalaran dari dokumen tersebut. Redaksi soal, skenario, dan pilihan jawaban tidak disalin secara verbatim. Karena tidak ada nomor halaman cetak terpisah yang digunakan, referensi dicatat sebagai `pdfPage`; `printedPage` dikosongkan.

**Validasi TKP:** sumber tambahan memiliki penomoran yang melompat, ada butir dengan opsi yang tidak lengkap, dan sejumlah butir TKP tidak mencantumkan skor semua pilihan. Oleh karena itu, bobot 1–5 pada 45 soal adaptasi baru merupakan **bobot latihan yang disusun untuk Ruang SKD**, bukan klaim bahwa bobot tersebut disalin dari sumber atau merupakan skor resmi BKN. Lihat `ADDITIONAL_DOCUMENT_AUDIT.md` untuk ID, kategori, topik, dan halaman PDF yang menjadi acuan.

### Pembagian tryout

Kapasitas paket dihitung otomatis dari jumlah soal unik per kategori:
- TWK: 90 soal → 3 paket × 30.
- TIU: 108 soal → 3 paket × 35, dengan 3 soal tersisa.
- TKP: 135 soal → 3 paket × 45.

Tiga paket tersedia sebagai Tryout 01, 02, dan 03. Tiap paket memiliki 110 ID soal yang berbeda dari dua paket lain. Urutan dalam tiap paket diacak ketika tryout dimulai. Bila bank soal ditambah, jumlah paket akan mengikuti kuota minimum kategori.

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

Skrip validasi memeriksa jumlah soal, ID duplikat, kelengkapan opsi/kunci, bobot TKP 1–5, metadata sumber adaptasi, jumlah soal per paket, dan pengulangan antar-paket.

## Build produksi

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

1. Ekstrak ZIP.
2. Commit dan push isi folder `skd-cpns-website` ke repository GitHub.
3. Import repository di Vercel.
4. Framework preset: Vite; Build command: `npm run build`; Output directory: `dist`.
5. Tidak diperlukan environment variables.

`vercel.json` mengarahkan route SPA ke `index.html`.

## File audit

- `SOURCE_INVENTORY.md` — peta cakupan dan lokasi bab AL FAIZ.
- `QUESTION_SOURCE_AUDIT.md` dan `question-source-audit.csv` — audit kandidat adaptasi AL FAIZ.
- `ADDITIONAL_DOCUMENT_AUDIT.md` — ringkasan audit 113 adaptasi orisinal dari dokumen tambahan.
- `additional-document-audit.csv` dan `additional-document-audit.json` — data audit per butir untuk spreadsheet atau pemrosesan lanjutan.
- `question-source-audit.json` — data mesin untuk audit AL FAIZ.
