# Ruang SKD — CPNS BPK Pemeriksa Ahli Pertama

Aplikasi latihan SKD berbasis React + Vite. Siap dijalankan lokal dan dideploy ke Vercel.

## Fitur
- Simulasi CAT 110 soal dengan urutan kategori tetap: TWK 30, TIU 35, TKP 45.
- Timer 100 menit untuk seluruh ujian; timer berjalan terus lintas kategori dan auto-submit saat habis.
- Navigasi soal maju/mundur dan panel nomor soal; jawaban tersimpan selama sesi.
- Pengacakan soal di dalam kategori tanpa mengubah urutan TWK → TIU → TKP.
- Skor TWK/TIU (5 untuk benar) dan TKP (bobot 1–5 per opsi), dengan rincian per kategori.
- Latihan berdasarkan 25 topik yang tercantum pada daftar isi buku.
- Pembahasan setiap soal dan riwayat latihan tersimpan di localStorage.

## Bank soal dan sumber
Bank saat ini berisi 114 soal latihan orisinal: 30 TWK, 35 TIU, dan 49 TKP. Simulasi CAT mengambil 30 TWK, 35 TIU, dan 45 TKP (110 soal). Pertanyaan disusun ulang secara orisinal berdasarkan cakupan tema dan pola kompetensi yang tercantum dalam *AL FAIZ SKD CPNS & KEDINASAN 2026*. Tidak ada kumpulan soal atau pembahasan buku yang disalin secara verbatim. Kunci dan pembahasan merupakan materi latihan yang perlu ditinjau/ditingkatkan secara berkala.

Cakupan tema mengikuti daftar isi sumber:
- TWK: Implementasi Pancasila; Implementasi UUD 1945; Nasionalisme; Pilar NKRI; Integritas; Bela Negara; Gagasan Utama; Kalimat Efektif.
- TIU: Pecahan dan Desimal; Hubungan X dan Y; Analogi Kata dan Kalimat; Pola Kalimat; Silogisme; Pola Bilangan; Perbandingan Senilai dan Tak Senilai; Figural 9 Kotak; Figural; Penalaran Analitis; Tabel.
- TKP: Pelayanan Publik; Profesionalisme; Jejaring Kerja; Teknologi Informasi dan Komunikasi; Sosial Budaya; Anti Radikalisme.

Catatan: untuk topik figural, latihan saat ini berbentuk deskripsi pola berbasis teks, belum menggunakan gambar visual. Bobot TKP adalah bobot latihan yang ditetapkan pada bank ini, bukan klaim sebagai kunci resmi BKN.

## Menjalankan lokal
```bash
npm install
npm run dev
```

## Build produksi
```bash
npm run build
npm run preview
```

## Deploy ke Vercel
1. Ekstrak ZIP lalu push folder `skd-cpns-website` ke repository GitHub.
2. Di Vercel pilih **Add New → Project**, lalu import repository tersebut.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Tidak memerlukan environment variables.

File `vercel.json` sudah menyertakan rewrite SPA agar rute aplikasi kembali ke `index.html`.
