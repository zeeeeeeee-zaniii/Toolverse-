// Malay body sections for the trust + guide pages
// (trustPages.ts). Hand-translated, same facts and structure as the
// English source: owner Zainab Fatima, analytics/fonts/currency/
// local-storage disclosures unchanged. Lazy-loaded by TrustPage; the
// prerender imports it statically and asserts completeness at build
// time.
import {
  TRUST_CONTACT_EMAIL,
  TRUST_INSTAGRAM,
  type TrustPageSlug,
  type TrustSection,
} from './trustPages';

export const TRUST_SECTIONS_MS: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'Versi ringkas',
      body: [
        'ToolKoraHub dibina dan dikendalikan oleh Zainab Fatima. Alat di laman ini berjalan dalam pelayar anda sendiri: apabila anda menggabungkan PDF, memampatkan imej atau mengira perkataan, kerja itu berlaku pada peranti anda dan fail atau teks yang anda masukkan tidak dimuat naik ke pelayan kami.',
        'Ini tidak bermakna pelayar anda tidak membuat sebarang permintaan rangkaian. Memuatkan mana-mana laman web, termasuk laman ini, menghubungi pelayan. Bahagian di bawah menamakan setiap pihak ketiga yang terlibat supaya anda boleh menilai sendiri dan bukannya mempercayai slogan.',
      ],
    },
    {
      heading: 'Apa yang kami tidak kumpul',
      body: [
        'Tiada akaun pengguna, jadi kami tidak memegang nama, kata laluan atau profil pengunjung. Kami tidak menerima fail atau teks yang anda proses dengan alat, dan kami tidak menjual data peribadi kepada sesiapa.',
      ],
    },
    {
      heading: 'Analitik (Google)',
      body: [
        'Kami menggunakan Google Analytics melalui Google Tag Manager untuk melihat penggunaan keseluruhan — contohnya berapa orang melawat dan alat mana yang popular — supaya kami tahu apa yang perlu ditambah baik. Google mungkin menetapkan kuki dan memproses alamat IP serta maklumat peranti anda di bawah dasar privasinya sendiri. Analitik tidak sekali-kali menerima kandungan fail anda atau teks yang anda taip ke dalam alat.',
        'Anda boleh menyekatnya dengan tetapan pelayar, penyekat kandungan, atau alat opt-out Google sendiri; setiap alat terus berfungsi tanpanya.',
      ],
    },
    {
      heading: 'Fon (Google Fonts)',
      body: [
        'Fon halaman dimuatkan daripada Google Fonts, bermakna pelayar anda menghubungi pelayan fon Google dan Google melihat alamat IP anda untuk permintaan itu. Tiada input alat dihantar bersama permintaan fon.',
      ],
    },
    {
      heading: 'Kadar mata wang',
      body: [
        'Alat penukaran mata wang mengambil kadar pertukaran awam daripada open.er-api.com. Hanya permintaan kadar yang meninggalkan peranti anda; amaun yang anda tukar kekal dalam pelayar anda.',
      ],
    },
    {
      heading: 'Storan pada peranti anda',
      body: [
        'Laman ini menyimpan pilihan kecil dalam storan setempat pelayar anda: bahasa anda, tema cerah/gelap, alat yang disimpan dan baru digunakan, dan senarai alat yang dicache supaya halaman dimuatkan lebih pantas dan boleh berfungsi luar talian selepas lawatan pertama. Ia kekal pada peranti anda, tidak dihantar kepada kami, dan anda boleh memadamnya pada bila-bila masa dalam tetapan data laman pelayar anda.',
      ],
    },
    {
      heading: 'Pengehosan',
      body: [
        'Laman ini dihoskan di Cloudflare Pages. Seperti mana-mana hos, Cloudflare memproses data permintaan asas (alamat IP, jenis pelayar, halaman yang diminta) untuk menyampaikan halaman dan melindungi daripada penyalahgunaan, di bawah dasar privasinya sendiri.',
      ],
    },
    {
      heading: 'Kanak-kanak',
      body: [
        'ToolKoraHub ialah laman utiliti untuk khalayak umum dan tidak ditujukan kepada kanak-kanak. Kami tidak sengaja mengumpul maklumat peribadi daripada kanak-kanak; tiada akaun dan tiada muat naik, jadi tiada apa yang boleh diserahkan oleh kanak-kanak kepada kami.',
      ],
    },
    {
      heading: 'Hak anda dan menghubungi kami',
      body: [
        `Zainab Fatima ialah orang yang bertanggungjawab atas laman ini. Untuk sebarang soalan privasi, atau untuk bertanya data apa yang wujud tentang anda (dalam praktiknya: hanya analitik keseluruhan), e-mel ${TRUST_CONTACT_EMAIL} atau mesej @buildwithzainab_ di Instagram. Jika dasar ini berubah, versi baharu akan diterbitkan di halaman ini.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Siapa yang membinanya',
      body: [
        'ToolKoraHub dibina dan diselenggara oleh Zainab Fatima, pembangun laman web dan ejen AI. Anda boleh melihat hasil kerjanya dan menghantar mesej kepadanya di Instagram di @buildwithzainab_.',
      ],
    },
    {
      heading: 'Mengapa ia wujud',
      body: [
        'Tugas fail harian — mengecilkan foto untuk borang dalam talian, menggabungkan PDF, membuat invois, mengira zakat — biasanya bermakna memuat naik dokumen peribadi ke pelayan orang asing, membuat akaun, atau tersekat di tembok bayaran. ToolKoraHub melakukan kerja ini di dalam pelayar anda sebaliknya: percuma, tanpa log masuk, dan fail anda kekal pada peranti anda.',
        'Ia mengutamakan Urdu, dengan sokongan penuh kanan-ke-kiri, bersama Inggeris dan bahasa lain, dan termasuk alat khusus Pakistan seperti saiz foto borang untuk NADRA, FPSC dan PPSC, kalkulator zakat dan bil elektrik, dan pemformatan CNIC.',
      ],
    },
    {
      heading: 'Had yang jujur',
      body: [
        'Ini laman muda yang dibina secara bebas. Sesetengah alat lebih ringkas daripada alternatif komersial besar, sesetengah versi bahasa diterjemahkan mesin dan masih bertambah baik, dan hasil kalkulator ialah anggaran — sentiasa sahkan nombor penting dengan sumber rasmi. Apabila alat tidak dapat melakukan sesuatu dengan baik dalam pelayar, kami lebih suka meninggalkannya daripada memalsukannya.',
      ],
    },
    {
      heading: 'Kebolehcapaian',
      body: [
        'Kami menyasarkan kawalan yang boleh digunakan dengan papan kekunci, kontras yang boleh dibaca dalam tema cerah dan gelap, dan penanda bahasa/arah yang betul untuk Urdu dan bahasa kanan-ke-kiri lain. Jika sesuatu sukar digunakan dengan teknologi bantuan, beritahu kami melalui halaman hubungan dan kami akan menganggapnya sebagai pepijat.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Percuma digunakan',
      body: [
        'Alat ToolKoraHub percuma untuk kerja peribadi dan komersial, tanpa akaun. Fail dan dokumen yang anda buat dengan alat adalah milik anda.',
      ],
    },
    {
      heading: 'Disediakan seadanya',
      body: [
        'Alat disediakan "seadanya", tanpa waranti dalam apa jua bentuk. Kami berusaha memastikan ia tepat dan tersedia, tetapi kami tidak boleh menjamin setiap hasil bebas ralat atau laman ini sentiasa boleh dicapai. Simpan salinan anda sendiri bagi fail asal penting sebelum menyuntingnya.',
      ],
    },
    {
      heading: 'Kalkulator dan anggaran',
      body: [
        'Hasil kalkulator — termasuk kalkulator cukai, zakat, bil elektrik, pinjaman, kesihatan dan agregat — ialah anggaran berdasarkan nilai yang anda masukkan dan peraturan yang terbina dalam setiap alat. Kadar dan peraturan rasmi berubah. Untuk keputusan wang, kesihatan, undang-undang atau kemasukan, sahkan nombor dengan pihak berkuasa rasmi atau profesional yang berkelayakan sebelum bertindak.',
      ],
    },
    {
      heading: 'Tanggungjawab anda',
      body: [
        'Hanya proses fail dan kandungan yang anda berhak gunakan. Jangan gunakan alat untuk melanggar undang-undang, melanggar hak orang lain, atau cuba mengganggu atau mendapat akses tanpa kebenaran ke laman ini atau kawasan pentadbirnya.',
      ],
    },
    {
      heading: 'Tandatangan dan dokumen',
      body: [
        'Menyunting PDF (menggabung, membahagi, menganotasi) boleh membatalkan tandatangan digital sedia ada dan boleh membuang penanda buku, medan borang atau lampiran. Semak hasil sebelum menghantarnya ke mana-mana tempat rasmi.',
      ],
    },
    {
      heading: 'Perubahan',
      body: [
        'Alat dan syarat ini boleh berubah apabila laman bertambah baik. Versi semasa di halaman ini terpakai.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Hubungi kami',
      body: [
        `Zainab Fatima mengendalikan ToolKoraHub. E-mel: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Laporan pepijat paling berguna apabila ia menamakan alat, peranti/pelayar anda, dan apa yang anda jangkakan berbanding apa yang berlaku. Jangan sekali-kali e-mel kata laluan, OTP, nombor CNIC atau dokumen peribadi — kami tidak memerlukannya untuk membaiki alat.',
      ],
    },
    {
      heading: 'Permintaan alat',
      body: [
        'Jika alat yang anda perlukan tiada, beritahu kami kerja apa yang patut dilakukannya. Permintaan yang membantu ramai orang, terutama tugas Urdu dan berkaitan borang Pakistan, pergi ke hadapan barisan.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Tiada muat naik pengguna dihoskan',
      body: [
        'Alat ToolKoraHub memproses fail di dalam pelayar pengunjung. Kami tidak menghoskan, menyimpan atau menerbitkan fail yang dimuat naik pengguna, jadi tiada kandungan pengguna di pelayan kami untuk dibuang.',
      ],
    },
    {
      heading: 'Melaporkan kebimbangan',
      body: [
        `Jika anda percaya bahan di laman ini sendiri (teks, imej atau kod) melanggar hak cipta anda, e-mel ${TRUST_CONTACT_EMAIL} dengan: nama dan hubungan anda, pengenalan karya, URL halaman tepat, dan pernyataan bahawa anda percaya dengan niat baik penggunaan itu tidak dibenarkan. Kami akan menyemak dan membalas, dan membuang atau membetulkan bahan di mana tuntutan itu sah.`,
        'Nama, logo dan kandungan laman ToolKoraHub milik Zainab Fatima melainkan dinyatakan sebaliknya. Perpustakaan sumber terbuka yang digunakan laman kekal di bawah lesen mereka sendiri.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'Semakan 1 minit',
      body: [
        'Buka mana-mana alat fail, contohnya Penggabung PDF atau Pemampat Imej. Tekan F12 (atau klik kanan, Inspect) dan buka tab Network. Kosongkannya, kemudian pilih fail dan jalankan alat.',
        'Anda akan melihat permintaan halaman, fon dan analitik yang memuatkan laman, tetapi tiada permintaan membawa fail anda. Hasil dibuat dalam halaman dan dimuat turun daripada pelayar anda sendiri.',
        'Semakan lebih kuat: muatkan alat sekali, hidupkan mod kapal terbang, dan jalankannya semula. Alat yang tidak memerlukan data langsung terus berfungsi kerana kerja adalah setempat. Alat mata wang ialah pengecualian: ia mengambil kadar pertukaran awam, tidak sekali-kali amaun anda.',
      ],
    },
    {
      heading: 'Apa lagi yang meninggalkan peranti anda',
      body: [
        'Senarai jujur: Google Analytics (lawatan keseluruhan), Google Fonts, permintaan kadar pertukaran, dan data permintaan pengehosan biasa. Semuanya dinamakan dalam Dasar Privasi. Kandungan fail dan teks alat anda bukan sebahagian mana-mananya.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Keperluan biasa',
      body: [
        'Borang dalam talian Pakistan biasanya meminta foto JPG kecil. Had biasa yang ditemui orang: permohonan PPSC di bawah kira-kira 25KB, FPSC di bawah kira-kira 30KB, foto pasport/DGIP kira-kira 35x45mm dan di bawah kira-kira 20KB, foto ID gaya NADRA kira-kira 350x467 piksel, dan tandatangan kira-kira 10-20KB.',
        'Had ini berubah dan setiap portal ialah pihak berkuasa akhir. Sentiasa baca saiz yang tertulis pada borang yang anda isi, kemudian buat foto pada KB tepat itu.',
      ],
    },
    {
      heading: 'Buat dalam seminit',
      body: [
        'Buka Pusat Foto Borang, pilih alat KB tepat untuk had anda (20KB, 50KB, 100KB), pilih foto anda, dan muat turun hasilnya. Foto diproses dalam pelayar anda dan tidak dimuat naik, yang penting untuk gambar CNIC dan pasport.',
        'Petua: gunakan latar belakang biasa, hadap kamera lurus, elakkan bayang dan penapis, dan semak saiz fail yang dimuat turun sebelum menghantar. Jika portal menolaknya, cuba saiz KB lebih rendah seterusnya.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Mulakan di sini',
      body: [
        'Untuk esei dan tugasan, Pengira Perkataan mengira perkataan dan aksara Urdu semasa anda menaip. Penukar Urdu Roman kepada Urdu menukar teks Urdu Roman kepada skrip Urdu. Papan Menaip Urdu memberi papan kekunci Urdu pada skrin apabila peranti anda tiada.',
        'Untuk borang dan cek, Rupee dalam Perkataan (Urdu) menulis amaun dalam perkataan Urdu. Penukar Kalendar Hijri menukar tarikh Hijri dan Gregorian. Kalkulator zakat, bil elektrik dan cukai mudah alih PTA meliputi pengiraan Pakistan yang biasa.',
        'Semuanya percuma, tanpa log masuk, dan teks anda kekal dalam pelayar anda. Tukar bahasa laman kepada Urdu untuk antara muka kanan-ke-kiri penuh.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Lapisan: harga naik langkah demi langkah',
      body: [
        'Elektrik kediaman di Pakistan dicaj dalam lapisan: blok unit pertama (contohnya hingga 100) mempunyai satu harga seunit, blok seterusnya (101-200) lebih tinggi, kemudian 201-300, 301-400 dan ke atas lebih tinggi lagi. Kerana unit terakhir lebih mahal, menggandakan unit anda lebih daripada menggandakan caj tenaga.',
        'Di atas caj tenaga datang caj tetap, pelarasan harga bahan api, pelarasan tarif suku tahunan, duti elektrik, GST dan levi lain. Ini berubah mengikut bulan dan syarikat (LESCO, K-Electric, IESCO, MEPCO dan lain-lain), jadi dua rumah dengan unit sama boleh menerima bil berbeza.',
      ],
    },
    {
      heading: 'Terlindung vs tidak terlindung: garisan 200 unit',
      body: [
        'Pengguna yang kekal pada atau di bawah 200 unit selama beberapa bulan berturut-turut dianggap terlindung dan dicaj kadar lebih rendah. Melepasi 200 dan anda boleh kehilangan status itu, jadi bil seterusnya dicaj pada kadar tidak terlindung — ini lonjakan yang orang perasan apabila 201 unit jauh lebih mahal daripada 199.',
        'Penjimatan praktikal mengikuti struktur: kekalkan penggunaan bulanan di bawah sempadan lapisan yang anda hampir, alihkan beban berat (seterika, pam air, penghawa dingin) keluar daripada tempoh bil sama jika boleh, dan baca meter anda berhampiran tarikh bacaan supaya bacaan anggaran tidak menolak anda melepasi sempadan.',
      ],
    },
    {
      heading: 'Anggarkan sebelum bil tiba',
      body: [
        'Gunakan Kalkulator Bil Elektrik Pakistan di ToolKoraHub: masukkan unit anda untuk melihat anggaran berasaskan lapisan dan faham lapisan mana anda berada. Ia anggaran untuk perancangan — kalkulator menggunakan tarif domestik S.R.O. 279(I)/2026 (12 Feb 2026, terakhir disahkan 2026-12-27), NEPRA dan kerajaan mengubah tarif, dan amaun yang perlu dibayar sentiasa yang dicetak pada bil rasmi anda.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Tiga soalan',
      body: [
        'Pengiraan zakat menjawab tiga soalan: (1) Apakah harta wajib zakat saya? (2) Adakah ia mencapai nisab? (3) Adakah tahun qamari berlalu semasa ia kekal pada atau di atas nisab? Jika ya untuk semuanya, zakat ialah 2.5% daripada amaun bersih.',
        'Harta wajib zakat biasanya termasuk tunai, baki bank, emas, perak, barang dagangan/stok yang dipegang untuk dijual, dan wang yang terhutang kepada anda yang anda jangka dapat kembali. Rumah, kereta dan barang peribadi anda tidak termasuk. Hutang yang telah tiba masa ditolak.',
      ],
    },
    {
      heading: 'Nisab: ukuran emas atau perak',
      body: [
        'Ambang nisab biasanya diukur sebagai nilai 87.48 gram emas atau 612.36 gram perak. Kerana perak lebih murah, nisab perak jauh lebih rendah, dan ramai ulama menasihatkan menggunakannya supaya lebih banyak harta dibersihkan dan lebih ramai yang memerlukan dicapai; yang lain menggunakan ukuran emas. Pilihan ini mengubah sama ada zakat wajib untuk amaun lebih kecil, jadi ikuti bimbingan yang anda percayai.',
        'Nilaikan emas dan perak pada kadar pasaran hari ini pada tarikh zakat anda. Untuk barang kemas, amalan berbeza antara mazhab, terutama untuk kepingan yang dipakai peribadi secara tetap.',
      ],
    },
    {
      heading: 'Contoh diselesaikan dan alat',
      body: [
        'Contoh: tunai dan bank Rs 400,000, emas bernilai Rs 600,000, barang dagangan Rs 200,000, hutang tiba masa Rs 100,000. Bersih = Rs 1,100,000. Jika itu di atas nisab anda, zakat = 2.5% daripada 1,100,000 = Rs 27,500.',
        'Kalkulator Zakat Pakistan di ToolKoraHub membuat aritmetik ini untuk anda dalam pelayar anda. Ia kalkulator, bukan fatwa: untuk pencen, penilaian stok perniagaan, atau harta keluarga bersama, sahkan dengan ulama yang berkelayakan.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Urutan dahulu, saiz kedua',
      body: [
        'Portal biasanya meminta satu PDF mengandungi beberapa dokumen. Susun ia dalam urutan yang disenaraikan iklan (biasanya CNIC, halaman foto, sijil pendidikan, pengalaman), gabungkannya, dan hanya kemudian mampatkannya. Memampatkan setiap fail berasingan dahulu membazir kualiti dan menjadikan saiz akhir tidak boleh diramal.',
        'Gunakan Penggabung PDF di ToolKoraHub, kemudian buka fail gabungan dan semak setiap halaman ada, lurus dan boleh dibaca sebelum anda mengecilkannya.',
      ],
    },
    {
      heading: 'Had KB tepat',
      body: [
        'Jika portal kata di bawah 500KB, sasarkan sedikit di bawah had, bukan tepat padanya, kerana portal mengukur kilobait sedikit berbeza. Alat saiz tepat (Mampat PDF ke 100KB, 200KB, 500KB, 1MB) mencari kualiti secara automatik. Halaman imbasan memampat kurang daripada PDF teks; imbasan kabur yang dipaksa ke 100KB boleh menjadi tidak boleh dibaca dan permohonan ditolak, jadi imbas semula dalam cahaya baik dan bukannya menghancurkan imbasan buruk.',
        'Pemampatan saiz tepat boleh merasterkan halaman, yang membuang teks boleh dipilih dan kesahan tandatangan digital. Simpan PDF gabungan asal anda; hantar hanya salinan mampat.',
      ],
    },
    {
      heading: 'Semakan akhir sebelum menghantar',
      body: [
        'Buka fail tepat yang akan anda muat naik. Semak halaman pertama dan terakhir, zum teks terkecil pada 100%, sahkan nama fail ringkas (nama anda dan dokumen, tanpa aksara khas), dan simpan salinan apa yang anda hantar bersama tarikh.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Hubungan tetap',
      body: [
        'Hubungan antara unit tidak berubah: 1 kanal = 20 marla, 1 ekar = 8 kanal = 160 marla, dan 1 murabba (persegi) = 25 ekar di kebanyakan Punjab. Jadi 10 marla ialah setengah kanal, dan 2 kanal ialah suku ekar.',
      ],
    },
    {
      heading: 'Marla mana? 272.25 atau 225 kaki persegi',
      body: [
        'Marla standard yang digunakan dalam rekod hasil ialah 272.25 kaki persegi (30.25 ela persegi), jadi 1 kanal = 5,445 kaki persegi dan 1 ekar = 43,560 kaki persegi. Sesetengah skim perumahan dan plot bandar lama menggunakan marla 225 kaki persegi (25 ela persegi), jadi kanal mereka 4,500 kaki persegi. Perbezaannya kira-kira 17%, cukup untuk mengubah rundingan harga, jadi sentiasa tanya marla mana penjual dan pendaftaran gunakan dan sahkan dengan dokumen fard/pendaftaran.',
      ],
    },
    {
      heading: 'Contoh diselesaikan',
      body: [
        'Plot 5 marla pada marla standard ialah 5 x 272.25 = 1,361.25 kaki persegi. Plot 1 kanal ialah 20 marla = 5,445 kaki persegi. Tanah 3 kanal 10 marla ialah 70 marla, iaitu 70/160 = 0.4375 ekar.',
        'Penukar Marla Kanal Ekar di ToolKoraHub membuat aritmetik ini serta-merta. Ia menukar unit; ia tidak mengesahkan pemilikan, sempadan atau standard marla pada pendaftaran tertentu.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Lapisan terpakai pada gaji tahunan',
      body: [
        'Cukai gaji dikira pada jumlah gaji tahunan bercukai, bukan bulan demi bulan. Setiap lapisan hanya mencukai pendapatan di dalamnya: lapisan pertama mungkin dicukai 0%, seterusnya peratus kecil, dan lapisan lebih tinggi pada kadar lebih tinggi. Kadar berkesan anda oleh itu lebih rendah daripada kadar lapisan teratas yang terpakai pada rupee terakhir anda.',
        'Majikan menganggarkan gaji tahunan anda, mengira cukai tahunan, dan menahan kira-kira satu perdua belas setiap bulan. Bonus, tunggakan, kenaikan pertengahan tahun atau menyertai/berhenti pertengahan tahun mengubah anggaran, jadi satu bulan boleh menunjukkan potongan lebih besar yang membetulkan perbezaan.',
      ],
    },
    {
      heading: 'Apa yang dikira, apa yang mengurangkan cukai',
      body: [
        'Gaji asas dan kebanyakan elaun tunai bercukai. Sesetengah elaun dan faedah mempunyai pengecualian khusus atau layanan dikurangkan di bawah Ordinan Cukai Pendapatan, dan kumpulan wang simpanan diluluskan, pencen dan sesetengah kredit pelaburan/derma boleh mengurangkan liabiliti akhir apabila dituntut dengan betul dalam penyata. Status pemfail lawan bukan pemfail terutamanya mempengaruhi kadar potongan pada banyak transaksi lain; untuk gaji, pengiraan lapisan ialah terasnya.',
      ],
    },
    {
      heading: 'Anggarkan, kemudian sahkan',
      body: [
        'Kalkulator Cukai Gaji Pakistan di ToolKoraHub menganggarkan potongan bulanan daripada gaji bulanan anda menggunakan lapisan bergaji FY 2026-27 (Akta Kewangan 2026, terakhir disahkan 2026-12-27). Lapisan berubah dalam belanjawan, jadi anggap hasil sebagai anggaran perancangan dan sahkan dengan slip gaji anda dan jadual lapisan FBR untuk tahun cukai berkaitan. Panduan ini maklumat umum, bukan nasihat cukai untuk kes khusus anda.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Lima perkara yang setiap invois perlukan',
      body: [
        'Invois profesional mengandungi: nama anda atau nama perniagaan dan hubungan, nama pelanggan, nombor invois unik, tarikh keluaran dan tarikh akhir bayaran, dan senarai terperinci kerja dengan kuantiti, kadar dan amaun untuk setiap baris. Tambah jumlah, sebarang cukai atau diskaun sebagai barisnya sendiri, dan arahan bayaran yang jelas (bank, dompet atau pautan bayaran). Arahan bayaran yang tiada ialah sebab paling biasa bayaran kerja siap lewat.',
        'Nomborkan invois berturut-turut (contohnya INV-001, INV-002) dan jangan sekali-kali guna semula nombor, walaupun untuk invois dibatalkan. Nombor berturutan menjadikan rekod, pemfailan cukai dan susulan pelanggan anda mudah diaudit.',
      ],
    },
    {
      heading: 'Tarikh akhir, deposit dan bayaran lewat',
      body: [
        'Nyatakan tarikh akhir sebagai tarikh kalendar, bukan hanya "Net 30", supaya tiada pertikaian bila jam bermula. Untuk pelanggan baharu, pendahuluan 50% sebelum kerja bermula ialah amalan biasa untuk freelancer di Pakistan dan melindungi kedua-dua pihak. Jika bayaran lewat, hantar peringatan sopan dengan invois dilampirkan semula; kebanyakan bayaran lewat ialah terlupa, bukan enggan.',
      ],
    },
    {
      heading: 'Buat percuma dalam pelayar anda',
      body: [
        'Pusat Penjana Invois di ToolKoraHub mengumpulkan alat invois, resit dan sebut harga yang berjalan dalam pelayar anda tanpa log masuk dan tanpa muat naik, jadi nama pelanggan dan amaun kekal pada peranti anda. Semak jumlah, baris cukai dan butiran bank sekali sebelum menghantar, dan simpan salinan setiap invois yang anda keluarkan. Panduan ini maklumat umum, bukan nasihat cukai atau undang-undang; sahkan layanan cukai untuk pendapatan anda dengan bimbingan FBR atau akauntan.',
      ],
    },
  ],
};
