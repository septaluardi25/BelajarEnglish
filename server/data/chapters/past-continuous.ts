import type { ServerChapter } from '../../../shared/schemas.js';

export const babPastContinuous: ServerChapter = {
  id: 'past-continuous',
  slug: 'past-continuous',
  order: 15,
  title: 'Past Continuous Tense',
  titleEn: 'Past Continuous Tense (was / were + V-ing)',
  description:
    'Menceritakan kegiatan yang sedang berlangsung di masa lampau serta menggabungkannya dengan Simple Past memakai when dan while.',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'past-continuous-m1',
      title: 'Rumus & Fungsi Past Continuous (was / were + V-ing)',
      blocks: [
        {
          type: 'paragraph',
          text: '**Past Continuous Tense** dipakai untuk menceritakan kegiatan yang **sedang berlangsung pada titik waktu tertentu di masa lampau** (misalnya *pukul 8 tadi malam*).',
        },
        {
          type: 'formula',
          label: 'Kalimat Positif (+)',
          pattern: 'I / He / She / It + was + V-ing   |   You / We / They + were + V-ing',
          examples: [
            {
              en: 'I was studying at 8 o’clock last night.',
              id: 'Saya sedang belajar pada pukul 8 tadi malam.',
            },
            {
              en: 'They were playing football yesterday afternoon.',
              id: 'Mereka sedang bermain sepak bola kemarin sore.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat Negatif (-) & Tanya (?)',
          pattern: "Subjek + wasn't / weren't + V-ing   |   Was / Were + Subjek + V-ing ...?",
          examples: [
            {
              en: "She wasn't sleeping when I called.",
              id: 'Dia tidak sedang tidur saat saya menelepon.',
            },
            {
              en: 'Were you watching TV at 9 p.m.?',
              id: 'Apakah kamu sedang menonton TV pada pukul 9 malam?',
            },
          ],
        },
        {
          type: 'example',
          en: "Yes, I was. / No, I wasn't.",
          id: 'Ya, saya sedang menonton. / Tidak, saya tidak sedang menonton.',
          audioText: "Yes, I was. No, I wasn't.",
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Ingat pasangan subjeknya: **I / he / she / it → was**, sedangkan **you / we / they → were**. Jangan menulis *"I were studying"*!',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Sama seperti Present Continuous, kata kerja keadaan/perasaan (*know, want, like, understand*) tidak memakai bentuk *-ing*. Contoh: **I knew the answer** (bukan *"I was knowing"*).',
        },
      ],
    },
    {
      id: 'past-continuous-m2',
      title: 'Menggabungkan dengan Simple Past (when vs while)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Past Continuous sangat sering dipasangkan dengan **Simple Past** untuk menceritakan **kejadian panjang yang sedang berlangsung** lalu **dipotong oleh kejadian singkat**.',
        },
        {
          type: 'table',
          caption: 'Perbedaan when dan while',
          headers: ['Kata', 'Biasanya Diikuti', 'Contoh'],
          rows: [
            ['when', 'Kejadian singkat (Simple Past — V2)', 'I was cooking when you called.'],
            ['while', 'Kejadian panjang (Past Continuous — was/were + V-ing)', 'While I was cooking, you called.'],
          ],
          audioColumns: [0, 2],
        },
        {
          type: 'example',
          en: 'We were walking to school when it started to rain.',
          id: 'Kami sedang berjalan kaki ke sekolah ketika hujan mulai turun.',
        },
        {
          type: 'example',
          en: 'While she was reading, her brother was playing guitar.',
          id: 'Sementara dia sedang membaca, adiknya sedang bermain gitar.',
          note: 'Dua kejadian panjang yang terjadi bersamaan sama-sama memakai Past Continuous.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Aturan cepat: **when** + aksi pendek (**V2**), sedangkan **while** + aksi panjang (**was/were + V-ing**). Jika *when/while* diletakkan di awal kalimat, beri **koma** di tengah (*While I was cooking, you called.*); jika di tengah, tanpa koma.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'past-continuous-q1',
      type: 'multiple_choice',
      prompt: 'I ___ reading a book at 8 o’clock last night.',
      options: [
        { id: 'A', text: 'were' },
        { id: 'B', text: 'was' },
        { id: 'C', text: 'am' },
        { id: 'D', text: 'did' },
      ],
      correctOptionId: 'B',
      explanation: 'Subjek "I" pada Past Continuous memakai **was** + V-ing ("reading").',
    },
    {
      id: 'past-continuous-q2',
      type: 'multiple_choice',
      prompt: 'They ___ having dinner when the lights went out.',
      options: [
        { id: 'A', text: 'was' },
        { id: 'B', text: 'are' },
        { id: 'C', text: 'were' },
        { id: 'D', text: 'did' },
      ],
      correctOptionId: 'C',
      explanation: 'Subjek jamak "They" pada Past Continuous memakai **were**.',
    },
    {
      id: 'past-continuous-q3',
      type: 'multiple_choice',
      prompt: '___ she sleeping when you arrived?',
      options: [
        { id: 'A', text: 'Was' },
        { id: 'B', text: 'Were' },
        { id: 'C', text: 'Did' },
        { id: 'D', text: 'Is' },
      ],
      correctOptionId: 'A',
      explanation: 'Kalimat tanya Past Continuous untuk subjek "she" diawali **Was**.',
    },
    {
      id: 'past-continuous-q4',
      type: 'multiple_choice',
      prompt: 'I was walking in the park ___ I met my old friend.',
      options: [
        { id: 'A', text: 'during' },
        { id: 'B', text: 'for' },
        { id: 'C', text: 'since' },
        { id: 'D', text: 'when' },
      ],
      correctOptionId: 'D',
      explanation: 'Kejadian singkat (Simple Past: "I met") diawali kata **when**.',
    },
    {
      id: 'past-continuous-q5',
      type: 'multiple_choice',
      prompt: '___ we were waiting for the bus, it began to rain.',
      options: [
        { id: 'A', text: 'While' },
        { id: 'B', text: 'Did' },
        { id: 'C', text: 'Ago' },
        { id: 'D', text: 'Since' },
      ],
      correctOptionId: 'A',
      explanation: 'Kejadian panjang yang sedang berlangsung ("we were waiting") diawali **While**.',
    },
    {
      id: 'past-continuous-q6',
      type: 'multiple_choice',
      prompt: "He ___ listening to music; he was studying.",
      options: [
        { id: 'A', text: "weren't" },
        { id: 'B', text: "didn't" },
        { id: 'C', text: "wasn't" },
        { id: 'D', text: "isn't" },
      ],
      correctOptionId: 'C',
      explanation: 'Bentuk negatif Past Continuous untuk subjek "He" adalah **wasn\'t**.',
    },
    {
      id: 'past-continuous-q7',
      type: 'multiple_choice',
      prompt: 'She was cooking when the phone ___.',
      options: [
        { id: 'A', text: 'ring' },
        { id: 'B', text: 'rang' },
        { id: 'C', text: 'ringing' },
        { id: 'D', text: 'was ring' },
      ],
      correctOptionId: 'B',
      explanation: 'Aksi singkat yang memotong memakai Simple Past (V2 dari "ring" = **rang**).',
    },
    {
      id: 'past-continuous-q8',
      type: 'multiple_choice',
      prompt: 'A: Were you studying at 10 p.m.? B: Yes, I ___.',
      options: [
        { id: 'A', text: 'were' },
        { id: 'B', text: 'did' },
        { id: 'C', text: 'was' },
        { id: 'D', text: 'am' },
      ],
      correctOptionId: 'C',
      explanation: 'Jawaban singkat untuk "I" di masa lampau adalah **Yes, I was.**',
    },
    {
      id: 'past-continuous-q9',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'I were watching a movie last night.' },
        { id: 'B', text: 'She was watch a movie last night.' },
        { id: 'C', text: 'They was watching a movie last night.' },
        { id: 'D', text: 'We were watching a movie at 8 p.m.' },
      ],
      correctOptionId: 'D',
      explanation: 'Subjek "We" + **were** + V-ing (**watching**): **We were watching a movie at 8 p.m.**',
    },
    {
      id: 'past-continuous-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Saya sedang tidur ketika kamu menelepon." adalah ...',
      options: [
        { id: 'A', text: 'I was sleeping when you called.' },
        { id: 'B', text: 'I slept when you were calling.' },
        { id: 'C', text: 'I am sleeping when you called.' },
        { id: 'D', text: 'I were sleeping when you called.' },
      ],
      correctOptionId: 'A',
      explanation: 'Sedang tidur (aksi panjang) = **I was sleeping**, ketika kamu menelepon (aksi pendek) = **when you called**.',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Past continuous.',
    'British Council LearnEnglish: Past continuous and past simple.',
  ],
};
