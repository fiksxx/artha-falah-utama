import { h, note, ol, p, steps, table, tip, ul, warn } from "@/lib/data/guides/blocks";
import type { ActivitySeed } from "@/types";

/**
 * ARTIKEL & PANDUAN TAMBAHAN - NOVEMBER 2026
 * ==========================================
 *
 * Delapan tulisan yang melengkapi panduan yang sudah ada. Sudut bahasannya
 * sengaja dibuat berbeda dari artikel lama agar tidak ada dua tulisan dengan
 * isi yang sama:
 *
 *   - Mikropipet      : mekanisme & tip menurut sifat cairan
 *                       (memilih rentang volume ada di guides/selection.ts)
 *   - Centrifuge      : jenis-jenis alat dan fungsinya
 *                       (RCF & rotor ada di artikel memilih sentrifus)
 *   - Timbangan       : kelas anak timbang & pemeriksaan harian
 *                       (analytical vs precision balance ada di guides/selection.ts)
 *   - pH meter        : perawatan & pembersihan elektroda
 *                       (cara pakai & troubleshooting sudah ada)
 *   - Chemistry analyzer, program perawatan & kalibrasi, jenis autoklaf,
 *     dan grade reagen: topik baru.
 *
 * Setiap entri punya `slug` tetap, `seoTitle` (judul <title> yang ringkas), dan
 * `metaDescription`. Gambar sampul memakai foto produk lokal di
 * /public/images; foto produk berlatar putih memakai `imageFit: "contain"`.
 */
