// Indonesian body sections for the trust + guide pages
// (trustPages.ts). Hand-translated, same facts and structure as the
// English source: owner Zainab Fatima, analytics/fonts/currency/
// local-storage disclosures unchanged. Lazy-loaded by TrustPage; the
// prerender imports it statically and asserts completeness.
import {
  TRUST_CONTACT_EMAIL,
  TRUST_INSTAGRAM,
  type TrustPageSlug,
  type TrustSection,
} from './trustPages';

export const TRUST_SECTIONS_ID: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'Versi singkatnya',
      body: [
        'ToolKoraHub dibuat dan dijalankan oleh Zainab Fatima. Alat di situs ini berjalan di browser Anda sendiri: saat Anda menggabungkan PDF, mengompres foto, atau menghitung kata, pekerjaan itu terjadi di perangkat Anda dan berkas atau teks yang Anda masukkan tidak diunggah ke server kami.',
        'Itu tidak berarti browser Anda tidak membuat permintaan jaringan sama sekali. Memuat situs web apa pun, termasuk situs ini, menghubungi server. Bagian-bagian di bawah ini menyebutkan setiap pihak ketiga yang terlibat agar Anda dapat menilai sendiri, bukan sekadar percaya slogan.',
      ],
    },
    {
      heading: 'Yang tidak kami kumpulkan',
      body: [
        'Tidak ada akun pengguna, jadi kami tidak menyimpan nama, kata sandi, atau profil pengunjung. Kami tidak menerima berkas atau teks yang Anda proses dengan alat, dan kami tidak menjual data pribadi kepada siapa pun.',
      ],
    },
    {
      heading: 'Analitik (Google)',
      body: [
        'Kami menggunakan Google Analytics melalui Google Tag Manager untuk melihat penggunaan secara agregat — misalnya berapa banyak orang yang mengunjungi dan alat mana yang populer — agar kami tahu apa yang perlu diperbaiki. Google dapat memasang cookie dan memproses alamat IP serta informasi perangkat Anda menurut kebijakan privasinya sendiri. Analitik tidak pernah menerima isi berkas Anda atau teks yang Anda ketik ke dalam alat.',
        'Anda dapat memblokirnya dengan pengaturan browser, pemblokir konten, atau alat opt-out Google sendiri; semua alat tetap berfungsi tanpanya.',
      ],
    },
    {
      heading: 'Font (Google Fonts)',
      body: [
        'Font halaman dimuat dari Google Fonts, artinya browser Anda menghubungi server font Google dan Google melihat alamat IP Anda pada permintaan itu. Tidak ada masukan alat yang dikirim bersama permintaan font.',
      ],
    },
    {
      heading: 'Kurs mata uang',
      body: [
        'Alat konversi mata uang mengambil kurs publik dari open.er-api.com. Hanya permintaan kurs yang meninggalkan perangkat Anda; jumlah yang Anda konversi tetap di browser Anda.',
      ],
    },
    {
      heading: 'Penyimpanan di perangkat Anda',
      body: [
        'Situs ini menyimpan preferensi kecil di penyimpanan lokal browser Anda: bahasa Anda, tema terang/gelap, alat yang disimpan dan baru digunakan, serta daftar alat dalam cache agar halaman dimuat lebih cepat dan dapat bekerja offline setelah kunjungan pertama. Ini tetap di perangkat Anda, tidak dikirim kepada kami, dan Anda dapat menghapusnya kapan saja di pengaturan data situs browser Anda.',
      ],
    },
    {
      heading: 'Hosting',
      body: [
        'Situs ini di-hosting di Cloudflare Pages. Seperti host mana pun, Cloudflare memproses data permintaan dasar (alamat IP, jenis browser, halaman yang diminta) untuk menyajikan halaman dan melindungi dari penyalahgunaan, menurut kebijakan privasinya sendiri.',
      ],
    },
    {
      heading: 'Anak-anak',
      body: [
        'ToolKoraHub adalah situs utilitas untuk umum dan tidak ditujukan kepada anak-anak. Kami tidak dengan sengaja mengumpulkan informasi pribadi dari anak-anak; tanpa akun dan unggahan, tidak ada yang dapat dikirimkan anak kepada kami.',
      ],
    },
    {
      heading: 'Hak Anda dan kontak',
      body: [
        `Zainab Fatima adalah orang yang bertanggung jawab atas situs ini. Untuk pertanyaan privasi apa pun, atau untuk menanyakan data apa yang ada tentang Anda (dalam praktiknya: hanya analitik agregat), kirim email ke ${TRUST_CONTACT_EMAIL} atau kirim pesan ke @buildwithzainab_ di Instagram. Jika kebijakan ini berubah, versi baru akan diterbitkan di halaman ini.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Siapa yang membuat ini',
      body: [
        'ToolKoraHub dibuat dan dipelihara oleh Zainab Fatima, pengembang situs web dan agen AI. Anda dapat melihat karyanya dan menghubunginya di Instagram di @buildwithzainab_.',
      ],
    },
    {
      heading: 'Mengapa situs ini ada',
      body: [
        'Tugas berkas sehari-hari — mengecilkan foto untuk formulir online, menggabungkan PDF, membuat faktur, menghitung zakat — biasanya berarti mengunggah dokumen pribadi ke server orang asing, membuat akun, atau menabrak dinding berbayar. ToolKoraHub melakukan pekerjaan itu di dalam browser Anda: gratis, tanpa pendaftaran, dan berkas Anda tetap di perangkat Anda.',
        'Situs ini mengutamakan Urdu, dengan dukungan penuh kanan-ke-kiri, di samping Inggris dan bahasa lain, serta menyertakan alat khusus Pakistan seperti ukuran foto formulir NADRA, FPSC, dan PPSC, kalkulator zakat dan tagihan listrik, serta pemformatan CNIC.',
      ],
    },
    {
      heading: 'Batasan yang jujur',
      body: [
        'Ini adalah situs muda yang dibuat secara mandiri. Beberapa alat lebih sederhana daripada alternatif komersial besar, beberapa versi bahasa lain adalah terjemahan mesin dan masih terus diperbaiki, dan hasil kalkulator adalah perkiraan: selalu konfirmasikan angka penting ke sumber resmi. Bila suatu alat tidak dapat melakukan sesuatu dengan baik di browser, kami lebih suka meninggalkannya daripada memalsukannya.',
      ],
    },
    {
      heading: 'Aksesibilitas',
      body: [
        'Kami mengupayakan kontrol yang dapat digunakan dengan keyboard, kontras yang terbaca pada tema terang dan gelap, serta penandaan bahasa dan arah yang benar untuk Urdu dan bahasa kanan-ke-kiri lainnya. Jika ada yang sulit digunakan dengan teknologi bantu, beri tahu kami di halaman kontak dan kami akan memperlakukannya sebagai bug.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Penggunaan gratis',
      body: [
        'Alat ToolKoraHub gratis untuk penggunaan pribadi dan komersial, tanpa akun. Berkas dan dokumen yang Anda buat dengan alat adalah milik Anda.',
      ],
    },
    {
      heading: 'Disediakan apa adanya',
      body: [
        'Alat disediakan "apa adanya", tanpa jaminan dalam bentuk apa pun. Kami berupaya menjaganya tetap akurat dan tersedia, tetapi kami tidak dapat menjamin setiap hasil bebas kesalahan atau situs selalu dapat diakses. Simpan salinan Anda sendiri dari berkas asli yang penting sebelum mengeditnya.',
      ],
    },
    {
      heading: 'Kalkulator dan perkiraan',
      body: [
        'Hasil kalkulator — termasuk pajak, zakat, tagihan listrik, pinjaman, kesehatan, dan rata-rata penerimaan — adalah perkiraan berdasarkan nilai yang Anda masukkan dan aturan yang tertanam di setiap alat. Tarif dan aturan resmi berubah. Untuk keputusan uang, kesehatan, hukum, atau penerimaan, konfirmasikan angkanya ke otoritas resmi atau profesional yang berkualifikasi sebelum bertindak.',
      ],
    },
    {
      heading: 'Tanggung jawab Anda',
      body: [
        'Proses hanya berkas dan konten yang berhak Anda gunakan. Jangan gunakan alat untuk melanggar hukum, melanggar hak orang lain, atau mencoba mengganggu situs atau mengaksesnya atau area adminnya tanpa izin.',
      ],
    },
    {
      heading: 'Tanda tangan dan dokumen',
      body: [
        'Mengedit PDF (menggabungkan, memisahkan, memberi anotasi) dapat membatalkan tanda tangan digital yang ada dan dapat menghapus bookmark, kolom formulir, atau lampiran. Periksa hasilnya sebelum mengirimkannya ke mana pun yang resmi.',
      ],
    },
    {
      heading: 'Perubahan',
      body: [
        'Alat dan ketentuan ini dapat berubah seiring situs membaik. Versi yang berlaku adalah yang ada di halaman ini.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Hubungi kami',
      body: [
        `ToolKoraHub dijalankan oleh Zainab Fatima. Email: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Laporan bug paling membantu bila menyertakan nama alat, perangkat/browser Anda, dan apa yang Anda harapkan dibandingkan dengan yang terjadi. Tolong jangan pernah mengirim email berisi kata sandi, kode OTP, nomor CNIC, atau dokumen pribadi: kami tidak pernah membutuhkannya untuk memperbaiki alat.',
      ],
    },
    {
      heading: 'Permintaan alat',
      body: [
        'Jika alat yang Anda butuhkan tidak ada, katakan pekerjaan apa yang harus dilakukannya. Permintaan yang membantu banyak orang, terutama tugas Urdu dan yang terkait formulir Pakistan, naik ke depan antrean.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Tidak ada unggahan pengguna yang di-hosting',
      body: [
        'Alat ToolKoraHub memproses berkas di dalam browser pengunjung. Kami tidak meng-hosting, menyimpan, atau menerbitkan berkas yang diunggah pengguna, jadi tidak ada konten pengguna di server kami untuk dihapus.',
      ],
    },
    {
      heading: 'Melaporkan masalah',
      body: [
        `Jika Anda yakin materi di situs ini sendiri (teks, gambar, atau kode) melanggar hak cipta Anda, kirim email ke ${TRUST_CONTACT_EMAIL} dengan: nama dan kontak Anda, identifikasi karya, URL halaman yang tepat, dan pernyataan bahwa Anda yakin dengan itikad baik penggunaan itu tidak diizinkan. Kami akan meninjau dan membalas, dan akan menghapus atau memperbaiki materi bila klaimnya sah.`,
        'Nama ToolKoraHub, logo, dan konten situs adalah milik Zainab Fatima kecuali dinyatakan lain. Pustaka sumber terbuka yang digunakan situs tetap berada di bawah lisensinya sendiri.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'Pemeriksaan 1 menit',
      body: [
        'Buka alat berkas apa pun, misalnya penggabung PDF atau pengompres gambar. Tekan F12 (atau klik kanan, Periksa) dan buka tab Jaringan. Bersihkan, lalu pilih berkas dan jalankan alatnya.',
        'Anda akan melihat halaman, font, dan permintaan analitik yang memuat situs, tetapi tidak ada permintaan yang membawa berkas Anda. Hasilnya dibuat di halaman dan diunduh dari browser Anda sendiri.',
        'Pemeriksaan yang lebih kuat: muat alat sekali, nyalakan mode pesawat, dan jalankan lagi. Alat yang tidak membutuhkan data langsung tetap berfungsi karena pekerjaannya lokal. Alat mata uang adalah pengecualian: alat itu mengambil kurs publik, tidak pernah jumlah Anda.',
      ],
    },
    {
      heading: 'Yang memang meninggalkan perangkat Anda',
      body: [
        'Daftar jujur: Google Analytics (kunjungan agregat), Google Fonts, permintaan kurs mata uang, dan data permintaan hosting yang normal. Semuanya disebutkan dalam Kebijakan Privasi. Isi berkas dan teks alat Anda bukan bagian dari itu semua.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Persyaratan umum',
      body: [
        'Formulir online di Pakistan biasanya meminta foto JPG kecil. Batas khas yang ditemui: aplikasi PPSC di bawah sekitar 25KB, FPSC di bawah sekitar 30KB, foto paspor/DGIP sekitar 35x45mm dan di bawah sekitar 20KB, foto identitas ala NADRA sekitar 350x467 piksel, dan tanda tangan sekitar 10-20KB.',
        'Batas ini berubah dan setiap portal adalah otoritas akhir. Selalu baca ukuran yang tertulis pada formulir yang Anda isi, lalu buat foto dengan KB yang tepat itu.',
      ],
    },
    {
      heading: 'Buat dalam satu menit',
      body: [
        'Buka pusat foto formulir, pilih alat KB tepat untuk batas Anda (20KB, 50KB, 100KB), pilih foto Anda, dan unduh hasilnya. Foto diproses di browser Anda dan tidak diunggah, yang penting untuk foto CNIC dan paspor.',
        'Tips: gunakan latar polos, hadapkan wajah ke kamera, hindari bayangan dan filter, dan periksa ukuran berkas yang diunduh sebelum mengirim. Jika portal menolaknya, coba ukuran KB berikutnya yang lebih kecil.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Mulai di sini',
      body: [
        'Untuk karangan dan tugas, penghitung kata menghitung kata dan karakter Urdu saat Anda menulis. Konverter Urdu Roman ke Urdu mengubah teks Urdu Roman menjadi aksara Urdu. Papan ketik Urdu menyediakan keyboard di layar bila perangkat Anda tidak memilikinya.',
        'Untuk formulir dan cek, alat rupee dalam kata (Urdu) menulis jumlah dalam kata Urdu. Konverter kalender Hijriah beralih antara tanggal Hijriah dan Masehi. Kalkulator zakat, tagihan listrik, dan pajak ponsel PTA mencakup perhitungan umum Pakistan.',
        'Semuanya gratis, tidak perlu pendaftaran, dan teks Anda tetap di browser Anda. Ganti bahasa situs ke Urdu untuk antarmuka kanan-ke-kiri penuh.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Lapisan tarif: harga naik bertahap',
      body: [
        'Listrik rumah tangga di Pakistan ditagih dalam lapisan tarif: blok unit pertama (misalnya hingga 100) memiliki satu harga per unit, blok berikutnya (101-200) harga yang lebih tinggi, lalu 201-300, 301-400, dan di atasnya lebih tinggi lagi. Karena unit belakangan lebih mahal, menggandakan unit Anda lebih dari menggandakan biaya energi.',
        'Di atas biaya energi ada biaya tetap, penyesuaian harga bahan bakar, penyesuaian tarif triwulanan, pajak listrik, GST, dan pungutan lain. Ini berubah menurut bulan dan perusahaan (LESCO, K-Electric, IESCO, MEPCO, dan lain-lain), sehingga dua rumah dengan unit yang sama dapat menerima tagihan berbeda.',
      ],
    },
    {
      heading: 'Terlindungi vs tidak terlindungi: garis 200 unit',
      body: [
        'Konsumen yang tetap pada 200 unit atau kurang selama beberapa bulan berturut-turut dianggap terlindungi dan membayar tarif lebih rendah. Lewati 200 dan Anda dapat kehilangan status itu, sehingga tagihan berikutnya dikenai tarif tidak terlindungi: itulah lompatan yang diperhatikan orang ketika 201 unit jauh lebih mahal daripada 199.',
        'Penghematan praktis mengikuti strukturnya: jaga penggunaan bulanan di bawah batas lapisan yang dekat dengan Anda, geser beban berat (setrika, pompa air, AC) keluar dari periode penagihan yang sama bila memungkinkan, dan baca meteran Anda dekat tanggal pembacaan agar pembacaan perkiraan tidak mendorong Anda melewati batas.',
      ],
    },
    {
      heading: 'Perkirakan sebelum tagihan tiba',
      body: [
        'Gunakan kalkulator tagihan listrik Pakistan di ToolKoraHub: masukkan unit Anda untuk melihat perkiraan per lapisan dan memahami lapisan mana yang Anda masuki. Ini perkiraan untuk perencanaan: kalkulator menggunakan tarif domestik S.R.O. 279(I)/2026 (12 Feb 2026, terakhir diverifikasi 2026-12-27), tarif direvisi oleh NEPRA dan pemerintah, dan jumlah yang harus dibayar selalu yang tercetak pada tagihan resmi Anda.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Tiga pertanyaan',
      body: [
        'Perhitungan zakat menjawab tiga pertanyaan: (1) Berapa harta saya yang wajib zakat? (2) Apakah mencapai nisab? (3) Apakah satu tahun qamariah telah berlalu dengan tetap pada atau di atas nisab? Jika jawaban semuanya ya, zakat adalah 2,5% dari jumlah bersih.',
        'Harta wajib zakat biasanya mencakup uang tunai, saldo bank, emas, perak, barang dagangan/stok usaha untuk dijual, dan uang yang terutang kepada Anda yang Anda harapkan kembali. Rumah, mobil, dan barang pribadi Anda tidak termasuk. Utang yang jatuh tempo dikurangkan.',
      ],
    },
    {
      heading: 'Nisab: diukur dengan emas atau perak',
      body: [
        'Ambang nisab umumnya diukur sebagai nilai 87,48 gram emas atau 612,36 gram perak. Karena perak lebih murah, nisab perak jauh lebih rendah, dan banyak ulama menyarankan menggunakannya agar lebih banyak harta disucikan dan sampai kepada yang membutuhkan; yang lain menggunakan ukuran emas. Pilihan ini mengubah apakah zakat wajib atau tidak untuk jumlah yang lebih kecil, jadi ikuti bimbingan yang Anda percayai.',
        'Nilai emas dan perak pada harga pasar hari ini pada tanggal zakat Anda. Untuk perhiasan, praktik berbeda antar mazhab, terutama untuk barang yang biasa dipakai pribadi.',
      ],
    },
    {
      heading: 'Contoh terhitung dan alat',
      body: [
        'Contoh: tunai dan bank Rs 400.000, emas senilai Rs 600.000, barang dagangan Rs 200.000, utang jatuh tempo Rs 100.000. Bersih = Rs 1.100.000. Jika itu di atas nisab Anda, zakat = 2,5% dari 1.100.000 = Rs 27.500.',
        'Kalkulator zakat Pakistan di ToolKoraHub melakukan aritmetika ini untuk Anda di browser Anda. Ini kalkulator, bukan fatwa: untuk pensiun, penilaian stok usaha, atau harta keluarga bersama, konfirmasikan dengan ulama yang berkualifikasi.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Urutan dulu, lalu ukuran',
      body: [
        'Portal biasanya meminta satu PDF berisi beberapa dokumen. Susun dalam urutan yang disebutkan pengumuman (biasanya CNIC, halaman foto, ijazah, pengalaman), gabungkan, dan baru kemudian kompres. Mengompres setiap berkas terpisah lebih dulu membuang kualitas dan membuat ukuran akhir tidak dapat diprediksi.',
        'Gunakan penggabung PDF di ToolKoraHub, lalu buka berkas gabungan dan periksa setiap halaman ada, tegak, dan terbaca sebelum mengecilkannya.',
      ],
    },
    {
      heading: 'Batas KB yang tepat',
      body: [
        'Jika portal mengatakan di bawah 500KB, bidik sedikit di bawah batas, bukan tepat padanya, karena portal mengukur kilobyte sedikit berbeda. Alat ukuran tepat (kompres PDF ke 100KB, 200KB, 500KB, 1MB) mencari kualitas secara otomatis. Halaman pindaian jauh lebih sulit dikompres daripada PDF teks; pindaian buram yang dipaksa ke 100KB dapat menjadi tidak terbaca dan membuat aplikasi ditolak, jadi pindai ulang dengan cahaya yang baik daripada menghancurkan pindaian yang buruk.',
        'Kompresi ukuran tepat dapat merasterisasi halaman, yang menghapus teks yang dapat dipilih dan keabsahan tanda tangan digital. Simpan PDF gabungan asli Anda; kirim hanya salinan terkompres.',
      ],
    },
    {
      heading: 'Pemeriksaan akhir sebelum mengirim',
      body: [
        'Buka berkas tepat yang akan Anda unggah. Periksa halaman pertama dan terakhir, perbesar teks terkecil hingga 100%, pastikan nama berkas sederhana (nama Anda dan dokumennya, tanpa karakter khusus), dan simpan salinan yang Anda kirim beserta tanggalnya.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Hubungan tetap',
      body: [
        'Hubungan antar satuan tidak berubah: 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla, dan 1 murabba (persegi) = 25 acre di sebagian besar Punjab. Jadi 10 marla adalah setengah kanal, dan 2 kanal adalah seperempat acre.',
      ],
    },
    {
      heading: 'Marla yang mana? 272,25 atau 225 kaki persegi',
      body: [
        'Marla standar yang digunakan dalam catatan pendapatan adalah 272,25 kaki persegi (30,25 yard persegi), sehingga 1 kanal = 5.445 kaki persegi dan 1 acre = 43.560 kaki persegi. Beberapa perumahan dan petak kota lama menggunakan marla 225 kaki persegi (25 yard persegi), membuat kanal mereka 4.500 kaki persegi. Perbedaannya sekitar 17%, cukup untuk mengubah negosiasi harga, jadi selalu tanyakan marla mana yang digunakan penjual dan catatan, dan konfirmasikan dengan dokumen fard/catatan.',
      ],
    },
    {
      heading: 'Contoh terhitung',
      body: [
        'Petak 5 marla dengan marla standar adalah 5 x 272,25 = 1.361,25 kaki persegi. Petak 1 kanal adalah 20 marla = 5.445 kaki persegi. Tanah 3 kanal 10 marla adalah 70 marla, yaitu 70/160 = 0,4375 acre.',
        'Konverter marla, kanal, dan acre di ToolKoraHub melakukan aritmetika ini seketika. Alat ini mengonversi satuan; alat ini tidak memverifikasi kepemilikan, batas, atau standar marla dalam catatan tertentu.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Lapisan berlaku untuk gaji tahunan',
      body: [
        'Pajak gaji dihitung atas total gaji tahunan kena pajak, bukan bulan demi bulan. Setiap lapisan hanya mengenakan pajak pada penghasilan di dalamnya: lapisan pertama mungkin dikenai 0%, berikutnya persentase kecil, dan lapisan atas tarif lebih tinggi. Tarif efektif Anda karena itu lebih rendah daripada tarif lapisan atas yang berlaku untuk rupee terakhir Anda.',
        'Pemberi kerja memperkirakan gaji tahunan Anda, menghitung pajak tahunan, dan memotong kira-kira seperduabelasnya setiap bulan. Bonus, tunggakan, kenaikan di tengah tahun, atau masuk/keluar di tengah tahun mengubah perkiraan, sehingga satu bulan dapat menunjukkan potongan lebih besar yang menyelesaikan selisihnya.',
      ],
    },
    {
      heading: 'Yang dihitung, yang mengurangi pajak',
      body: [
        'Gaji pokok dan sebagian besar tunjangan tunai kena pajak. Beberapa tunjangan dan manfaat memiliki pengecualian khusus atau perlakuan berkurang menurut Ordinansi Pajak Penghasilan, dan dana providen yang disetujui, pensiun, serta kredit investasi/sumbangan tertentu dapat mengurangi kewajiban akhir bila diklaim dengan benar dalam SPT. Status filer vs non-filer terutama memengaruhi tarif pemotongan pada banyak transaksi lain; untuk gaji, perhitungan lapisan adalah intinya.',
      ],
    },
    {
      heading: 'Perkirakan lalu verifikasi',
      body: [
        'Kalkulator pajak gaji Pakistan di ToolKoraHub memperkirakan potongan bulanan dari gaji bulanan Anda menggunakan lapisan gaji tahun pajak 2026-27 (Undang-Undang Keuangan 2026, terakhir diverifikasi 2026-12-27). Lapisan direvisi dalam anggaran, jadi perlakukan hasilnya sebagai perkiraan perencanaan dan verifikasi dengan slip gaji Anda serta tabel lapisan FBR untuk tahun pajak yang bersangkutan. Panduan ini adalah informasi umum, bukan nasihat pajak untuk kasus Anda.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Lima hal yang dibutuhkan setiap faktur',
      body: [
        'Faktur profesional berisi: nama atau nama usaha dan kontak Anda, nama klien, nomor faktur yang unik, tanggal terbit dan tanggal jatuh tempo pembayaran, serta daftar pekerjaan terperinci dengan jumlah, tarif, dan nilai per baris. Tambahkan total, pajak atau diskon apa pun pada barisnya sendiri, dan instruksi pembayaran yang jelas (bank, dompet, atau tautan pembayaran). Instruksi pembayaran yang hilang adalah alasan paling umum pekerjaan yang selesai dibayar terlambat.',
        'Nomori faktur secara berurutan (misalnya INV-001, INV-002) dan jangan pernah menggunakan ulang nomor, bahkan untuk faktur yang dibatalkan. Nomor berurutan membuat catatan, SPT, dan tindak lanjut klien Anda mudah diaudit.',
      ],
    },
    {
      heading: 'Tanggal jatuh tempo, uang muka, dan pembayaran terlambat',
      body: [
        'Nyatakan tanggal jatuh tempo sebagai tanggal kalender, bukan hanya "Net 30", agar tidak ada perdebatan kapan jangka waktu mulai berjalan. Untuk klien baru, uang muka 50% sebelum pekerjaan dimulai adalah praktik freelancer yang normal di Pakistan dan melindungi kedua pihak. Jika pembayaran terlambat, kirim pengingat ramah dengan faktur terlampir lagi; sebagian besar pembayaran terlambat adalah kelupaan, bukan penolakan.',
      ],
    },
    {
      heading: 'Buat gratis di browser Anda',
      body: [
        'Pusat generator faktur di ToolKoraHub mengumpulkan alat faktur, kuitansi, dan penawaran yang berjalan di browser Anda tanpa pendaftaran atau unggahan, sehingga nama klien dan jumlah tetap di perangkat Anda. Periksa total, baris pajak, dan detail bank sekali sebelum mengirim, dan simpan salinan setiap faktur yang Anda terbitkan. Panduan ini adalah informasi umum, bukan nasihat pajak atau hukum; konfirmasikan perlakuan pajak penghasilan Anda dengan panduan FBR atau akuntan.',
      ],
    },
  ],
};
