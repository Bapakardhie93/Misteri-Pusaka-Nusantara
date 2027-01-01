/**
 * Data keberagaman budaya Nusantara (Edisi Mendalam):
 * - Kuis Budaya bebas (CULTURE_QUIZ)
 * - Ensiklopedia 8 wilayah budaya Indonesia (ENCYCLOPEDIA_ENTRIES)
 * - Buku Bacaan Nusantara 2-spread / 4 halaman per bab (CHAPTER_BOOKS)
 * - Ujian Budaya wajib 6 soal analitis per bab (total 30 soal!) (CHAPTER_EXAMS)
 */

export const CULTURE_QUIZ = [
  {
    id: 'q-jawa-joglo',
    region: 'JAWA',
    question: 'Apa nama empat tiang utama penyangga atap Rumah Joglo yang melambangkan keseimbangan?',
    options: ['Soko Guru', 'Tiang Gonjong', 'Pilar Honai', 'Tonggak Phinisi'],
    answer: 0,
    fact: 'Empat tiang Soko Guru melambangkan empat arah mata angin (papat kiblat) dan menjadi pusat struktur tahan gempa Rumah Joglo.',
  },
  {
    id: 'q-sumatra-gadang',
    region: 'SUMATERA',
    question: 'Atap melengkung runcing pada Rumah Gadang Minangkabau disebut…',
    options: ['Limasan', 'Gonjong', 'Lontik', 'Bale'],
    answer: 1,
    fact: 'Bentuk gonjong menyerupai tanduk kerbau (kabau) yang menjadi bagian penting tradisi dan asal nama Minangkabau.',
  },
  {
    id: 'q-bali-bentar',
    region: 'BALI',
    question: 'Gerbang terbelah simetris khas pura di Bali yang melambangkan Rwa Bhineda dikenal sebagai…',
    options: ['Gapura Paduraksa', 'Candi Bentar', 'Kori Agung', 'Lawang Sewu'],
    answer: 1,
    fact: 'Berbeda dari Paduraksa/Kori Agung yang beratap, Candi Bentar terbelah dua simetris tanpa atap penghubung.',
  },
  {
    id: 'q-kalimantan-sasirangan',
    region: 'KALIMANTAN',
    question: 'Kain adat bercorak cerah khas Kalimantan Selatan yang dibuat dengan teknik menjelujur & mengikat adalah…',
    options: ['Ulos', 'Sasirangan', 'Gringsing', 'Tapis'],
    answer: 1,
    fact: 'Kata “sasirangan” berasal dari bahasa Banjar “sirang” (jelujur), dahulu juga dipakai sebagai kain penyembuhan adat.',
  },
  {
    id: 'q-sulawesi-pinisi',
    region: 'SULAWESI',
    question: 'Perahu layar tradisional legendaris buatan pelaut Bugis-Makassar yang diakui UNESCO adalah…',
    options: ['Phinisi', 'Jukung', 'Lancaran', 'Kora-kora'],
    answer: 0,
    fact: 'Seni pembuatan perahu Phinisi (Bulukumba) menggunakan pasak kayu tanpa paku besi dan diakui UNESCO sejak 2017.',
  },
  {
    id: 'q-papua-tifa',
    region: 'PAPUA',
    question: 'Alat musik pukul tradisional berbentuk tabung bermembran kulit dari Papua & Maluku adalah…',
    options: ['Angklung', 'Sasando', 'Tifa', 'Gambang'],
    answer: 2,
    fact: 'Tifa dibuat dari kayu berongga berukir motif etnis dan dimainkan untuk mengiringi tari penyambutan maupun upacara adat.',
  },
  {
    id: 'q-ntt-sasando',
    region: 'NTT',
    question: 'Alat musik petik khas Pulau Rote, NTT yang memakai daun lontar sebagai resonator suara adalah…',
    options: ['Kolintang', 'Sasando', 'Sape', 'Saluang'],
    answer: 1,
    fact: 'Wadah lengkung daun lontar (haik) pada Sasando memperkuat resonansi senar sehingga menghasilkan suara lembut memikat.',
  },
  {
    id: 'q-maluku-pala',
    region: 'MALUKU',
    question: 'Maluku dijuluki Kepulauan Rempah (Spice Islands) sejak abad pertengahan karena menjadi penghasil utama…',
    options: ['Pala & Cengkeh', 'Kopi & Teh', 'Kakao & Tebu', 'Lada & Kapas'],
    answer: 0,
    fact: 'Pala dan cengkeh endemik Maluku pernah bernilai setara emas dan membentuk jalur perdagangan maritim dunia.',
  },
  {
    id: 'q-bhinneka',
    region: 'NUSANTARA',
    question: 'Semboyan “Bhinneka Tunggal Ika” berasal dari kakawin Sutasoma karya…',
    options: ['Mpu Prapanca', 'Mpu Tantular', 'Mpu Sedah', 'Ronggowarsito'],
    answer: 1,
    fact: 'Mpu Tantular menulis Kakawin Sutasoma pada masa Kerajaan Majapahit abad ke-14.',
  },
  {
    id: 'q-kalimantan-sape',
    region: 'KALIMANTAN',
    question: 'Alat musik petik berukir khas suku Dayak di Kalimantan yang sering dimainkan saat penyambutan tamu adalah…',
    options: ['Sape', 'Rebab', 'Kecapi', 'Tarawangsa'],
    answer: 0,
    fact: 'Sape (Sampek) memiliki badan kayu panjang berukir motif hutan Dayak dan bernada syahdu menenangkan.',
  },
];

