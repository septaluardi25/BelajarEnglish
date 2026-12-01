import type { ServerChapter } from '../../../shared/schemas.js';

export const bab14ThereIsAre: ServerChapter = {
  id: 'there-is-are',
  slug: 'there-is-are',
  order: 10,
  title: 'There is / There are & Some / Any',
  titleEn: 'There is / There are & Some / Any',
  description:
    'Menyatakan keberadaan benda dengan There is / There are serta memakai some dan any secara tepat.',
  estimatedMinutes: 20,
  lessons: [
    {
      id: 'there-is-are-m1',
      title: 'Menyatakan Keberadaan (There is & There are)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Untuk mengatakan **"Ada ..."** dalam bahasa Inggris, kita **tidak** memakai kata *"have"* di awal kalimat. Kita memakai **There is** (untuk 1 benda atau benda tak terhitung) dan **There are** (untuk lebih dari 1 benda).',
        },
        {
          type: 'formula',
          label: 'There is (Tunggal / Tak Terhitung)',
          pattern: 'There is (There’s) + a/an + benda tunggal  /  benda tak terhitung',
          examples: [
            {
              en: 'There is a book on the table.',
              id: 'Ada sebuah buku di atas meja.',
            },
            {
              en: 'There is some water in the bottle.',
              id: 'Ada sedikit air di dalam botol.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'There are (Jamak — 2 atau lebih)',
          pattern: 'There are + benda jamak',
          examples: [
            {
              en: 'There are three chairs in this room.',
              id: 'Ada tiga kursi di ruangan ini.',
            },
            {
              en: 'Are there any restaurants near here?',
              id: 'Apakah ada restoran di dekat sini?',
            },
          ],
        },
        {
          type: 'table',
          caption: 'Bentuk positif, negatif, dan tanya',
          headers: ['Bentuk', 'Tunggal / Uncountable', 'Jamak (Plural)'],
          rows: [
            ['Positif (+)', 'There is a cat.', 'There are two cats.'],
            ['Negatif (-)', "There isn't a cat.", "There aren't any cats."],
            ['Tanya (?)', 'Is there a cat?', 'Are there any cats?'],
          ],
          audioColumns: [1, 2],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Jangan menerjemahkan "Di sini ada banyak orang" menjadi *"Here have many people"*. Yang benar adalah **There are many people here**.',
        },
      ],
    },
    {
      id: 'there-is-are-m2',
      title: 'Menggunakan some dan any',
      blocks: [
        {
          type: 'paragraph',
          text: '**some** dan **any** sama-sama berarti **"beberapa / sedikit / ada"** dan bisa dipakai untuk benda jamak terhitung (**books, apples**) maupun benda tak terhitung (**water, milk, money**).',
        },
        {
          type: 'table',
          caption: 'Perbedaan penggunaan some dan any',
          headers: ['Kata', 'Dipakai Pada', 'Contoh'],
          rows: [
            ['some', 'Kalimat positif (+)', 'There are some apples in the fridge.'],
            ['some', 'Penawaran / permintaan sopan', 'Would you like some tea?'],
            ['any', 'Kalimat negatif (-)', "I don't have any money."],
            ['any', 'Kalimat tanya (?)', 'Do you have any questions?'],
          ],
          audioColumns: [0, 2],
        },
        {
          type: 'example',
          en: 'There is some milk in the kitchen.',
          id: 'Ada sedikit susu di dapur.',
        },
        {
          type: 'example',
          en: "There aren't any eggs left.",
          id: 'Tidak ada telur yang tersisa.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Ringkasnya: **some** untuk kalimat **positif (+)**, sedangkan **any** untuk kalimat **negatif (-)** dan **tanya (?)**. Pengecualian: untuk **menawarkan** atau **meminta dengan sopan** (*Would you like some tea?*, *Can I have some water?*), tetap gunakan **some** meski berbentuk kalimat tanya.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'there-is-are-q1',
      type: 'multiple_choice',
      prompt: '___ a big park near my house.',
      options: [
        { id: 'A', text: 'There are' },
        { id: 'B', text: 'There is' },
        { id: 'C', text: 'Have' },
        { id: 'D', text: 'Are there' },
      ],
      correctOptionId: 'B',
      explanation: '"a big park" adalah benda tunggal (satu taman), jadi memakai **There is**.',
    },
    {
      id: 'there-is-are-q2',
      type: 'multiple_choice',
      prompt: '___ twenty students in the classroom.',
      options: [
        { id: 'A', text: 'There is' },
        { id: 'B', text: 'Is there' },
        { id: 'C', text: 'There are' },
        { id: 'D', text: 'There has' },
      ],
      correctOptionId: 'C',
      explanation: '"twenty students" adalah jamak, jadi memakai **There are**.',
    },
    {
      id: 'there-is-are-q3',
      type: 'multiple_choice',
      prompt: '___ a supermarket on this street?',
      options: [
        { id: 'A', text: 'Is there' },
        { id: 'B', text: 'Are there' },
        { id: 'C', text: 'There is' },
        { id: 'D', text: 'Does there' },
      ],
      correctOptionId: 'A',
      explanation: 'Kalimat tanya untuk benda tunggal ("a supermarket") diawali **Is there**.',
    },
    {
      id: 'there-is-are-q4',
      type: 'multiple_choice',
      prompt: 'I bought ___ fresh oranges at the market.',
      options: [
        { id: 'A', text: 'any' },
        { id: 'B', text: 'some' },
        { id: 'C', text: 'a' },
        { id: 'D', text: 'an' },
      ],
      correctOptionId: 'B',
      explanation: 'Kalimat positif dengan benda jamak ("oranges") memakai **some**.',
    },
    {
      id: 'there-is-are-q5',
      type: 'multiple_choice',
      prompt: "She doesn't have ___ siblings.",
      options: [
        { id: 'A', text: 'some' },
        { id: 'B', text: 'a' },
        { id: 'C', text: 'any' },
        { id: 'D', text: 'an' },
      ],
      correctOptionId: 'C',
      explanation: 'Kalimat negatif ("doesn\'t have") memakai **any**.',
    },
    {
      id: 'there-is-are-q6',
      type: 'multiple_choice',
      prompt: 'There ___ some sugar in the jar.',
      options: [
        { id: 'A', text: 'are' },
        { id: 'B', text: 'were' },
        { id: 'C', text: 'is' },
        { id: 'D', text: 'be' },
      ],
      correctOptionId: 'C',
      explanation: '"sugar" adalah benda tak terhitung (uncountable), jadi selalu memakai **is**.',
    },
    {
      id: 'there-is-are-q7',
      type: 'multiple_choice',
      prompt: '___ two cats in the garden.',
      options: [
        { id: 'A', text: 'There is' },
        { id: 'B', text: 'There are' },
        { id: 'C', text: 'Is there' },
        { id: 'D', text: 'There have' },
      ],
      correctOptionId: 'B',
      explanation: '"two cats" adalah jamak, jadi memakai **There are**.',
    },
    {
      id: 'there-is-are-q8',
      type: 'multiple_choice',
      prompt: 'Do you have ___ questions?',
      options: [
        { id: 'A', text: 'some' },
        { id: 'B', text: 'a' },
        { id: 'C', text: 'any' },
        { id: 'D', text: 'an' },
      ],
      correctOptionId: 'C',
      explanation: 'Kalimat tanya umum memakai **any**.',
    },
    {
      id: 'there-is-are-q9',
      type: 'multiple_choice',
      prompt: 'There is ___ water on the floor.',
      options: [
        { id: 'A', text: 'some' },
        { id: 'B', text: 'any' },
        { id: 'C', text: 'many' },
        { id: 'D', text: 'a' },
      ],
      correctOptionId: 'A',
      explanation: 'Kalimat positif dengan benda tak terhitung ("water") memakai **some**.',
    },
    {
      id: 'there-is-are-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Ada sebuah apel di atas meja." adalah ...',
      options: [
        { id: 'A', text: 'There are an apple on the table.' },
        { id: 'B', text: 'There is a apple on the table.' },
        { id: 'C', text: 'Have an apple on the table.' },
        { id: 'D', text: 'There is an apple on the table.' },
      ],
      correctOptionId: 'D',
      explanation: 'Ada satu benda = **There is**, "apple" berbunyi vokal jadi **an apple**, di atas meja = **on the table**.',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: There is, there\'s and there are; Some and any.',
    'British Council LearnEnglish: There is / There are; Quantifiers: some and any.',
  ],
};
