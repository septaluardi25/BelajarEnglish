import type { ServerChapter } from '../../../shared/schemas.js';

export const bab13WhQuestions: ServerChapter = {
  id: 'wh-questions',
  slug: 'wh-questions',
  order: 13,
  title: 'Kata Tanya (WH-Questions)',
  titleEn: 'WH-Questions: What, Where, When, Who, Why, How',
  description:
    'Membuat pertanyaan terbuka dengan What, Where, When, Who, Why, dan How beserta pola to be & do/does/did.',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'wh-questions-m1',
      title: 'Mengenal Kata Tanya (WH-Words)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Pertanyaan yang tidak cukup dijawab "Yes" atau "No" disebut **WH-Questions**. Kata tanya ini selalu diletakkan di **awal kalimat tanya**.',
        },
        {
          type: 'table',
          caption: 'Daftar kata tanya utama dan fungsinya',
          headers: ['Kata Tanya', 'Arti', 'Menanyakan', 'Contoh'],
          rows: [
            ['What', 'Apa', 'Benda, kegiatan, informasi', 'What is your name?'],
            ['Where', 'Di mana / Ke mana', 'Tempat / lokasi', 'Where do you live?'],
            ['When', 'Kapan', 'Waktu', 'When is your birthday?'],
            ['Who', 'Siapa', 'Orang', 'Who is that teacher?'],
            ['Why', 'Mengapa / Kenapa', 'Alasan (dijawab dengan because)', 'Why are you late?'],
            ['How', 'Bagaimana', 'Cara, kondisi, usia, jumlah', 'How are you?'],
            ['How many / How much', 'Berapa banyak', 'Jumlah benda / harga', 'How much is this?'],
          ],
          audioColumns: [0, 3],
        },
        {
          type: 'example',
          en: 'What is your favorite food?',
          id: 'Apa makanan favoritmu?',
        },
        {
          type: 'example',
          en: 'Why are you smiling? — Because I passed the test!',
          id: 'Mengapa kamu tersenyum? — Karena saya lulus ujian!',
        },
      ],
    },
    {
      id: 'wh-questions-m2',
      title: 'Pola Kalimat WH-Questions (to be vs do / does / did)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Kesalahan paling sering pemula Indonesia adalah melupakan kata bantu setelah kata tanya (misalnya menulis *"Where you live?"*). Ingat dua pola sederhana berikut:',
        },
        {
          type: 'formula',
          label: 'Pola 1 — Dengan To Be (tanpa kata kerja aksi)',
          pattern: 'WH-Word + am / is / are / was / were + Subjek ...?',
          examples: [
            {
              en: 'Where are they now?',
              id: 'Di mana mereka sekarang?',
            },
            {
              en: 'When was the meeting?',
              id: 'Kapan rapatnya kemarin?',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Pola 2 — Dengan Kata Kerja Aksi (do / does / did)',
          pattern: 'WH-Word + do / does / did + Subjek + V1 ...?',
          examples: [
            {
              en: 'Where do you work?',
              id: 'Di mana kamu bekerja?',
            },
            {
              en: 'What does she study at university?',
              id: 'Apa yang dia pelajari di universitas?',
            },
            {
              en: 'When did you arrive in Jakarta?',
              id: 'Kapan kamu tiba di Jakarta?',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Setelah **does** atau **did**, kata kerja selalu kembali ke **V1**! Salah: *"Where does he lives?"* atau *"What did you ate?"*. Benar: **Where does he live?** dan **What did you eat?**.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'wh-questions-q1',
      type: 'multiple_choice',
      prompt: '___ do you live? — I live in Yogyakarta.',
      options: [
        { id: 'A', text: 'Who' },
        { id: 'B', text: 'Where' },
        { id: 'C', text: 'When' },
        { id: 'D', text: 'Why' },
      ],
      correctOptionId: 'B',
      explanation: 'Jawabannya adalah tempat (Yogyakarta), jadi kata tanyanya **Where**.',
    },
    {
      id: 'wh-questions-q2',
      type: 'multiple_choice',
      prompt: '___ is that woman? — She is my aunt.',
      options: [
        { id: 'A', text: 'Who' },
        { id: 'B', text: 'What' },
        { id: 'C', text: 'Where' },
        { id: 'D', text: 'When' },
      ],
      correctOptionId: 'A',
      explanation: 'Menanyakan orang memakai **Who**.',
    },
    {
      id: 'wh-questions-q3',
      type: 'multiple_choice',
      prompt: '___ are you studying English? — Because I want to travel.',
      options: [
        { id: 'A', text: 'When' },
        { id: 'B', text: 'Where' },
        { id: 'C', text: 'Why' },
        { id: 'D', text: 'Who' },
      ],
      correctOptionId: 'C',
      explanation: 'Jawaban diawali "Because" (alasan), jadi kata tanyanya **Why**.',
    },
    {
      id: 'wh-questions-q4',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat tanya yang benar.',
      options: [
        { id: 'A', text: 'Where you go yesterday?' },
        { id: 'B', text: 'Where did you went yesterday?' },
        { id: 'C', text: 'Where did you go yesterday?' },
        { id: 'D', text: 'Where do you went yesterday?' },
      ],
      correctOptionId: 'C',
      explanation: 'Lampau memakai **did** + subjek + **V1 (go)**: **Where did you go yesterday?**',
    },
    {
      id: 'wh-questions-q5',
      type: 'multiple_choice',
      prompt: 'What ___ your brother do on weekends?',
      options: [
        { id: 'A', text: 'do' },
        { id: 'B', text: 'does' },
        { id: 'C', text: 'is' },
        { id: 'D', text: 'are' },
      ],
      correctOptionId: 'B',
      explanation: '"your brother" = he dan ada kata kerja aksi "do", jadi kata bantunya **does**.',
    },
    {
      id: 'wh-questions-q6',
      type: 'multiple_choice',
      prompt: '___ is the train ticket? — It is fifty thousand rupiah.',
      options: [
        { id: 'A', text: 'How many' },
        { id: 'B', text: 'How much' },
        { id: 'C', text: 'Who' },
        { id: 'D', text: 'Where' },
      ],
      correctOptionId: 'B',
      explanation: 'Menanyakan harga selalu memakai **How much**.',
    },
    {
      id: 'wh-questions-q7',
      type: 'essay',
      prompt: 'Isi bagian kosong dengan satu kata tanya: ___ does the movie start? — At 7 p.m.',
      acceptedAnswers: ['when', 'when does the movie start'],
      sampleAnswer: 'When does the movie start?',
      explanation: 'Menanyakan waktu (At 7 p.m.) memakai **When**.',
    },
    {
      id: 'wh-questions-q8',
      type: 'essay',
      prompt: 'Isi bagian kosong dengan satu kata bantu (do/does/did): What ___ she want to eat?',
      acceptedAnswers: ['does', 'what does she want to eat'],
      sampleAnswer: 'What does she want to eat?',
      explanation: 'Subjek "she" di Simple Present memakai **does**.',
    },
    {
      id: 'wh-questions-q9',
      type: 'essay',
      prompt: 'Susun menjadi kalimat tanya yang benar: live / where / you / do / ?',
      acceptedAnswers: ['where do you live'],
      sampleAnswer: 'Where do you live?',
      explanation: 'Pola: WH-Word + do + subjek + V1 → **Where do you live?**',
    },
    {
      id: 'wh-questions-q10',
      type: 'essay',
      prompt: 'Terjemahkan ke bahasa Inggris: "Siapa gurumu?"',
      acceptedAnswers: ['who is your teacher', "who's your teacher"],
      sampleAnswer: 'Who is your teacher?',
      explanation: 'Siapa = **Who**, diikuti to be **is** + **your teacher**.',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Questions: wh-questions.',
    'British Council LearnEnglish: Question forms.',
  ],
};