export const ENCYCLOPEDIA_ENTRIES = [
  {
    id: 'jawa',
    region: 'JAWA',
    title: 'Candi Andesit & Batik',
    color: 0x6eb6c7,
    accentHex: '#86e2f2',
    icon: 'temple',
    highlights: 'Rumah Joglo • Keris • Gamelan • Wayang Kulit • Batik Parang',
    summary:
      'Tanah Jawa terkenal dengan arsitektur candi batu andesit yang saling mengunci tanpa semen, seni pertunjukan wayang kulit penuh filosofi, serta motif Batik Parang dan Kawung yang diakui UNESCO.',
  },
  {
    id: 'bali',
    region: 'BALI',
    title: 'Taman Tirta & Candi Bentar',
    color: 0x7fe089,
    accentHex: '#9ef5ae',
    icon: 'gate',
    highlights: 'Candi Bentar • Penjor • Kamboja • Barong • Tari Kecak',
    summary:
      'Pulau Dewata memadukan keindahan alam dengan harmoni spiritual Tri Hita Karana. Setiap gerbang Candi Bentar, hiasan janur Penjor, dan bunga Kamboja melambangkan keseimbangan hidup.',
  },
  {
    id: 'sumatra',
    region: 'SUMATERA',
    title: 'Rumah Gadang & Songket',
    color: 0xe8875a,
    accentHex: '#ffae7a',
    icon: 'gonjong',
    highlights: 'Atap Gonjong • Candi Bata • Kain Songket • Tari Saman • Rendang',
    summary:
      'Sumatera membentang dari reruntuhan bata merah Muaro Jambi hingga atap gonjong Minangkabau yang megah. Tenun Songket berbenang emas menjadi simbol kehormatan dan ketekunan.',
  },
  {
    id: 'kalimantan',
    region: 'KALIMANTAN',
    title: 'Rumah Betang & Musik Sape',
    color: 0x5cc48c,
    accentHex: '#8df0b4',
    icon: 'shield',
    highlights: 'Rumah Betang • Mandau • Sasirangan • Alat Musik Sape',
    summary:
      'Pulau zamrud ini menjaga tradisi kebersamaan di Rumah Betang suku Dayak, keindahan kain Sasirangan, serta alunan petikan Sape yang menyatu dengan rimba sungai.',
  },
  {
    id: 'sulawesi',
    region: 'SULAWESI',
    title: 'Perahu Phinisi & Tongkonan',
    color: 0x62b0e8,
    accentHex: '#98d4ff',
    icon: 'compass',
    highlights: 'Phinisi • Rumah Tongkonan • Kain Sutera Sengkang • Kolintang',
    summary:
      'Pelaut Bugis-Makassar mengarungi samudera dengan perahu layar Phinisi yang legendaris, sementara pegunungan Toraja menampilkan rumah adat Tongkonan berukir geometris yang megah.',
  },
  {
    id: 'papua',
    region: 'PAPUA',
    title: 'Honai, Noken & Tifa',
    color: 0xf0a04b,
    accentHex: '#ffd086',
    icon: 'drum',
    highlights: 'Rumah Honai • Tas Noken • Alat Musik Tifa • Cenderawasih',
    summary:
      'Di timur Indonesia, masyarakat Papua merawat hangatnya kebersamaan di Rumah Honai, menganyam tas Noken yang diakui UNESCO, dan menabuh Tifa penuh semangat.',
  },
  {
    id: 'maluku',
    region: 'MALUKU',
    title: 'Kepulauan Rempah & Pela',
    color: 0xc89cf0,
    accentHex: '#e2c2ff',
    icon: 'star',
    highlights: 'Pala & Cengkeh • Pela Gandong • Tarian Cakalele • Toto Buang',
    summary:
      'Maluku dikenal dunia sebagai Kepulauan Rempah yang melahirkan tradisi persaudaraan Pela Gandong — bukti bahwa keragaman suku dan keyakinan dapat hidup rukun berdampingan.',
  },
  {
    id: 'ntt',
    region: 'NTT',
    title: 'Sasando & Tenun Ikat',
    color: 0xf2796a,
    accentHex: '#ffb0a4',
    icon: 'sun',
    highlights: 'Sasando • Kain Tenun Ikat • Taman Nasional Komodo • Kelimutu',
    summary:
      'Nusa Tenggara Timur memikat dengan alunan merdu alat musik Sasando beresonator daun lontar, motif Tenun Ikat yang sarat makna, serta keajaiban alam Komodo dan Danau Kelimutu.',
  },
];