export const equipmentGuidesNov2026: ActivitySeed[] = [
  /* ----------------------------------------------------------------------
     1. MIKROPIPET - mekanisme dan tip
     ---------------------------------------------------------------------- */
  {
    id: "guide-mikropipet-sifat-cairan",
    slug: "memilih-mikropipet-dan-tip-sesuai-sifat-cairan",
    title:
      "Panduan memilih mikropipet yang tepat: air displacement atau positive displacement, dan tip yang sesuai sifat cairan",
    seoTitle: "Memilih Mikropipet dan Tip Sesuai Sifat Cairan",
    metaDescription:
      "Panduan memilih mikropipet air displacement atau positive displacement serta jenis tip yang tepat untuk cairan kental, mudah menguap, berbusa, dan sampel PCR.",
    category: "Panduan",
    topic: "Memilih Alat",
    date: "2026-11-18",
    excerpt:
      "Volume di layar mikropipet hanya tepat bila mekanisme dan tipnya cocok dengan cairan yang dipipet. Kenali perbedaan air displacement dan positive displacement, serta tip yang sesuai untuk cairan kental, mudah menguap, dan sampel PCR.",
    tags: ["Micropipette", "Pipet", "Pemilihan alat", "Tip pipet"],
    image: "/images/products/product-08.png",
    imageAlt: "Mikropipet mekanik untuk pemipetan volume mikro",
    imageFit: "contain",
    body: [
      p("Memilih mikropipet biasanya dimulai dari rentang volume dan jumlah pipet yang dibutuhkan. Setelah itu ada pertanyaan yang sering terlewat: cairan apa yang akan dipipet? Air dan buffer encer berperilaku hampir ideal di dalam pipet. Gliserol, pelarut organik, darah utuh, atau larutan berdeterjen tidak. Pada cairan seperti itu, volume yang keluar bisa berbeda cukup jauh dari angka yang tertera di layar pipet, walaupun alatnya baru dikalibrasi."),
      p("Tulisan ini membahas dua mekanisme kerja mikropipet, cara mencocokkannya dengan sifat cairan, serta jenis tip yang tersedia. Pembahasan rentang volume dan jumlah pipet ada di panduan cara memilih micropipette."),

      h("Dua mekanisme kerja mikropipet"),
      p("Mikropipet air displacement adalah jenis yang paling umum. Piston di dalam badan pipet tidak menyentuh cairan; di antara piston dan cairan ada bantalan udara. Saat piston naik, bantalan udara mengembang dan cairan tertarik masuk ke tip. Karena cairan hanya menyentuh tip, risiko kontaminasi pada badan pipet rendah dan tipnya murah serta mudah didapat. Kelemahannya terletak pada bantalan udara itu sendiri: ia ikut terpengaruh oleh tekanan uap, densitas, kekentalan, dan suhu cairan."),
      p("Mikropipet positive displacement bekerja seperti jarum suntik kecil. Tipnya berupa kapiler dengan piston sekali pakai di dalamnya, dan piston itu bersentuhan langsung dengan cairan. Tanpa bantalan udara, sifat fisik cairan hampir tidak memengaruhi volume yang dikeluarkan. Konsekuensinya, tip kapiler dan pistonnya lebih mahal dan biasanya hanya cocok untuk merek dan model tertentu."),
      table(
        "Perbandingan air displacement dan positive displacement",
        ["Aspek", "Air displacement dan positive displacement"],
        ["Prinsip", "Air displacement: bantalan udara di antara piston dan cairan. Positive displacement: piston menyentuh cairan langsung di dalam tip kapiler."],
        ["Paling cocok untuk", "Air displacement: larutan berair, buffer, media. Positive displacement: cairan kental, mudah menguap, berdensitas tinggi, atau berbusa."],
        ["Biaya habis pakai", "Air displacement: tip standar, relatif murah. Positive displacement: tip kapiler dan piston sekali pakai, lebih mahal."],
        ["Aerosol dan kontaminasi", "Air displacement: aerosol dapat masuk ke badan pipet bila tanpa tip berfilter. Positive displacement: aerosol praktis tidak terbentuk."],
        ["Ketersediaan", "Air displacement: banyak pilihan tip dari berbagai merek. Positive displacement: tip umumnya spesifik merek."],
      ),

      h("Mencocokkan sifat cairan dengan cara pemipetan"),
      p("Tidak semua laboratorium perlu membeli mikropipet positive displacement. Sebagian besar masalah dapat diatasi dengan teknik pemipetan dan tip yang tepat pada pipet air displacement biasa. Tabel berikut dapat dipakai sebagai acuan awal."),
      table(
        "Acuan pemipetan menurut jenis cairan",
        ["Jenis cairan", "Pilihan yang disarankan"],
        ["Larutan berair, buffer, media kultur", "Air displacement, teknik forward pipetting, tip standar."],
        ["Cairan kental (gliserol, minyak, larutan protein atau polimer pekat)", "Positive displacement untuk ketelitian terbaik. Alternatifnya air displacement dengan reverse pipetting, tip wide-bore atau low retention, serta aspirasi dan pengeluaran yang pelan."],
        ["Cairan mudah menguap (etanol, metanol, aseton, kloroform)", "Positive displacement. Bila memakai air displacement, basahi tip beberapa kali (pre-wetting) dan keluarkan cairan segera setelah dihisap agar tidak menetes."],
        ["Cairan berbusa atau berdeterjen (larutan Tween atau Triton, serum)", "Reverse pipetting dengan tip low retention. Hindari menekan sampai stop kedua saat mengeluarkan cairan."],
        ["Darah utuh dan sampel biologis kental", "Reverse pipetting, atau positive displacement bila ketelitian volume sangat penting."],
        ["Sampel PCR, RNA, dan bahan infeksius", "Tip berfilter pada pipet air displacement, atau positive displacement. Keduanya mencegah aerosol mencemari badan pipet dan sampel berikutnya."],
      ),
      tip("Pre-wetting", "Sebelum pengambilan yang sebenarnya, hisap lalu keluarkan cairan yang sama dua sampai tiga kali dengan tip yang sama. Udara di dalam tip menjadi jenuh oleh uap cairan dan suhunya menyesuaikan, sehingga volume berikutnya lebih konsisten. Cara ini terutama membantu pada pelarut mudah menguap."),

      h("Jenis tip dan kapan memakainya"),
      ul(
        "Tip standar. Untuk pekerjaan rutin dengan larutan berair. Pilih ukuran yang sesuai rentang pipet, misalnya tip 10 µL, 200 µL, atau 1.000 µL.",
        "Tip berfilter (barrier tip). Ada penghalang berpori di bagian atas tip yang menahan aerosol dan cairan agar tidak masuk ke badan pipet. Wajib dipertimbangkan untuk PCR, kerja RNA, dan sampel infeksius.",
        "Tip low retention. Permukaan dalamnya dibuat lebih hidrofobik sehingga sisa cairan yang menempel lebih sedikit. Berguna untuk larutan protein, enzim, deterjen, dan reagen yang mahal.",
        "Tip wide-bore. Lubang ujungnya lebih besar sehingga gaya geser berkurang. Dipakai untuk suspensi sel, DNA genomik berukuran panjang, dan cairan kental.",
        "Tip panjang (extended length). Menjangkau dasar tabung yang tinggi atau wadah dalam tanpa memasukkan badan pipet ke dalam wadah.",
        "Tip steril dan bersertifikat bebas DNase, RNase, atau pirogen. Diperlukan untuk biologi molekuler dan kultur sel; tip biasa tidak memberi jaminan tersebut.",
      ),

      h("Kecocokan tip dengan pipet"),
      p("Tip yang tidak duduk rapat pada ujung pipet membuat udara bocor, dan volume yang terhisap menjadi kurang. Tip berlabel universal tidak selalu pas di semua merek. Cara mengujinya sederhana: hisap air dengan volume maksimum, gantung pipet tegak selama 15 sampai 20 detik, lalu perhatikan apakah ada tetesan yang terbentuk di ujung tip. Bila menetes, kemungkinan sambungan tip tidak rapat."),
      p("Perlu diingat pula bahwa standar ISO 8655 memandang pipet dan tip sebagai satu sistem. Hasil kalibrasi berlaku untuk pipet bersama jenis tip yang dipakai saat kalibrasi. Bila laboratorium berganti merek tip, pemeriksaan ulang volume sangat dianjurkan."),

      h("Ringkasan memilih"),
      ol(
        "Tentukan jenis cairan yang paling sering dipipet di laboratorium Anda.",
        "Bila sebagian besar berupa larutan berair, mikropipet air displacement dengan tip yang sesuai sudah memadai.",
        "Bila rutin memipet pelarut organik, cairan kental, atau sampel yang tidak boleh terkontaminasi silang, pertimbangkan satu unit positive displacement khusus untuk pekerjaan itu.",
        "Sediakan tip berfilter dan tip low retention sebagai stok terpisah dan beri label yang jelas agar tidak tertukar.",
        "Tuliskan teknik pemipetan (forward atau reverse) di SOP agar semua analis bekerja dengan cara yang sama.",
      ),
      p("Bila Anda ragu memilih mikropipet atau tip untuk cairan tertentu, sampaikan jenis cairan, rentang volume, dan jumlah sampel per hari melalui halaman kontak. Tim kami dapat membantu menyiapkan pilihannya."),
    ],
  },

  /* ----------------------------------------------------------------------
     2. CENTRIFUGE - jenis dan fungsi
     ---------------------------------------------------------------------- */
  {
    id: "guide-jenis-centrifuge",
    slug: "jenis-jenis-centrifuge-dan-fungsinya",
    title: "Mengenal jenis dan fungsi centrifuge dalam kegiatan laboratorium, dari mini centrifuge sampai ultrasentrifus",
    seoTitle: "Jenis-Jenis Centrifuge dan Fungsinya di Laboratorium",
    metaDescription:
      "Kenali jenis centrifuge laboratorium, dari mini centrifuge, mikrosentrifus, dan benchtop hingga high speed dan ultrasentrifus, beserta fungsi dan pemakaiannya.",
    category: "Panduan",
    topic: "Fungsi & Prinsip Kerja",
    date: "2026-11-17",
    excerpt:
      "Centrifuge hadir dalam banyak bentuk: dari mini centrifuge untuk menurunkan tetesan hingga ultrasentrifus untuk memisahkan virus. Kenali jenisnya, cara kerjanya, dan pekerjaan yang cocok untuk masing-masing.",
    tags: ["Centrifuge", "Sentrifus", "Fungsi alat"],
    image: "/images/products/product-1165.jpg",
    imageAlt: "Centrifuge meja berpendingin berkecepatan tinggi",
    imageFit: "contain",
    body: [
      p("Centrifuge atau sentrifus memisahkan komponen sebuah campuran dengan cara memutarnya pada kecepatan tinggi. Partikel yang lebih padat atau lebih besar bergerak menjauhi sumbu putar dan mengendap sebagai pelet di dasar tabung, sedangkan cairan di atasnya disebut supernatan. Prinsipnya sama di semua jenis, tetapi kecepatan maksimum, kapasitas, pengendalian suhu, dan rotornya sangat berbeda."),
      p("Tulisan ini berfokus pada jenis-jenis centrifuge dan pekerjaan yang cocok untuk masing-masing. Cara membaca RCF dan memilih rotor dibahas di artikel memilih sentrifus, sedangkan langkah pemakaiannya ada di panduan cara menggunakan centrifuge."),

      h("Prinsip kerja secara singkat"),
      p("Tanpa diputar, partikel dalam cairan juga akan mengendap karena gravitasi, tetapi prosesnya bisa memakan waktu berjam-jam atau tidak terjadi sama sekali untuk partikel yang sangat kecil. Gaya sentrifugal mempercepat pengendapan itu ratusan sampai ratusan ribu kali. Laju pengendapan dipengaruhi oleh ukuran partikel, selisih densitas antara partikel dan cairan, kekentalan cairan, serta besarnya gaya yang dinyatakan dalam RCF (× g)."),
      p("Ada dua cara pemisahan yang lazim. Pada sentrifugasi diferensial, sampel diputar sampai komponen tertentu membentuk pelet, lalu supernatannya dipisahkan. Pada sentrifugasi gradien densitas, sampel diletakkan di atas larutan yang densitasnya bertingkat, sehingga komponen terpisah menjadi pita-pita pada ketinggian berbeda."),

      h("Jenis centrifuge berdasarkan kecepatan dan ukuran"),
      table(
        "Jenis centrifuge dan pemakaian khasnya (kisaran umum, berbeda antar model)",
        ["Jenis", "Ciri dan pemakaian khas"],
        ["Mini centrifuge", "Alat kecil berkecepatan tetap untuk menurunkan tetesan dari dinding dan tutup tabung mikro atau strip PCR sebelum dibuka. Bukan untuk pemisahan yang menuntut gaya tinggi."],
        ["Microcentrifuge", "Untuk tabung 0,2 sampai 2 mL dengan gaya hingga belasan sampai sekitar dua puluh ribu × g. Dipakai untuk ekstraksi DNA dan RNA dengan kit spin column, presipitasi, dan pemisahan volume kecil."],
        ["Centrifuge klinis dan low speed", "Kecepatan rendah sampai menengah untuk tabung darah dan tabung konikal. Dipakai untuk memisahkan serum atau plasma, sedimen urin, dan pekerjaan rutin laboratorium klinik."],
        ["Centrifuge benchtop serbaguna", "Satu alat dengan beberapa pilihan rotor: fixed-angle, swing-out, dan microplate. Cocok untuk laboratorium yang pekerjaannya beragam."],
        ["High speed floor-standing", "Kapasitas besar hingga beberapa liter per siklus dengan RCF tinggi. Dipakai untuk memanen sel dari kultur skala besar dan isolasi fraksi sel."],
        ["Ultrasentrifus", "Gaya ratusan ribu × g dengan ruang rotor bervakum. Dipakai untuk virus, vesikel ekstraseluler, lipoprotein, ribosom, dan pemisahan gradien densitas."],
      ),

      h("Jenis centrifuge untuk keperluan khusus"),
      ul(
        "Refrigerated centrifuge. Dilengkapi pendingin untuk menahan suhu sampel, karena rotor yang berputar cepat menghasilkan panas. Penting untuk protein, enzim, asam nukleat, dan sel hidup.",
        "Microhematocrit centrifuge. Memutar tabung kapiler berisi darah untuk menentukan nilai hematokrit, yaitu proporsi volume sel darah merah.",
        "Cytocentrifuge. Mengendapkan sel dari cairan yang selnya sedikit, misalnya cairan serebrospinal atau cairan pleura, langsung ke kaca objek untuk diwarnai dan diamati.",
        "Microplate centrifuge. Memutar plate 96 atau 384 sumur, misalnya untuk menurunkan cairan pada plate PCR atau ELISA.",
        "Blood bag centrifuge. Dipakai di unit transfusi darah untuk memisahkan komponen darah di dalam kantong darah.",
        "Gel card centrifuge. Memutar kartu gel pada pemeriksaan golongan darah dan uji silang serasi.",
        "Centrifuge uji susu dan minyak. Dipakai pada pengujian kadar lemak susu atau kandungan air dan sedimen pada minyak, dengan tabung khusus sesuai metodenya.",
      ),

      h("Memilih jenis berdasarkan pekerjaan"),
      table(
        "Contoh pekerjaan dan jenis centrifuge yang umum dipakai",
        ["Pekerjaan", "Jenis yang umum dipakai"],
        ["Menurunkan tetesan pada tabung PCR", "Mini centrifuge atau microplate centrifuge."],
        ["Ekstraksi DNA atau RNA dengan kit spin column", "Microcentrifuge dengan gaya sesuai yang diminta protokol kit."],
        ["Pemisahan serum dan plasma rutin", "Centrifuge klinis dengan rotor swing-out."],
        ["Membuat pelet sel kultur", "Benchtop dengan rotor swing-out pada gaya rendah, biasanya ratusan × g agar sel tidak rusak."],
        ["Sampel protein atau enzim yang peka suhu", "Refrigerated centrifuge."],
        ["Pemeriksaan hematokrit", "Microhematocrit centrifuge."],
        ["Partikel sangat kecil seperti virus atau vesikel", "Ultrasentrifus."],
      ),
      note("Jenis alat menentukan batas, protokol menentukan pengaturan", "Jenis centrifuge menentukan gaya, kapasitas, dan suhu yang mungkin dicapai. Nilai RCF, waktu, dan suhu yang dipakai tetap mengikuti protokol metode atau petunjuk kit, bukan kemampuan maksimum alat."),

      h("Fitur keselamatan dan kenyamanan yang perlu diperhatikan"),
      ul(
        "Deteksi ketidakseimbangan yang menghentikan putaran bila beban tidak setara.",
        "Kunci tutup yang mencegah tutup dibuka selama rotor masih berputar.",
        "Pengenalan rotor otomatis agar kecepatan tidak melebihi batas rotor yang terpasang.",
        "Rotor atau bucket kedap aerosol untuk sampel infeksius.",
        "Pengaturan percepatan dan perlambatan bertingkat, penting untuk gradien densitas dan lapisan yang mudah teraduk kembali.",
        "Memori program untuk prosedur yang sering diulang.",
      ),
      p("Memahami jenis-jenis centrifuge membantu laboratorium menghindari dua kesalahan yang sama mahalnya: membeli alat yang tidak mampu menjalankan protokol, atau membeli alat berkemampuan jauh di atas kebutuhan. Bila Anda sedang menyusun spesifikasi, sampaikan jenis sampel, volume, dan RCF yang dibutuhkan protokol Anda kepada tim kami."),
    ],
  },

  /* ----------------------------------------------------------------------
     3. TIMBANGAN - anak timbang dan pemeriksaan harian
     ---------------------------------------------------------------------- */
  {
    id: "guide-anak-timbang",
    slug: "kelas-anak-timbang-dan-pemeriksaan-harian-timbangan",
    title: "Anak timbang untuk pemeriksaan analytical dan precision balance: kelas E2, F1, F2, M1, dan cara memakainya",
    seoTitle: "Kelas Anak Timbang E2, F1, F2, M1 dan Cara Memakainya",
    metaDescription:
      "Kelas anak timbang menurut OIML R 111, cara memilih kelas yang sesuai untuk analytical dan precision balance, serta langkah pemeriksaan harian yang benar.",
    category: "Panduan",
    topic: "Tips & Perawatan",
    date: "2026-11-16",
    excerpt:
      "Analytical balance dan precision balance hanya dapat dipercaya bila diperiksa dengan anak timbang yang tepat. Kenali kelas E2, F1, F2, dan M1, cara memilihnya, dan langkah pemeriksaan harian yang benar.",
    tags: ["Timbangan", "Analytical balance", "Kalibrasi", "Anak timbang"],
    image: "/images/products/product-243.png",
    imageAlt: "Analytical balance dengan pelindung angin kaca",
    imageFit: "contain",
    body: [
      p("Analytical balance dan precision balance menampilkan angka hingga miligram atau bahkan sepersepuluh miligram, tetapi angka itu baru bermakna bila timbangan diperiksa secara teratur dengan acuan massa yang diketahui nilainya. Acuan itu adalah anak timbang. Perbedaan antara analytical balance dan precision balance sudah dibahas di artikel tersendiri; tulisan ini membahas pasangannya yang sering terlupakan: anak timbang yang dipakai untuk memeriksanya."),

      h("Apa yang dimaksud kelas anak timbang"),
      p("Rekomendasi internasional OIML R 111 mengelompokkan anak timbang ke dalam beberapa kelas akurasi, dari yang paling teliti: E1, E2, F1, F2, M1, M2, dan M3, ditambah kelas antara M1-2 dan M2-3. Setiap kelas memiliki batas kesalahan maksimum yang diizinkan (maximum permissible error) untuk tiap nilai nominal. Kelas juga mengatur bahan, kehalusan permukaan, sifat magnetik, dan bentuk anak timbang, karena semua itu memengaruhi kestabilan massanya."),
      table(
        "Contoh batas kesalahan maksimum anak timbang menurut OIML R 111-1",
        ["Nominal", "Batas kesalahan maksimum (±)"],
        ["1 g", "E2: 0,030 mg. F1: 0,10 mg. F2: 0,30 mg. M1: 1,0 mg."],
        ["10 g", "E2: 0,060 mg. F1: 0,20 mg. F2: 0,60 mg. M1: 2,0 mg."],
        ["100 g", "E2: 0,16 mg. F1: 0,5 mg. F2: 1,6 mg. M1: 5 mg."],
        ["200 g", "E2: 0,3 mg. F1: 1,0 mg. F2: 3,0 mg. M1: 10 mg."],
        ["1 kg", "E2: 1,6 mg. F1: 5 mg. F2: 16 mg. M1: 50 mg."],
      ),
      note("Rujuk dokumen resmi", "Tabel di atas adalah cuplikan untuk memberi gambaran besarnya perbedaan antarkelas. Untuk keperluan audit atau penyusunan prosedur, gunakan teks OIML R 111 terbaru dan sertifikat kalibrasi anak timbang Anda."),

      h("Memilih kelas yang sesuai dengan timbangan"),
      p("Prinsipnya, kesalahan anak timbang harus jauh lebih kecil daripada penyimpangan timbangan yang ingin dideteksi. Acuan yang sering dipakai adalah kesalahan anak timbang tidak lebih dari sepertiga batas kesalahan yang diizinkan untuk timbangan pada beban tersebut. Bila anak timbangnya kurang teliti, penyimpangan timbangan bisa tertutupi oleh kesalahan acuannya sendiri."),
      table(
        "Kelas anak timbang yang lazim dipakai untuk pemeriksaan rutin",
        ["Jenis timbangan", "Kelas yang lazim"],
        ["Semi-micro dan analytical balance (0,01 sampai 0,1 mg)", "E2."],
        ["Precision balance berkemampuan baca 1 mg", "F1."],
        ["Precision balance berkemampuan baca 0,01 sampai 0,1 g", "F1 atau F2."],
        ["Timbangan platform dan timbangan kasar", "M1."],
      ),
      p("Tabel tersebut adalah kebiasaan umum, bukan ketentuan baku. Persyaratan metode, kebijakan mutu laboratorium, dan anjuran produsen timbangan tetap menjadi acuan utama."),

      h("Sertifikat dan ketertelusuran"),
      p("Anak timbang yang dipakai sebagai acuan perlu dikalibrasi oleh laboratorium kalibrasi massa yang kompeten, di Indonesia idealnya yang terakreditasi KAN untuk ruang lingkup tersebut. Sertifikatnya memuat nilai massa konvensional atau koreksinya beserta ketidakpastian pengukuran. Interval kalibrasi ulang ditetapkan dari intensitas pemakaian, kelas, dan riwayat kestabilannya; anak timbang yang sering dipakai atau pernah terjatuh perlu diperiksa lebih cepat."),
      note("Kalibrasi internal tidak menggantikan anak timbang eksternal", "Banyak timbangan memiliki fitur kalibrasi internal yang menyetel ulang sensitivitas memakai anak timbang di dalam alat. Fitur ini sangat membantu, tetapi pemeriksaan berkala dengan anak timbang eksternal yang tertelusur tetap diperlukan untuk membuktikan bahwa timbangan menimbang dengan benar."),

      h("Langkah pemeriksaan harian"),
      steps(
        ["Siapkan timbangan", "Pastikan timbangan sudah menyala selama waktu pemanasan yang dianjurkan pabrik, gelembung penunjuk kerataan berada di tengah, dan pintu pelindung angin tertutup."],
        ["Pegang dengan pinset atau sarung tangan", "Jangan memegang anak timbang dengan tangan telanjang. Minyak, kelembapan, dan panas dari jari mengubah massa dan memengaruhi pembacaan."],
        ["Samakan suhu", "Simpan anak timbang di ruangan yang sama dengan timbangan. Bila baru dipindahkan dari ruangan lain, tunggu sampai suhunya menyesuaikan."],
        ["Nolkan lalu timbang", "Tekan tare, letakkan anak timbang di tengah piringan, tunggu sampai tanda stabil muncul, kemudian catat hasilnya."],
        ["Bandingkan dengan batas penerimaan", "Bandingkan hasil dengan batas yang ditetapkan di SOP. Bila di luar batas, ulangi sekali, periksa lingkungan seperti angin dan getaran, lalu lakukan penyetelan sesuai prosedur."],
        ["Catat dan tindak lanjuti", "Catat hasil di buku log alat. Bila tetap di luar batas, beri label tidak boleh dipakai dan laporkan kepada penanggung jawab alat."],
      ),
      table(
        "Jenis pemeriksaan timbangan dengan anak timbang",
        ["Pemeriksaan", "Tujuan dan cara singkat"],
        ["Sensitivitas", "Menimbang satu anak timbang dekat beban kerja atau kapasitas untuk memastikan pembacaan masih benar. Umumnya dilakukan setiap hari pemakaian."],
        ["Keterulangan (repeatability)", "Menimbang beban yang sama sekitar sepuluh kali lalu menghitung simpangan bakunya. Dilakukan berkala, misalnya bulanan."],
        ["Eksentrisitas", "Meletakkan beban yang sama di tengah dan di sudut-sudut piringan untuk melihat pengaruh posisi. Dilakukan berkala atau setelah alat dipindahkan."],
      ),

      h("Merawat anak timbang"),
      ul(
        "Simpan di kotak aslinya dan kembalikan segera setelah dipakai.",
        "Jangan meletakkan anak timbang langsung di meja tanpa alas yang bersih.",
        "Bersihkan debu dengan kuas lembut atau kain bebas serat. Jangan memakai pelarut atau bahan abrasif kecuali dianjurkan dalam sertifikat atau petunjuk produsen.",
        "Jauhkan dari magnet dan peralatan yang menghasilkan medan magnet kuat.",
        "Anak timbang yang terjatuh, tergores, atau kotor berat perlu dikalibrasi ulang sebelum dipakai sebagai acuan.",
        "Bila memungkinkan, pisahkan anak timbang kerja harian dari anak timbang acuan yang hanya dipakai untuk memeriksa anak timbang kerja.",
      ),
      p("Dengan anak timbang yang tepat dan pemeriksaan yang tercatat, laboratorium dapat menunjukkan bahwa setiap hasil timbang memiliki dasar yang jelas. Tim kami dapat membantu memilih timbangan dan kelengkapan pemeriksaannya sesuai kebutuhan metode Anda."),
    ],
  },

  /* ----------------------------------------------------------------------
     4. pH METER - perawatan elektroda
     ---------------------------------------------------------------------- */
  {
    id: "guide-perawatan-elektroda-ph",
    slug: "merawat-dan-membersihkan-elektroda-ph-meter",
    title: "Panduan perawatan pH meter: membersihkan elektroda sesuai jenis kotoran, mengisi elektrolit, dan memperpanjang umur pakai",
    seoTitle: "Cara Merawat dan Membersihkan Elektroda pH Meter",
    metaDescription:
      "Cara merawat elektroda pH meter: membersihkan kotoran protein, lemak, endapan, dan sulfida, mengisi ulang elektrolit, serta menyimpan elektroda agar awet.",
    category: "Panduan",
    topic: "Tips & Perawatan",
    date: "2026-11-15",
    excerpt:
      "Bagian pH meter yang paling cepat aus adalah elektrodanya. Cara membersihkan elektroda sesuai jenis kotoran, mengisi ulang elektrolit, dan menyimpannya agar respons tetap cepat dan slope tetap baik.",
    tags: ["pH meter", "Elektroda", "Perawatan"],
    image: "/images/products/product-133.png",
    imageAlt: "pH meter benchtop dengan elektroda pada lengan penyangga",
    imageFit: "contain",
    body: [
      p("Meter pada pH meter jarang rusak. Yang menua adalah elektrodanya: membran kaca kehilangan kepekaan, sambungan referensi tersumbat, atau elektrolit di dalamnya tercemar. Perawatan yang baik tidak membuat elektroda abadi, tetapi dapat menjaga respons tetap cepat dan nilai slope tetap baik jauh lebih lama."),
      p("Langkah kalibrasi dan pengukuran dibahas di panduan cara menggunakan pH meter, sedangkan gejala dan penyebab masalah ada di panduan troubleshooting pH meter. Tulisan ini berfokus pada perawatan rutin elektroda."),

      h("Mengenal bagian elektroda"),
      ul(
        "Membran kaca (bulb). Bagian yang peka terhadap ion hidrogen. Permukaannya memiliki lapisan gel terhidrasi yang harus tetap lembap agar dapat bekerja.",
        "Sistem referensi. Umumnya kawat perak berlapis perak klorida di dalam larutan elektrolit kalium klorida, yang memberi potensial pembanding yang stabil.",
        "Diafragma atau junction. Jalur kecil, misalnya dari keramik, tempat elektrolit referensi bersentuhan dengan sampel. Bagian inilah yang paling sering tersumbat.",
        "Lubang pengisian. Hanya ada pada elektroda yang dapat diisi ulang. Elektroda gel atau elektroda tertutup tidak dapat diisi ulang.",
      ),

      h("Membersihkan sesuai jenis kotoran"),
      p("Bersihkan elektroda ketika responsnya melambat, slope menurun, atau permukaannya tampak kotor. Gunakan larutan pembersih yang dianjurkan pabrik. Sebagai gambaran, berikut pasangan kotoran dan pembersih yang banyak dipakai produsen elektroda."),
      table(
        "Acuan umum pembersih elektroda pH menurut jenis kotoran",
        ["Jenis kotoran", "Pembersih yang lazim dan catatannya"],
        ["Protein (susu, serum, media kultur)", "Larutan pepsin dalam asam klorida encer. Rendam sesuai waktu yang dianjurkan pabrik, umumnya puluhan menit sampai sekitar satu jam."],
        ["Lemak dan minyak", "Larutan deterjen lembut. Sebagian produsen mengizinkan bilasan singkat dengan etanol atau isopropanol; jangan merendam membran dalam pelarut terlalu lama."],
        ["Endapan anorganik dan kerak", "Asam klorida encer, misalnya sekitar 0,1 mol/L, selama beberapa menit."],
        ["Sulfida (diafragma menghitam)", "Larutan tiourea dalam asam klorida encer, untuk melarutkan endapan perak sulfida pada diafragma."],
        ["Kotoran ringan", "Bilas dengan aquades lalu tepuk lembut dengan tisu."],
      ),
      p("Setelah dibersihkan, bilas elektroda dengan aquades, lalu rendam dalam larutan penyimpanan setidaknya sekitar satu jam, lebih baik beberapa jam, sebelum dikalibrasi ulang. Tahap ini memulihkan lapisan gel pada membran kaca."),
      warn("Hindari kerusakan permanen", "Jangan menyikat atau menggosok membran kaca, jangan merendam elektroda dalam aquades, dan jangan memakai larutan yang tidak disebutkan pabrik. Larutan pembersih asam perlu ditangani dengan sarung tangan dan pelindung mata."),

      h("Merawat elektroda yang dapat diisi ulang"),
      ul(
        "Periksa ketinggian elektrolit sebelum dipakai. Permukaan elektrolit sebaiknya selalu lebih tinggi daripada permukaan sampel agar elektrolit mengalir keluar melalui diafragma, bukan sebaliknya.",
        "Buka tutup lubang pengisian saat mengukur supaya aliran elektrolit lancar, lalu tutup kembali saat elektroda disimpan.",
        "Isi hanya dengan elektrolit yang ditentukan pabrik. Banyak elektroda memakai kalium klorida 3 mol/L, tetapi ada yang memerlukan larutan berbeda.",
        "Ganti seluruh elektrolit bila tampak keruh, berubah warna, atau terbentuk banyak kristal di dalam elektroda.",
        "Pastikan tidak ada gelembung udara di dalam elektroda. Ketuk perlahan atau goyangkan seperti termometer untuk memindahkannya.",
      ),

      h("Menyimpan elektroda"),
      table(
        "Cara menyimpan elektroda pH",
        ["Situasi", "Cara menyimpan"],
        ["Di antara pengukuran", "Celupkan dalam gelas berisi larutan penyimpanan, bukan aquades."],
        ["Akhir hari kerja", "Pasang tutup pelindung yang berisi larutan penyimpanan sesuai anjuran pabrik."],
        ["Penyimpanan lama", "Isi tutup pelindung dengan larutan penyimpanan, tutup lubang pengisian, dan simpan tegak di tempat yang tidak terlalu panas."],
        ["Elektroda telanjur kering", "Rendam dalam larutan penyimpanan beberapa jam sampai semalam, lalu periksa slope saat kalibrasi. Bila tidak pulih, elektroda kemungkinan perlu diganti."],
      ),

      h("Memperpanjang umur elektroda"),
      ul(
        "Pilih elektroda yang sesuai jenis sampel. Sampel berprotein, berminyak, atau bersuspensi lebih cocok dengan diafragma yang tahan tersumbat.",
        "Suhu tinggi dan pH ekstrem mempercepat penuaan membran kaca. Batasi lama pengukuran pada kondisi seperti itu.",
        "Hindari sampel yang mengandung asam fluorida karena merusak kaca.",
        "Catat nilai slope dan offset setiap kali kalibrasi. Penurunan yang perlahan menunjukkan elektroda menua, sehingga penggantian dapat direncanakan sebelum mengganggu pekerjaan.",
        "Sediakan elektroda cadangan untuk pekerjaan yang tidak boleh terhenti.",
      ),
      tip("Jadwal sederhana", "Bilas setiap selesai mengukur, periksa elektrolit setiap hari pemakaian, dan bersihkan sesuai jenis sampel setidaknya sebulan sekali atau lebih sering untuk sampel yang kotor. Jadwal ini mencegah sebagian besar masalah pembacaan lambat dan tidak stabil."),
    ],
  },

  /* ----------------------------------------------------------------------
     5. CHEMISTRY ANALYZER
     ---------------------------------------------------------------------- */
  {
    id: "guide-chemistry-analyzer",
    slug: "mengenal-chemistry-analyzer-dan-prinsip-kerjanya",
    title: "Mengenal chemistry analyzer dan prinsip kerjanya: jenis alat, metode fotometri, dan alur pemeriksaan di laboratorium klinik",
    seoTitle: "Chemistry Analyzer: Jenis dan Prinsip Kerjanya",
    metaDescription:
      "Mengenal chemistry analyzer: jenis semi-otomatis dan otomatis, prinsip fotometri end point dan kinetik, modul ISE, alur pemeriksaan, dan kontrol mutu.",
    category: "Panduan",
    topic: "Fungsi & Prinsip Kerja",
    date: "2026-11-14",
    excerpt:
      "Chemistry analyzer mengukur glukosa, kolesterol, fungsi hati, fungsi ginjal, dan banyak parameter lain dari serum atau plasma. Kenali jenisnya, prinsip fotometri yang dipakai, dan alur pemeriksaan dari sampel sampai hasil.",
    tags: ["Chemistry analyzer", "Laboratorium klinik", "Fungsi alat"],
    image: "/images/products/product-957.jpg",
    imageAlt: "Chemistry analyzer otomatis untuk laboratorium klinik",
    imageFit: "contain",
    body: [
      p("Chemistry analyzer, sering juga disebut biochemistry analyzer atau clinical chemistry analyzer, adalah alat yang mengukur kadar zat kimia di dalam serum, plasma, atau urin. Parameter yang umum diperiksa antara lain glukosa, kolesterol total, HDL, LDL, trigliserida, ureum, kreatinin, asam urat, AST dan ALT, albumin, serta bilirubin. Di banyak laboratorium klinik, alat inilah yang mengerjakan jumlah pemeriksaan terbanyak setiap harinya."),

      h("Prinsip kerja: fotometri"),
      p("Sebagian besar pemeriksaan pada chemistry analyzer memakai prinsip fotometri. Sampel dicampur dengan reagen tertentu sehingga terjadi reaksi yang menghasilkan warna atau perubahan serapan cahaya. Alat kemudian menyinari campuran itu pada panjang gelombang tertentu dan mengukur absorbansinya. Menurut hukum Lambert-Beer, dalam rentang liniernya absorbansi sebanding dengan konsentrasi zat yang diukur. Konsentrasi sampel dihitung dengan membandingkannya terhadap kalibrator yang nilainya diketahui."),
      table(
        "Metode pengukuran yang umum pada chemistry analyzer",
        ["Metode", "Cara kerja dan contoh parameter"],
        ["End point", "Reaksi dibiarkan berjalan sampai selesai, lalu absorbansi diukur. Contohnya glukosa, kolesterol, dan albumin."],
        ["Fixed time atau two-point", "Absorbansi diukur pada dua titik waktu yang ditentukan, dan selisihnya dipakai untuk perhitungan. Contohnya kreatinin metode Jaffe kinetik."],
        ["Kinetik (rate)", "Perubahan absorbansi per menit diukur pada beberapa titik selama reaksi berlangsung. Dipakai untuk aktivitas enzim seperti ALT, AST, ALP, dan CK."],
        ["Turbidimetri", "Mengukur kekeruhan akibat terbentuknya kompleks antigen dan antibodi. Contohnya CRP dan ASO."],
        ["Ion selective electrode (ISE)", "Bukan fotometri: elektroda selektif ion mengukur natrium, kalium, dan klorida. Tersedia sebagai modul tambahan pada sebagian analyzer."],
      ),

      h("Jenis chemistry analyzer"),
      table(
        "Jenis chemistry analyzer dan pemakaiannya",
        ["Jenis", "Ciri dan pemakaian"],
        ["Semi-otomatis", "Pemipetan sampel dan reagen serta inkubasi dilakukan operator. Alat mengisap campuran ke sel ukur, membaca absorbansi, dan menghitung hasil. Cocok untuk klinik dan laboratorium dengan jumlah sampel sedikit. Ketelitian banyak bergantung pada keterampilan operator."],
        ["Otomatis (random access)", "Pemipetan, pencampuran, inkubasi, pembacaan, dan perhitungan dikerjakan alat. Dilengkapi wadah reagen berpendingin, rak sampel, dan pencuci kuvet. Kapasitasnya dinyatakan dalam tes per jam, dari ratusan sampai ribuan. Dipakai di laboratorium rumah sakit dan laboratorium klinik swasta."],
        ["Sistem terintegrasi", "Menggabungkan modul kimia klinik dengan modul imunoasai dalam satu sistem. Dipakai laboratorium dengan volume pemeriksaan sangat besar."],
        ["Kimia kering", "Memakai strip atau slide berisi reagen kering dan volume sampel kecil. Cocok untuk pemeriksaan di dekat pasien atau fasilitas dengan pemeriksaan tidak rutin."],
      ),

      h("Alur pemeriksaan di laboratorium"),
      steps(
        ["Pra-analitik", "Persiapan pasien, pengambilan darah, dan pemisahan serum atau plasma dengan centrifuge. Sampel hemolisis, lipemik, atau ikterik dapat mengganggu pembacaan fotometri dan perlu dicatat."],
        ["Persiapan alat", "Memeriksa ketersediaan air murni, larutan pencuci, dan reagen, lalu menjalankan pemeriksaan harian sesuai petunjuk pabrik, misalnya blanko air atau pemeriksaan kuvet."],
        ["Kalibrasi", "Menjalankan kalibrator untuk setiap parameter sesuai jadwal atau saat lot reagen berganti."],
        ["Kontrol mutu", "Menjalankan bahan kontrol, umumnya dua level, sebelum sampel pasien. Hasil dievaluasi dengan aturan kontrol mutu yang ditetapkan laboratorium, misalnya aturan Westgard."],
        ["Analisis sampel", "Sampel dimuat dan diperiksa. Hasil yang melewati batas linier diencerkan dan diperiksa ulang sesuai prosedur."],
        ["Validasi dan pelaporan", "Hasil diperiksa terhadap tanda peringatan alat dan kewajaran klinisnya sebelum dilaporkan, termasuk lewat sistem informasi laboratorium bila terhubung."],
      ),

      h("Hal yang perlu dipertimbangkan sebelum memilih"),
      ul(
        "Jumlah sampel dan jenis tes per hari, serta proyeksinya beberapa tahun ke depan.",
        "Sistem reagen terbuka atau tertutup. Sistem terbuka memberi pilihan reagen lebih luas, sedangkan sistem tertutup memakai reagen khusus dari produsen alat. Keduanya memengaruhi biaya per tes.",
        "Kebutuhan air murni. Analyzer otomatis umumnya memerlukan pasokan air dengan kemurnian tertentu, sehingga sistem pemurnian air perlu direncanakan bersama alatnya.",
        "Volume sampel minimum, penting untuk pasien anak dan sampel yang sulit diperoleh.",
        "Kemampuan terhubung dengan sistem informasi laboratorium.",
        "Ketersediaan reagen, kalibrator, kontrol, suku cadang, pelatihan operator, dan layanan purna jual di lokasi Anda.",
      ),
      note("Perizinan", "Chemistry analyzer dan reagennya termasuk alat kesehatan diagnostik in vitro. Pastikan produk yang dibeli memiliki izin edar alat kesehatan yang berlaku di Indonesia."),
      p("Pilihan chemistry analyzer semi-otomatis hingga otomatis tersedia di subkategori Instrumen Laboratorium Klinik (kategori Alat Laboratorium) pada katalog Artha Labs. Sampaikan jumlah sampel harian dan menu pemeriksaan Anda agar tim kami dapat membantu mencocokkan jenis alatnya."),
    ],
  },

  /* ----------------------------------------------------------------------
     6. PROGRAM PERAWATAN & KALIBRASI
     ---------------------------------------------------------------------- */
  {
    id: "guide-program-perawatan-kalibrasi",
    slug: "panduan-perawatan-dan-kalibrasi-alat-laboratorium",
    title: "Panduan perawatan dan kalibrasi alat laboratorium: menyusun program dari inventaris sampai rekaman",
    seoTitle: "Panduan Perawatan dan Kalibrasi Alat Laboratorium",
    metaDescription:
      "Cara menyusun program perawatan dan kalibrasi alat laboratorium: inventaris, kartu riwayat alat, jadwal preventif, label status, hingga anggaran.",
    category: "Panduan",
    topic: "Tips & Perawatan",
    date: "2026-11-13",
    excerpt:
      "Perawatan alat yang bergantung pada ingatan satu orang akan berhenti saat orang itu pindah tugas. Enam langkah menyusun program perawatan dan kalibrasi yang tertulis, terjadwal, dan mudah diaudit.",
    tags: ["Perawatan", "Kalibrasi", "Manajemen alat"],
    image: "/images/gambar-alat.png",
    imageAlt: "Deretan instrumen laboratorium yang memerlukan perawatan dan kalibrasi berkala",
    body: [
      p("Banyak laboratorium memiliki alat yang baik, tetapi perawatannya bergantung pada kebiasaan dan ingatan satu atau dua orang. Ketika orang itu cuti atau pindah tugas, jadwal kalibrasi terlewat, catatan perbaikan hilang, dan alat yang bermasalah tetap dipakai. Program perawatan yang tertulis memastikan pekerjaan tersebut tetap berjalan siapa pun yang bertugas."),
      p("Perbedaan istilah kalibrasi, verifikasi, dan pemeriksaan antara sudah dibahas di artikel kapan alat laboratorium perlu dikalibrasi. Tulisan ini berfokus pada cara menyusun programnya dalam enam langkah."),

      h("Langkah 1: Inventaris dan klasifikasi alat"),
      p("Mulailah dengan daftar seluruh alat beserta nomor identitasnya. Setelah itu, kelompokkan alat menurut seberapa besar pengaruhnya terhadap hasil. Pengelompokan ini menentukan seberapa ketat perawatan dan kalibrasinya, sehingga sumber daya tercurah ke alat yang paling penting."),
      table(
        "Contoh klasifikasi alat menurut pengaruhnya terhadap hasil",
        ["Kelompok", "Contoh alat dan perlakuannya"],
        ["Kritis", "Alat yang hasilnya langsung menjadi data: timbangan, mikropipet, termometer acuan, spektrofotometer, analyzer. Perlu kalibrasi eksternal, pemeriksaan antara, dan perawatan preventif terjadwal."],
        ["Pendukung", "Alat yang kondisinya memengaruhi hasil: inkubator, water bath, oven, centrifuge, autoklaf. Perlu verifikasi parameter seperti suhu, waktu, atau kecepatan, serta perawatan preventif."],
        ["Umum", "Alat bantu yang tidak menentukan hasil secara langsung: magnetic stirrer, vortex, hot plate tanpa kendali suhu kritis. Cukup pemeriksaan fungsi dan kebersihan."],
      ),

      h("Langkah 2: Kartu riwayat alat"),
      p("Setiap alat sebaiknya memiliki kartu riwayat, baik di kertas maupun di lembar kerja elektronik. Kartu ini menjadi tempat pertama yang dibuka ketika alat bermasalah atau ketika auditor bertanya."),
      ul(
        "Nomor identitas, nama alat, merek, model, dan nomor seri.",
        "Lokasi dan nama penanggung jawab alat.",
        "Tanggal penerimaan, kondisi saat diterima, dan tanggal mulai dipakai.",
        "Lokasi penyimpanan manual, sertifikat pabrik, dan sertifikat kalibrasi.",
        "Jadwal kalibrasi dan perawatan preventif berikutnya.",
        "Riwayat perbaikan, penggantian suku cadang, dan kejadian penting seperti alat terjatuh atau terkena tumpahan.",
      ),

      h("Langkah 3: Jadwal perawatan preventif"),
      p("Perawatan preventif dilakukan sebelum alat rusak, bukan sesudahnya. Bagi pekerjaannya menurut frekuensi dan pelaksananya, karena sebagian besar perawatan harian dapat dilakukan pengguna sendiri."),
      table(
        "Contoh pembagian perawatan preventif (indikatif, sesuaikan dengan manual alat)",
        ["Frekuensi", "Contoh pekerjaan"],
        ["Harian, oleh pengguna", "Membersihkan permukaan alat, mencatat suhu lemari pendingin dan inkubator, pemeriksaan antara dengan anak timbang atau buffer, serta memeriksa tampilan dan tanda peringatan."],
        ["Mingguan", "Pembersihan lebih menyeluruh, memeriksa dan mengganti air water bath, membersihkan saringan pembuangan autoklaf, dan uji kebocoran mikropipet."],
        ["Bulanan", "Memeriksa gasket, selang, kabel, dan konektor; membersihkan ruang centrifuge dan rotor; membersihkan filter udara atau ventilasi alat."],
        ["Tahunan", "Kalibrasi eksternal, servis oleh teknisi, serta penggantian komponen yang aus seperti o-ring, seal, dan lampu."],
      ),
      note("Mulai dari manual", "Manual alat biasanya sudah memuat daftar perawatan dan intervalnya. Salin daftar itu ke jadwal laboratorium, lalu tambahkan persyaratan dari metode atau standar mutu yang Anda terapkan."),

      h("Langkah 4: Label status dan penanganan alat bermasalah"),
      p("Pengguna harus dapat mengetahui status alat dalam sekali lihat. Tempelkan label kalibrasi yang memuat tanggal kalibrasi, tanggal berlaku, dan pelaksananya. Siapkan juga label yang jelas untuk alat yang rusak atau sedang diperbaiki."),
      steps(
        ["Hentikan pemakaian", "Begitu alat dicurigai bermasalah, hentikan pemakaiannya dan pasang label tidak boleh dipakai."],
        ["Laporkan", "Catat gejala, waktu, dan pekerjaan terakhir di kartu riwayat, lalu laporkan kepada penanggung jawab alat."],
        ["Kaji dampaknya", "Periksa apakah hasil sejak pemeriksaan terakhir yang baik mungkin terpengaruh, dan tentukan tindak lanjutnya."],
        ["Perbaiki dan periksa ulang", "Setelah diperbaiki, lakukan verifikasi atau kalibrasi sebelum alat dipakai kembali, lalu catat hasilnya."],
      ),

      h("Langkah 5: Suku cadang, bahan habis pakai, dan anggaran"),
      p("Sebagian gangguan terjadi bukan karena alat rusak berat, tetapi karena suku cadang kecil tidak tersedia saat dibutuhkan. Rencanakan stok untuk komponen yang memang habis dipakai, misalnya o-ring dan seal mikropipet, elektroda pH, lampu spektrofotometer yang memiliki batas jam pakai, gasket pintu autoklaf, dan sekring. Masukkan juga biaya kalibrasi dan servis tahunan ke anggaran sejak alat dibeli, bukan setelah jadwalnya terlewat."),

      h("Langkah 6: Tinjau dan perbaiki programnya"),
      p("Tinjau program setidaknya setahun sekali. Alat mana yang paling sering bermasalah? Apakah interval kalibrasinya terlalu rapat atau justru terlalu longgar? Data pemeriksaan antara dan riwayat kalibrasi dapat dipakai untuk menyesuaikan interval: alat yang hasilnya selalu stabil mungkin dapat diperpanjang intervalnya, sedangkan alat yang sering menyimpang perlu diperpendek."),
      tip("Mulai dari yang sederhana", "Program yang baik tidak harus memakai perangkat lunak khusus. Lembar kerja berisi daftar alat, tanggal kalibrasi terakhir, tanggal berikutnya, dan penanggung jawabnya sudah cukup untuk memulai, asalkan diperbarui secara konsisten."),
    ],
  },

  /* ----------------------------------------------------------------------
     7. AUTOKLAF - jenis dan fungsinya
     ---------------------------------------------------------------------- */
  {
    id: "guide-jenis-autoklaf",
    slug: "jenis-autoklaf-dan-fungsinya",
    title: "Mengenal berbagai jenis autoklaf dan fungsinya: vertikal, horizontal, benchtop, serta kelas N, S, dan B",
    seoTitle: "Jenis-Jenis Autoklaf dan Fungsinya",
    metaDescription:
      "Kenali jenis autoklaf: vertikal, horizontal, benchtop, dan portable, perbedaan kelas N, S, dan B, serta metode pembuangan udara gravitasi dan vakum.",
    category: "Panduan",
    topic: "Fungsi & Prinsip Kerja",
    date: "2026-11-12",
    excerpt:
      "Semua autoklaf memakai uap bertekanan, tetapi cara membuang udaranya, kelas siklusnya, dan bentuk ruangnya berbeda. Kenali jenis autoklaf agar alat yang dipilih sesuai dengan muatan yang akan disterilkan.",
    tags: ["Autoklaf", "Sterilisasi", "Fungsi alat"],
    image: "/images/products/product-282.png",
    imageAlt: "Autoklaf vertikal untuk sterilisasi di laboratorium",
    imageFit: "contain",
    body: [
      p("Autoklaf adalah sterilisator uap bertekanan. Semua autoklaf bekerja dengan prinsip yang sama, yaitu memaparkan muatan pada uap jenuh bersuhu tinggi selama waktu tertentu. Namun cara alat mengeluarkan udara dari ruang sterilisasi, bentuk dan kapasitas ruangnya, serta jenis muatan yang sanggup ditanganinya berbeda-beda. Perbedaan inilah yang menentukan apakah sebuah autoklaf cocok untuk pekerjaan Anda."),
      p("Langkah memakai autoklaf dan perawatan rutinnya sudah dibahas di panduan tersendiri. Tulisan ini membahas jenis-jenis autoklaf dan fungsinya."),

      h("Prinsip dasar sterilisasi uap"),
      p("Uap jenuh memindahkan panas jauh lebih efektif daripada udara panas, sehingga mampu mematikan mikroorganisme, termasuk spora bakteri, dalam waktu relatif singkat. Kombinasi suhu dan waktu yang banyak dipakai adalah sekitar 121 °C dengan waktu tahan belasan sampai puluhan menit, atau sekitar 134 °C dengan waktu tahan beberapa menit. Waktu sebenarnya bergantung pada jenis dan ukuran muatan serta siklus yang telah divalidasi."),
      p("Syarat terpenting adalah uap harus menyentuh seluruh permukaan muatan. Udara yang tertinggal di dalam ruang, kemasan, atau rongga alat menghalangi uap. Karena itu, cara autoklaf membuang udara menjadi pembeda utama antarjenis."),

      h("Cara membuang udara: gravitasi atau vakum"),
      table(
        "Perbandingan metode pembuangan udara",
        ["Metode", "Cara kerja dan muatan yang cocok"],
        ["Gravitasi (gravity displacement)", "Uap yang lebih ringan masuk dan mendorong udara yang lebih berat keluar melalui saluran pembuangan di bagian bawah. Cocok untuk cairan, media kultur, alat gelas terbuka, dan limbah. Kurang efektif untuk muatan berpori, terbungkus, atau berongga."],
        ["Vakum awal atau vakum fraksinasi (pre-vacuum)", "Pompa vakum menarik udara keluar, biasanya dalam beberapa pulsa, sebelum fase sterilisasi. Cocok untuk muatan berpori seperti kain dan kemasan, instrumen berongga, serta muatan terbungkus. Pengeringan di akhir siklus juga lebih baik."],
      ),

      h("Kelas N, S, dan B pada autoklaf kecil"),
      p("Standar Eropa EN 13060 mengelompokkan siklus sterilisator uap berukuran kecil, seperti autoklaf benchtop di klinik gigi dan laboratorium kecil, ke dalam tiga kelas. Kelas ini sering tercantum pada brosur autoklaf benchtop."),
      table(
        "Kelas siklus menurut EN 13060",
        ["Kelas", "Muatan yang dapat disterilkan"],
        ["Kelas N", "Produk padat tanpa kemasan. Tidak ditujukan untuk instrumen berongga, bahan berpori, atau muatan terbungkus."],
        ["Kelas S", "Muatan tertentu yang ditetapkan produsen, misalnya jenis tertentu dari instrumen berongga atau muatan terbungkus. Kemampuannya berada di antara kelas N dan kelas B."],
        ["Kelas B", "Memakai vakum fraksinasi sehingga dapat menangani muatan terbungkus maupun tidak, padat, berongga, dan berpori sesuai yang diuji. Banyak dipakai di klinik gigi dan fasilitas kesehatan."],
      ),
      note("Kelas melekat pada siklus", "Satu autoklaf dapat memiliki beberapa siklus dengan kelas berbeda. Periksa siklus mana yang benar-benar diuji untuk muatan Anda, bukan hanya label kelas pada brosur."),

      h("Jenis autoklaf berdasarkan bentuk dan kapasitas"),
      table(
        "Jenis autoklaf menurut bentuk dan pemakaiannya",
        ["Jenis", "Ciri dan pemakaian"],
        ["Vertikal (dimuat dari atas)", "Kapasitas puluhan sampai sekitar seratus lebih liter, muatan dimasukkan dalam keranjang dari atas. Banyak dipakai laboratorium mikrobiologi untuk media, alat gelas, dan limbah. Relatif ekonomis dan sederhana."],
        ["Horizontal (dimuat dari depan)", "Kapasitas lebih besar dengan rak atau troli, sering berjaket uap dan dilengkapi vakum pulsa. Dipakai di CSSD rumah sakit, industri farmasi, dan laboratorium besar. Tersedia model dua pintu untuk memisahkan area kotor dan area bersih."],
        ["Benchtop", "Ukuran kecil yang diletakkan di meja. Tersedia dalam kelas N, S, dan B. Banyak dipakai di klinik gigi, klinik, dan laboratorium kecil."],
        ["Portable", "Unit kecil yang dipanaskan dengan listrik atau kompor, umumnya dengan pengaturan manual. Cocok untuk praktikum dan kebutuhan lapangan dengan volume kecil."],
        ["Autoklaf khusus", "Antara lain autoklaf biosafety dengan penyaring udara buang untuk limbah infeksius, cassette autoclave untuk sterilisasi cepat instrumen gigi, dan autoklaf yang dilengkapi penghancur limbah medis."],
      ),

      h("Memilih jenis yang sesuai"),
      ul(
        "Mulai dari muatan. Cairan dan media cukup dengan pembuangan udara gravitasi, sedangkan instrumen terbungkus, berongga, atau bahan berpori memerlukan siklus vakum atau kelas B.",
        "Hitung volume muatan per hari dan per siklus, lalu tambahkan cadangan agar muatan tidak dipadatkan.",
        "Periksa kebutuhan ruang dan utilitas: daya listrik, pasokan air dengan kualitas yang dianjurkan, pembuangan uap dan air, serta pasokan uap untuk autoklaf horizontal besar.",
        "Tentukan kebutuhan dokumentasi, misalnya printer atau perekam data siklus untuk keperluan audit.",
        "Untuk limbah infeksius, pertimbangkan autoklaf dengan fitur biosafety.",
      ),
      warn("Siklus cairan", "Cairan memerlukan siklus khusus dengan pendinginan bertahap. Bila tekanan diturunkan terlalu cepat, cairan panas dapat mendidih mendadak dan tumpah atau memecahkan wadah. Jangan mensterilkan cairan di dalam wadah yang tertutup rapat."),
      p("Pilihan autoklaf vertikal, horizontal, benchtop kelas N dan kelas B, hingga autoklaf portable tersedia di subkategori Sterilisasi pada katalog Artha Labs. Sampaikan jenis muatan dan volume harian Anda agar kami dapat membantu memilih kapasitas dan kelas yang sesuai."),
    ],
  },

  /* ----------------------------------------------------------------------
     8. GRADE REAGEN
     ---------------------------------------------------------------------- */
  {
    id: "guide-grade-reagen",
    slug: "tips-memilih-reagen-laboratorium-berdasarkan-grade",
    title: "Tips memilih reagen laboratorium berdasarkan grade dan aplikasinya: teknis, pro analisis, farmakope, HPLC, dan LC-MS",
    seoTitle: "Tips Memilih Grade Reagen Laboratorium",
    metaDescription:
      "Perbedaan grade reagen laboratorium: teknis, pro analisis, farmakope, HPLC, LC-MS, dan trace metal, serta cara memilih grade sesuai aplikasi dan anggaran.",
    category: "Panduan",
    topic: "Laboratorium Dasar",
    date: "2026-11-11",
    excerpt:
      "Bahan kimia yang sama dijual dalam beberapa grade dengan harga yang jauh berbeda. Kenali arti setiap grade, cara membaca label dan CoA, serta grade yang tepat untuk titrasi, HPLC, LC-MS, AAS, dan biologi molekuler.",
    tags: ["Reagen", "Grade reagen", "Bahan kimia", "HPLC"],
    image: "/images/products/product-11.png",
    imageAlt: "Botol pelarut asetonitril grade kromatografi",
    imageFit: "contain",
    body: [
      p("Metanol, asam klorida, atau natrium klorida dapat dijumpai di katalog dalam beberapa grade sekaligus, dengan harga yang bisa berbeda berkali lipat. Grade menunjukkan tingkat kemurnian, pengotor apa saja yang dibatasi dan diuji, serta dokumen yang menyertainya. Memakai grade yang terlalu rendah membuat hasil analisis menyimpang, sedangkan memakai grade tertinggi untuk semua pekerjaan membuat anggaran cepat habis."),

      h("Apa yang dimaksud grade"),
      p("Setiap grade memiliki spesifikasi: kadar zat utama (assay), batas pengotor tertentu seperti logam berat, klorida, sulfat, atau residu penguapan, serta sifat khusus yang relevan dengan pemakaiannya, misalnya serapan UV atau kadar air. Certificate of Analysis (CoA) untuk setiap nomor batch menunjukkan hasil uji batch tersebut terhadap spesifikasi itu."),
      table(
        "Grade reagen yang umum dijumpai",
        ["Grade", "Ciri dan pemakaian"],
        ["Teknis", "Kemurnian bervariasi dan spesifikasinya longgar. Untuk keperluan umum yang tidak bersifat analitik, misalnya pembersihan."],
        ["Laboratorium atau murni", "Kemurnian cukup baik untuk preparasi umum dan praktikum kualitatif, tetapi batas pengotornya tidak selengkap grade analitik."],
        ["Pro analisis (p.a.)", "Kemurnian tinggi dengan batas pengotor yang terdokumentasi. Untuk analisis kuantitatif, titrasi, dan pembuatan larutan standar kerja. Sering juga memenuhi spesifikasi ACS, Reag. Ph Eur, atau ISO."],
        ["Farmakope", "Memenuhi monografi farmakope seperti USP, Ph. Eur., BP, atau Farmakope Indonesia. Dipakai di industri farmasi ketika bahan harus sesuai monografi."],
        ["HPLC dan gradient grade", "Pelarut dengan batas serapan UV rendah, residu penguapan rendah, dan disaring. Gradient grade diuji khusus agar tidak memunculkan puncak pengganggu pada elusi gradien."],
        ["LC-MS grade", "Kadar ion logam dan kontaminan organik sangat rendah untuk mengurangi sinyal latar dan pembentukan adduct pada spektrometer massa."],
        ["Trace metal atau ultra murni", "Asam dan pelarut dengan kadar logam sangat rendah, untuk destruksi dan pengenceran sampel pada analisis AAS dan ICP."],
        ["Biologi molekuler", "Diuji bebas DNase, RNase, dan protease, sebagian juga diuji kadar endotoksinnya. Untuk PCR, kerja RNA, dan kultur sel."],
      ),

      h("Memilih grade berdasarkan aplikasi"),
      table(
        "Contoh aplikasi dan grade minimum yang lazim",
        ["Aplikasi", "Grade yang lazim"],
        ["Membersihkan alat gelas", "Teknis."],
        ["Praktikum kualitatif", "Laboratorium atau murni."],
        ["Titrasi dan analisis kuantitatif", "Pro analisis."],
        ["Larutan standar primer", "Pro analisis atau bahan standar primer bersertifikat."],
        ["HPLC dengan detektor UV", "HPLC atau gradient grade, termasuk air untuk fase gerak."],
        ["LC-MS", "LC-MS grade untuk pelarut, air, dan aditif seperti asam format."],
        ["AAS dan ICP", "Trace metal grade untuk asam destruksi dan pengencer."],
        ["PCR dan kerja RNA", "Grade biologi molekuler."],
        ["Pengujian bahan obat sesuai monografi", "Grade farmakope sesuai yang diminta monografi."],
      ),
      tip("Tetapkan grade minimum di SOP", "Tuliskan grade minimum untuk setiap reagen pada SOP metode dan dokumen pengadaan. Dengan begitu, penggantian merek atau pemasok tidak diam-diam menurunkan mutu bahan."),

      h("Membaca label dan CoA"),
      ul(
        "Nomor katalog dan nama grade. Nama zat yang sama dengan nomor katalog berbeda sering berarti grade yang berbeda.",
        "Kadar zat utama, misalnya minimal 99,9 persen, beserta metode penentuannya.",
        "Daftar batas pengotor yang relevan dengan metode Anda, misalnya logam tertentu untuk analisis logam.",
        "Nomor batch serta tanggal kedaluwarsa atau tanggal uji ulang.",
        "CoA batch spesifik, bukan hanya lembar spesifikasi umum, terutama untuk laboratorium yang terakreditasi.",
        "Safety Data Sheet (SDS) untuk penanganan, penyimpanan, dan tindakan darurat.",
      ),

      h("Kesalahan yang sering terjadi"),
      ul(
        "Memakai pelarut pro analisis untuk LC-MS sehingga sinyal latar tinggi dan kepekaan turun.",
        "Memakai air deionisasi biasa untuk fase gerak HPLC atau pengenceran analisis renik. Kualitas air sama pentingnya dengan kualitas reagen.",
        "Memindahkan pelarut grade tinggi ke botol yang tidak bersih atau bekas pakai sehingga kemurniannya hilang.",
        "Mencampur sisa stok lama dengan botol baru, sehingga nomor batch tidak lagi dapat ditelusuri.",
        "Membeli grade tertinggi untuk semua keperluan tanpa mempertimbangkan kebutuhan metode.",
      ),
      p("Katalog reagen Artha Labs mencakup asam, basa, garam anorganik, pelarut analitik, hingga pelarut HPLC gradient grade dan LC-MS grade. Bila Anda ragu grade mana yang diperlukan metode Anda, sampaikan nama metode atau alat yang dipakai melalui halaman kontak."),
    ],
  },
];
