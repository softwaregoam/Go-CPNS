# Ruang SKD — Latihan CPNS

Website latihan SKD CPNS BPK untuk target formasi Pemeriksa Ahli Pertama (kualifikasi S-1 Sistem Informasi), menggunakan React + Vite. Soal di `src/questions.js` masih contoh demonstrasi dan perlu diganti dengan materi dari scan buku. Identitas formasi pada halaman depan sudah disesuaikan; latihan tetap berfokus pada TWK, TIU, dan TKP.

## Jalankan lokal
1. Install Node.js versi LTS.
2. Buka terminal di folder proyek.
3. Jalankan `npm install`
4. Jalankan `npm run dev`

## Build
`npm run build`

## Deploy ke Vercel
1. Upload/commit seluruh isi folder ini ke repository GitHub.
2. Di Vercel pilih **Add New → Project**, lalu impor repository tersebut.
3. Framework preset: Vite (biasanya terdeteksi otomatis).
4. Build command: `npm run build`; output directory: `dist`.
5. Klik Deploy.

## Mengubah soal
Edit `src/questions.js`. Setiap soal memiliki:
- `id`, `category` (`TWK`, `TIU`, atau `TKP`)
- `question`, `options` (array `{ label, text, score? }`)
- `answer` (label jawaban benar untuk TWK/TIU)
- `explanation`

Untuk TKP, setiap opsi dapat diberi `score` 1–5. Sesuaikan bobot dan aturan penilaian dengan sumber buku/pedoman yang digunakan. Konten saat ini hanya contoh demonstrasi, bukan soal resmi atau prediksi kelulusan.
