import { ExamQuestion, StimulusGroup } from '../types/exam';

export const GROUP_1_STIMULUS: StimulusGroup = {
  id: 'group1',
  order: 1,
  title: 'Stimulus 1 · Forum Discussion Thread',
  subtitle: 'Frugal Living & Practical Hacks (Questions 1–5)',
  sourcePages: 'Halaman 37 dari 46',
  type: 'forum-table',
  questionNumbers: [1, 2, 3, 4, 5],
  forumPosts: [
    {
      author: 'Harry',
      date: 'January 5, 2025.',
      content: 'Which frugal-hacks help you a great deal?',
    },
    {
      author: 'Brianna',
      date: 'January 5, 2025',
      content:
        'Pack your lunch for school or work instead of eating out. Make your coffee at home to prevent stopping on the way somewhere to buy  some. Anytime something needs to be repaired, watch a YouTube video first before calling a technician. Sometimes, it can be an easy-fix so that you can do it by yourself to save money. I have more tips, but I think I have made this answer long enough.',
    },
    {
      author: 'Yasmine',
      date: 'February 4, 2025',
      content:
        'Always ask yourself this question before buying anything: “Do Ineed it? What if I don\'t buy this one, and save the money for any other need?”',
    },
    {
      author: 'Baldwin',
      date: 'March 3, 2025',
      content:
        "You know what pathetic is. It means being poor when you're old, and you will be old someday. Learn how to live within your means and put your money back for retirement.",
    },
    {
      author: 'Christa',
      date: 'February 4, 2025',
      content:
        "Most of the “frugal hacks” you hear will be about ways to buy things cheaply. Those are great, but I've found that much of frugality comes down to self-control, i.e., not buying stuff you don't need. Also, self-control is a lot harder than just looking for  cheap stuff. For example, I want the latest smart phone, but my phone is still working very well. So, I don't buy a new one.",
    },
    {
      author: 'Dave',
      date: 'January 6, 2025',
      content:
        "Frugality means different things to different people. To me, it means not wasting something that can be reused or repurposed. I've taken this to a level that some people may consider extreme:I don't buy anything.",
    },
  ],
};

