export type SpeechLanguage = 'en-US' | 'en-GB' | 'id-ID';

export interface SpeechSegment {
  text: string;
  lang: 'en-US' | 'id-ID';
}

const INDONESIAN_MARKERS = new Set([
  'yang', 'dan', 'atau', 'dalam', 'dengan', 'adalah', 'untuk', 'pada', 'dari',
  'tidak', 'bukan', 'karena', 'sehingga', 'bahwa', 'menunjukkan', 'menyatakan',
  'jawaban', 'pilihan', 'opsi', 'benar', 'salah', 'soal', 'teks', 'paragraf',
  'bacaan', 'pembahasan', 'formal', 'cepat', 'strategi', 'cari', 'kata', 'kunci',
  'artinya', 'makna', 'merujuk', 'kalimat', 'penulis', 'tujuan', 'nada', 'sikap',
  'kesimpulan', 'bukti', 'secara', 'eksplisit', 'implisit', 'jelas', 'paling',
  'lebih', 'hanya', 'tetapi', 'namun', 'sedangkan', 'seperti', 'yaitu', 'yakni',
  'berdasarkan', 'langsung', 'cocok', 'konteks', 'tersebut', 'bisa', 'dapat',
  'perlu', 'jangan', 'semangat', 'kamu', 'kita', 'mereka', 'ia', 'itu', 'ini',
  'juga', 'sudah', 'akan', 'kalau', 'jika', 'bila', 'maka', 'agar', 'supaya',
  'sangat', 'terlalu', 'mengapa', 'apa', 'siapa', 'bagaimana', 'saat', 'ketika',
  'menjelaskan', 'menyebutkan', 'memiliki', 'menjadi', 'membuat', 'membeli',
  'hemat', 'menabung', 'diskusi', 'pertanyaan', 'langkah', 'eliminasi', 'fokus',
  'mudah', 'sulit', 'tinggi', 'rendah', 'tepat', 'kurang', 'tidaklah', 'tanpa',
  'antara', 'keduanya', 'sama', 'berbeda', 'penelitian', 'otak', 'aktor', 'iklan',
  'media', 'sosial', 'pengguna', 'produk', 'data', 'audiens', 'target', 'biaya',
  'efektif', 'murah', 'mahal', 'menarik', 'perhatian', 'pendapat', 'fakta', 'opini',
  'harapan', 'peneliti', 'hubungan', 'melainkan', 'padahal', 'meskipun', 'walaupun',
]);

const ENGLISH_MARKERS = new Set([
  'the', 'and', 'of', 'to', 'in', 'is', 'that', 'for', 'it', 'as', 'with', 'are',
  'be', 'this', 'by', 'on', 'not', 'or', 'from', 'at', 'which', 'have', 'they',
  'their', 'can', 'when', 'who', 'what', 'how', 'your', 'you', 'will', 'would',
  'about', 'also', 'more', 'some', 'such', 'other', 'than', 'then', 'into',
  'only', 'could', 'should', 'these', 'those', 'between', 'through', 'because',
  'while', 'where', 'before', 'after', 'always', 'never', 'really', 'most',
  'very', 'just', 'make', 'used', 'using', 'shows', 'showed', 'suggests',
  'means', 'refers', 'found', 'study', 'actors', 'brain', 'character', 'theatre',
  'cognitive', 'empathy', 'frugal', 'frugality', 'social', 'media', 'advertising',
  'advertisements', 'users', 'brands', 'audience', 'platforms', 'content',
  'paragraph', 'following', 'closest', 'meaning', 'statement', 'passage',
  'author', 'purpose', 'tone', 'attitude', 'opinion', 'conclude', 'restates',
  'evaluate', 'performance', 'suppress', 'everyday', 'self', 'buy', 'buying',
  'cheap', 'cheaply', 'money', 'retirement', 'self-control', 'working', 'well',
  'researchers', 'neuroscientists', 'flute', 'shakespeare', 'midsummer', 'night',
  'dream', 'effective', 'cost-effective', 'personalized', 'demography',
  'behaviour', 'saturated', 'saturating', 'feeds', 'standing', 'out', 'key',
]);

/**
 * Classifies a text snippet as English or Indonesian based on lexical frequency markers.
 */
export function detectTextLanguage(text: string): 'en-US' | 'id-ID' {
  const words = text
    .toLowerCase()
    .replace(/[^a-z\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  if (words.length === 0) {
    return 'en-US';
  }

  let idScore = 0;
  let enScore = 0;

  for (const w of words) {
    if (INDONESIAN_MARKERS.has(w)) {
      idScore += 1;
    }
    if (ENGLISH_MARKERS.has(w)) {
      enScore += 1;
    }
  }

  if (idScore === 0 && enScore === 0) {
    return 'en-US';
  }

  return idScore >= enScore ? 'id-ID' : 'en-US';
}

/**
 * Splits mixed Indonesian-English text (especially discussions quoting English sentences)
 * into language-tagged segments so the narrator switches voice naturally.
 */
export function segmentMixedLanguageText(
  text: string,
  preferredEnglish: 'en-US' | 'en-GB' = 'en-US'
): SpeechSegment[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  // Split by quoted phrases ("..." or “...”) which often hold verbatim English quotes inside Indonesian text
  const parts = trimmed.split(/([“"][^”"]{4,}[”"])/g).filter((p) => p.trim().length > 0);
  const rawSegments: SpeechSegment[] = [];

  for (const part of parts) {
    const clean = part.trim();
    if (!clean) continue;
    const isQuoted =
      (clean.startsWith('"') && clean.endsWith('"')) ||
      (clean.startsWith('“') && clean.endsWith('”'));

    const unquoted = isQuoted ? clean.slice(1, -1).trim() : clean;
    if (!unquoted) continue;

    // For longer unquoted blocks, split by sentence boundaries to keep switching smooth
    if (!isQuoted && unquoted.length > 220) {
      const sentences = unquoted.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [unquoted];
      for (const s of sentences) {
        const st = s.trim();
        if (!st) continue;
        const lang = detectTextLanguage(st);
        rawSegments.push({
          text: st,
          lang: lang === 'en-US' ? (preferredEnglish === 'en-GB' ? 'en-US' : 'en-US') : 'id-ID',
        });
      }
    } else {
      const detected = detectTextLanguage(unquoted);
      rawSegments.push({
        text: unquoted,
        lang: detected,
      });
    }
  }

  // Merge adjacent segments of the same language for smoother cadence
  const merged: SpeechSegment[] = [];
  for (const seg of rawSegments) {
    const prev = merged[merged.length - 1];
    if (prev && prev.lang === seg.lang && prev.text.length + seg.text.length < 350) {
      prev.text = `${prev.text} ${seg.text}`;
    } else {
      merged.push({ ...seg });
    }
  }

  return merged;
}

/**
 * Picks the best available SpeechSynthesisVoice for a requested locale.
 */
export function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: SpeechLanguage
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  const langPrefix = targetLang.split('-')[0].toLowerCase();
  const exact = voices.filter((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
  const prefix = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
  const pool = exact.length > 0 ? exact : prefix;

  if (!pool.length) {
    return null;
  }

  // Prefer natural/neural/Google voices over robotic default voices
  const preferredKeywords = ['natural', 'neural', 'google', 'samantha', 'daniel', 'serena', 'damayanti', 'ardi', 'gadis', 'premium'];
  for (const kw of preferredKeywords) {
    const match = pool.find((v) => v.name.toLowerCase().includes(kw));
    if (match) return match;
  }

  return pool[0];
}
