// Latihan adaptasi orisinal dari dokumen “Latihan Soal CPNS 2024”.
// Tidak menyalin redaksi soal sumber. Rujukan hanya menunjukkan tema/pola yang diadaptasi.
const rows = [
  {
    "category": "TWK",
    "topic": "Implementasi Pancasila",
    "question": "Dalam sebuah rapat, keputusan yang berdampak pada seluruh warga diambil setelah setiap kelompok diberi kesempatan menyampaikan alasan. Praktik ini paling dekat dengan nilai …",
    "options": [
      "Ketuhanan",
      "Kemanusiaan",
      "Persatuan",
      "Kerakyatan melalui musyawarah",
      "Keadilan distributif"
    ],
    "answer": "D",
    "explanation": "Sila keempat mengutamakan musyawarah dan kebijaksanaan dalam pengambilan keputusan.",
    "pdfPage": "5–10",
    "rationale": "Mengadaptasi kompetensi pemahaman pengamalan Pancasila dan musyawarah."
  },
  {
    "category": "TWK",
    "topic": "Implementasi Pancasila",
    "question": "Pemerintah membangun fasilitas umum agar dapat digunakan warga dari berbagai kondisi ekonomi dan fisik. Nilai Pancasila yang paling kuat tercermin adalah …",
    "options": [
      "Keadilan sosial",
      "Nasionalisme sempit",
      "Kekuasaan mayoritas",
      "Kebebasan tanpa batas",
      "Ketaatan pribadi"
    ],
    "answer": "A",
    "explanation": "Akses yang adil dan setara bagi masyarakat merupakan wujud keadilan sosial.",
    "pdfPage": "5–10",
    "rationale": "Mengadaptasi penerapan nilai Pancasila dalam kebijakan publik."
  },
  {
    "category": "TWK",
    "topic": "Implementasi Pancasila",
    "question": "Seorang pejabat melayani warga tanpa membedakan agama yang dianut. Perilaku itu terutama mencerminkan …",
    "options": [
      "Pengutamaan golongan",
      "Penghormatan terhadap martabat dan keyakinan manusia",
      "Kebebasan untuk melanggar aturan",
      "Penyeragaman budaya",
      "Persaingan antarkelompok"
    ],
    "answer": "B",
    "explanation": "Penghormatan terhadap keyakinan dan martabat warga sejalan dengan nilai Ketuhanan dan Kemanusiaan.",
    "pdfPage": "11–13",
    "rationale": "Mengembangkan penerapan sila Pancasila pada situasi pelayanan."
  },
  {
    "category": "TWK",
    "topic": "Implementasi Pancasila",
    "question": "Dalam kegiatan sosial, warga dengan latar budaya berbeda bekerja bersama membersihkan lingkungan. Makna yang paling tepat adalah …",
    "options": [
      "Perbedaan harus dihapus",
      "Kerja sama hanya boleh dilakukan oleh kelompok serupa",
      "Persatuan dapat tumbuh dengan menghargai keberagaman",
      "Kepentingan daerah harus selalu didahulukan",
      "Setiap budaya harus bersaing"
    ],
    "answer": "C",
    "explanation": "Persatuan Indonesia justru merangkul keberagaman dalam tujuan bersama.",
    "pdfPage": "11–13",
    "rationale": "Mengadaptasi nilai persatuan dan keberagaman."
  },
  {
    "category": "TWK",
    "topic": "Implementasi UUD 1945",
    "question": "Seorang warga menyampaikan pendapat secara damai dalam forum publik. Hak tersebut dilindungi konstitusi dengan tetap memperhatikan …",
    "options": [
      "Kepentingan pribadi saja",
      "Hak orang lain dan ketentuan hukum",
      "Persetujuan seluruh peserta",
      "Arahan partai politik",
      "Kebebasan tanpa tanggung jawab"
    ],
    "answer": "B",
    "explanation": "Kebebasan berpendapat dijalankan dengan menghormati hak orang lain dan batasan hukum.",
    "pdfPage": "11–16",
    "rationale": "Mengadaptasi materi hak konstitusional dan tanggung jawab warga."
  },
  {
    "category": "TWK",
    "topic": "Implementasi UUD 1945",
    "question": "Ketentuan bahwa setiap warga negara berhak memperoleh pendidikan tercantum dalam UUD 1945 Pasal …",
    "options": [
      "27 ayat (1)",
      "28D ayat (1)",
      "30 ayat (1)",
      "31 ayat (1)",
      "33 ayat (2)"
    ],
    "answer": "D",
    "explanation": "Pasal 31 ayat (1) UUD 1945 menjamin hak setiap warga negara untuk memperoleh pendidikan.",
    "pdfPage": "11–12",
    "rationale": "Mengadaptasi soal pasal-pasal UUD 1945."
  },
  {
    "category": "TWK",
    "topic": "Implementasi UUD 1945",
    "question": "Kewenangan menguji undang-undang terhadap Undang-Undang Dasar berada pada …",
    "options": [
      "Mahkamah Agung",
      "Mahkamah Konstitusi",
      "Komisi Yudisial",
      "Dewan Perwakilan Daerah",
      "Badan Pemeriksa Keuangan"
    ],
    "answer": "B",
    "explanation": "Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD 1945.",
    "pdfPage": "11–12",
    "rationale": "Mengadaptasi pemahaman checks and balances dan lembaga negara."
  },
  {
    "category": "TWK",
    "topic": "Implementasi UUD 1945",
    "question": "Dalam sistem ketatanegaraan Indonesia, lembaga yang memegang kekuasaan membentuk undang-undang adalah …",
    "options": [
      "Presiden sendiri",
      "Mahkamah Konstitusi",
      "Dewan Perwakilan Rakyat",
      "Badan Pemeriksa Keuangan",
      "Komisi Yudisial"
    ],
    "answer": "C",
    "explanation": "DPR memegang kekuasaan membentuk undang-undang, dengan pembahasan bersama Presiden.",
    "pdfPage": "6–10",
    "rationale": "Mengadaptasi tema kewenangan lembaga negara dan checks and balances."
  },
  {
    "category": "TWK",
    "topic": "Implementasi UUD 1945",
    "question": "Peraturan pemerintah pengganti undang-undang ditetapkan oleh Presiden ketika terdapat …",
    "options": [
      "Keinginan mengubah seluruh UUD",
      "Kegentingan yang memaksa",
      "Permintaan kepala daerah",
      "Kekosongan anggota DPR",
      "Perintah lembaga yudikatif"
    ],
    "answer": "B",
    "explanation": "Presiden dapat menetapkan Perppu dalam hal ihwal kegentingan yang memaksa.",
    "pdfPage": "11–16",
    "rationale": "Mengadaptasi pengetahuan konstitusi dan kewenangan Presiden."
  },
  {
    "category": "TWK",
    "topic": "Implementasi UUD 1945",
    "question": "Jika suatu peraturan daerah bertentangan dengan peraturan yang lebih tinggi, prinsip yang harus digunakan adalah …",
    "options": [
      "Peraturan daerah selalu diutamakan",
      "Aturan yang dibuat paling akhir selalu berlaku",
      "Hierarki peraturan perundang-undangan",
      "Keputusan pejabat setempat",
      "Kebiasaan masyarakat mengesampingkan hukum"
    ],
    "answer": "C",
    "explanation": "Peraturan yang lebih rendah tidak boleh bertentangan dengan peraturan yang lebih tinggi dalam hierarki hukum.",
    "pdfPage": "11–13",
    "rationale": "Mengadaptasi materi tata urutan peraturan."
  },
  {
    "category": "TWK",
    "topic": "Nasionalisme",
    "question": "Seorang atlet mengibarkan Merah Putih setelah memenangkan kompetisi internasional. Sikap yang paling tepat dimaknai dari peristiwa tersebut adalah …",
    "options": [
      "Chauvinisme",
      "Kecintaan dan kebanggaan terhadap bangsa secara wajar",
      "Penolakan terhadap bangsa lain",
      "Primordialisme",
      "Pemisahan diri dari komunitas global"
    ],
    "answer": "B",
    "explanation": "Nasionalisme yang sehat menumbuhkan kebanggaan dan kontribusi tanpa merendahkan bangsa lain.",
    "pdfPage": "13–16",
    "rationale": "Mengadaptasi konsep nasionalisme dan simbol kebangsaan."
  },
  {
    "category": "TWK",
    "topic": "Nasionalisme",
    "question": "Bahasa Indonesia berperan penting dalam kehidupan berbangsa terutama sebagai …",
    "options": [
      "Pengganti seluruh bahasa daerah",
      "Alat pemersatu antarkelompok masyarakat",
      "Bahasa yang hanya digunakan di kantor pemerintahan",
      "Syarat untuk menghapus budaya lokal",
      "Lambang satu suku tertentu"
    ],
    "answer": "B",
    "explanation": "Bahasa Indonesia menjadi bahasa persatuan yang menghubungkan masyarakat dengan beragam bahasa daerah.",
    "pdfPage": "13–16",
    "rationale": "Mengadaptasi tema persatuan dan identitas nasional."
  },
  {
    "category": "TWK",
    "topic": "Nasionalisme",
    "question": "Sikap yang membedakan nasionalisme dari chauvinisme adalah …",
    "options": [
      "Menghargai bangsa sendiri tanpa menganggap bangsa lain lebih rendah",
      "Menganggap bangsa sendiri selalu benar",
      "Menolak seluruh kerja sama internasional",
      "Memaksakan budaya mayoritas",
      "Mengutamakan kepentingan kelompok sendiri"
    ],
    "answer": "A",
    "explanation": "Nasionalisme tidak berarti merendahkan bangsa lain atau memaksakan keunggulan secara berlebihan.",
    "pdfPage": "13–16",
    "rationale": "Mengadaptasi pembedaan nasionalisme dan sikap ekstrem."
  },
  {
    "category": "TWK",
    "topic": "Nasionalisme",
    "question": "Ketika menerima informasi yang menyudutkan suku tertentu, tindakan yang mencerminkan nasionalisme adalah …",
    "options": [
      "Meneruskan agar cepat viral",
      "Menyimpulkan seluruh anggota suku bersalah",
      "Memeriksa kebenaran dan menolak generalisasi diskriminatif",
      "Membalas dengan hinaan",
      "Menghindari semua warga dari suku tersebut"
    ],
    "answer": "C",
    "explanation": "Verifikasi informasi dan menolak diskriminasi membantu menjaga persatuan nasional.",
    "pdfPage": "13–16",
    "rationale": "Mengadaptasi pemahaman persatuan dalam masyarakat majemuk."
  },
  {
    "category": "TWK",
    "topic": "Pilar NKRI",
    "question": "Indonesia disebut negara kesatuan karena …",
    "options": [
      "Setiap provinsi memiliki kedaulatan sendiri",
      "Kedaulatan negara berada pada satu negara yang utuh",
      "Pemerintah daerah dapat memisahkan diri",
      "Terdapat negara bagian yang berdaulat",
      "Hubungan pusat dan daerah bersifat antarnegara"
    ],
    "answer": "B",
    "explanation": "Dalam negara kesatuan, kedaulatan negara tidak terbagi menjadi negara-negara bagian yang berdaulat.",
    "pdfPage": "6–10",
    "rationale": "Mengadaptasi pemahaman bentuk negara dan wawasan nusantara."
  },
  {
    "category": "TWK",
    "topic": "Pilar NKRI",
    "question": "Otonomi daerah dalam kerangka NKRI terutama dimaksudkan untuk …",
    "options": [
      "Membentuk kedaulatan baru di daerah",
      "Meningkatkan efektivitas pemerintahan dan pelayanan sesuai kebutuhan daerah",
      "Menghapus kewenangan pemerintah pusat seluruhnya",
      "Mengubah negara kesatuan menjadi federasi",
      "Meniadakan standar hukum nasional"
    ],
    "answer": "B",
    "explanation": "Otonomi daerah memberi ruang pengelolaan urusan daerah dengan tetap berada dalam NKRI.",
    "pdfPage": "6–10",
    "rationale": "Mengadaptasi konsep wilayah, pemerintahan daerah, dan NKRI."
  },
  {
    "category": "TWK",
    "topic": "Pilar NKRI",
    "question": "Semboyan Bhinneka Tunggal Ika mengajarkan bahwa …",
    "options": [
      "Perbedaan harus diseragamkan",
      "Kesatuan hanya tercapai jika budaya lokal dihapus",
      "Keberagaman dapat hidup dalam persatuan",
      "Setiap kelompok wajib terpisah",
      "Budaya mayoritas harus menggantikan budaya lain"
    ],
    "answer": "C",
    "explanation": "Bhinneka Tunggal Ika menekankan persatuan tanpa menghapus keberagaman.",
    "pdfPage": "6–10",
    "rationale": "Mengadaptasi soal persatuan dan keberagaman bangsa."
  },
  {
    "category": "TWK",
    "topic": "Pilar NKRI",
    "question": "Wawasan Nusantara memandang wilayah Indonesia sebagai …",
    "options": [
      "Kumpulan daerah yang berdiri sendiri",
      "Satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan",
      "Wilayah yang hanya menyatukan pulau besar",
      "Wilayah ekonomi tanpa ikatan politik",
      "Kumpulan pulau tanpa hubungan nasional"
    ],
    "answer": "B",
    "explanation": "Wawasan Nusantara menekankan kesatuan seluruh aspek kehidupan nasional di wilayah kepulauan Indonesia.",
    "pdfPage": "6–10",
    "rationale": "Mengadaptasi materi wawasan nusantara dan kesatuan wilayah."
  },
  {
    "category": "TWK",
    "topic": "Integritas",
    "question": "Seorang pegawai menemukan kekeliruan pada angka laporan yang telah ia tandatangani. Sikap berintegritas adalah …",
    "options": [
      "Membiarkan karena laporan sudah terkirim",
      "Mengubah diam-diam tanpa jejak",
      "Segera melaporkan dan memperbaiki melalui prosedur terdokumentasi",
      "Menyalahkan petugas lain",
      "Menghapus seluruh berkas"
    ],
    "answer": "C",
    "explanation": "Integritas menuntut kejujuran, koreksi yang dapat ditelusuri, dan tanggung jawab.",
    "pdfPage": "5–10",
    "rationale": "Mengadaptasi kompetensi integritas dari konteks tata kelola dan etika publik."
  },
  {
    "category": "TWK",
    "topic": "Integritas",
    "question": "Penyedia barang memberikan hadiah kepada pegawai yang sedang menilai penawarannya. Pegawai seharusnya …",
    "options": [
      "Menerima sebagai bentuk keramahan",
      "Menerima setelah penilaian selesai",
      "Menolak dan melaporkan sesuai aturan yang berlaku",
      "Membagi hadiah dengan tim",
      "Menyimpan tanpa memberi tahu siapa pun"
    ],
    "answer": "C",
    "explanation": "Penolakan dan pelaporan menjaga independensi serta mencegah konflik kepentingan.",
    "pdfPage": "5–10",
    "rationale": "Mengadaptasi tema etika jabatan dan pencegahan penyalahgunaan kewenangan."
  },
  {
    "category": "TWK",
    "topic": "Integritas",
    "question": "Konflik kepentingan dapat terjadi apabila …",
    "options": [
      "Pegawai mengikuti prosedur tertulis",
      "Kepentingan pribadi berpotensi memengaruhi keputusan jabatan",
      "Pegawai menyimpan bukti pekerjaan",
      "Tim melakukan evaluasi terbuka",
      "Keputusan didasarkan pada data yang dapat diuji"
    ],
    "answer": "B",
    "explanation": "Konflik kepentingan muncul ketika kepentingan pribadi dapat mengganggu objektivitas pelaksanaan tugas.",
    "pdfPage": "5–10",
    "rationale": "Mengadaptasi prinsip integritas dan objektivitas pegawai publik."
  },
  {
    "category": "TWK",
    "topic": "Bela Negara",
    "question": "Bela negara oleh warga yang bukan anggota militer dapat dilakukan dengan …",
    "options": [
      "Mengabaikan kewajiban hukum",
      "Menjaga persatuan, menaati hukum, dan berkontribusi sesuai profesi",
      "Menolak semua kritik",
      "Mengutamakan kelompok sendiri",
      "Menghindari kegiatan sosial"
    ],
    "answer": "B",
    "explanation": "Bela negara memiliki dimensi nonfisik yang dapat diwujudkan dalam kehidupan sehari-hari.",
    "pdfPage": "8–10",
    "rationale": "Mengadaptasi materi kewaspadaan dan pertahanan negara."
  },
  {
    "category": "TWK",
    "topic": "Bela Negara",
    "question": "Dalam sistem pertahanan semesta, kekuatan pertahanan melibatkan …",
    "options": [
      "Komponen utama saja",
      "Komponen utama dan komponen pendukung sesuai ketentuan",
      "Warga negara asing",
      "Perusahaan swasta saja",
      "Pemerintah daerah saja"
    ],
    "answer": "B",
    "explanation": "Sistem pertahanan semesta melibatkan komponen utama, cadangan, dan pendukung sesuai aturan.",
    "pdfPage": "8–10",
    "rationale": "Mengadaptasi konsep sistem pertahanan negara."
  },
  {
    "category": "TWK",
    "topic": "Bela Negara",
    "question": "Ketika terjadi bencana, seorang warga menjadi relawan melalui lembaga resmi dan mengikuti arahan keselamatan. Tindakan ini mencerminkan …",
    "options": [
      "Bela negara melalui kepedulian dan kontribusi",
      "Pelanggaran terhadap ketertiban",
      "Sikap mementingkan diri",
      "Ketidakpatuhan pada aturan",
      "Persaingan antardaerah"
    ],
    "answer": "A",
    "explanation": "Kontribusi menjaga keselamatan masyarakat merupakan bentuk kepedulian warga terhadap bangsa.",
    "pdfPage": "8–10",
    "rationale": "Mengadaptasi pemahaman bela negara dan kewaspadaan nasional."
  },
  {
    "category": "TWK",
    "topic": "Implementasi UUD 1945",
    "question": "Lembaga yang berwenang memeriksa pengelolaan dan tanggung jawab keuangan negara adalah …",
    "options": [
      "BPK",
      "KPK",
      "KPU",
      "KY",
      "Komnas HAM"
    ],
    "answer": "A",
    "explanation": "Badan Pemeriksa Keuangan memiliki tugas memeriksa pengelolaan dan tanggung jawab keuangan negara.",
    "pdfPage": "6–10",
    "rationale": "Mengadaptasi soal lembaga negara; konteks relevan dengan sasaran belajar CPNS BPK."
  },
  {
    "category": "TWK",
    "topic": "Implementasi UUD 1945",
    "question": "Dalam proses pemberian amnesti dan abolisi oleh Presiden, pertimbangan konstitusional diberikan oleh …",
    "options": [
      "DPR",
      "Mahkamah Agung",
      "BPK",
      "KPU",
      "DPD"
    ],
    "answer": "A",
    "explanation": "UUD 1945 mengatur bahwa Presiden memberi amnesti dan abolisi dengan memperhatikan pertimbangan DPR.",
    "pdfPage": "6–10",
    "rationale": "Mengadaptasi topik relasi kewenangan Presiden dan DPR."
  },
  {
    "category": "TWK",
    "topic": "Nasionalisme",
    "question": "Organisasi Budi Utomo yang berdiri pada awal abad ke-20 sering dikaitkan dengan …",
    "options": [
      "Awal kebangkitan nasional",
      "Peristiwa Rengasdengklok",
      "Pembentukan ASEAN",
      "Konferensi Asia Afrika",
      "Reformasi 1998"
    ],
    "answer": "A",
    "explanation": "Budi Utomo menjadi salah satu tonggak penting Kebangkitan Nasional Indonesia.",
    "pdfPage": "5–10",
    "rationale": "Mengadaptasi pengetahuan sejarah pergerakan nasional."
  },
  {
    "category": "TWK",
    "topic": "Nasionalisme",
    "question": "Proklamasi kemerdekaan Indonesia dibacakan pada tanggal …",
    "options": [
      "1 Juni 1945",
      "17 Agustus 1945",
      "18 Agustus 1945",
      "10 November 1945",
      "20 Mei 1908"
    ],
    "answer": "B",
    "explanation": "Proklamasi kemerdekaan Indonesia dibacakan pada 17 Agustus 1945.",
    "pdfPage": "5–10",
    "rationale": "Mengadaptasi materi sejarah kemerdekaan Indonesia."
  },
  {
    "category": "TWK",
    "topic": "Pilar NKRI",
    "question": "Salah satu tujuan pengaturan wilayah perbatasan negara adalah …",
    "options": [
      "Mengurangi hubungan antarwarga",
      "Menegaskan kedaulatan dan menjaga keutuhan wilayah",
      "Meniadakan kerja sama lintas batas",
      "Membatasi seluruh perdagangan domestik",
      "Menghapus kewenangan pemerintah pusat"
    ],
    "answer": "B",
    "explanation": "Pengelolaan perbatasan berkaitan dengan penegasan kedaulatan dan perlindungan wilayah negara.",
    "pdfPage": "7–10",
    "rationale": "Mengadaptasi topik pulau terluar dan wawasan nusantara."
  },
  {
    "category": "TWK",
    "topic": "Integritas",
    "question": "Dalam pemeriksaan, auditor diminta mengubah kesimpulan agar menguntungkan pihak tertentu. Tindakan yang paling tepat adalah …",
    "options": [
      "Mengikuti permintaan karena berasal dari pejabat tinggi",
      "Mempertahankan kesimpulan berbasis bukti dan melaporkan tekanan melalui saluran resmi",
      "Menghapus bukti yang tidak sesuai",
      "Menunda laporan tanpa alasan",
      "Meminta imbalan atas perubahan"
    ],
    "answer": "B",
    "explanation": "Objektivitas dan keberanian menjaga hasil kerja berbasis bukti merupakan wujud integritas.",
    "pdfPage": "5–10",
    "rationale": "Mengadaptasi prinsip integritas dalam lingkungan pemeriksaan publik."
  },
  {
    "category": "TIU",
    "topic": "Silogisme",
    "question": "Semua analis teliti. Sebagian pegawai kantor adalah analis. Kesimpulan yang pasti benar adalah …",
    "options": [
      "Semua pegawai kantor teliti",
      "Sebagian pegawai kantor teliti",
      "Semua yang teliti adalah analis",
      "Tidak ada analis yang menjadi pegawai kantor",
      "Sebagian pegawai kantor tidak teliti"
    ],
    "answer": "B",
    "explanation": "Karena sebagian pegawai merupakan analis dan semua analis teliti, sebagian pegawai tersebut pasti teliti.",
    "pdfPage": "1–4",
    "rationale": "Mengadaptasi pola penarikan kesimpulan dari premis kategori."
  },
  {
    "category": "TIU",
    "topic": "Silogisme",
    "question": "Jika setiap dokumen rahasia disimpan di lemari terkunci, dan berkas P adalah dokumen rahasia, maka …",
    "options": [
      "Berkas P tidak perlu disimpan",
      "Berkas P disimpan di lemari terkunci",
      "Semua isi lemari adalah dokumen rahasia",
      "Berkas P pasti telah dibaca",
      "Tidak ada kesimpulan yang dapat dibuat"
    ],
    "answer": "B",
    "explanation": "P termasuk dokumen rahasia, sehingga mengikuti ketentuan penyimpanan yang berlaku untuk seluruh dokumen rahasia.",
    "pdfPage": "3–4",
    "rationale": "Mengadaptasi logika silogisme berbasis premis universal dan kasus khusus."
  },
  {
    "category": "TIU",
    "topic": "Silogisme",
    "question": "Tidak ada auditor yang boleh menerima hadiah dari pihak yang diperiksa. Rina adalah auditor. Kesimpulan yang tepat adalah …",
    "options": [
      "Rina boleh menerima hadiah kecil",
      "Rina tidak boleh menerima hadiah dari pihak yang diperiksa",
      "Semua penerima hadiah adalah auditor",
      "Rina bukan pegawai",
      "Pihak yang diperiksa boleh memberi hadiah kepada auditor lain"
    ],
    "answer": "B",
    "explanation": "Pernyataan universal berlaku bagi setiap auditor, termasuk Rina.",
    "pdfPage": "3–4",
    "rationale": "Mengadaptasi bentuk silogisme dengan pernyataan larangan universal."
  },
  {
    "category": "TIU",
    "topic": "Silogisme",
    "question": "Sebagian buku di rak A merupakan buku referensi. Semua buku referensi diberi label biru. Pernyataan yang pasti benar adalah …",
    "options": [
      "Semua buku di rak A berlabel biru",
      "Sebagian buku di rak A berlabel biru",
      "Tidak ada buku di rak A berlabel biru",
      "Semua label biru berada di rak A",
      "Sebagian buku berlabel biru bukan referensi"
    ],
    "answer": "B",
    "explanation": "Sebagian buku rak A adalah referensi dan semua referensi berlabel biru.",
    "pdfPage": "3–4",
    "rationale": "Mengadaptasi penalaran himpunan dan kuantor sebagian/semua."
  },
  {
    "category": "TIU",
    "topic": "Silogisme",
    "question": "Jika laporan disetujui, sistem mengirim notifikasi. Sistem tidak mengirim notifikasi. Kesimpulan logisnya adalah …",
    "options": [
      "Laporan pasti disetujui",
      "Laporan tidak disetujui",
      "Sistem selalu rusak",
      "Notifikasi sudah dibaca",
      "Laporan belum dibuat"
    ],
    "answer": "B",
    "explanation": "Dengan kontraposisi, jika notifikasi tidak dikirim maka syarat laporan disetujui tidak terpenuhi.",
    "pdfPage": "1–4",
    "rationale": "Mengadaptasi logika implikasi dan kesimpulan."
  },
  {
    "category": "TIU",
    "topic": "Silogisme",
    "question": "Semua peserta yang lulus tahap pertama mengikuti wawancara. Damar tidak mengikuti wawancara. Kesimpulan yang tepat adalah …",
    "options": [
      "Damar pasti lulus tahap pertama",
      "Damar tidak lulus tahap pertama",
      "Semua peserta tidak lulus",
      "Wawancara tidak diperlukan",
      "Damar tidak mendaftar"
    ],
    "answer": "B",
    "explanation": "Jika semua yang lulus tahap pertama mengikuti wawancara, orang yang tidak mengikuti wawancara bukan bagian dari kelompok tersebut.",
    "pdfPage": "1–4",
    "rationale": "Mengadaptasi penalaran implikasi dengan kontraposisi."
  },
  {
    "category": "TIU",
    "topic": "Pola Bilangan",
    "question": "Tentukan angka selanjutnya: 4, 9, 19, 39, 79, …",
    "options": [
      "119",
      "139",
      "149",
      "159",
      "169"
    ],
    "answer": "D",
    "explanation": "Setiap suku dikalikan dua lalu ditambah satu: 79 × 2 + 1 = 159.",
    "pdfPage": "1–3",
    "rationale": "Mengadaptasi pola deret operasi berulang dengan bilangan berbeda."
  },
  {
    "category": "TIU",
    "topic": "Pola Bilangan",
    "question": "Deret 2, 6, 12, 20, 30, … memiliki suku berikutnya …",
    "options": [
      "36",
      "40",
      "42",
      "44",
      "48"
    ],
    "answer": "C",
    "explanation": "Selisihnya berturut-turut 4, 6, 8, 10, sehingga selanjutnya bertambah 12 menjadi 42.",
    "pdfPage": "1–3",
    "rationale": "Mengadaptasi pola deret dengan selisih bertingkat."
  },
  {
    "category": "TIU",
    "topic": "Pola Bilangan",
    "question": "Huruf berikutnya dalam pola C, F, J, O, … adalah …",
    "options": [
      "S",
      "T",
      "U",
      "V",
      "W"
    ],
    "answer": "C",
    "explanation": "Posisi huruf bertambah 3, 4, 5; berikutnya bertambah 6 dari O sehingga menjadi U.",
    "pdfPage": "26–29",
    "rationale": "Mengadaptasi pengenalan pola urutan huruf."
  },
  {
    "category": "TIU",
    "topic": "Pola Bilangan",
    "question": "Tentukan bilangan selanjutnya: 81, 27, 9, 3, …",
    "options": [
      "0",
      "1",
      "2",
      "4",
      "6"
    ],
    "answer": "B",
    "explanation": "Setiap bilangan dibagi tiga. Setelah 3 adalah 1.",
    "pdfPage": "2–3",
    "rationale": "Mengadaptasi deret geometri menurun."
  },
  {
    "category": "TIU",
    "topic": "Pola Bilangan",
    "question": "Deret 5, 8, 14, 23, 35, … dilanjutkan dengan …",
    "options": [
      "48",
      "50",
      "52",
      "54",
      "56"
    ],
    "answer": "B",
    "explanation": "Selisihnya 3, 6, 9, 12; selanjutnya 15, sehingga 35 + 15 = 50.",
    "pdfPage": "26–29",
    "rationale": "Mengadaptasi pola selisih bertambah teratur."
  },
  {
    "category": "TIU",
    "topic": "Pecahan dan Desimal",
    "question": "Nilai 2,4 + 0,75 − 1,125 adalah …",
    "options": [
      "1,925",
      "2,025",
      "2,125",
      "2,225",
      "2,325"
    ],
    "answer": "B",
    "explanation": "2,4 + 0,75 = 3,15; 3,15 − 1,125 = 2,025.",
    "pdfPage": "23; 36–38",
    "rationale": "Mengadaptasi operasi desimal dan pecahan desimal."
  },
  {
    "category": "TIU",
    "topic": "Pecahan dan Desimal",
    "question": "Sebanyak 18% dari 450 adalah …",
    "options": [
      "72",
      "81",
      "90",
      "96",
      "108"
    ],
    "answer": "B",
    "explanation": "0,18 × 450 = 81.",
    "pdfPage": "23–26",
    "rationale": "Mengadaptasi perhitungan persentase pada kuantitas."
  },
  {
    "category": "TIU",
    "topic": "Pecahan dan Desimal",
    "question": "Sebuah barang berharga Rp240.000 mendapat potongan 15%. Harga setelah potongan adalah …",
    "options": [
      "Rp196.000",
      "Rp200.000",
      "Rp204.000",
      "Rp210.000",
      "Rp216.000"
    ],
    "answer": "C",
    "explanation": "Potongan 15% × Rp240.000 = Rp36.000; harga akhir Rp204.000.",
    "pdfPage": "24–26",
    "rationale": "Mengadaptasi aplikasi persentase dan aritmetika praktis."
  },
  {
    "category": "TIU",
    "topic": "Pecahan dan Desimal",
    "question": "Hasil dari 3/4 + 0,2 adalah …",
    "options": [
      "0,85",
      "0,90",
      "0,95",
      "1,00",
      "1,05"
    ],
    "answer": "C",
    "explanation": "3/4 = 0,75; 0,75 + 0,20 = 0,95.",
    "pdfPage": "23–26",
    "rationale": "Mengadaptasi operasi pecahan dan desimal."
  },
  {
    "category": "TIU",
    "topic": "Pecahan dan Desimal",
    "question": "Jika 2,5 liter jus dibagi rata ke dalam 10 gelas, isi setiap gelas adalah …",
    "options": [
      "150 ml",
      "200 ml",
      "250 ml",
      "300 ml",
      "350 ml"
    ],
    "answer": "C",
    "explanation": "2,5 liter = 2.500 ml; dibagi 10 gelas menjadi 250 ml per gelas.",
    "pdfPage": "36–38",
    "rationale": "Mengadaptasi konversi satuan dan pembagian desimal."
  },
  {
    "category": "TIU",
    "topic": "Pecahan dan Desimal",
    "question": "Nilai 0,08 × 125 adalah …",
    "options": [
      "1",
      "8",
      "10",
      "12,5",
      "100"
    ],
    "answer": "C",
    "explanation": "0,08 × 125 = 10.",
    "pdfPage": "36–38",
    "rationale": "Mengadaptasi perkalian desimal dengan bilangan bulat."
  },
  {
    "category": "TIU",
    "topic": "Perbandingan Senilai dan Tak Senilai",
    "question": "Jika 6 mesin menyelesaikan pekerjaan dalam 15 jam, dengan kemampuan sama, 10 mesin memerlukan waktu …",
    "options": [
      "6 jam",
      "8 jam",
      "9 jam",
      "10 jam",
      "12 jam"
    ],
    "answer": "C",
    "explanation": "Perbandingan berbalik nilai: 6 × 15 = 10 × t, maka t = 9 jam.",
    "pdfPage": "24–27",
    "rationale": "Mengadaptasi perbandingan berbalik nilai dalam konteks produktivitas."
  },
  {
    "category": "TIU",
    "topic": "Perbandingan Senilai dan Tak Senilai",
    "question": "Empat petugas menyelesaikan 120 berkas dalam 3 jam. Dengan laju kerja sama, 6 petugas dalam 2 jam menyelesaikan …",
    "options": [
      "100 berkas",
      "110 berkas",
      "120 berkas",
      "130 berkas",
      "140 berkas"
    ],
    "answer": "C",
    "explanation": "Produktivitas per petugas-jam = 120/(4×3)=10 berkas; 6×2×10=120.",
    "pdfPage": "24–27",
    "rationale": "Mengadaptasi perbandingan senilai antara tenaga, waktu, dan output."
  },
  {
    "category": "TIU",
    "topic": "Perbandingan Senilai dan Tak Senilai",
    "question": "Sebuah peta berskala 1 : 250.000. Jarak dua tempat pada peta 4 cm. Jarak sebenarnya adalah …",
    "options": [
      "1 km",
      "5 km",
      "10 km",
      "25 km",
      "100 km"
    ],
    "answer": "C",
    "explanation": "4 × 250.000 cm = 1.000.000 cm = 10 km.",
    "pdfPage": "23–27",
    "rationale": "Mengadaptasi perbandingan skala dan konversi jarak."
  },
  {
    "category": "TIU",
    "topic": "Hubungan X dan Y",
    "question": "Jika x = 3/5 dari 50 dan y = 28, hubungan yang benar adalah …",
    "options": [
      "x lebih besar daripada y",
      "x lebih kecil daripada y",
      "x sama dengan y",
      "2x sama dengan y",
      "Tidak dapat ditentukan"
    ],
    "answer": "A",
    "explanation": "x = 30, sedangkan y = 28; jadi x lebih besar daripada y.",
    "pdfPage": "23–27",
    "rationale": "Mengadaptasi bentuk soal komparasi dua variabel X dan Y."
  },
  {
    "category": "TIU",
    "topic": "Hubungan X dan Y",
    "question": "Jika 40% dari x sama dengan 24 dan y = 50, maka …",
    "options": [
      "x > y",
      "x < y",
      "x = y",
      "x = 2y",
      "Hubungan tidak dapat ditentukan"
    ],
    "answer": "A",
    "explanation": "0,4x = 24 sehingga x = 60; y = 50, jadi x sebenarnya lebih besar.",
    "pdfPage": "23–27",
    "rationale": "Mengadaptasi relasi X dan Y berbasis persentase."
  },
  {
    "category": "TIU",
    "topic": "Hubungan X dan Y",
    "question": "Diketahui x + 7 = 19 dan 2y = 20. Hubungan x dan y adalah …",
    "options": [
      "x > y",
      "x < y",
      "x = y",
      "x = 2y",
      "Tidak dapat ditentukan"
    ],
    "answer": "A",
    "explanation": "x = 12 dan y = 10, sehingga x > y.",
    "pdfPage": "23–27",
    "rationale": "Mengadaptasi perbandingan nilai dua variabel; kunci dihitung dari persamaan."
  },
  {
    "category": "TIU",
    "topic": "Analogi Kata dan Kalimat",
    "question": "Kata “cermat” paling dekat maknanya dengan …",
    "options": [
      "Ceroboh",
      "Teliti",
      "Lambat",
      "Keras",
      "Bimbang"
    ],
    "answer": "B",
    "explanation": "Cermat berarti teliti atau hati-hati dalam melakukan sesuatu.",
    "pdfPage": "21–22; 28–29",
    "rationale": "Mengadaptasi soal sinonim kosakata."
  },
  {
    "category": "TIU",
    "topic": "Analogi Kata dan Kalimat",
    "question": "Lawan kata “konkret” adalah …",
    "options": [
      "Nyata",
      "Terukur",
      "Abstrak",
      "Tegas",
      "Khusus"
    ],
    "answer": "C",
    "explanation": "Konkret berarti nyata; lawannya adalah abstrak.",
    "pdfPage": "21–22; 28–29",
    "rationale": "Mengadaptasi soal antonim kosakata."
  },
  {
    "category": "TIU",
    "topic": "Analogi Kata dan Kalimat",
    "question": "Kata “akuntabel” paling dekat artinya dengan …",
    "options": [
      "Dapat dipertanggungjawabkan",
      "Sulit dipahami",
      "Bersifat rahasia",
      "Tidak berubah",
      "Bersifat sementara"
    ],
    "answer": "A",
    "explanation": "Akuntabel berarti dapat dipertanggungjawabkan.",
    "pdfPage": "21–22; 28–29",
    "rationale": "Mengadaptasi soal pemahaman kosakata dalam konteks kerja."
  },
  {
    "category": "TIU",
    "topic": "Analogi Kata dan Kalimat",
    "question": "Pasangan hubungan yang sepadan dengan “termometer : suhu” adalah …",
    "options": [
      "Kompas : arah",
      "Kertas : tinta",
      "Kursi : meja",
      "Jam : angka",
      "Lampu : kabel"
    ],
    "answer": "A",
    "explanation": "Termometer digunakan untuk mengukur suhu; kompas digunakan untuk menunjukkan arah.",
    "pdfPage": "1–5; 17–20",
    "rationale": "Mengadaptasi pola analogi alat dan fungsi dengan objek berbeda."
  },
  {
    "category": "TIU",
    "topic": "Analogi Kata dan Kalimat",
    "question": "“Padi : beras” memiliki hubungan proses yang paling mirip dengan …",
    "options": [
      "Susu : sapi",
      "Kapas : kain",
      "Air : sungai",
      "Buku : rak",
      "Pohon : hutan"
    ],
    "answer": "B",
    "explanation": "Beras dihasilkan dari pengolahan padi; kain dapat dihasilkan dari pengolahan kapas.",
    "pdfPage": "17–20",
    "rationale": "Mengadaptasi analogi bahan dan hasil olahan."
  },
  {
    "category": "TIU",
    "topic": "Analogi Kata dan Kalimat",
    "question": "Pilih pasangan yang memiliki hubungan tempat dan penghuni yang sepadan dengan “sarang : burung”.",
    "options": [
      "Kandang : kuda",
      "Pena : tinta",
      "Buku : huruf",
      "Roda : mobil",
      "Laut : garam"
    ],
    "answer": "A",
    "explanation": "Sarang merupakan tempat burung tinggal; kandang merupakan tempat kuda ditempatkan.",
    "pdfPage": "17–20",
    "rationale": "Mengadaptasi analogi relasi tempat dan penghuni."
  },
  {
    "category": "TIU",
    "topic": "Analogi Kata dan Kalimat",
    "question": "Kata yang tidak sekelompok dengan yang lain adalah …",
    "options": [
      "Merah",
      "Biru",
      "Hijau",
      "Kuning",
      "Persegi"
    ],
    "answer": "E",
    "explanation": "Empat pilihan adalah nama warna, sedangkan persegi adalah bentuk geometri.",
    "pdfPage": "28–30",
    "rationale": "Mengadaptasi soal klasifikasi kelompok kata."
  },
  {
    "category": "TIU",
    "topic": "Analogi Kata dan Kalimat",
    "question": "Kalimat yang paling tepat dan hemat adalah …",
    "options": [
      "Para peserta-peserta diminta hadir tepat waktu",
      "Peserta diminta hadir tepat waktu",
      "Kepada peserta diminta untuk hadir tepat waktu",
      "Demi untuk ketertiban, hadir tepat waktu",
      "Peserta diminta agar supaya hadir tepat waktu"
    ],
    "answer": "B",
    "explanation": "Kalimat B tidak menggunakan pengulangan atau kata mubazir.",
    "pdfPage": "29–30",
    "rationale": "Mengadaptasi keterampilan bahasa/verbal dan ketepatan kalimat."
  },
  {
    "category": "TIU",
    "topic": "Penalaran Analitis",
    "question": "Lima berkas A, B, C, D, dan E diperiksa berurutan. A diperiksa sebelum C; D setelah C; B sebelum A; E paling akhir. Siapa yang pasti diperiksa pertama?",
    "options": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "answer": "B",
    "explanation": "Urutan syarat memaksa B sebelum A, A sebelum C, C sebelum D, sementara E terakhir. Jadi B pertama.",
    "pdfPage": "1–4; 31–35",
    "rationale": "Mengadaptasi penalaran urutan dengan beberapa batasan."
  },
  {
    "category": "TIU",
    "topic": "Penalaran Analitis",
    "question": "Empat presentasi K, L, M, dan N dijadwalkan. K sebelum M, N setelah L, dan M sebelum N. Urutan yang memenuhi syarat adalah …",
    "options": [
      "K-M-L-N",
      "L-K-M-N",
      "M-K-L-N",
      "N-L-K-M",
      "L-N-M-K"
    ],
    "answer": "B",
    "explanation": "Urutan L-K-M-N memenuhi L sebelum N, K sebelum M, dan M sebelum N.",
    "pdfPage": "31–35",
    "rationale": "Mengadaptasi penalaran analitis berbasis urutan kegiatan."
  },
  {
    "category": "TIU",
    "topic": "Penalaran Analitis",
    "question": "Dalam sebuah kelompok, Sinta lebih tua dari Raka. Raka lebih tua dari Tono. Wati lebih muda dari Tono. Siapa yang paling tua?",
    "options": [
      "Sinta",
      "Raka",
      "Tono",
      "Wati",
      "Tidak dapat ditentukan"
    ],
    "answer": "A",
    "explanation": "Urutan usia: Sinta > Raka > Tono > Wati.",
    "pdfPage": "31–35",
    "rationale": "Mengadaptasi perbandingan hubungan beberapa orang."
  },
  {
    "category": "TIU",
    "topic": "Penalaran Analitis",
    "question": "Sebuah teks menyebutkan bahwa antrean digital memangkas waktu registrasi, tetapi warga tanpa akses internet masih membutuhkan pendampingan. Gagasan utama teks tersebut adalah …",
    "options": [
      "Semua layanan harus sepenuhnya digital",
      "Teknologi mempercepat layanan, namun akses inklusif tetap perlu dijaga",
      "Warga tanpa internet tidak boleh dilayani",
      "Registrasi manual selalu lebih cepat",
      "Pendampingan tidak diperlukan"
    ],
    "answer": "B",
    "explanation": "Teks menyeimbangkan manfaat digitalisasi dan perlunya akses yang inklusif.",
    "pdfPage": "31–35",
    "rationale": "Mengadaptasi soal memahami gagasan utama dan simpulan bacaan."
  },
  {
    "category": "TIU",
    "topic": "Tabel",
    "question": "Data penyelesaian berkas: Tim A 40, Tim B 55, Tim C 45. Total berkas yang selesai adalah …",
    "options": [
      "120",
      "130",
      "135",
      "140",
      "150"
    ],
    "answer": "D",
    "explanation": "40 + 55 + 45 = 140.",
    "pdfPage": "34–39",
    "rationale": "Mengadaptasi penalaran data sederhana berbentuk tabel."
  },
  {
    "category": "TIU",
    "topic": "Tabel",
    "question": "Dari 200 permohonan, 150 telah selesai diproses. Persentase permohonan yang selesai adalah …",
    "options": [
      "65%",
      "70%",
      "75%",
      "80%",
      "85%"
    ],
    "answer": "C",
    "explanation": "150/200 × 100% = 75%.",
    "pdfPage": "34–39",
    "rationale": "Mengadaptasi pembacaan capaian dan persentase dari data."
  },
  {
    "category": "TIU",
    "topic": "Tabel",
    "question": "Anggaran unit A Rp48 juta, unit B Rp36 juta, dan unit C Rp56 juta. Unit dengan anggaran terbesar adalah …",
    "options": [
      "A",
      "B",
      "C",
      "A dan B sama",
      "B dan C sama"
    ],
    "answer": "C",
    "explanation": "Rp56 juta merupakan nilai terbesar.",
    "pdfPage": "34–39",
    "rationale": "Mengadaptasi perbandingan nilai dalam data ringkas."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda menyadari hasil pekerjaan yang sudah dikirim mengandung kekeliruan hitung. Apa yang Anda lakukan?",
    "options": [
      {
        "label": "A",
        "text": "Menunggu sampai ada yang menyadarinya",
        "score": 1
      },
      {
        "label": "B",
        "text": "Segera memberi tahu pihak terkait dan mengirim koreksi dengan penjelasan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menghapus salinan pribadi agar tidak diketahui",
        "score": 1
      },
      {
        "label": "D",
        "text": "Menyalahkan sumber data tanpa memeriksa kembali",
        "score": 2
      },
      {
        "label": "E",
        "text": "Membiarkannya karena selisihnya kecil",
        "score": 3
      }
    ],
    "answer": null,
    "explanation": "Tanggung jawab profesional menuntut koreksi cepat, terbuka, dan terdokumentasi.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Dua tugas penting harus selesai pada hari yang sama, sementara waktu Anda terbatas. Tindakan terbaik adalah …",
    "options": [
      {
        "label": "A",
        "text": "Mengerjakan yang paling disukai terlebih dahulu",
        "score": 2
      },
      {
        "label": "B",
        "text": "Menilai urgensi dan dampak, menyusun prioritas, lalu mengomunikasikan kendala",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menunggu atasan mengingatkan",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengerjakan keduanya sekaligus tanpa rencana",
        "score": 2
      },
      {
        "label": "E",
        "text": "Menyerahkan keduanya kepada rekan tanpa koordinasi",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Prioritas berbasis urgensi dan komunikasi membantu pekerjaan tetap terkendali.",
    "pdfPage": "39–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda mendapat tugas baru yang belum pernah dikerjakan sebelumnya. Sikap Anda adalah …",
    "options": [
      {
        "label": "A",
        "text": "Menolak karena belum pernah melakukannya",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mempelajari kebutuhan tugas, bertanya pada sumber tepercaya, dan mulai dengan rencana kerja",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menunggu sampai ada pelatihan resmi tanpa melakukan apa pun",
        "score": 2
      },
      {
        "label": "D",
        "text": "Mengerjakan berdasarkan perkiraan saja",
        "score": 2
      },
      {
        "label": "E",
        "text": "Meminta rekan mengerjakan seluruhnya",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Kemauan belajar dan inisiatif yang terukur menunjukkan profesionalisme.",
    "pdfPage": "39–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Atasan memberi masukan bahwa laporan Anda kurang ringkas. Respons Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menganggap masukan sebagai kritik pribadi",
        "score": 1
      },
      {
        "label": "B",
        "text": "Meminta contoh bagian yang perlu diperbaiki lalu merevisi laporan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Membela semua bagian laporan",
        "score": 2
      },
      {
        "label": "D",
        "text": "Mengabaikan masukan",
        "score": 1
      },
      {
        "label": "E",
        "text": "Meminta rekan lain menyampaikan keberatan",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Umpan balik digunakan untuk memperbaiki hasil kerja secara konkret.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda selesai lebih cepat sementara rekan satu tim masih menghadapi tenggat yang sama. Anda sebaiknya …",
    "options": [
      {
        "label": "A",
        "text": "Langsung pulang tanpa memberi kabar",
        "score": 2
      },
      {
        "label": "B",
        "text": "Menawarkan bantuan setelah memastikan tugas sendiri telah tuntas",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengkritik cara kerja rekan",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membiarkan karena bukan tanggung jawab Anda",
        "score": 2
      },
      {
        "label": "E",
        "text": "Mengambil alih pekerjaan tanpa berdiskusi",
        "score": 3
      }
    ],
    "answer": null,
    "explanation": "Kolaborasi dilakukan tanpa mengabaikan tanggung jawab utama dan koordinasi.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Saat rapat, Anda tidak setuju dengan usulan mayoritas. Sikap Anda …",
    "options": [
      {
        "label": "A",
        "text": "Diam lalu menolak menjalankan keputusan",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menyampaikan alasan dan data dengan sopan sebelum keputusan ditetapkan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Memotong pembicaraan peserta lain",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengajak rekan memboikot rapat",
        "score": 1
      },
      {
        "label": "E",
        "text": "Menyebarkan kritik setelah rapat tanpa solusi",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Perbedaan pendapat disampaikan secara konstruktif dan berbasis alasan.",
    "pdfPage": "31–35; 43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda diminta menyelesaikan pekerjaan yang belum jelas ukuran keberhasilannya. Apa langkah awal Anda?",
    "options": [
      {
        "label": "A",
        "text": "Mulai bekerja tanpa bertanya",
        "score": 2
      },
      {
        "label": "B",
        "text": "Mengklarifikasi hasil yang diharapkan, tenggat, dan kriteria mutu",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menunggu instruksi berulang",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membuat ukuran sendiri tanpa memberi tahu",
        "score": 2
      },
      {
        "label": "E",
        "text": "Mengalihkan tugas kepada rekan",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Kejelasan ekspektasi mencegah kesalahpahaman dan pekerjaan ulang.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Ketika beban pekerjaan meningkat, Anda mulai merasa sulit berkonsentrasi. Tindakan Anda …",
    "options": [
      {
        "label": "A",
        "text": "Mengabaikan kondisi sampai pekerjaan selesai",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mengatur jeda singkat, menata ulang prioritas, dan meminta dukungan bila diperlukan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Melampiaskan tekanan kepada rekan",
        "score": 1
      },
      {
        "label": "D",
        "text": "Menunda seluruh tugas",
        "score": 2
      },
      {
        "label": "E",
        "text": "Mengambil cuti tanpa mengabari siapa pun",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Pengelolaan diri dan komunikasi yang tepat menjaga kualitas pekerjaan.",
    "pdfPage": "39–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda melihat rekan berulang kali terlambat mengirim bagian laporan yang menjadi tanggung jawabnya. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Langsung melaporkannya tanpa berbicara",
        "score": 2
      },
      {
        "label": "B",
        "text": "Mengingatkan secara pribadi, mencari kendala, dan menyepakati batas waktu",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengambil alih diam-diam setiap kali",
        "score": 3
      },
      {
        "label": "D",
        "text": "Menyindirnya di grup kerja",
        "score": 1
      },
      {
        "label": "E",
        "text": "Membiarkan hingga proyek gagal",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Tindakan awal yang proporsional adalah komunikasi langsung dan penyepakatan tindak lanjut.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda ditugaskan mewakili unit dalam forum yang belum Anda kuasai materinya. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Hadir tanpa persiapan",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mempelajari bahan, menyiapkan pertanyaan, dan memastikan batas kewenangan saat berbicara",
        "score": 5
      },
      {
        "label": "C",
        "text": "Membatalkan kehadiran tanpa koordinasi",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengarang jawaban jika ditanya",
        "score": 1
      },
      {
        "label": "E",
        "text": "Menyerahkan seluruh keputusan kepada peserta lain",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Persiapan dan kesadaran batas kewenangan mencerminkan tanggung jawab profesional.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Pimpinan meminta laporan segera, tetapi data pendukung belum lengkap. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Mengisi bagian kosong dengan perkiraan",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menyampaikan data yang sudah terverifikasi dan menjelaskan bagian yang masih menunggu konfirmasi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menunda tanpa memberi informasi",
        "score": 2
      },
      {
        "label": "D",
        "text": "Menghapus bagian yang belum lengkap",
        "score": 2
      },
      {
        "label": "E",
        "text": "Meminta rekan menandatangani tanpa membaca",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Kejujuran tentang keterbatasan data lebih baik daripada menyajikan informasi yang tidak terverifikasi.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda mengetahui ada prosedur baru yang berlaku mulai hari ini. Apa yang Anda lakukan?",
    "options": [
      {
        "label": "A",
        "text": "Tetap memakai cara lama karena lebih mudah",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mempelajari ketentuan baru dan menyesuaikan alur kerja",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menunggu sampai ada teguran",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengikuti hanya bagian yang disukai",
        "score": 2
      },
      {
        "label": "E",
        "text": "Meminta rekan lain menangani semua proses baru",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Adaptasi terhadap perubahan aturan merupakan bagian dari profesionalisme.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Publik",
    "question": "Seorang warga tidak memahami persyaratan layanan yang tertulis. Tindakan Anda …",
    "options": [
      {
        "label": "A",
        "text": "Memintanya membaca ulang sendiri",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menjelaskan dengan bahasa sederhana dan memastikan ia memahami langkah berikutnya",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menyuruhnya kembali pada hari lain",
        "score": 1
      },
      {
        "label": "D",
        "text": "Meminta orang lain melayani tanpa penjelasan",
        "score": 2
      },
      {
        "label": "E",
        "text": "Memberikan informasi berbeda agar cepat selesai",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Pelayanan yang baik memastikan informasi dapat dipahami pengguna.",
    "pdfPage": "39–40; 46–49",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Publik",
    "question": "Seorang pemohon datang dengan dokumen yang kurang satu syarat. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menolak tanpa menjelaskan alasannya",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menjelaskan kekurangan dan cara melengkapinya sesuai prosedur",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menerima dengan janji akan dilengkapi nanti meski aturan melarang",
        "score": 2
      },
      {
        "label": "D",
        "text": "Meminta imbalan untuk membantu",
        "score": 1
      },
      {
        "label": "E",
        "text": "Menyuruhnya mencari informasi sendiri",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Petugas harus menerapkan aturan secara konsisten sekaligus memberi penjelasan yang membantu.",
    "pdfPage": "39–40; 46–49",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Publik",
    "question": "Antrean layanan menjadi panjang karena satu loket mengalami gangguan. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Membiarkan antrean menumpuk",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mengaktifkan prosedur alternatif dan memberi informasi waktu tunggu kepada pemohon",
        "score": 5
      },
      {
        "label": "C",
        "text": "Melayani kenalan terlebih dahulu",
        "score": 1
      },
      {
        "label": "D",
        "text": "Menutup semua loket tanpa penjelasan",
        "score": 1
      },
      {
        "label": "E",
        "text": "Meminta warga datang lagi tanpa memeriksa pilihan lain",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Respons cepat dan informasi transparan menjaga mutu pelayanan ketika terjadi gangguan.",
    "pdfPage": "39–40; 46–49",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Publik",
    "question": "Seorang pemohon lanjut usia kesulitan membaca petunjuk pada layar antrean. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Memintanya meminta bantuan keluarga",
        "score": 2
      },
      {
        "label": "B",
        "text": "Membantu menjelaskan dan mengarahkan tanpa mengurangi hak antreannya",
        "score": 5
      },
      {
        "label": "C",
        "text": "Melewati antreannya agar cepat selesai",
        "score": 2
      },
      {
        "label": "D",
        "text": "Mengabaikannya karena petunjuk sudah tersedia",
        "score": 1
      },
      {
        "label": "E",
        "text": "Meminta petugas lain menangani tanpa koordinasi",
        "score": 3
      }
    ],
    "answer": null,
    "explanation": "Pelayanan inklusif membantu pengguna yang membutuhkan dukungan tanpa mengubah aturan secara tidak adil.",
    "pdfPage": "39–40; 46–49",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Publik",
    "question": "Pemohon mengeluhkan informasi biaya yang berbeda antara papan pengumuman dan petugas. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menyalahkan petugas lain",
        "score": 1
      },
      {
        "label": "B",
        "text": "Memeriksa ketentuan resmi, menjelaskan biaya yang benar, dan mengusulkan pembaruan informasi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Meminta pemohon membayar sesuai informasi termahal",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengabaikan karena bukan keluhan tertulis",
        "score": 2
      },
      {
        "label": "E",
        "text": "Memberi potongan biaya tanpa kewenangan",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Akurasi informasi dan tindak lanjut atas ketidaksesuaian merupakan dasar layanan yang akuntabel.",
    "pdfPage": "39–40; 46–49",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Publik",
    "question": "Seorang warga menyampaikan keluhan dengan nada tinggi karena layanan terlambat. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Membalas dengan nada yang sama",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mendengarkan, mengonfirmasi masalah, dan menjelaskan langkah penyelesaian",
        "score": 5
      },
      {
        "label": "C",
        "text": "Meminta warga keluar dari ruangan",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengabaikan sampai ia tenang",
        "score": 2
      },
      {
        "label": "E",
        "text": "Menjanjikan penyelesaian yang belum pasti",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Sikap empatik, klarifikasi, dan informasi realistis membantu menyelesaikan keluhan.",
    "pdfPage": "39–40; 46–49",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Publik",
    "question": "Anda menemukan formulir layanan yang sudah tidak sesuai dengan aturan terbaru. Tindakan Anda …",
    "options": [
      {
        "label": "A",
        "text": "Tetap menggunakannya sampai stok habis",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menghentikan penggunaan sesuai kewenangan dan meminta pembaruan formulir resmi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengubah sendiri tanpa persetujuan",
        "score": 2
      },
      {
        "label": "D",
        "text": "Menyalahkan bagian administrasi",
        "score": 1
      },
      {
        "label": "E",
        "text": "Meminta pemohon mengisi kedua formulir",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Dokumen layanan harus sesuai dengan ketentuan yang berlaku dan diperbarui melalui mekanisme resmi.",
    "pdfPage": "39–40; 46–49",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Pelayanan Publik",
    "question": "Ada pemohon yang menawarkan hadiah agar permohonannya didahulukan. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menerima karena antrean sedang padat",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menolak dengan sopan dan mengikuti urutan layanan yang berlaku",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menerima lalu mengembalikannya nanti",
        "score": 2
      },
      {
        "label": "D",
        "text": "Meminta hadiah diberikan setelah layanan selesai",
        "score": 1
      },
      {
        "label": "E",
        "text": "Mendahulukan jika pemohon terlihat mendesak tanpa dasar aturan",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Menolak gratifikasi dan menjaga keadilan antrean melindungi integritas pelayanan.",
    "pdfPage": "39–40; 46–49",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Jejaring Kerja",
    "question": "Rekan dari unit lain meminta data yang bukan kewenangannya untuk keperluan pribadi. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Mengirim data karena masih satu instansi",
        "score": 1
      },
      {
        "label": "B",
        "text": "Memeriksa dasar permintaan dan hanya memberi akses melalui prosedur resmi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengirim sebagian data tanpa catatan",
        "score": 2
      },
      {
        "label": "D",
        "text": "Meminta imbalan untuk akses",
        "score": 1
      },
      {
        "label": "E",
        "text": "Meneruskan ke grup yang lebih luas",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Pertukaran data harus sesuai kewenangan, tujuan, dan prosedur yang dapat dipertanggungjawabkan.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Jejaring Kerja",
    "question": "Tim lintas unit memiliki pandangan berbeda mengenai target proyek. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Mempertahankan pendapat sendiri tanpa mendengar pihak lain",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menyepakati tujuan bersama dan membandingkan alternatif berdasarkan data",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menunda diskusi sampai pimpinan memutuskan semua hal",
        "score": 2
      },
      {
        "label": "D",
        "text": "Membentuk kelompok yang saling bersaing",
        "score": 1
      },
      {
        "label": "E",
        "text": "Mengikuti pendapat pihak yang paling senior tanpa evaluasi",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Kolaborasi efektif dibangun melalui tujuan bersama dan keputusan berbasis informasi.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Jejaring Kerja",
    "question": "Anda membutuhkan data dari unit lain yang sedang memiliki beban tinggi. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menuntut data dikirim saat itu juga",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menjelaskan kebutuhan dan tenggat, lalu menyepakati format serta waktu yang realistis",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengambil data tanpa izin",
        "score": 1
      },
      {
        "label": "D",
        "text": "Menyalahkan unit tersebut dalam rapat",
        "score": 1
      },
      {
        "label": "E",
        "text": "Mengirim permintaan berulang tanpa konteks",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Koordinasi yang jelas membantu kerja sama lintas unit dan menghargai kapasitas rekan.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Jejaring Kerja",
    "question": "Seorang anggota tim tidak memahami perannya dalam pekerjaan bersama. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menganggap ia kurang kompeten",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menjelaskan pembagian tugas, hasil yang diharapkan, dan jalur koordinasi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengambil alih tugasnya selamanya",
        "score": 2
      },
      {
        "label": "D",
        "text": "Membiarkannya belajar sendiri",
        "score": 1
      },
      {
        "label": "E",
        "text": "Mengeluarkannya dari komunikasi tim",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Pembagian peran yang jelas membuat kolaborasi lebih efektif.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Jejaring Kerja",
    "question": "Dalam rapat koordinasi, dua unit saling menyalahkan atas keterlambatan. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Memihak unit sendiri",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mengajak menelusuri alur kerja dan menyepakati tindakan korektif bersama",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengakhiri rapat tanpa keputusan",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membuat laporan yang hanya menyalahkan unit lain",
        "score": 1
      },
      {
        "label": "E",
        "text": "Menunda penyelesaian sampai masalah membesar",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Penyelesaian masalah lintas unit berfokus pada proses, bukti, dan aksi bersama.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Teknologi Informasi dan Komunikasi",
    "question": "Anda menerima pesan berisi tautan untuk memperbarui kata sandi, tetapi alamat pengirim tidak dikenal. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Membuka tautan dan memasukkan kredensial",
        "score": 1
      },
      {
        "label": "B",
        "text": "Memverifikasi melalui kanal resmi dan melaporkan pesan mencurigakan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Meneruskan tautan kepada rekan untuk dicoba",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membalas dengan kata sandi lama",
        "score": 1
      },
      {
        "label": "E",
        "text": "Mengunduh lampiran ke perangkat kantor",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Kewaspadaan terhadap phishing dan verifikasi sumber melindungi akun serta sistem kerja.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Teknologi Informasi dan Komunikasi",
    "question": "Rekan meminta kata sandi akun kerja Anda karena ia belum memiliki akses. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Memberikan kata sandi untuk sementara",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menolak berbagi kredensial dan membantu mengajukan akses resmi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menuliskannya pada kertas di meja",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengirim kode OTP melalui pesan",
        "score": 1
      },
      {
        "label": "E",
        "text": "Membiarkan rekan memakai akun tanpa pengawasan",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Akun bersifat individual; akses harus diberikan melalui pengelolaan hak akses resmi.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Teknologi Informasi dan Komunikasi",
    "question": "Anda menemukan file kerja dengan data sensitif tersimpan pada folder yang dapat diakses umum. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Membiarkannya selama belum ada keluhan",
        "score": 1
      },
      {
        "label": "B",
        "text": "Membatasi akses dan melaporkan insiden sesuai prosedur",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengunduh salinan ke email pribadi",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membagikan tautan ke grup lain",
        "score": 1
      },
      {
        "label": "E",
        "text": "Menghapus file tanpa memberi tahu pengelola",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Pengendalian akses dan pelaporan insiden menjaga keamanan informasi.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Teknologi Informasi dan Komunikasi",
    "question": "Aplikasi kantor tidak dapat diakses menjelang tenggat pelaporan. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menggunakan akun rekan tanpa izin",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menghubungi dukungan teknis dan memakai prosedur alternatif resmi bila tersedia",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menunda laporan tanpa memberi kabar",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengirim data melalui kanal pribadi yang tidak aman",
        "score": 1
      },
      {
        "label": "E",
        "text": "Mengubah catatan agar seolah aplikasi berfungsi",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Gangguan teknologi perlu ditangani melalui jalur dukungan dan prosedur cadangan yang aman.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Teknologi Informasi dan Komunikasi",
    "question": "Sistem menampilkan angka yang berbeda dari dokumen sumber. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Memilih angka yang tampak paling masuk akal",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menelusuri input dan rumus, mengonfirmasi sumber, serta mendokumentasikan koreksi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menghapus dokumen sumber",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengirim kedua angka tanpa penjelasan",
        "score": 2
      },
      {
        "label": "E",
        "text": "Mengubah hasil agar sama dengan perkiraan",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Validasi dan jejak audit diperlukan agar keluaran teknologi dapat dipercaya.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Sosial Budaya",
    "question": "Dalam diskusi, rekan memiliki kebiasaan komunikasi berbeda dari Anda. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Meminta semua orang mengikuti gaya pribadi Anda",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menyepakati cara komunikasi yang saling menghormati dan memberi ruang bagi tiap pihak",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menghindari kerja sama dengannya",
        "score": 1
      },
      {
        "label": "D",
        "text": "Menertawakan kebiasaan tersebut",
        "score": 1
      },
      {
        "label": "E",
        "text": "Membicarakannya di luar forum",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Menghargai perbedaan dan menyepakati aturan komunikasi memperkuat inklusivitas.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Sosial Budaya",
    "question": "Rekan baru berasal dari daerah dengan kebiasaan berbeda. Sikap Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menganggap kebiasaannya tidak sesuai budaya kantor",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mengenalnya secara terbuka dan menjaga standar profesional yang sama",
        "score": 5
      },
      {
        "label": "C",
        "text": "Membatasi interaksi",
        "score": 1
      },
      {
        "label": "D",
        "text": "Menjadikannya bahan candaan",
        "score": 1
      },
      {
        "label": "E",
        "text": "Memintanya mengubah semua kebiasaan pribadinya",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Penghormatan terhadap keragaman harus berjalan bersama penerapan standar kerja yang adil.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Sosial Budaya",
    "question": "Jadwal rapat bertepatan dengan kebutuhan ibadah beberapa anggota. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Mengabaikan karena agenda sudah dibuat",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mencari penyesuaian yang wajar tanpa mengabaikan target kerja",
        "score": 5
      },
      {
        "label": "C",
        "text": "Membebaskan hanya anggota tertentu",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membatalkan rapat tanpa jadwal alternatif",
        "score": 2
      },
      {
        "label": "E",
        "text": "Meminta peserta memilih antara ibadah dan pekerjaan",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Penyesuaian yang adil memperhatikan keberagaman sambil menjaga kelangsungan pekerjaan.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Sosial Budaya",
    "question": "Anda mendengar candaan yang merendahkan kelompok identitas tertentu. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Ikut tertawa agar diterima",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mengingatkan secara proporsional bahwa candaan tersebut tidak pantas",
        "score": 5
      },
      {
        "label": "C",
        "text": "Membalas dengan hinaan terhadap kelompok lain",
        "score": 1
      },
      {
        "label": "D",
        "text": "Merekam lalu menyebarkannya",
        "score": 1
      },
      {
        "label": "E",
        "text": "Membiarkan walau berulang",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Lingkungan kerja inklusif menolak diskriminasi dan menjaga komunikasi saling menghormati.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Sosial Budaya",
    "question": "Dalam kegiatan kantor, seorang peserta meminta penyesuaian sederhana karena kebutuhan aksesibilitas. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menolak karena semua harus diperlakukan persis sama",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mencari penyesuaian yang wajar sesuai aturan agar ia dapat berpartisipasi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Memintanya tidak mengikuti kegiatan",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengalihkan ke peserta lain tanpa alasan",
        "score": 2
      },
      {
        "label": "E",
        "text": "Mengabaikan permintaan tersebut",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Kesetaraan kesempatan dapat memerlukan penyesuaian yang wajar dan proporsional.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Anti Radikalisme",
    "question": "Dalam forum kerja muncul ajakan melakukan kekerasan terhadap kelompok yang berbeda pandangan. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Meneruskan pesan agar lebih banyak orang tahu",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menolak ajakan, tidak menyebarkannya, dan melapor melalui kanal resmi",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengajak kelompok lain membalas dengan kekerasan",
        "score": 1
      },
      {
        "label": "D",
        "text": "Menganggapnya sekadar candaan tanpa memeriksa konteks",
        "score": 2
      },
      {
        "label": "E",
        "text": "Menyebarkan identitas pengirim ke publik",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Ancaman kekerasan harus ditangani secara aman dan tidak diperluas melalui penyebaran ulang.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi kompetensi kewaspadaan terhadap ajakan kekerasan yang dibahas dalam bagian TKP."
  },
  {
    "category": "TKP",
    "topic": "Anti Radikalisme",
    "question": "Seseorang mengkritik kebijakan kantor dengan keras, tetapi tidak menyerukan kekerasan. Sikap Anda …",
    "options": [
      {
        "label": "A",
        "text": "Langsung melabelinya sebagai ekstremis",
        "score": 1
      },
      {
        "label": "B",
        "text": "Membedakan kritik dari ajakan kekerasan dan menanggapi isi kritik secara proporsional",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengintimidasi agar ia diam",
        "score": 1
      },
      {
        "label": "D",
        "text": "Menyebarkan data pribadinya",
        "score": 1
      },
      {
        "label": "E",
        "text": "Melarang semua diskusi kebijakan",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Kritik dan perbedaan pendapat tidak boleh disamakan dengan ajakan kekerasan.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi pembedaan sikap kritis dari dukungan terhadap kekerasan."
  },
  {
    "category": "TKP",
    "topic": "Anti Radikalisme",
    "question": "Rekan mengundang Anda ke pertemuan yang secara terbuka mengampanyekan kebencian dan kekerasan. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Mengikuti agar hubungan tetap baik",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menolak dan menjaga jarak dari kegiatan yang mempromosikan kekerasan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengajak rekan lain untuk ikut",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membagikan undangan tanpa komentar",
        "score": 1
      },
      {
        "label": "E",
        "text": "Hadir untuk bersenang-senang",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Menolak keterlibatan pada kegiatan yang mengampanyekan kekerasan merupakan tindakan bertanggung jawab.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi materi kewaspadaan terhadap paham kekerasan dan radikalisme."
  },
  {
    "category": "TKP",
    "topic": "Anti Radikalisme",
    "question": "Anda diminta membagikan materi yang menyerang kelompok tertentu atas dasar identitas. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Membagikan karena dikirim orang yang dikenal",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menolak menyebarkan dan melaporkan jika mengandung ancaman atau hasutan kekerasan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengedit sedikit lalu membagikan",
        "score": 1
      },
      {
        "label": "D",
        "text": "Meneruskan hanya kepada teman dekat",
        "score": 2
      },
      {
        "label": "E",
        "text": "Menyimpan untuk hiburan",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Tidak memperluas materi kebencian dan gunakan pelaporan yang sesuai bila terdapat ancaman.",
    "pdfPage": "41–42",
    "rationale": "Mengadaptasi sikap terhadap konten intoleran atau ajakan kekerasan."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda menemukan rekan menggunakan fasilitas kantor untuk urusan pribadi dalam waktu kerja yang panjang. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Membiarkan karena bukan urusan Anda",
        "score": 2
      },
      {
        "label": "B",
        "text": "Mengingatkan dengan baik dan mengarahkan agar penggunaan fasilitas sesuai ketentuan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Mengambil foto lalu menyebarkannya",
        "score": 1
      },
      {
        "label": "D",
        "text": "Ikut menggunakan fasilitas tersebut",
        "score": 1
      },
      {
        "label": "E",
        "text": "Langsung membuat tuduhan terbuka tanpa klarifikasi",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Menjaga etika kerja dilakukan secara proporsional dan melalui komunikasi yang tepat.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Jejaring Kerja",
    "question": "Tugas Anda bergantung pada keputusan unit lain yang belum diberikan. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menunggu tanpa tindak lanjut",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menghubungi penanggung jawab, menyampaikan dampak dan tenggat, serta menyepakati tindak lanjut",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menyalahkan unit itu pada laporan akhir",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membuat keputusan di luar kewenangan",
        "score": 1
      },
      {
        "label": "E",
        "text": "Mengabaikan ketergantungan tersebut",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Koordinasi aktif dan komunikasi yang jelas membantu mengelola ketergantungan pekerjaan.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda mengetahui seorang teman dekat ikut dalam proses seleksi vendor yang sedang Anda nilai. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Tetap menilai tanpa mengungkap hubungan tersebut",
        "score": 1
      },
      {
        "label": "B",
        "text": "Mengungkap potensi konflik kepentingan dan meminta arahan/penanganan sesuai prosedur",
        "score": 5
      },
      {
        "label": "C",
        "text": "Memberi nilai lebih agar hubungan tetap baik",
        "score": 1
      },
      {
        "label": "D",
        "text": "Membicarakannya dengan peserta lain secara informal",
        "score": 2
      },
      {
        "label": "E",
        "text": "Mengundurkan diri dari pekerjaan tanpa memberi alasan",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Transparansi atas potensi konflik kepentingan melindungi objektivitas proses.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Seorang anggota tim memberikan saran perbaikan yang berbeda dari kebiasaan Anda. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menolaknya karena cara lama sudah biasa",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menguji saran tersebut berdasarkan manfaat dan risiko, lalu menyepakati cara terbaik",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menerimanya tanpa mempertimbangkan dampak",
        "score": 3
      },
      {
        "label": "D",
        "text": "Mengabaikan masukan",
        "score": 1
      },
      {
        "label": "E",
        "text": "Meminta anggota tersebut tidak ikut memberi saran lagi",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Keterbukaan pada ide baru harus disertai evaluasi yang objektif.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda mendapat tugas tambahan di luar rencana awal, sementara beberapa pekerjaan rutin belum selesai. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Menolak tanpa memberi alasan",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menyampaikan kapasitas dan tenggat, lalu menyepakati prioritas dengan atasan",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menerima semuanya tetapi membiarkan sebagian tidak selesai",
        "score": 1
      },
      {
        "label": "D",
        "text": "Mengalihkan pekerjaan tanpa izin",
        "score": 1
      },
      {
        "label": "E",
        "text": "Menyelesaikan tugas tambahan dan mengabaikan tugas pokok",
        "score": 2
      }
    ],
    "answer": null,
    "explanation": "Transparansi kapasitas dan negosiasi prioritas menjaga akuntabilitas hasil kerja.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  },
  {
    "category": "TKP",
    "topic": "Profesionalisme",
    "question": "Anda menemukan perbedaan antara catatan kas dan bukti transaksi pada akhir hari. Anda …",
    "options": [
      {
        "label": "A",
        "text": "Mengubah angka agar saldo seimbang",
        "score": 1
      },
      {
        "label": "B",
        "text": "Menelusuri transaksi satu per satu, mencatat selisih, dan melaporkannya",
        "score": 5
      },
      {
        "label": "C",
        "text": "Menunda pemeriksaan sampai bulan berikutnya",
        "score": 1
      },
      {
        "label": "D",
        "text": "Meminta rekan menutup selisih dari uang pribadi",
        "score": 1
      },
      {
        "label": "E",
        "text": "Menghapus bukti yang membingungkan",
        "score": 1
      }
    ],
    "answer": null,
    "explanation": "Selisih harus ditelusuri dan dicatat secara transparan, bukan ditutup dengan perubahan data.",
    "pdfPage": "43–46",
    "rationale": "Mengadaptasi kompetensi sikap kerja dan penilaian situasional yang dibahas pada bagian TKP dokumen Latihan Soal CPNS 2024."
  }
];

export const cpns2024Adaptations = rows.map((item, index) => ({
  id: `CPNS24-${item.category}-${String(index + 1).padStart(3, '0')}`,
  category: item.category,
  topic: item.topic,
  question: item.question,
  options: item.category === 'TKP' ? item.options : item.options.map((text, optionIndex) => ({ label: 'ABCDE'[optionIndex], text })),
  answer: item.answer,
  explanation: item.explanation,
  difficulty: item.category === 'TKP' ? 'situasional' : 'medium',
  source: {
    kind: 'cpns2024_adaptation',
    sourceName: 'Latihan Soal CPNS 2024',
    label: 'Adaptasi orisinal dari dokumen Latihan Soal CPNS 2024 (bukan salinan verbatim)',
    pdfPage: item.pdfPage,
    pdfPages: item.pdfPage,
    sourceTopic: item.topic,
    rationale: item.rationale,
    printedPage: null
  }
}));
