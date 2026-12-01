import type { ServerChapter } from '../../../shared/schemas.js';

export const bab20Conjunctions: ServerChapter = {
  id: 'conjunctions',
  slug: 'conjunctions',
  order: 21,
  title: 'Kata Penghubung Dasar',
  titleEn: 'Conjunctions: and, but, or, because, so',
  description:
    'Menghubungkan dua ide menjadi kalimat yang mengalir dengan and, but, or, because (sebab), dan so (akibat).',
  estimatedMinutes: 20,
  lessons: [
    {
      id: 'conjunctions-m1',
      title: 'Menggunakan and, but, dan or',
      blocks: [
        {
          type: 'paragraph',
          text: '**Kata penghubung (Conjunctions)** membantu kita menggabungkan dua kalimat pendek agar terdengar lebih natural saat berbicara atau menulis.',
        },
        {
          type: 'table',
          caption: 'Tiga penghubung dasar (and, but, or)',
          headers: ['Kata', 'Arti & Fungsi', 'Contoh'],
          rows: [
            ['and', 'dan (menambah informasi setara)', 'I like tea and coffee.'],
            ['but', 'tetapi (kontras / berlawanan)', 'She is tired, but she keeps studying.'],
            ['or', 'atau (pilihan)', 'Do you want rice or noodles?'],
          ],
          audioColumns: [0, 2],
        },
        {
          type: 'example',
          en: 'My brother plays football, and my sister plays badminton.',
          id: 'Adik laki-laki saya bermain sepak bola, dan adik perempuan saya bermain bulu tangkis.',
        },
        {
          type: 'example',
          en: 'The laptop is small, but it is very fast.',
          id: 'Laptop itu kecil, tetapi sangat cepat.',
        },
      ],
    },
    {
      id: 'conjunctions-m2',
      title: 'Membedakan because (Sebab) dan so (Akibat)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Pemula sering tertukar antara **because** dan **so**. Kuncinya mudah: **because** diikuti **alasan/sebab**, sedangkan **so** diikuti **hasil/akibat**.',
        },
        {
          type: 'formula',
          label: 'because (karena) vs so (jadi / sehingga)',
          pattern: 'Akibat + because + Sebab   |   Sebab, so + Akibat',
          examples: [
            {
              en: 'I stayed at home because it rained.',
              id: 'Saya tinggal di rumah karena hujan.',
            },
            {
              en: 'It rained, so I stayed at home.',
              id: 'Hujan turun, jadi saya tinggal di rumah.',
            },
          ],
        },
        {
          type: 'example',
          en: 'Because it rained, I stayed at home.',
          id: 'Karena hujan turun, saya tinggal di rumah.',
          note: 'Jika "Because" diletakkan di awal kalimat, beri tanda koma sebelum klausa akibatnya.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Tips tanda baca: saat menghubungkan **dua kalimat lengkap** (masing-masing punya subjek + kata kerja), letakkan tanda **koma** sebelum **but** dan **so** (contoh: *It was late, so we went home.*).',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Dalam bahasa Inggris, **jangan menggabungkan "because" dan "so" dalam satu kalimat!** Salah: *"Because it rained, so I stayed home."* Pilih salah satu saja: **Because it rained, I stayed home.** atau **It rained, so I stayed home.**',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'conjunctions-q1',
      type: 'multiple_choice',
      prompt: 'Would you like hot tea ___ iced tea?',
      options: [
        { id: 'A', text: 'but' },
        { id: 'B', text: 'or' },
        { id: 'C', text: 'because' },
        { id: 'D', text: 'so' },
      ],
      correctOptionId: 'B',
      explanation: 'Menawarkan dua pilihan memakai **or** ("atau").',
    },
    {
      id: 'conjunctions-q2',
      type: 'multiple_choice',
      prompt: 'I bought apples, bananas, ___ oranges at the market.',
      options: [
        { id: 'A', text: 'but' },
        { id: 'B', text: 'because' },
        { id: 'C', text: 'and' },
        { id: 'D', text: 'so' },
      ],
      correctOptionId: 'C',
      explanation: 'Menambahkan daftar benda setara memakai **and** ("dan").',
    },
    {
      id: 'conjunctions-q3',
      type: 'multiple_choice',
      prompt: 'The test was difficult, ___ I passed it.',
      options: [
        { id: 'A', text: 'but' },
        { id: 'B', text: 'or' },
        { id: 'C', text: 'because' },
        { id: 'D', text: 'and' },
      ],
      correctOptionId: 'A',
      explanation: 'Ujiannya sulit (negatif), namun saya lulus (positif) — ide kontras memakai **but**.',
    },
    {
      id: 'conjunctions-q4',
      type: 'multiple_choice',
      prompt: 'She went to bed early ___ she was very tired.',
      options: [
        { id: 'A', text: 'so' },
        { id: 'B', text: 'or' },
        { id: 'C', text: 'but' },
        { id: 'D', text: 'because' },
      ],
      correctOptionId: 'D',
      explanation: '"she was very tired" adalah sebab/alasan, jadi memakai **because**.',
    },
    {
      id: 'conjunctions-q5',
      type: 'multiple_choice',
      prompt: 'He was hungry, ___ he made a sandwich.',
      options: [
        { id: 'A', text: 'because' },
        { id: 'B', text: 'so' },
        { id: 'C', text: 'but' },
        { id: 'D', text: 'or' },
      ],
      correctOptionId: 'B',
      explanation: '"he made a sandwich" adalah akibat dari rasa lapar, jadi memakai **so**.',
    },
    {
      id: 'conjunctions-q6',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'Because I was sick, so I stayed home.' },
        { id: 'B', text: 'I was sick, because I stayed home.' },
        { id: 'C', text: 'I stayed home because I was sick.' },
        { id: 'D', text: 'I stayed home so I was sick.' },
      ],
      correctOptionId: 'C',
      explanation: 'Jangan gabungkan "because" dan "so". Kalimat yang tepat adalah **I stayed home because I was sick.**',
    },
    {
      id: 'conjunctions-q7',
      type: 'multiple_choice',
      prompt: 'We can take the bus ___ walk to the station.',
      options: [
        { id: 'A', text: 'or' },
        { id: 'B', text: 'because' },
        { id: 'C', text: 'so' },
        { id: 'D', text: 'but' },
      ],
      correctOptionId: 'A',
      explanation: 'Memberi dua alternatif cara berangkat memakai **or**.',
    },
    {
      id: 'conjunctions-q8',
      type: 'multiple_choice',
      prompt: 'Andi likes swimming, ___ he doesn’t like running.',
      options: [
        { id: 'A', text: 'so' },
        { id: 'B', text: 'but' },
        { id: 'C', text: 'because' },
        { id: 'D', text: 'or' },
      ],
      correctOptionId: 'B',
      explanation: 'Suka berenang berlawanan dengan tidak suka berlari, jadi memakai **but**.',
    },
    {
      id: 'conjunctions-q9',
      type: 'multiple_choice',
      prompt: 'It was very cold, ___ we wore our jackets.',
      options: [
        { id: 'A', text: 'because' },
        { id: 'B', text: 'or' },
        { id: 'C', text: 'so' },
        { id: 'D', text: 'but' },
      ],
      correctOptionId: 'C',
      explanation: 'Memakai jaket adalah akibat dari udara dingin, jadi memakai **so**.',
    },
    {
      id: 'conjunctions-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Saya belajar keras karena saya ingin lulus." adalah ...',
      options: [
        { id: 'A', text: 'I study hard so I want to pass.' },
        { id: 'B', text: 'I study hard but I want to pass.' },
        { id: 'C', text: 'Because I study hard, so I want to pass.' },
        { id: 'D', text: 'I study hard because I want to pass.' },
      ],
      correctOptionId: 'D',
      explanation: '"karena" = **because**: **I study hard because I want to pass.**',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Conjunctions: and, but, or; Because and so.',
    'British Council LearnEnglish: Conjunctions.',
  ],
};