/**
 * Buku Bacaan Nusantara (2 spread = 4 halaman per bab!)
 * Pemain membalik halaman untuk memahami sejarah, filosofi, dan kisi-kisi analitis.
 */
export const CHAPTER_BOOKS = {
  training: {
    id: 'book-training',
    title: 'BUKU RUMAH JOGLO & BHINNEKA',
    subtitle: 'Prolog • Dasar Kearifan Nusantara',
    region: 'JAWA & NUSANTARA',
    spreads: [
      {
        leftTitle: 'FILOSOFI RUMAH JOGLO',
        leftBody:
          'Rumah Joglo adalah arsitektur tradisional Jawa yang bertumpu pada empat tiang utama bernama Soko Guru. Keempat tiang tersebut melambangkan empat arah mata angin sekaligus penopang beban atap tajug yang menjulang.\n\nStruktur sambungan kayu tanpa paku besi membuat Joglo lentur saat terjadi gempa, sebab energi guncangan disalurkan merata ke seluruh rangka kayu jati.',
        rightTitle: 'MAKNA BHINNEKA TUNGGAL IKA',
        rightBody:
          'Semboyan negara Indonesia “Bhinneka Tunggal Ika” dikutip dari Kakawin Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit (abad ke-14).\n\nKalimat lengkapnya berbunyi “Bhinneka tunggal ika, tan hana dharma mangrwa” — berbeda-beda tetapi tetap satu, tak ada kebenaran yang mendua.',
      },
      {
        leftTitle: 'WARISAN DUNIA & KAIN ADAT',
        leftBody:
          'Batik Indonesia resmi diakui UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan pada 2 Oktober 2009 — tanggal yang kini diperingati sebagai Hari Batik Nasional.\n\nDi Nusantara, tiap daerah memiliki teknik kain berbeda: Batik (tulis malam panas), Songket (tenun benang emas Sumatera), Ulos (Batak), dan Sasirangan (jelujur Kalimantan Selatan).',
        rightTitle: '★ KISI-KISI ANALITIS UJIAN',
        isKisi: true,
        kisiKisi: [
          '• 4 tiang utama Joglo = Soko Guru (tahan gempa karena sambungan lentur kayu).',
          '• Kakawin Sutasoma = karya Mpu Tantular pada era Majapahit abad ke-14.',
          '• Hari Batik Nasional = 2 Oktober (pengakuan UNESCO 2009).',
          '• Bedakan fungsi teknik kain: malam panas (Batik) vs jelujur (Sasirangan) vs benang emas (Songket).',
        ],
      },
    ],
  },
  jawa: {
    id: 'book-jawa',
    title: 'KITAB CANDI & WARISAN JAWA',
    subtitle: 'Bab 01 • Arsitektur, Wayang & Filosofi',
    region: 'JAWA',
    spreads: [
      {
        leftTitle: 'TEKNIK CANDI BATU ANDESIT',
        leftBody:
          'Candi-candi besar di Jawa Tengah dan Yogyakarta (seperti Borobudur & Prambanan) dibangun dari balok batu andesit vulkanik tanpa adukan semen.\n\nPara arsitek kuno memakai sistem takikan “lidah dan alur” (interlocking) sehingga balok saling mengunci rapat, tahan gempa, dan mampu mengalirkan air hujan lewat celah drainase.',
        rightTitle: 'TINGKATAN RUANG BOROBUDUR',
        rightBody:
          'Candi Borobudur dirancang dalam tiga tingkatan kosmologis: Kamadhatu (dunia nafsu di dasar), Rupadhatu (dunia bentuk dengan relief cerita di tengah), dan Arupadhatu (dunia tanpa wujud dengan stupa berlubang di puncak).\n\nRelief candi dibaca searah jarum jam (pradaksina) dari pintu timur.',
      },
      {
        leftTitle: 'WAYANG, GAMELAN & BATIK PARANG',
        leftBody:
          'Pertunjukan wayang kulit dipimpin oleh seorang dalang yang menggerakkan tokoh wayang sekaligus mengatur irama gamelan. Gamelan memadukan gong, kendang, saron, dan bonang.\n\nSementara itu, motif Batik Parang yang berbentuk garis miring menyerupai huruf “S” terinspirasi dari ombak laut selatan — melambangkan tekad yang tak pernah putus.',
        rightTitle: '★ KISI-KISI ANALITIS UJIAN',
        isKisi: true,
        kisiKisi: [
          '• Batu andesit + sistem lidah-alur (interlocking) = rahasia candi kokoh tanpa semen.',
          '• 3 zona Borobudur: Kamadhatu (bawah) → Rupadhatu (tengah) → Arupadhatu (puncak).',
          '• Arah membaca relief candi = Pradaksina (searah jarum jam).',
          '• Dalang memimpin wayang kulit; Batik Parang = lambang ombak & semangat pantang menyerah.',
        ],
      },
    ],
  },
  bali: {
    id: 'book-bali',
    title: 'LONTAR PURA & TAMAN TIRTA',
    subtitle: 'Bab 02 • Arsitektur Suci & Harmoni',
    region: 'BALI',
    spreads: [
      {
        leftTitle: 'CANDI BENTAR & KORI AGUNG',
        leftBody:
          'Kompleks pura Bali biasanya dibagi tiga pelataran (Tri Mandala). Gerbang luar bernama Candi Bentar: menara kembar terbelah simetris tanpa atap penghubung, melambangkan Rwa Bhineda (keseimbangan baik dan buruk).\n\nSedangkan gerbang masuk menuju pelataran terdalam bernama Kori Agung (Paduraksa) yang memiliki atap menyatu.',
        rightTitle: 'TRI HITA KARANA & SUBAK',
        rightBody:
          'Falsafah hidup Bali adalah Tri Hita Karana — tiga penyebab kebahagiaan melalui harmoni dengan Tuhan (Parahyangan), sesama manusia (Pawongan), dan alam (Palemahan).\n\nSalah satu wujud nyata Tri Hita Karana adalah sistem irigasi sawah tradisional bernama Subak yang telah diakui sebagai Warisan Dunia UNESCO.',
      },
      {
        leftTitle: 'PENJOR & SENI PERTUNJUKAN',
        leftBody:
          'Penjor adalah tiang bambu melengkung yang dihias janur kuning dan hasil bumi saat hari raya Galungan sebagai simbol rasa syukur atas kemakmuran alam.\n\nTari Kecak terkenal unik karena tidak memakai alat musik gamelan, melainkan koor suara “cak-cak-cak” puluhan penari pria yang melingkari api.',
        rightTitle: '★ KISI-KISI ANALITIS UJIAN',
        isKisi: true,
        kisiKisi: [
          '• Candi Bentar = gerbang luar terbelah tanpa atap (Rwa Bhineda).',
          '• Kori Agung / Paduraksa = gerbang dalam beratap menyatu.',
          '• Tri Hita Karana = Parahyangan (Tuhan), Pawongan (manusia), Palemahan (alam).',
          '• Subak = sistem irigasi sawah warisan UNESCO; Tari Kecak = tanpa gamelan (koor vokal).',
        ],
      },
    ],
  },
  sumatra: {
    id: 'book-sumatra',
    title: 'GULUNGAN GADANG & SONGKET',
    subtitle: 'Bab 03 • Peradaban Bata, Adat & Tenun',
    region: 'SUMATERA',
    spreads: [
      {
        leftTitle: 'MUARO JAMBI & SRIWIJAYA',
        leftBody:
          'Berbeda dari candi batu andesit di Jawa, kompleks percandian Muaro Jambi di Sumatera dibangun menggunakan bata merah kuno — dan menjadi kompleks candi bata terluas di Asia Tenggara.\n\nPada masa lalu, kawasan ini terhubung dengan jaringan pendidikan dan perdagangan maritim Kerajaan Sriwijaya.',
        rightTitle: 'FILOSOFI RUMAH GADANG',
        rightBody:
          'Rumah Gadang suku Minangkabau memiliki atap melengkung runcing yang disebut gonjong, menyerupai tanduk kerbau. Bentuk ini tidak hanya estetis, tetapi juga membuat air hujan cepat mengalir.\n\nStruktur tiang Rumah Gadang berdiri di atas batu datar (umpak) agar lentur mengikuti guncangan gempa bumi.',
      },
      {
        leftTitle: 'SONGKET, ULOS & TARI SAMAN',
        leftBody:
          'Kain Songket Sumatera ditenun menggunakan tambahan benang emas atau perak di antara benang dasar, melambangkan kehormatan dan ketekunan. Di Sumatera Utara, masyarakat Batak menjaga tradisi kain Ulos sebagai lambang doa & kehangatan.\n\nSementara itu, Tari Saman dari Gayo (Aceh) terkenal dengan kekompakan tempo cepat tanpa iringan alat musik luar.',
        rightTitle: '★ KISI-KISI ANALITIS UJIAN',
        isKisi: true,
        kisiKisi: [
          '• Muaro Jambi = kompleks candi bata merah terluas di Asia Tenggara.',
          '• Rumah Gadang berdiri di atas batu umpak agar tahan gempa; atap runcing = gonjong.',
          '• Songket (benang emas/perak) berbeda dari Ulos (kain kehangatan/doa suku Batak).',
          '• Tari Saman = berasal dari Aceh (Gayo), mengandalkan kekompakan gerak & vokal cepat.',
        ],
      },
    ],
  },
  final: {
    id: 'book-final',
    title: 'PUSTAKA SABANG–MERAUKE',
    subtitle: 'Akhir • Ujian Besar Keberagaman Indonesia',
    region: 'NUSANTARA',
    spreads: [
      {
        leftTitle: 'KALIMANTAN & SULAWESI',
        leftBody:
          'Di Kalimantan, suku Dayak hidup bersama dalam rumah panjang bernama Rumah Betang, membuat kain jelujur Sasirangan (Kalimantan Selatan), dan memetik alat musik Sape.\n\nDi Sulawesi, pelaut Bugis-Makassar tersohor dengan perahu layar Phinisi berpasak kayu tanpa paku, sementara masyarakat Toraja membangun rumah adat Tongkonan beratap perahu.',
        rightTitle: 'PAPUA, MALUKU & NTT',
        rightBody:
          'Di timur Indonesia, masyarakat Papua menjaga tradisi Rumah Honai, tas anyaman Noken (diakui UNESCO), serta alat musik pukul Tifa. Di Maluku, pala & cengkeh melahirkan sejarah Kepulauan Rempah dan tradisi persaudaraan Pela Gandong.\n\nDari Pulau Rote (NTT), alat musik petik Sasando memanfaatkan daun lontar sebagai resonator suaranya.',
      },
      {
        leftTitle: 'PERSATUAN DALAM KEBERAGAMAN',
        leftBody:
          'Indonesia memiliki lebih dari 17.000 pulau, 1.300 suku bangsa, dan ratusan bahasa daerah. Setiap tradisi — mulai dari Soko Guru di Jawa, Subak di Bali, Umpak Rumah Gadang di Sumatera, hingga Noken di Papua — lahir dari kecerdasan beradaptasi dengan alam setempat.\n\nItulah mengapa menjaga budaya berarti menjaga identitas bersama.',
        rightTitle: '★ KISI-KISI UJIAN BESAR',
        isKisi: true,
        kisiKisi: [
          '• Kalimantan: Rumah Betang, Sasirangan (Kalsel), alat musik Sape.',
          '• Sulawesi: Perahu Phinisi (tanpa paku besi), Rumah Tongkonan (Toraja).',
          '• Papua: Honai, tas Noken (UNESCO), alat musik tabung Tifa.',
          '• Maluku: Rempah pala & cengkeh, persaudaraan Pela Gandong.',
          '• NTT: Sasando beresonator daun lontar (Pulau Rote).',
        ],
      },
    ],
  },
};

