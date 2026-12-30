import { ExamQuestion } from '../types/exam';

export const GROUP_2_QUESTIONS: ExamQuestion[] = [
  {
    number: 6,
    stimulusId: 'group2',
    category: 'Explicit Information',
    difficultyLabel: 'Mudah',
    prompt: 'In reference to Text 1, the cognitive empathy _______',
    options: [
      {
        key: 'A',
        text: 'is an important capacity for actors to supress their everyday self to create and perform a new character',
      },
      {
        key: 'B',
        text: 'disregards history, motivations, beliefs and values of a new character',
      },
      {
        key: 'C',
        text: 'enables actors to use several brain regions to be professional acting coaches',
      },
      {
        key: 'D',
        text: 'is a simulation implemented by actors to answer questions from others’ perspectives',
      },
      {
        key: 'E',
        text: 'deactivates an actor’s brain regions to process information contained within a script',
      },
    ],
    correctAnswer: 'A',
    irt: { a: 1.12, b: -0.95, c: 0.2 },
    discussion: {
      aspect: 'Explicit Information & Main Definition',
      evidence:
        'Text 1 Paragraf 1 kalimat pertama: menjelaskan definisi cognitive empathy sebagai kemampuan penting bagi aktor untuk menekan diri sehari-hari demi menciptakan dan memerankan karakter baru.',
      formal:
        'Berdasarkan kalimat pembuka Text 1 Paragraf 1, empati kognitif ("cognitive empathy") didefinisikan sebagai kemampuan untuk merepresentasikan kondisi mental orang lain dengan cara menekan diri sehari-hari ("suppressing their everyday self"), dan hal ini bersifat esensial bagi seorang aktor untuk menciptakan serta menampilkan karakter baru. Opsi B salah karena proses tersebut justru mengeksplorasi (bukan mengabaikan) sejarah, motivasi, keyakinan, dan nilai karakter. Opsi C salah karena tidak membahas profesi "acting coaches". Opsi D dan E mendistorsi informasi paragraf kedua. Dengan demikian, jawaban yang benar adalah A.',
      quickMethod:
        'Cocokkan subjek "cognitive empathy" dengan kalimat pertama Text 1: essential = important capacity, suppressing everyday self, create & perform a new character -> langsung cocok dengan A!',
    },
  },
  {
    number: 7,
    stimulusId: 'group2',
    category: 'Reference Words',
    difficultyLabel: 'Mudah',
    prompt: 'The italicized word “They” in Text 2 Paragraph 1 refers to ….',
    italicWordInPrompt: 'They',
    options: [
      { key: 'A', text: 'Actors' },
      { key: 'B', text: 'the fundamental mechanisms' },
      { key: 'C', text: 'researchers' },
      { key: 'D', text: 'interactive productions' },
      { key: 'E', text: 'autistic individuals' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.08, b: -0.8, c: 0.2 },
    discussion: {
      aspect: 'Reference Words (Pronoun Resolution)',
      evidence:
        'Text 2 Paragraf 1 kalimat ke-3: menyebutkan "Researchers in this study worked in collaboration with Flute Theatre." Kalimat berikutnya memakai kata ganti "They".',
      formal:
        'Kata ganti orang ketiga jamak "They" selalu merujuk pada kata benda jamak yang menjadi subjek utama pada kalimat tepat sebelumnya. Pada kalimat ketiga Paragraf 1 Text 2 disebutkan subjek jamak "Researchers in this study" yang bekerja sama dengan Flute Theatre. Kalimat selanjutnya menyatakan bahwa mereka ("They") merancang produksi interaktif Shakespeare serta memakai permainan drama sensoris. Opsi A (Actors) dan B (fundamental mechanisms) berada lebih jauh di awal paragraf dan tidak logis melakukan produksi penelitian, sedangkan D dan E justru menjadi objek. Jadi, jawaban yang benar adalah C (researchers).',
      quickMethod:
        'Rumus reference: mundur 1 kalimat ke belakang! Subjek sebelum kata "They" adalah "Researchers" -> otomatis pilih C!',
    },
  },
  {
    number: 8,
    stimulusId: 'group2',
    category: 'Author Attitude & Tone',
    difficultyLabel: 'Sedang',
    prompt: 'Which of the following sentences from Text 2 is an opinion?',
    options: [
      {
        key: 'A',
        text: 'According to a recent study, when actors take on a new character, they need to be able to suppress their everyday self.',
      },
      {
        key: 'B',
        text: 'They used a series of sensory drama games, known as the Hunter Heartbeat Method.',
      },
      {
        key: 'C',
        text: 'The findings showed that when the actors heard their own name during the performance, their response was suppressed in the left anterior prefrontal cortex of the brain.',
      },
      {
        key: 'D',
        text: 'The same result was witnessed consistently in six actors who were tested when rehearsing several times over a week.',
      },
      {
        key: 'E',
        text: 'We hope that this study will help us understand what theatre training does to the brain and to build new connections between neuroscientists and theatre professionals.',
      },
    ],
    correctAnswer: 'E',
    irt: { a: 1.3, b: -0.35, c: 0.2 },
    discussion: {
      aspect: 'Fact vs. Opinion Distinction',
      evidence:
        'Text 2 Paragraf 4 kalimat terakhir diawali ungkapan subjektif "We hope that this study will help us...".',
      formal:
        'Sebuah kalimat digolongkan sebagai fakta apabila berisi data terukur, metode yang sudah dilaksanakan, atau hasil observasi eksperimen yang dapat diverifikasi secara objektif (sebagaimana opsi A, B, C, dan D). Sebaliknya, opsi E diawali frasa "We hope that..." yang menyatakan harapan, ekspektasi masa depan, dan sikap subjektif peneliti sehingga tidak dapat dibuktikan benar atau salah saat itu juga. Oleh sebab itu, kalimat opini ditunjukkan oleh opsi E.',
      quickMethod:
        'Cari kata penanda opini/harapan: hope, believe, think, expect, should, might! Hanya opsi E yang memuat kata "hope" -> langsung kunci E!',
    },
  },
  {
    number: 9,
    stimulusId: 'group2',
    category: 'Text Structure & Relation',
    difficultyLabel: 'Sedang',
    prompt: 'The results of the evaluation of actors’ brain activity when performing a character can be found in ….',
    options: [
      { key: 'A', text: 'Text 1 Paragraph 1 and Text 2 Paragraph 1' },
      { key: 'B', text: 'Text 1 Paragraph 2 and Text 2 Paragraph 3' },
      { key: 'C', text: 'Text 1 Paragraph 1 and Text 2 Paragraph 3' },
      { key: 'D', text: 'Text 1 Paragraph 2 and Text 2 Paragraph 4' },
      { key: 'E', text: 'Text 1 Paragraph 1 and Text 2 Paragraph 2' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.28, b: 0.2, c: 0.2 },
    discussion: {
      aspect: 'Text Structure & Locating Information',
      evidence:
        'Text 1 Paragraf 2 memuat "Findings show..." dan deaktivasi area otak; Text 2 Paragraf 3 memuat "The findings showed..." terkait respons korteks prefrontal.',
      formal:
        'Soal menanyakan lokasi paragraf yang memaparkan hasil evaluasi aktivitas otak aktor saat memerankan karakter pada kedua bacaan. Pada Text 1, Paragraf 1 berisi pengenalan konsep empati kognitif, sedangkan Paragraf 2 menyajikan hasil temuan studi (beberapa area otak dinonaktifkan saat aktor menjawab dari sudut pandang karakter). Pada Text 2, Paragraf 1 dan 2 menjelaskan latar belakang serta alat penelitian, Paragraf 3 memaparkan temuan spesifik ("The findings showed..."), dan Paragraf 4 berisi penutup serta harapan peneliti. Jadi, pasangan paragraf yang benar adalah B.',
      quickMethod:
        'Scan kata sinyal hasil evaluasi: "Findings show" (T1P2) dan "The findings showed" (T2P3). Duet lokasi ini tepat di opsi B!',
    },
  },
  {
    number: 10,
    stimulusId: 'group2',
    category: 'Text Structure & Relation',
    difficultyLabel: 'Sukar',
    prompt: 'What is the relationship between Texts 1 and 2?',
    options: [
      {
        key: 'A',
        text: 'Text 1 argues the importance of using cognitive empathy for acting, which is criticized by Text 2.',
      },
      {
        key: 'B',
        text: 'Text 1 explains how the brain works when an actor performs a character and Text 2 compares the devices used in the study.',
      },
      {
        key: 'C',
        text: 'Both texts explain the mechanisms of the human brain, but they focus on different participants.',
      },
      {
        key: 'D',
        text: 'Text 1 explains that in the character-creation process, an actor suppresses their self-processing, and Text 2 further elaborates the brain mechanisms.',
      },
      {
        key: 'E',
        text: 'Texts 1 and 2 explain how creating and performing a new character using cognitive empathy can help actors to be more professional.',
      },
    ],
    correctAnswer: 'D',
    irt: { a: 1.45, b: 0.78, c: 0.2 },
    discussion: {
      aspect: 'Intertextual Logical Relationship',
      evidence:
        'Text 1 Paragraf 2 menyimpulkan penekanan pemrosesan diri (self-processing), lalu Text 2 merinci eksperimen dan mekanisme otak pada korteks prefrontal anterior kiri.',
      formal:
        'Kedua teks saling mendukung dan melengkapi, bukan bertentangan. Text 1 fokus menjelaskan bahwa proses penciptaan karakter melibatkan empati kognitif yang menekan pemrosesan diri sendiri ("suppression of self-processing"). Text 2 memperdalam topik yang sama melalui studi kolaborasi bersama Flute Theatre dengan alat pencitraan otak untuk menjelaskan mekanisme otak secara lebih spesifik saat aktor tampil. Opsi A salah karena Text 2 tidak mengkritik Text 1. Opsi B salah karena Text 2 tidak membandingkan perangkat. Opsi C salah karena keduanya berfokus pada aktor. Opsi E salah karena tidak berorientasi pada tips menjadi aktor profesional. Jawaban tepat adalah D.',
      quickMethod:
        'Hubungan T1 & T2 jelas SEJALAN (memperkuat). Eliminasi yang mengontraskan ("criticized", A), melenceng ("compares devices", B; "different participants", C; "professional", E). Sisa jawaban paling akurat: D!',
    },
  },
  {
    number: 11,
    stimulusId: 'group2',
    category: 'Conclusion & Synthesis',
    difficultyLabel: 'Mudah',
    prompt: 'Both passages agree that when an actor performs a character, he _____ his everyday self',
    options: [
      { key: 'A', text: 'performs' },
      { key: 'B', text: 'arranges' },
      { key: 'C', text: 'suppresses' },
      { key: 'D', text: 'adds up' },
      { key: 'E', text: 'stimulate' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.15, b: -0.7, c: 0.2 },
    discussion: {
      aspect: 'Synthesis of Dual Passages',
      evidence:
        'Text 1 Paragraf 1 dan Text 2 Paragraf 1 sama-sama menggunakan ungkapan "suppress their everyday self".',
      formal:
        'Kedua bacaan secara eksplisit sepakat mengenai mekanisme dasar yang terjadi ketika aktor memasuki suatu peran, yakni menekan identitas kesehariannya ("suppress their everyday self"). Dengan subjek tunggal "he", kata kerja bentuk ketiga tunggal yang tepat secara tata bahasa maupun makna adalah "suppresses". Opsi lainnya ("performs", "arranges", "adds up", "stimulate") bertentangan dengan fakta teks dan sebagian tidak sesuai secara gramatikal. Maka jawaban yang benar adalah C.',
      quickMethod:
        'Cari frasa kembar di kalimat pertama Text 1 & Text 2: "suppress their everyday self". Pasangkan dengan subjek "he" -> compresses/suppresses = C!',
    },
  },
  {
    number: 12,
    stimulusId: 'group2',
    category: 'Explicit Information',
    difficultyLabel: 'Sedang',
    prompt: 'What Shakespeare’s story is used by the researchers to evaluate the brain activity of the actors?',
    options: [
      { key: 'A', text: 'Dream' },
      { key: 'B', text: 'Night’s dream' },
      { key: 'C', text: 'Midsummer Night’s' },
      { key: 'D', text: 'A Midsummer Night’s Dream' },
      { key: 'E', text: 'A Midsummer’s Dream' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.1, b: -0.5, c: 0.2 },
    discussion: {
      aspect: 'Explicit Information & Precision Reading',
      evidence:
        'Text 2 Paragraf 2 menyebutkan judul lengkap drama Shakespeare: "A Midsummer Night\'s Dream".',
      formal:
        'Pada bagian akhir Paragraf 2 Text 2, disebutkan secara eksplisit bahwa perangkat pencitraan otak dan pengukuran fisiologis dipakai untuk mengevaluasi aktivitas otak aktor saat melatih adegan dari karya Shakespeare berjudul "A Midsummer Night\'s Dream". Opsi A, B, dan C tidak lengkap, sedangkan opsi E memiliki susunan kata yang salah ("Midsummer\'s" tanpa kata "Night"). Oleh karena itu, jawaban paling akurat adalah D.',
      quickMethod:
        'Judul resmi karya Shakespeare selalu utuh 4 kata: A + Midsummer + Night\'s + Dream. Hati-hati jebakan opsi E! Pilih D.',
    },
  },
];
