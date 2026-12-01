import type { ServerChapter } from '../../../shared/schemas.js';

export const bab13WhQuestions: ServerChapter = {
  id: 'wh-questions',
  slug: 'wh-questions',
  order: 16,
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
            ['Whose', 'Milik siapa', 'Kepemilikan', 'Whose bag is this?'],
            ['Which', 'Yang mana', 'Pilihan terbatas', 'Which color do you like?'],
            ['Why', 'Mengapa / Kenapa', 'Alasan (dijawab dengan because)', 'Why are you late?'],
            ['How', 'Bagaimana', 'Cara, kondisi, usia, jumlah', 'How are you?'],
            ['How many / How much', 'Berapa banyak', 'Jumlah benda / harga', 'How much is this?'],
          ],
          audioColumns: [0, 3],
        },
        {
          type: 'tip',
          variant: 'info',
          text: '**How many** dipakai untuk benda yang **bisa dihitung** (jamak), sedangkan **How much** dipakai untuk benda **tidak bisa dihitung** atau menanyakan **harga**.',
        },
        {
          type: 'example',
          en: 'How many books do you have?',
          id: 'Berapa banyak buku yang kamu punya?',
          note: '"books" bisa dihitung (jamak) → pakai How many.',
        },
        {
          type: 'example',
          en: 'How much water do you drink every day?',
          id: 'Berapa banyak air yang kamu minum setiap hari?',
          note: '"water" tidak bisa dihitung → pakai How much.',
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
        {
          type: 'tip',
          variant: 'warning',
          text: '**Pengecualian Subject Question:** Jika **Who** menanyakan **pelaku (subjek)**, jangan memakai *do/does/did* — langsung ikuti kata kerja! Contoh: **Who called you?** (Siapa yang meneleponmu?), bukan *"Who did call you?"*.',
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
      type: 'multiple_choice',
      prompt: '___ does the movie start? — At 7 p.m.',
      options: [
        { id: 'A', text: 'Where' },
        { id: 'B', text: 'When' },
        { id: 'C', text: 'Who' },
        { id: 'D', text: 'Why' },
      ],
      correctOptionId: 'B',
      explanation: 'Menanyakan waktu (At 7 p.m.) memakai **When**.',
    },
    {
      id: 'wh-questions-q8',
      type: 'multiple_choice',
      prompt: 'What ___ she want to eat?',
      options: [
        { id: 'A', text: 'do' },
        { id: 'B', text: 'is' },
        { id: 'C', text: 'does' },
        { id: 'D', text: 'are' },
      ],
      correctOptionId: 'C',
      explanation: 'Subjek "she" dengan kata kerja aksi "want" di Simple Present memakai **does**.',
    },
    {
      id: 'wh-questions-q9',
      type: 'multiple_choice',
      prompt: 'Susunan kalimat tanya yang benar dari "live / where / you / do" adalah ...',
      options: [
        { id: 'A', text: 'Where do you live?' },
        { id: 'B', text: 'Where you do live?' },
        { id: 'C', text: 'Do where you live?' },
        { id: 'D', text: 'Where live do you?' },
      ],
      correctOptionId: 'A',
      explanation: 'Pola: WH-Word + do + subjek + V1 → **Where do you live?**',
    },
    {
      id: 'wh-questions-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Siapa gurumu?" adalah ...',
      options: [
        { id: 'A', text: 'What is your teacher?' },
        { id: 'B', text: 'Where is your teacher?' },
        { id: 'C', text: 'Who are your teacher?' },
        { id: 'D', text: 'Who is your teacher?' },
      ],
      correctOptionId: 'D',
      explanation: 'Siapa = **Who**, diikuti to be **is** + **your teacher**.',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Questions: wh-questions.',
    'British Council LearnEnglish: Question forms.',
  ],
};
