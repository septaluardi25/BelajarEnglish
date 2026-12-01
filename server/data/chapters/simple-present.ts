import type { ServerChapter } from '../../../shared/schemas.js';

export const bab08SimplePresent: ServerChapter = {
  id: 'simple-present',
  slug: 'simple-present',
  order: 12,
  title: 'Simple Present Tense',
  titleEn: 'Simple Present Tense',
  estimatedMinutes: 30,
  description:
    'Membicarakan kebiasaan, fakta umum, dan jadwal di masa sekarang.',
  lessons: [
    {
      id: 'simple-present-m1',
      title: 'Fungsi dan Kalimat Positif',
      blocks: [
        {
          type: 'paragraph',
          text: 'Simple Present Tense dipakai untuk:',
        },
        {
          type: 'table',
          caption: 'Fungsi Simple Present',
          headers: ['Fungsi', 'Contoh', 'Arti'],
          rows: [
            [
              'Kebiasaan / rutinitas',
              'I drink milk every morning.',
              'Saya minum susu setiap pagi.',
            ],
            [
              'Fakta / kebenaran umum',
              'The sun rises in the east.',
              'Matahari terbit di timur.',
            ],
            [
              'Jadwal tetap',
              'The train leaves at seven.',
              'Kereta berangkat pukul tujuh.',
            ],
          ],
          audioColumns: [1],
        },
        {
          type: 'formula',
          label: 'Kalimat positif',
          pattern: 'I / You / We / They + kata kerja dasar (V1)',
          examples: [
            {
              en: 'I play football every Sunday.',
              id: 'Saya bermain sepak bola setiap hari Minggu.',
            },
            {
              en: 'They live in Surabaya.',
              id: 'Mereka tinggal di Surabaya.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat positif (orang ketiga tunggal)',
          pattern: 'He / She / It + V1 + s/es',
          examples: [
            {
              en: 'She plays the piano.',
              id: 'Dia (perempuan) bermain piano.',
            },
            {
              en: 'My father works in a bank.',
              id: 'Ayah saya bekerja di bank.',
            },
          ],
        },
        {
          type: 'table',
          caption: 'Aturan menambah s/es untuk he/she/it',
          headers: ['Dasar', '+ s/es', 'Aturan'],
          rows: [
            ['work', 'works', 'umumnya + s'],
            ['go', 'goes', 'berakhiran o, s, sh, ch, x + es'],
            ['watch', 'watches', 'berakhiran o, s, sh, ch, x + es'],
            ['study', 'studies', 'konsonan + y → ies'],
            ['play', 'plays', 'vokal + y → + s'],
            ['have', 'has', 'tidak beraturan'],
          ],
          audioColumns: [0, 1],
        },
        {
          type: 'heading',
          text: 'Kata keterangan frekuensi',
        },
        {
          type: 'paragraph',
          text: 'Kata seperti **always** (selalu), **usually** (biasanya), **often** (sering), **sometimes** (kadang-kadang), dan **never** (tidak pernah) diletakkan **sebelum kata kerja utama**, tetapi **setelah to be**.',
        },
        {
          type: 'example',
          en: 'I always get up early.',
          id: 'Saya selalu bangun pagi.',
        },
        {
          type: 'example',
          en: 'She is never late.',
          id: 'Dia (perempuan) tidak pernah terlambat.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Keterangan waktu yang sering dipakai: **every day** (setiap hari), **every week** (setiap minggu), **on Mondays** (setiap hari Senin), **twice a week** (dua kali seminggu).',
        },
      ],
    },
    {
      id: 'simple-present-m2',
      title: 'Kalimat Negatif dan Tanya',
      blocks: [
        {
          type: 'formula',
          label: 'Kalimat negatif',
          pattern: "Subjek + do not (don't) / does not (doesn't) + V1",
          examples: [
            { en: "I don't like coffee.", id: 'Saya tidak suka kopi.' },
            {
              en: "He doesn't eat meat.",
              id: 'Dia (laki-laki) tidak makan daging.',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Setelah **does / doesn\'t**, kata kerja kembali ke bentuk dasar (tanpa s/es). Salah: "He doesn\'t eats". Benar: **He doesn\'t eat**. Jangan juga menulis "He don\'t".',
        },
        {
          type: 'formula',
          label: 'Kalimat tanya',
          pattern: 'Do / Does + subjek + V1 ...?',
          examples: [
            {
              en: 'Do you speak English?',
              id: 'Apakah kamu berbicara bahasa Inggris?',
            },
            {
              en: 'Does she live here?',
              id: 'Apakah dia (perempuan) tinggal di sini?',
            },
          ],
        },
        {
          type: 'example',
          en: "Yes, I do. / No, she doesn't.",
          id: 'Ya, (saya berbicara bahasa Inggris). / Tidak, (dia tidak tinggal di sini).',
          audioText: "Yes, I do. No, she doesn't.",
        },
        {
          type: 'heading',
          text: 'Pertanyaan dengan kata tanya',
        },
        {
          type: 'example',
          en: 'Where do you live?',
          id: 'Di mana kamu tinggal?',
        },
        {
          type: 'example',
          en: 'What does your mother do?',
          id: 'Apa pekerjaan ibumu?',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'simple-present-q1',
      type: 'multiple_choice',
      prompt: 'She ___ to school every day.',
      options: [
        { id: 'A', text: 'go' },
        { id: 'B', text: 'goes' },
        { id: 'C', text: 'going' },
        { id: 'D', text: 'gos' },
      ],
      correctOptionId: 'B',
      explanation:
        'Subjek "she" memakai V1 + s/es. "go" berakhiran o, jadi **goes**.',
    },
    {
      id: 'simple-present-q2',
      type: 'multiple_choice',
      prompt: 'My father ___ coffee every morning.',
      options: [
        { id: 'A', text: 'drink' },
        { id: 'B', text: 'drinking' },
        { id: 'C', text: 'is drink' },
        { id: 'D', text: 'drinks' },
      ],
      correctOptionId: 'D',
      explanation: '"My father" = he, jadi kata kerja ditambah s: **drinks**.',
    },
    {
      id: 'simple-present-q3',
      type: 'multiple_choice',
      prompt: 'They ___ like spicy food.',
      options: [
        { id: 'A', text: "don't" },
        { id: 'B', text: "doesn't" },
        { id: 'C', text: "isn't" },
        { id: 'D', text: 'not' },
      ],
      correctOptionId: 'A',
      explanation: 'Subjek "they" memakai **don\'t** untuk kalimat negatif.',
    },
    {
      id: 'simple-present-q4',
      type: 'multiple_choice',
      prompt: '___ he play football?',
      options: [
        { id: 'A', text: 'Do' },
        { id: 'B', text: 'Is' },
        { id: 'C', text: 'Does' },
        { id: 'D', text: 'Are' },
      ],
      correctOptionId: 'C',
      explanation: 'Kalimat tanya dengan subjek "he" diawali **Does**.',
    },
    {
      id: 'simple-present-q5',
      type: 'multiple_choice',
      prompt: 'Water ___ at 100 degrees Celsius.',
      options: [
        { id: 'A', text: 'boils' },
        { id: 'B', text: 'boil' },
        { id: 'C', text: 'is boil' },
        { id: 'D', text: 'boiling' },
      ],
      correctOptionId: 'A',
      explanation: 'Ini fakta umum. "Water" = it, jadi **boils**.',
    },
    {
      id: 'simple-present-q6',
      type: 'multiple_choice',
      prompt: 'Rina ___ English on Mondays and Wednesdays.',
      options: [
        { id: 'A', text: 'studys' },
        { id: 'B', text: 'study' },
        { id: 'C', text: 'studying' },
        { id: 'D', text: 'studies' },
      ],
      correctOptionId: 'D',
      explanation: '"study" berakhiran konsonan + y, berubah menjadi **studies**.',
    },
    {
      id: 'simple-present-q7',
      type: 'multiple_choice',
      prompt: 'He ___ TV every night.',
      options: [
        { id: 'A', text: 'watch' },
        { id: 'B', text: 'watches' },
        { id: 'C', text: 'watchs' },
        { id: 'D', text: 'watching' },
      ],
      correctOptionId: 'B',
      explanation: '"watch" berakhiran ch, jadi untuk subjek "He" ditambah es: **watches**.',
    },
    {
      id: 'simple-present-q8',
      type: 'multiple_choice',
      prompt: 'Bentuk negatif yang benar dari "She likes apples." adalah ...',
      options: [
        { id: 'A', text: "She doesn't likes apples." },
        { id: 'B', text: "She don't like apples." },
        { id: 'C', text: "She doesn't like apples." },
        { id: 'D', text: 'She is not like apples.' },
      ],
      correctOptionId: 'C',
      explanation:
        'Pakai **doesn\'t** dan kembalikan kata kerja ke bentuk dasar: **like**.',
    },
    {
      id: 'simple-present-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk kalimat tanya yang benar dari "You live in Bandung." adalah ...',
      options: [
        { id: 'A', text: 'Do you live in Bandung?' },
        { id: 'B', text: 'Does you live in Bandung?' },
        { id: 'C', text: 'Are you live in Bandung?' },
        { id: 'D', text: 'Live you in Bandung?' },
      ],
      correctOptionId: 'A',
      explanation: 'Subjek "you" memakai **Do** di awal kalimat tanya.',
    },
    {
      id: 'simple-present-q10',
      type: 'multiple_choice',
      prompt: 'My sister ___ a new bag.',
      options: [
        { id: 'A', text: 'have' },
        { id: 'B', text: 'haves' },
        { id: 'C', text: 'having' },
        { id: 'D', text: 'has' },
      ],
      correctOptionId: 'D',
      explanation: 'Untuk he/she/it ("My sister"), "have" berubah menjadi **has**.',
    },
  ],
  sources: [
    'Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab XII Simple Present Tense — acuan topik, ditulis ulang dan dikoreksi.',
    'Cambridge Dictionary, English Grammar Today: Present simple.',
    'British Council LearnEnglish: Present simple.',
  ],
};
