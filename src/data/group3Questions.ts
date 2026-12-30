import { ExamQuestion } from '../types/exam';

export const GROUP_3_QUESTIONS: ExamQuestion[] = [
  {
    number: 13,
    stimulusId: 'group3',
    category: 'Vocabulary in Context',
    difficultyLabel: 'Sedang',
    prompt: 'The phrase “cost effective” in Paragraph 2 Text 1 is closest in meaning to ____',
    options: [
      { key: 'A', text: 'economics' },
      { key: 'B', text: 'economic' },
      { key: 'C', text: 'economical' },
      { key: 'D', text: 'economist' },
      { key: 'E', text: 'economically' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.32, b: 0.1, c: 0.2 },
    discussion: {
      aspect: 'Vocabulary in Context & Word Form',
      evidence:
        'Text 1 Paragraf 2 kalimat terakhir: "Social media advertisements are also cost-effective, offering the potential for high rates of return."',
      formal:
        'Frasa "cost-effective" adalah kata sifat (adjective) yang berarti hemat biaya atau memberikan hasil tinggi sebanding dengan modal yang dikeluarkan. Di antara lima opsi yang berasal dari satu keluarga kata: "economics" adalah kata benda (ilmu ekonomi), "economic" berarti berkaitan dengan perekonomian, "economical" adalah kata sifat yang bermakna hemat/efisien biaya, "economist" adalah kata benda pelaku (pakar ekonomi), dan "economically" adalah kata keterangan (adverb). Karena posisinya sejajar setelah to be "are" dan bermakna hemat biaya, jawaban tepat adalah C (economical).',
      quickMethod:
        'Bedakan wajib SNBT: economic = berkaitan ekonomi; economical = hemat/cost-effective! Karena butuh kata sifat (hemat), langsung pilih C.',
    },
  },
  {
    number: 14,
    stimulusId: 'group3',
    category: 'Explicit Information',
    difficultyLabel: 'Mudah',
    prompt: 'According to Paragraph 3 Text 2, what do social media users say about using social media platforms?',
    options: [
      { key: 'A', text: 'To reach consumers' },
      { key: 'B', text: 'To advertise their goods' },
      { key: 'C', text: 'To buy costly brands' },
      { key: 'D', text: 'To suit their audience' },
      { key: 'E', text: 'To research and find out certain products' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.02, b: -1.05, c: 0.2 },
    discussion: {
      aspect: 'Explicit Information & Specific Data',
      evidence:
        'Text 2 Paragraf 3 kalimat ke-3: "27% of social media users say that they use social platforms primarily to research and find out certain product".',
      formal:
        'Informasi tersurat dalam Paragraf 3 Text 2 secara langsung melaporkan hasil survei terbaru bahwa 27% pengguna media sosial memanfaatkan platform sosial utamanya untuk mencari tahu dan meriset produk tertentu ("primarily to research and find out certain product"). Opsi A, B, dan D adalah tujuan pengiklan/merek, bukan pengguna. Opsi C bertentangan dengan Paragraf 1 yang menyebut "uncostly brands" (merek terjangkau). Jadi, jawaban benar adalah E.',
      quickMethod:
        'Scan angka "27%" di Paragraf 3 Text 2! Tepat setelah kata "primarily to" tertulis "research and find out certain product" -> kunci E!',
    },
  },
  {
    number: 15,
    stimulusId: 'group3',
    category: 'Main Idea & Topic',
    difficultyLabel: 'Sedang',
    prompt: 'Which of the following statements expresses the main idea of Text 1?',
    options: [
      {
        key: 'A',
        text: 'The use of social media advertisements can be effective when adjusted to the types of platforms and their audience.',
      },
      {
        key: 'B',
        text: 'The least important aspect to consider to using social media advertisements is the interaction with users.',
      },
      {
        key: 'C',
        text: 'Social media platforms are now never used by the advertising companies to sell their products.',
      },
      {
        key: 'D',
        text: 'Using  social media platforms is a must to make the advertisements expensive',
      },
      {
        key: 'E',
        text: 'Social media is the only effective way to sell products.',
      },
    ],
    correctAnswer: 'A',
    irt: { a: 1.38, b: 0.35, c: 0.2 },
    discussion: {
      aspect: 'Main Idea / Central Topic',
      evidence:
        'Seluruh paragraf Text 1 merangkum efektivitas iklan media sosial, penargetan berbasis data, serta pentingnya memilih platform yang sesuai dengan audiens.',
      formal:
        'Ide pokok harus mencakup keseluruhan isi teks secara proporsional. Text 1 Paragraf 1–3 menjelaskan keunggulan iklan media sosial yang cepat, efektif, hemat biaya, dan menjangkau pasar baru. Paragraf 4–5 menekankan strategi memilih platform yang tepat sesuai karakter iklan dan audiens masing-masing. Opsi A merangkum seluruh gagasan tersebut dengan akurat. Opsi B salah ("least important"), C salah ("never used"), D salah ("expensive"), dan E terlalu ekstrem ("the only effective way"). Maka jawabannya adalah A.',
      quickMethod:
        'Eliminasi kata ekstrem dan bertentangan: "least important" (B), "never" (C), "expensive" (D), "the only" (E) semuanya gugur dalam 5 detik! Sisa paling benar: A.',
    },
  },
  {
    number: 16,
    stimulusId: 'group3',
    category: 'Author Attitude & Tone',
    difficultyLabel: 'Sedang',
    prompt: 'Which of the following shows author’s supportive attitude toward the use of social media advertisements?',
    options: [
      { key: 'A', text: 'Social media advertising is a type of written marketing.' },
      {
        key: 'B',
        text: 'Social media advertising is a must if you want to quickly reach new target market.',
      },
      {
        key: 'C',
        text: 'Social media advertisements are just one of the irrelevant ways to reach consumers today.',
      },
      {
        key: 'D',
        text: 'There are many ways to go about your advertising strategy on newspapers',
      },
      {
        key: 'E',
        text: 'Clearly, radios are not the only way for readers to discover brands.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.2, b: -0.2, c: 0.2 },
    discussion: {
      aspect: "Author's Attitude & Supporting Evidence",
      evidence:
        'Text 1 Paragraf 3 kalimat pertama: "Social media advertising is a must if you quickly want to reach new target markets."',
      formal:
        'Sikap mendukung penulis (supportive attitude) ditunjukkan oleh pernyataan yang tegas merekomendasikan penggunaan iklan media sosial. Opsi B secara akurat mencerminkan kalimat pertama Paragraf 3 Text 1 yang menyebut iklan media sosial sebagai sebuah keharusan ("is a must") bagi bisnis yang ingin cepat menjangkau pasar sasaran baru. Opsi A hanya definisi netral yang keliru ("written"), opsi C bernada negatif ("irrelevant"), sedangkan opsi D dan E membicarakan surat kabar/radio yang tidak tepat. Oleh karena itu, jawabannya adalah B.',
      quickMethod:
        'Cari kalimat positif paling tegas tentang "social media advertising" -> kata "is a must" (sebuah keharusan) langsung membuktikan dukungan penuh penulis! Pilih B.',
    },
  },
  {
    number: 17,
    stimulusId: 'group3',
    category: 'Conclusion & Synthesis',
    difficultyLabel: 'Sukar',
    prompt: 'After reading the two texts, we can conclude the social media advertising...',
    options: [
      {
        key: 'A',
        text: 'Is to be avoided for planning and designing effective ads for intended audience',
      },
      {
        key: 'B',
        text: 'Has become less popular and can hardly reach the audience through their social media feeds.',
      },
      {
        key: 'C',
        text: 'Doesn’t accommodate the needs of Gen Z and millennials who consistently use social media for the discovery the most expensive products.',
      },
      {
        key: 'D',
        text: 'Is the most effective way for advertising in the digital era because of its economical value.',
      },
      {
        key: 'E',
        text: 'Has gained popularity among the elders who use social media to interact with others.',
      },
    ],
    correctAnswer: 'D',
    irt: { a: 1.48, b: 0.85, c: 0.2 },
    discussion: {
      aspect: 'Conclusion & Dual-Text Synthesis',
      evidence:
        'Text 1 Paragraf 2 ("cost-effective, offering the potential for high rates of return") dan Text 2 Paragraf 1 ("in an inexpensive way", "buy uncostly brands").',
      formal:
        'Kesimpulan gabungan dari dua teks harus konsisten dengan fakta pada keduanya. Baik Text 1 maupun Text 2 menekankan bahwa iklan media sosial bernilai ekonomis ("cost-effective" / "inexpensive") sekaligus efektif untuk menjangkau audiens di era digital apabila dirancang dengan strategi tepat. Opsi A bertolak belakang ("avoided"). Opsi B keliru karena umpan media sosial justru penuh iklan ("saturating"). Opsi C salah karena Gen Z & milenial adalah pengguna terbesar dan teks menyebut "uncostly brands", bukan produk termahal. Opsi E salah karena teks menyoroti Gen Z & milenial (68%), bukan lansia. Maka kesimpulan terbaik adalah D.',
      quickMethod:
        'Eliminasi fakta terbalik: avoided (A), less popular (B), most expensive (C), elders (E) semuanya salah total! Satu-satunya yang logis dan sesuai kedua teks adalah D.',
    },
  },
  {
    number: 18,
    stimulusId: 'group3',
    category: 'Explicit Information',
    difficultyLabel: 'Sedang',
    prompt: 'According to Text 1, the aims of using a variety of data sources for advertising are to . . .',
    options: [
      { key: 'A', text: 'reach the target audience and present customized messages' },
      { key: 'B', text: 'achieve the purpose and deliver the product personally' },
      { key: 'C', text: 'observe demographics and modify the users’ behaviour' },
      { key: 'D', text: 'mislead the audience and reduce the content for the users' },
      { key: 'E', text: 'show the quantity of the message and present disinterested messages' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.24, b: -0.05, c: 0.2 },
    discussion: {
      aspect: 'Explicit Information & Paraphrase',
      evidence:
        'Text 1 Paragraf 2 kalimat pertama: "By leveraging various data sources, advertisers are able to hyper-target their audiences and deliver personalized content..."',
      formal:
        'Pada kalimat pembuka Paragraf 2 Text 1 dijelaskan bahwa dengan memanfaatkan berbagai sumber data ("leveraging various data sources"), pengiklan mampu membidik audiens sasaran secara sangat spesifik ("hyper-target their audiences") dan menyajikan konten yang disesuaikan dengan demografi serta perilaku pengguna ("deliver personalized content"). Padanan makna langsungnya adalah "reach the target audience and present customized messages" (opsi A). Opsi B keliru karena bukan mengantarkan produk fisik secara pribadi; opsi C keliru karena tidak bertujuan memodifikasi perilaku; opsi D dan E bernada negatif dan keliru.',
      quickMethod:
        'Peta parafrasa cepat: hyper-target audiences = reach target audience; deliver personalized content = present customized messages -> langsung pilih A!',
    },
  },
  {
    number: 19,
    stimulusId: 'group3',
    category: 'Paraphrase & Restatement',
    difficultyLabel: 'Sukar',
    prompt:
      'Which of the following best restates the statement "Nonetheless, with so many social media advertisements saturating our feeds, standing out is the key" in Text 2. Paragraph 2?',
    options: [
      {
        key: 'A',
        text: 'Despite the users’ feeds that are saturating, social media advertisements keep mushrooming.',
      },
      {
        key: 'B',
        text: 'Although the key to extending social media advertisement is known, the user’s feeds keep saturating.',
      },
      {
        key: 'C',
        text: 'While the saturation of the social media advertisement in the user’s feed occurs, the number of ads keeps increasing.',
      },
      {
        key: 'D',
        text: 'Still, with the increasing number of users’ feeds, the social media advertisement that run out can saturate the users’ attention.',
      },
      {
        key: 'E',
        text: 'However, with the mushrooming of social media advertisement in the users’ feeds, only the most interesting can catch the users’ attention.',
      },
    ],
    correctAnswer: 'E',
    irt: { a: 1.52, b: 1.1, c: 0.2 },
    discussion: {
      aspect: 'Paraphrase & Restatement',
      evidence:
        'Text 2 Paragraf 2: "Nonetheless" (= However), "so many ads saturating our feeds" (= mushrooming in users\' feeds), "standing out is the key" (= only the most interesting can catch users\' attention).',
      formal:
        'Restatement yang baik wajib mempertahankan seluruh makna inti dan hubungan logis kalimat asli tanpa mengubah atau memotong pesan utamanya. Kalimat asli memuat tiga unsur penting: (1) konjungsi pertentangan "Nonetheless", (2) kondisi membanjirnya iklan di linimasa ("so many ... saturating our feeds"), dan (3) kesimpulan bahwa tampil menonjol adalah kunci keberhasilan ("standing out is the key"). Opsi A, B, dan C kehilangan makna "standing out" atau mengubah fokus sebab-akibatnya. Opsi D salah memaknai "run out" (habis) dan "increasing number of users\' feeds". Hanya opsi E yang menerjemahkan ketiga unsur tersebut secara utuh dan alami.',
      quickMethod:
        'Pecah 3 blok makna: Nonetheless -> However; saturating -> mushrooming; standing out -> catch the users\' attention. Hanya E yang punya ketiga blok lengkap!',
    },
  },
  {
    number: 20,
    stimulusId: 'group3',
    category: "Author's Purpose",
    difficultyLabel: 'Sukar',
    prompt: 'The author’s purpose of writing Text 2 is to . . .',
    options: [
      { key: 'A', text: 'shows the different ways that consumers create advertisements.' },
      { key: 'B', text: 'compare features of traditional and social media advertisements.' },
      { key: 'C', text: 'suggest how social media advertisements can work effectively.' },
      { key: 'D', text: 'persuade readers to use social media advertisements.' },
      { key: 'E', text: 'inform the readers how to increase saturation in social media' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.42, b: 0.65, c: 0.2 },
    discussion: {
      aspect: "Author's Purpose",
      evidence:
        'Text 2 Paragraf 1 bertanya efektivitas iklan, Paragraf 2 menekankan pentingnya eksekusi yang tepat ("crucial ... to get it right"), dan Paragraf 3 menutup dengan tiga prinsip utama optimalisasi.',
      formal:
        'Tujuan penulis ditentukan oleh alur argumen dari paragraf pembuka hingga penutup. Text 2 membuka dengan pertanyaan mengenai seberapa efektif iklan media sosial, lalu memaparkan realitas persaingan konten di linimasa, dan akhirnya menjawab pertanyaan tersebut melalui panduan optimalisasi berbasis data laporan terbaru serta tiga hal penting yang wajib diperhatikan. Jadi, maksud utama penulis adalah menyarankan cara agar iklan media sosial dapat bekerja secara efektif (opsi C). Opsi A salah karena konsumen bukan pembuat iklan. Opsi B terlalu sempit karena media tradisional hanya disebut sekilas. Opsi D kurang tepat karena fokusnya adalah strategi efektivitas, bukan sekadar membujuk. Opsi E keliru dan tidak logis.',
      quickMethod:
        'Cek kalimat pertama + kalimat terakhir Text 2: dibuka dengan "How effective...?" dan ditutup dengan "Here are three key things to keep in mind". Artinya memberi saran agar iklan efektif -> pilih C!',
    },
  },
];
