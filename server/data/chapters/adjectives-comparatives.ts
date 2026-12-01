import type { ServerChapter } from '../../../shared/schemas.js';

export const bab17AdjectivesComparatives: ServerChapter = {
  id: 'adjectives-comparatives',
  slug: 'adjectives-comparatives',
  order: 20,
  title: 'Kata Sifat & Perbandingan',
  titleEn: 'Adjectives, Comparatives & Adverbs of Frequency',
  description:
    'Urutan kata sifat sebelum kata benda, kata keterangan frekuensi (always–never), dan perbandingan (-er / more / -est / most).',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'adjectives-comparatives-m1',
      title: 'Urutan Kata Sifat & Kata Keterangan Frekuensi',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dalam bahasa Indonesia kita menyebut benda dulu lalu sifatnya (**"mobil merah"**). Dalam bahasa Inggris urutannya **dibalik**: **kata sifat dulu, baru kata benda** (**"red car"**).',
        },
        {
          type: 'formula',
          label: 'Urutan Kata Sifat (Adjective + Noun)',
          pattern: 'a / an / the + Kata Sifat (Adjective) + Kata Benda (Noun)',
          examples: [
            {
              en: 'She has a red car.',
              id: 'Dia memiliki sebuah mobil merah.',
            },
            {
              en: 'This is an interesting book.',
              id: 'Ini adalah sebuah buku yang menarik.',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Kata Keterangan Frekuensi (Adverbs of Frequency)',
        },
        {
          type: 'table',
          caption: 'Seberapa sering sesuatu dilakukan (sering dipakai di Simple Present)',
          headers: ['Kata', 'Perkiraan', 'Arti', 'Contoh'],
          rows: [
            ['always', '100%', 'selalu', 'I always brush my teeth.'],
            ['usually', '80%', 'biasanya', 'She usually wakes up at 6.'],
            ['often', '70%', 'sering', 'They often play football on Sundays.'],
            ['sometimes', '50%', 'kadang-kadang', 'We sometimes eat out.'],
            ['rarely', '15%', 'jarang', 'He rarely watches TV.'],
            ['never', '0%', 'tidak pernah', 'He never drinks coffee.'],
          ],
          audioColumns: [0, 3],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Posisi kata frekuensi: diletakkan **sebelum kata kerja aksi** (**I always study**), tetapi **setelah to be** (**She is always happy**).',
        },
      ],
    },
    {
      id: 'adjectives-comparatives-m2',
      title: 'Perbandingan Dasar (Comparative & Superlative)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Untuk membandingkan **2 hal** (lebih ... daripada), kita memakai **Comparative** (+ **than**). Untuk menyatakan **paling ...** di antara 3 hal atau lebih, kita memakai **Superlative** (diawali **the**).',
        },
        {
          type: 'table',
          caption: 'Aturan perubahan kata sifat',
          headers: ['Jenis Kata Sifat', 'Dasar', 'Comparative (Lebih)', 'Superlative (Paling)'],
          rows: [
            ['Pendek (1 suku kata)', 'tall / big', 'taller / bigger', 'the tallest / the biggest'],
            ['Berakhiran -y', 'happy / easy', 'happier / easier', 'the happiest / the easiest'],
            ['Panjang (2+ suku kata)', 'expensive', 'more expensive', 'the most expensive'],
            ['Tak beraturan', 'good', 'better', 'the best'],
            ['Tak beraturan', 'bad', 'worse', 'the worst'],
          ],
          audioColumns: [1, 2, 3],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Aturan ejaan CVC: kata sifat 1 suku kata berpola **konsonan-vokal-konsonan** menggandakan huruf akhirnya sebelum **-er / -est**. Contoh: **big → bigger → the biggest**, **hot → hotter → the hottest**.',
        },
        {
          type: 'example',
          en: 'Andi is taller than Budi.',
          id: 'Andi lebih tinggi daripada Budi.',
        },
        {
          type: 'example',
          en: 'This phone is more expensive than that one.',
          id: 'Ponsel ini lebih mahal daripada yang itu.',
        },
        {
          type: 'example',
          en: 'She is the best student in our class.',
          id: 'Dia adalah siswa terbaik di kelas kami.',
        },
        {
          type: 'example',
          en: 'This bag is as heavy as your bag.',
          id: 'Tas ini sama beratnya dengan tasmu.',
          note: 'Untuk perbandingan setara ("sama ... dengan"), gunakan pola: as + kata sifat + as.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Jangan menggabungkan **more** dengan **-er**! Salah: *"more taller"* atau *"more better"*. Benar: **taller** dan **better**.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'adjectives-comparatives-q1',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang benar untuk "sebuah rumah besar" adalah ...',
      options: [
        { id: 'A', text: 'a house big' },
        { id: 'B', text: 'a big house' },
        { id: 'C', text: 'house a big' },
        { id: 'D', text: 'big a house' },
      ],
      correctOptionId: 'B',
      explanation: 'Kata sifat selalu diletakkan sebelum kata benda: **a big house**.',
    },
    {
      id: 'adjectives-comparatives-q2',
      type: 'multiple_choice',
      prompt: 'My bag is ___ than your bag.',
      options: [
        { id: 'A', text: 'heavy' },
        { id: 'B', text: 'more heavy' },
        { id: 'C', text: 'heavier' },
        { id: 'D', text: 'the heaviest' },
      ],
      correctOptionId: 'C',
      explanation: '"heavy" berakhiran -y, sehingga bentuk comparative-nya menjadi **heavier**.',
    },
    {
      id: 'adjectives-comparatives-q3',
      type: 'multiple_choice',
      prompt: 'This laptop is ___ than that tablet.',
      options: [
        { id: 'A', text: 'expensiver' },
        { id: 'B', text: 'more expensive' },
        { id: 'C', text: 'most expensive' },
        { id: 'D', text: 'expensive' },
      ],
      correctOptionId: 'B',
      explanation: '"expensive" adalah kata sifat panjang (3 suku kata), jadi memakai **more expensive**.',
    },
    {
      id: 'adjectives-comparatives-q4',
      type: 'multiple_choice',
      prompt: 'Today’s weather is ___ than yesterday’s.',
      options: [
        { id: 'A', text: 'gooder' },
        { id: 'B', text: 'more good' },
        { id: 'C', text: 'better' },
        { id: 'D', text: 'best' },
      ],
      correctOptionId: 'C',
      explanation: 'Bentuk comparative tak beraturan dari "good" adalah **better**.',
    },
    {
      id: 'adjectives-comparatives-q5',
      type: 'multiple_choice',
      prompt: 'Mount Everest is ___ mountain in the world.',
      options: [
        { id: 'A', text: 'higher' },
        { id: 'B', text: 'the highest' },
        { id: 'C', text: 'most high' },
        { id: 'D', text: 'high' },
      ],
      correctOptionId: 'B',
      explanation: 'Menyatakan "paling tinggi" memakai superlative **the highest**.',
    },
    {
      id: 'adjectives-comparatives-q6',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat dengan posisi kata frekuensi yang benar.',
      options: [
        { id: 'A', text: 'She always is late.' },
        { id: 'B', text: 'She is late always.' },
        { id: 'C', text: 'She is always happy.' },
        { id: 'D', text: 'Always she is happy.' },
      ],
      correctOptionId: 'C',
      explanation: 'Kata frekuensi diletakkan **setelah to be**: **She is always happy.**',
    },
    {
      id: 'adjectives-comparatives-q7',
      type: 'multiple_choice',
      prompt: 'Bentuk comparative (lebih besar) dari kata sifat "big" adalah ...',
      options: [
        { id: 'A', text: 'biger' },
        { id: 'B', text: 'bigger' },
        { id: 'C', text: 'more big' },
        { id: 'D', text: 'biggest' },
      ],
      correctOptionId: 'B',
      explanation: '"big" adalah 1 suku kata berpola konsonan-vokal-konsonan, jadi huruf g digandakan: **bigger**.',
    },
    {
      id: 'adjectives-comparatives-q8',
      type: 'multiple_choice',
      prompt: 'Bentuk superlative (paling baik) dari kata sifat "good" adalah ...',
      options: [
        { id: 'A', text: 'the goodest' },
        { id: 'B', text: 'the most good' },
        { id: 'C', text: 'the best' },
        { id: 'D', text: 'the better' },
      ],
      correctOptionId: 'C',
      explanation: 'Bentuk superlative tak beraturan dari "good" adalah **the best**.',
    },
    {
      id: 'adjectives-comparatives-q9',
      type: 'multiple_choice',
      prompt: 'Andi is ___ than Budi.',
      options: [
        { id: 'A', text: 'taller' },
        { id: 'B', text: 'more tall' },
        { id: 'C', text: 'tallest' },
        { id: 'D', text: 'tall' },
      ],
      correctOptionId: 'A',
      explanation: 'Comparative dari "tall" adalah **taller**.',
    },
    {
      id: 'adjectives-comparatives-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Saya selalu belajar bahasa Inggris." adalah ...',
      options: [
        { id: 'A', text: 'I study always English.' },
        { id: 'B', text: 'Always I study English.' },
        { id: 'C', text: 'I am always study English.' },
        { id: 'D', text: 'I always study English.' },
      ],
      correctOptionId: 'D',
      explanation: 'Kata frekuensi **always** diletakkan sebelum kata kerja aksi **study**: **I always study English.**',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Adjectives: order; Comparison: adjectives; Adverbs of frequency.',
    'British Council LearnEnglish: Comparative and superlative adjectives; Adverbs of frequency.',
  ],
};