export const GROUP_1_QUESTIONS: ExamQuestion[] = [
  {
    number: 1,
    stimulusId: 'group1',
    category: 'Explicit Information',
    difficultyLabel: 'Mudah',
    prompt: 'Who explicitly suggests to live frugally by not purchasing any stuff?',
    options: [
      { key: 'A', text: 'Brianna' },
      { key: 'B', text: 'Yasmine' },
      { key: 'C', text: 'Baldwin' },
      { key: 'D', text: 'Christa' },
      { key: 'E', text: 'Dave' },
    ],
    correctAnswer: 'E',
    irt: { a: 1.05, b: -1.1, c: 0.2 },
    discussion: {
      aspect: 'Explicit Information & Supporting Details',
      evidence:
        'Dave - January 6, 2025: "I\'ve taken this to a level that some people may consider extreme:I don\'t buy anything."',
      formal:
        'Soal menanyakan siapa yang secara eksplisit menyarankan gaya hidup hemat dengan cara tidak membeli barang apa pun ("not purchasing any stuff"). Pada kiriman Brianna, fokusnya adalah membawa bekal, membuat kopi sendiri, dan memperbaiki barang lewat YouTube. Yasmine mengajak bertanya sebelum membeli sesuatu. Baldwin menekankan hidup sesuai kemampuan dan menabung untuk pensiun. Christa menyarankan pengendalian diri untuk tidak membeli barang yang TIDAK dibutuhkan ("not buying stuff you don\'t need"). Hanya Dave yang secara tegas dan ekstrem menyatakan "I don\'t buy anything" (tidak membeli apa pun). Oleh karena itu, jawaban yang tepat adalah E (Dave).',
      quickMethod:
        'Cari kata kunci "not purchasing ANY stuff" (tanpa pengecualian). Langsung scan kalimat terakhir tiap penulis: Dave = "I don\'t buy anything." Cocok 100%, kunci E!',
    },
  },
  {
    number: 2,
    stimulusId: 'group1',
    category: 'Vocabulary in Context',
    difficultyLabel: 'Mudah',
    prompt: "The word “frugality” in Dave's post is closest in meaning to …",
    options: [
      { key: 'A', text: 'modesty' },
      { key: 'B', text: 'simplicity' },
      { key: 'C', text: 'thriftiness' },
      { key: 'D', text: 'strictness' },
      { key: 'E', text: 'cheapness' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.15, b: -0.65, c: 0.2 },
    discussion: {
      aspect: 'Vocabulary in Context',
      evidence:
        'Dave: "Frugality means different things to different people. To me, it means not wasting something that can be reused or repurposed."',
      formal:
        'Kata "frugality" berasal dari kata sifat "frugal" yang bermakna hemat, cermat, dan bijak dalam menggunakan uang atau sumber daya tanpa pemborosan. Dalam konteks kiriman Dave, frugality dijelaskan sebagai "not wasting something that can be reused or repurposed" (tidak menyia-nyiakan barang yang masih bisa dipakai ulang). Padanan kata paling tepat dalam bahasa Inggris adalah "thriftiness" (sifat hemat/cermat). Opsi "modesty" berarti kesederhanaan sikap/rendah hati, "simplicity" berarti kesederhanaan umum, "strictness" berarti ketegasan/kekakuan, dan "cheapness" berkonotasi negatif (pelit/murahan). Jadi jawaban yang benar adalah C.',
      quickMethod:
        'Ingat sinonim wajib SNBT: frugal = thrifty = economical (hemat bijak). Jangan terkecoh dengan cheapness yang bernada negatif (pelit)! Langsung pilih C.',
    },
  },
  {
    number: 3,
    stimulusId: 'group1',
    category: 'Implicit Information & Inference',
    difficultyLabel: 'Sedang',
    prompt: "Who posted the least relevant answer to Harry 's question?",
    options: [
      { key: 'A', text: 'Brianna' },
      { key: 'B', text: 'Yasmine' },
      { key: 'C', text: 'Baldwin' },
      { key: 'D', text: 'Christa' },
      { key: 'E', text: 'Dave' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.25, b: 0.15, c: 0.2 },
    discussion: {
      aspect: 'Critical Reading & Relevance Evaluation',
      evidence:
        'Harry: "Which frugal-hacks help you a great deal?" vs. Baldwin: "You know what pathetic is. It means being poor when you\'re old..."',
      formal:
        'Pertanyaan pemantik dari Harry adalah meminta tips atau trik hemat yang praktis ("Which frugal-hacks help you a great deal?"). Brianna memberikan 3 trik nyata (bawa bekal, seduh kopi di rumah, belajar reparasi di YouTube). Yasmine memberi metode refleksi sebelum berbelanja. Christa memberi pendekatan pengendalian diri beserta contoh ponsel. Dave memaparkan prinsip memakai ulang barang. Sebaliknya, Baldwin hanya memberikan pernyataan bernada menyindir tentang menyedihkannya hidup miskin di masa tua serta nasihat umum menabung untuk pensiun tanpa membagikan satu pun "frugal hack" spesifik. Maka, jawaban paling kurang relevan adalah C (Baldwin).',
      quickMethod:
        'Cek pertanyaan utama: minta "frugal-hacks" (trik konkret). Scan cepat 5 balasan: hanya Baldwin yang langsung marah-marah soal masa tua tanpa memberi trik praktis. Jawab C!',
    },
  },
  {
    number: 4,
    stimulusId: 'group1',
    category: 'Explicit Information',
    difficultyLabel: 'Sedang',
    prompt: 'Who disapproved that being frugal is being cheap by giving evidence?',
    options: [
      { key: 'A', text: 'Brianna' },
      { key: 'B', text: 'Yasmine' },
      { key: 'C', text: 'Baldwin' },
      { key: 'D', text: 'Christa' },
      { key: 'E', text: 'Dave' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.2, b: 0.25, c: 0.2 },
    discussion: {
      aspect: 'Supporting Details & Evidence Identification',
      evidence:
        'Christa: "Most of the “frugal hacks” you hear will be about ways to buy things cheaply. ... For example, I want the latest smart phone, but my phone is still working very well. So, I don\'t buy a new one."',
      formal:
        'Pertanyaan menuntut identifikasi penulis yang menolak anggapan bahwa hidup hemat hanyalah soal mencari barang murah, sekaligus menyertakan bukti nyata ("by giving evidence"). Pada tabel diskusi, hanya Christa yang membandingkan konsep "buying things cheaply" dengan "self-control", lalu membuktikannya lewat contoh pribadi ("For example...") yaitu tidak membeli smartphone terbaru karena ponsel lamanya masih berfungsi baik. Dengan demikian, jawaban paling akurat adalah D (Christa).',
      quickMethod:
        'Kata kunci soal: "cheap" + "giving evidence" (= "For example"). Scan kata "cheaply" dan "For example" di tabel -> langsung ketemu Christa (D)!',
    },
  },
  {
    number: 5,
    stimulusId: 'group1',
    category: 'Author Attitude & Tone',
    difficultyLabel: 'Sedang',
    prompt: 'What is the tone of the thread regarding useful frugal hacks?',
    options: [
      { key: 'A', text: 'Supportive' },
      { key: 'B', text: 'Respectful' },
      { key: 'C', text: 'Indifferent' },
      { key: 'D', text: 'Sentimental' },
      { key: 'E', text: 'Complacent' },
    ],
    correctAnswer: 'A',
    irt: { a: 1.18, b: 0.45, c: 0.2 },
    discussion: {
      aspect: 'Tone & Overall Attitude',
      evidence:
        'Brianna ("I have more tips..."), Yasmine ("Always ask yourself..."), Christa ("Those are great..."), dan Dave berbagi cara praktis untuk saling membantu menghemat uang.',
      formal:
        'Tone (nada) keseluruhan sebuah utas diskusi dinilai dari kecenderungan umum para peserta dalam menanggapi topik utama ("useful frugal hacks"). Mayoritas peserta secara aktif menyumbangkan saran berguna, pengalaman pribadi, dan afirmasi positif untuk membantu penanya menerapkan gaya hidup hemat. Hal ini mencerminkan nada "Supportive" (mendukung dan membantu). Opsi "Respectful" kurang tepat karena komentar Baldwin cukup tajam/kasar ("pathetic"). Opsi "Indifferent" (acuh tak acuh), "Sentimental" (emosional/nostalgia), dan "Complacent" (berpuas diri) bertentangan dengan isi utas.',
      quickMethod:
        'Eliminasi nada negatif/tidak nyambung: acuh (C), baper (D), sombong/puas diri (E) gugur. Karena ada Baldwin yang agak ketus, "Respectful" (B) kurang kuat dibanding "Supportive" (A) yang menggambarkan aksi berbagi tips!',
    },
  },
];