/**
 * Ujian Budaya Wajib — 6 soal mendetail & analitis per bab (total 30 soal!).
 * Syarat lulus: minimal benar 4 dari 6 soal (>= 4/6).
 */
export const CHAPTER_EXAMS = {
  training: [
    {
      question: 'Mengapa konstruksi kayu Rumah Joglo tetap lentur dan aman saat terjadi gempa bumi?',
      options: [
        'Rangka kayunya disambung pasak lentur tanpa paku besi kaku',
        'Dindingnya dicor penuh dengan beton bertulang',
        'Atapnya dibuat mengambang di atas kolam air',
        'Tiangnya diikat tali bambu yang diganti tiap bulan',
      ],
      answer: 0,
      fact: 'Sambungan kayu tradisional (purus & pasak) memungkinkan rangka bergerak luwes menyerap getaran gempa.',
    },
    {
      question: 'Keempat tiang utama di tengah Rumah Joglo disebut Soko Guru. Apa makna filosofisnya?',
      options: [
        'Empat musim pertanian di Nusantara',
        'Empat arah mata angin & keseimbangan hidup',
        'Empat generasi pemimpin kerajaan',
        'Empat jenis kayu hutan tropis',
      ],
      answer: 1,
      fact: 'Soko Guru melambangkan empat arah mata angin (papat kiblat) sekaligus pusat kekuatan struktur bangunan.',
    },
    {
      question: 'Semboyan “Bhinneka Tunggal Ika” berasal dari Kakawin Sutasoma yang ditulis pada masa…',
      options: [
        'Kerajaan Sriwijaya abad ke-7',
        'Kerajaan Majapahit abad ke-14 oleh Mpu Tantular',
        'Kesultanan Mataram abad ke-17 oleh Ronggowarsito',
        'Kerajaan Tarumanegara abad ke-5',
      ],
      answer: 1,
      fact: 'Mpu Tantular menulis Kakawin Sutasoma pada era Majapahit untuk menegaskan persatuan di tengah keberagaman keyakinan.',
    },
    {
      question: 'Apa perbedaan utama teknik pembuatan kain Batik dibanding Sasirangan dari Kalimantan Selatan?',
      options: [
        'Batik memakai malam panas penutup warna, Sasirangan memakai teknik jelujur & ikat',
        'Batik selalu memakai benang emas, Sasirangan memakai serat daun lontar',
        'Batik dibuat tanpa pewarnaan, Sasirangan hanya berwarna hitam putih',
        'Batik berasal dari Sumatera, Sasirangan berasal dari Bali',
      ],
      answer: 0,
      fact: 'Batik menggunakan lilin/malam sebagai perintang warna, sedangkan Sasirangan dibuat dengan menjahit jelujur (sirang).',
    },
    {
      question: 'Tanggal berapa yang diperingati sebagai Hari Batik Nasional berdasarkan pengakuan UNESCO tahun 2009?',
      options: ['17 Agustus', '2 Oktober', '10 November', '21 April'],
      answer: 1,
      fact: 'UNESCO menetapkan Batik Indonesia sebagai Warisan Budaya Takbenda Kemanusiaan pada 2 Oktober 2009.',
    },
    {
      question: 'Apa arti lengkap ungkapan “Bhinneka tunggal ika, tan hana dharma mangrwa”?',
      options: [
        'Bersatu dalam perang, berpisah dalam damai',
        'Berbeda-beda tetapi tetap satu, tak ada kebenaran yang mendua',
        'Satu bahasa, satu pakaian, satu adat istiadat',
        'Kekuatan negara berasal dari kekayaan rempah',
      ],
      answer: 1,
      fact: 'Pesan ini mengajarkan bahwa perbedaan tradisi bukanlah pemecah, melainkan kekayaan menuju satu kebenaran bersama.',
    },
  ],
  jawa: [
    {
      question: 'Rahasia utama candi batu andesit di Jawa bertahan ratusan tahun tanpa semen adalah…',
      options: [
        'Perekat getah damar dicampur kapur panas',
        'Sistem takikan lidah dan alur (interlocking) yang saling mengunci',
        'Rangka baja tersembunyi di bagian dalam batu',
        'Pengeringan tanah liat di bawah sinar matahari selama setahun',
      ],
      answer: 1,
      fact: 'Teknik interlocking membuat balok andesit saling mengunci secara mekanis sehingga tahan pergeseran gempa.',
    },
    {
      question: 'Pada kosmologi Candi Borobudur, tingkatan tengah yang penuh relief cerita kehidupan disebut…',
      options: ['Kamadhatu', 'Rupadhatu', 'Arupadhatu', 'Tri Mandala'],
      answer: 1,
      fact: 'Kamadhatu adalah dasar (nafsu), Rupadhatu adalah tingkat tengah (bentuk & relief), dan Arupadhatu adalah puncak tanpa wujud.',
    },
    {
      question: 'Bagaimana arah tradisi yang benar saat membaca relief naratif di dinding candi Jawa?',
      options: [
        'Berlawanan arah jarum jam dari barat (prasawya)',
        'Searah jarum jam dimulai dari pintu timur (pradaksina)',
        'Dari puncak candi turun ke lantai dasar secara lurus',
        'Dari sudut selatan menuju sudut utara',
      ],
      answer: 1,
      fact: 'Pradaksina berarti berjalan searah jarum jam dengan sisi kanan tubuh menghadap dinding utama candi.',
    },
    {
      question: 'Siapa tokoh yang menggerakkan boneka wayang sekaligus memimpin irama gamelan dalam pertunjukan wayang kulit?',
      options: ['Sinden', 'Dalang', 'Pujangga', 'Wiraswara'],
      answer: 1,
      fact: 'Dalang memadukan narasi, suara berbagai tokoh, filosofi hidup, dan isyarat musik bagi para pengrawit gamelan.',
    },
    {
      question: 'Apa filosofi motif Batik Parang yang tersusun diagonal menyerupai ombak laut?',
      options: [
        'Kesediaan menghentikan usaha saat gagal',
        'Semangat perjuangan pantang menyerah seperti ombak yang tak berhenti',
        'Simbol musim kemarau panjang di pedalaman',
        'Lambang panen padi yang melimpah di sawah',
      ],
      answer: 1,
      fact: 'Motif Parang (berasal dari kata “pereng”/lereng) terinspirasi debur ombak yang terus bergerak tanpa henti.',
    },
    {
      question: 'Mengapa celah di antara balok batu andesit candi tetap berguna saat musim hujan tropis?',
      options: [
        'Menjadi jalur tumbuh lumut agar batu menjadi lunak',
        'Mengalirkan air hujan melalui saluran drainase agar struktur tidak tergenang',
        'Menampung air minum di puncak candi',
        'Menghasilkan suara musik saat angin bertiup',
      ],
      answer: 1,
      fact: 'Candi dilengkapi jaladwara (pancuran drainase) agar air hujan cepat mengalir dan tidak merusak fondasi.',
    },
  ],
  bali: [
    {
      question: 'Apa perbedaan bentuk antara Candi Bentar dan Kori Agung (Paduraksa) di kompleks pura Bali?',
      options: [
        'Candi Bentar terbelah simetris tanpa atap, sedangkan Kori Agung memiliki atap menyatu',
        'Candi Bentar terbuat dari bambu, sedangkan Kori Agung terbuat dari batu bata',
        'Candi Bentar selalu menghadap barat, sedangkan Kori Agung menghadap laut',
        'Candi Bentar dipakai untuk tarian, sedangkan Kori Agung untuk menaruh sesaji',
      ],
      answer: 0,
      fact: 'Candi Bentar menjadi gerbang luar yang membelah simetris, sementara Kori Agung menjadi gerbang menuju ruang utama.',
    },
    {
      question: 'Konsep Rwa Bhineda yang dilambangkan oleh Candi Bentar mengandung arti…',
      options: [
        'Dua musim panen dalam setahun',
        'Keseimbangan dua kekuatan berlawanan (baik dan buruk)',
        'Dua jalur laut menuju Pulau Bali',
        'Dua aliran musik gamelan',
      ],
      answer: 1,
      fact: 'Rwa Bhineda mengajarkan bahwa terang dan gelap, baik dan buruk, selalu berdampingan dalam keseimbangan.',
    },
    {
      question: 'Dalam falsafah Tri Hita Karana, aspek harmoni hubungan manusia dengan alam disebut…',
      options: ['Parahyangan', 'Pawongan', 'Palemahan', 'Pradaksina'],
      answer: 2,
      fact: 'Parahyangan (Tuhan), Pawongan (sesama manusia), dan Palemahan (lingkungan alam sekitar).',
    },
    {
      question: 'Apa wujud nyata penerapan Tri Hita Karana di bidang pertanian Bali yang diakui UNESCO?',
      options: [
        'Sistem irigasi sawah tradisional bernama Subak',
        'Teknik terasering beton bertingkat',
        'Gudang penyimpanan beras di atas laut',
        'Pembukaan hutan untuk perkebunan tunggal',
      ],
      answer: 0,
      fact: 'Subak mengatur pembagian air secara adil dan spiritual antar petani sejak berabad-abad lalu.',
    },
    {
      question: 'Apa keunikan utama Tari Kecak dibandingkan banyak tarian tradisional Bali lainnya?',
      options: [
        'Tidak memakai iringan alat musik gamelan, melainkan koor suara “cak” para penari',
        'Hanya boleh ditarikan pada siang hari di dalam gedung tertutup',
        'Dimainkan oleh dua orang penari memakai perahu kayu',
        'Menggunakan alat musik Sasando sebagai pengiring utama',
      ],
      answer: 0,
      fact: 'Puluhan penari duduk melingkar menghasilkan irama polifoni vokal yang dinamis dan dramatis.',
    },
    {
      question: 'Untuk tujuan apakah Penjor (bambu melengkung berhias janur) dipasang saat Hari Raya Galungan?',
      options: [
        'Penanda batas wilayah antar desa adat',
        'Ungkapan syukur atas kemakmuran & keselamatan alam semesta',
        'Pengganti tiang lampu penerangan jalan',
        'Alat pengukur kecepatan angin pantai',
      ],
      answer: 1,
      fact: 'Lengkungan Penjor melambangkan gunung suci yang memberi kehidupan dan kesuburan bagi masyarakat.',
    },
  ],
  sumatra: [
    {
      question: 'Apa perbedaan bahan utama candi Muaro Jambi di Sumatera dibanding candi besar di Jawa?',
      options: [
        'Muaro Jambi memakai bata merah kuno, sedangkan candi Jawa umumnya batu andesit',
        'Muaro Jambi memakai marmer putih, sedangkan candi Jawa memakai kayu jati',
        'Muaro Jambi memakai batu kapur lunak, sedangkan candi Jawa memakai beton',
        'Keduanya hanya dibuat dari bambu dan ijuk',
      ],
      answer: 0,
      fact: 'Kompleks Muaro Jambi merupakan situs percandian bata merah terluas di Asia Tenggara.',
    },
    {
      question: 'Mengapa tiang Rumah Gadang Minangkabau diletakkan di atas batu datar (umpak), bukan ditanam dalam?',
      options: [
        'Agar kayu cepat basah dan tidak memuai',
        'Agar rumah dapat bergeser lentur mengikuti guncangan gempa bumi',
        'Agar biaya pembangunan tidak memakai pasir',
        'Agar lantai rumah selalu sejajar permukaan air',
      ],
      answer: 1,
      fact: 'Fondasi batu umpak bertindak seperti bantalan alami yang mengurangi risiko patahnya tiang saat gempa.',
    },
    {
      question: 'Bentuk atap gonjong yang melengkung runcing pada Rumah Gadang juga memberi manfaat teknis berupa…',
      options: [
        'Menampung air hujan di tengah atap',
        'Mempercepat aliran air hujan tropis agar tidak menggenangi atap',
        'Menjaga atap agar tidak terkena sinar matahari',
        'Membuat ruangan menjadi kedap suara total',
      ],
      answer: 1,
      fact: 'Kemiringan curam gonjong sangat sesuai dengan iklim curah hujan tinggi di Sumatera Barat.',
    },
    {
      question: 'Bagaimana membedakan kain Songket Sumatera dari kain Ulos suku Batak?',
      options: [
        'Songket ditenun dengan tambahan benang emas/perak, Ulos identik sebagai kain doa & kehangatan',
        'Songket dibuat dari kulit kayu, Ulos dibuat dari daun lontar',
        'Songket hanya dipakai anak-anak, Ulos dipakai nelayan',
        'Songket tidak bermotif, Ulos hanya berwarna biru tua',
      ],
      answer: 0,
      fact: 'Keduanya merupakan mahakarya tenun Nusantara dengan fungsi adat dan simbolisme luhur masing-masing.',
    },
    {
      question: 'Tari Saman yang terkenal akan kekompakan tempo cepat tanpa alat musik luar berasal dari daerah…',
      options: ['Minangkabau (Sumatera Barat)', 'Gayo (Aceh)', 'Palembang (Sumatera Selatan)', 'Lampung'],
      answer: 1,
      fact: 'Tari Saman Gayo telah diakui UNESCO dalam Daftar Warisan Budaya Takbenda yang Memerlukan Perlindungan Mendesak.',
    },
    {
      question: 'Kawasan Muaro Jambi di masa lampau diyakini berperan besar dalam jaringan maritim Kerajaan…',
      options: ['Singasari', 'Sriwijaya', 'Majapahit', 'Samudera Pasai'],
      answer: 1,
      fact: 'Kerajaan Sriwijaya dikenal sebagai pusat pembelajaran dan perdagangan maritim besar di Asia Tenggara.',
    },
  ],
  final: [
    {
      question: 'Mengapa perahu layar tradisional Phinisi buatan pelaut Bugis-Makassar sangat dikagumi dunia?',
      options: [
        'Digerakkan mesin uap sejak abad ke-16',
        'Dibangun dengan pasak kayu tanpa paku besi dan tangguh mengarungi samudera',
        'Terbuat seluruhnya dari bambu apung',
        'Tidak memerlukan layar karena memanfaatkan arus sungai',
      ],
      answer: 1,
      fact: 'Pasak kayu pada lambung Phinisi mengembang saat terkena air sehingga sambungannya makin rapat dan kokoh.',
    },
    {
      question: 'Pasangan daerah asal dan alat musik tradisional berikut yang paling TEPAT adalah…',
      options: [
        'Kalimantan — Sape; Papua — Tifa; NTT — Sasando',
        'Kalimantan — Sasando; Papua — Sape; NTT — Tifa',
        'Sulawesi — Tifa; Maluku — Gamelan; Jawa — Sape',
        'Bali — Angklung; Sumatera — Kolintang; Papua — Rebab',
      ],
      answer: 0,
      fact: 'Sape (Dayak/Kalimantan), Tifa (Papua & Maluku), dan Sasando (Pulau Rote, NTT) adalah kekayaan bunyi Nusantara.',
    },
    {
      question: 'Rumah adat Tongkonan beratap melengkung menyerupai perahu merupakan kebanggaan masyarakat…',
      options: ['Dayak di Kalimantan', 'Toraja di Sulawesi', 'Asmat di Papua', 'Sasak di Lombok'],
      answer: 1,
      fact: 'Ukiran warna alami (merah, kuning, hitam, putih) pada Tongkonan menyimpan makna spiritual dan silsilah keluarga.',
    },
    {
      question: 'Tradisi persaudaraan antar negeri di Maluku yang mengikat warga lintas suku & agama disebut…',
      options: ['Rwa Bhineda', 'Pela Gandong', 'Tri Hita Karana', 'Sumpah Palapa'],
      answer: 1,
      fact: 'Pela Gandong membuktikan kearifan lokal Maluku dalam merawat kerukunan dan solidaritas bersama.',
    },
    {
      question: 'Tas tradisional Papua yang dirajut dari serat kulit kayu dan diakui UNESCO sebagai warisan dunia adalah…',
      options: ['Noken', 'Ulos', 'Sasirangan', 'Mandau'],
      answer: 0,
      fact: 'Noken biasa dibawa di kepala sebagai simbol kemandirian, kesuburan, dan kerja keras perempuan Papua.',
    },
    {
      question: 'Mengapa seluruh arsitektur adat Nusantara (Joglo, Rumah Gadang, Tongkonan, Betang) memiliki desain unik masing-masing?',
      options: [
        'Karena meniru seluruhnya dari bangunan Eropa kuno',
        'Karena merupakan kecerdasan masyarakat beradaptasi dengan iklim, bahan alam, dan nilai sosial setempat',
        'Karena dilarang menggunakan kayu di seluruh wilayah Indonesia',
        'Karena semua rumah adat dibangun untuk keperluan benteng perang',
      ],
      answer: 1,
      fact: 'Keberagaman arsitektur Indonesia adalah bukti nyata kearifan ekologis dan budaya di setiap kepulauan.',
    },
  ],
};
