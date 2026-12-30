import { MotivationPair } from '../types/exam';

export const MOTIVATION_BY_VIEW: Record<string, MotivationPair> = {
  group1: {
    header: 'Bacaan boleh panjang, semangat menuju kampus impian jangan pendek!',
    footer: 'Jangan asal memilih jawaban, memilih jurusan saja perlu pertimbangan matang!',
  },
  group2: {
    header: 'Reading is tough, but regretting not trying is tougher!',
    footer: 'Otak boleh loading sejenak, asal jangan sampai timeout di ruang UTBK!',
  },
  group3: {
    header: 'Satu stimulus terpecahkan, satu langkah lebih dekat menuju PTN favorit!',
    footer: 'Keep calm, scan the evidence, and conquer SNBT 2027 like a champion!',
  },
  result: {
    header: 'Skor simulasi bukan vonis akhir, melainkan peta jalan menuju skor puncak!',
    footer: 'Evaluasi hari ini adalah tiket kemenanganmu di SNBT 2027 bersama Mister Jonas!',
  },
};

export const MOTIVATION_BY_QUESTION: Record<number, MotivationPair> = {
  1: {
    header: 'Fokus membaca fakta tersurat, bukan fokus mencari alasan!',
    footer: 'Jeli membaca satu kalimat kunci bisa menyelamatkan 1 poin emasmu!',
  },
  2: {
    header: 'Kosakata bukan untuk dihafal mentah, tapi dibaca dari konteks kalimatnya!',
    footer: 'Tebak makna dari teman-teman katanya di sebelah kiri dan kanan!',
  },
  3: {
    header: 'Relevansi itu penting — seperti jawabanmu yang harus nyambung dengan pertanyaan!',
    footer: 'Bandingkan semua pendapat satu per satu, eliminasi yang paling melenceng!',
  },
  4: {
    header: 'Jangan takut opini berbeda, cari siapa yang bawa bukti nyata!',
    footer: 'Bukti konkret selalu mengalahkan asumsi — itu aturan emas literasi!',
  },
  5: {
    header: 'Membaca nada penulis itu seperti peka membaca chat yang singkat!',
    footer: 'Perhatikan pilihan kata positif, netral, atau kritis untuk mengunci tone!',
  },
  6: {
    header: 'Dua teks sekaligus? Santai, cukup kuasai ide pokok tiap paragrafnya!',
    footer: 'Tarik napas dulu, lalu bedah kalimat pertama yang biasanya jadi kunci!',
  },
  7: {
    header: 'Kata ganti itu punya pemilik — mundur satu kalimat dan temukan tuan aslinya!',
    footer: 'Teliti membaca subjek sebelumnya supaya tidak salah menunjuk!',
  },
  8: {
    header: 'Fakta bisa dibuktikan dengan data, opini sering diawali harapan atau penilaian!',
    footer: 'Waspada kata kerja sikap seperti hope, believe, suggest, dan should!',
  },
  9: {
    header: 'Navigasi paragraf itu seperti GPS — langsung meluncur ke lokasi hasil temuan!',
    footer: 'Cari kata penanda findings, results, atau evaluation di setiap paragraf!',
  },
  10: {
    header: 'Menghubungkan dua teks melatih otak jadi analis kelas dunia!',
    footer: 'Tanyakan: apakah Teks 2 membantah, membandingkan, atau memperdalam Teks 1?',
  },
  11: {
    header: 'Cari titik temu kedua teks — seperti mencari kesamaan tanpa drama!',
    footer: 'Kata kunci yang muncul di kedua teks biasanya adalah jantung jawabannya!',
  },
  12: {
    header: 'Detail kecil sering jadi pembeda antara skor 600 dan skor 750+!',
    footer: 'Cek ejaan huruf demi huruf pada opsi jawaban yang mirip!',
  },
  13: {
    header: 'Satu keluarga kata bisa beda kelas — pilih bentuk yang paling pas!',
    footer: 'Uji makna frasa aslinya, jangan tertipu kemiripan bunyi opsi!',
  },
  14: {
    header: 'Angka dan persentase di teks adalah petunjuk harta karun paling jelas!',
    footer: 'Scan angka dengan cepat lalu baca kalimat di sekitarnya sampai tuntas!',
  },
  15: {
    header: 'Ide pokok bukan detail pinggiran, tapi payung besar yang menaungi semua paragraf!',
    footer: 'Cek apakah opsi yang kamu pilih terlalu sempit atau terlalu umum!',
  },
  16: {
    header: 'Sikap mendukung tampak dari kata tegas yang menyarankan atau memuji!',
    footer: 'Eliminasi opsi yang nadanya justru menyimpang dari isi bacaan!',
  },
  17: {
    header: 'Kesimpulan harus setia pada bukti dari kedua teks, bukan imajinasi!',
    footer: 'Singkirkan opsi yang mengandung kata ekstrem yang tidak didukung bacaan!',
  },
  18: {
    header: 'Pahami tujuan dari sebuah metode: untuk siapa dan apa hasil yang diharapkan?',
    footer: 'Cocokkan kata kunci data sources di teks dengan parafrasa opsi jawaban!',
  },
  19: {
    header: 'Parafrasa yang tepat menjaga makna asli walau bajunya diganti!',
    footer: 'Cek kata penghubung kontras dan hubungan sebab-akibat kalimat aslinya!',
  },
  20: {
    header: 'Soal terakhir! Tuntaskan dengan kepala dingin dan ketelitian penuh!',
    footer: 'Bukan soal tercepat, tetapi soal paling akurat yang mengantar ke kampus impian!',
  },
};

export function getSlideMotivation(groupId: string, activeQuestionNumber: number): MotivationPair {
  return (
    MOTIVATION_BY_QUESTION[activeQuestionNumber] ??
    MOTIVATION_BY_VIEW[groupId] ??
    MOTIVATION_BY_VIEW.group1
  );
}
