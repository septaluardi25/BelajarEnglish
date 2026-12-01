import type { ServerChapter } from '../../../shared/schemas.js';

export const babUsedToModals: ServerChapter = {
  id: 'used-to-modals',
  slug: 'used-to-modals',
  order: 20,
  title: 'Kebiasaan Lampau & Modal Lanjutan',
  titleEn: 'Used to, may, might, have to & had better',
  description:
    'Menceritakan kebiasaan masa lalu dengan used to, serta kemungkinan (may/might), kewajiban (have to), dan nasihat (had better).',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'used-to-modals-m1',
      title: 'Kebiasaan Masa Lalu dengan used to',
      blocks: [
        {
          type: 'paragraph',
          text: '**Used to + V1** dipakai untuk menceritakan **kebiasaan atau keadaan di masa lalu** yang **sekarang sudah tidak dilakukan lagi** (dalam bahasa Indonesia sering berarti *"dulu pernah / dulu biasa"*).',
        },
        {
          type: 'formula',
          label: 'Kalimat Positif (+)',
          pattern: 'Subjek + used to + V1',
          examples: [
            {
              en: 'I used to live in Bandung.',
              id: 'Saya dulu tinggal di Bandung (sekarang sudah pindah).',
            },
            {
              en: 'She used to play the piano every day.',
              id: 'Dia (perempuan) dulu biasa bermain piano setiap hari.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat Negatif (-) & Tanya (?)',
          pattern: "Subjek + didn't use to + V1   |   Did + Subjek + use to + V1 ...?",
          examples: [
            {
              en: "He didn't use to drink coffee.",
              id: 'Dia (laki-laki) dulu tidak biasa minum kopi.',
            },
            {
              en: 'Did you use to walk to school?',
              id: 'Apakah kamu dulu biasa berjalan kaki ke sekolah?',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Perhatikan ejaan setelah **did / didn\'t**: huruf **-d** pada *used* dihilangkan menjadi **use to**! Salah: *"I didn\'t used to like tea."* Benar: **I didn\'t use to like tea.**',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Jangan tertukar: **used to + V1** berarti *"dulu biasa (sekarang tidak)"* (**I used to wake up late**), sedangkan **be used to + V-ing / benda** berarti *"sudah terbiasa sekarang"* (**I am used to waking up early**).',
        },
      ],
    },
    {
      id: 'used-to-modals-m2',
      title: 'Modal Lanjutan: may, might, have to & had better',
      blocks: [
        {
          type: 'paragraph',
          text: 'Selain *can, must, should* (Bab 19), ada empat ungkapan modal penting lain untuk menyatakan **kemungkinan**, **aturan luar**, dan **peringatan kuat**.',
        },
        {
          type: 'table',
          caption: 'Fungsi may, might, have to, dan had better',
          headers: ['Modal', 'Fungsi Utama', 'Contoh'],
          rows: [
            ['may / might', 'Kemungkinan ("mungkin") atau izin sopan (may)', 'It might rain later tonight.'],
            ['have to / has to', 'Kewajiban karena aturan / situasi luar', 'I have to wear a uniform at work.'],
            ["don't have to", 'Tidak wajib (boleh pilih ya atau tidak)', "You don't have to come early."],
            ['had better', 'Saran kuat / peringatan ("sebaiknya, kalau tidak...")', "You'd better take an umbrella."],
          ],
          audioColumns: [0, 2],
        },
        {
          type: 'example',
          en: 'May I borrow your pen for a moment?',
          id: 'Bolehkah saya meminjam pulpenmu sebentar?',
          note: '"May I ...?" lebih formal dan sopan daripada "Can I ...?".',
        },
        {
          type: 'example',
          en: 'She has to finish the report before five.',
          id: 'Dia (perempuan) harus menyelesaikan laporan itu sebelum jam lima.',
          note: 'Untuk subjek he/she/it, "have to" berubah menjadi "has to".',
        },
        {
          type: 'example',
          en: "We had better leave now, or we'll miss the train.",
          id: 'Kita sebaiknya berangkat sekarang, atau kita akan ketinggalan kereta.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Setelah **may, might, have to,** dan **had better**, kata kerja selalu bentuk dasar (**V1**). Bentuk negatif dari *had better* adalah **had better not** (*You had better not be late.*).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'used-to-modals-q1',
      type: 'multiple_choice',
      prompt: 'When I was a child, I ___ play in that park every afternoon.',
      options: [
        { id: 'A', text: 'use to' },
        { id: 'B', text: 'used to' },
        { id: 'C', text: 'using to' },
        { id: 'D', text: 'am used to' },
      ],
      correctOptionId: 'B',
      explanation:
        'Kebiasaan masa lalu dalam kalimat positif memakai **used to** + V1.',
    },
    {
      id: 'used-to-modals-q2',
      type: 'multiple_choice',
      prompt: 'She ___ like spicy food, but now she loves it.',
      options: [
        { id: 'A', text: "didn't used to" },
        { id: 'B', text: "doesn't used to" },
        { id: 'C', text: "didn't use to" },
        { id: 'D', text: 'not used to' },
      ],
      correctOptionId: 'C',
      explanation:
        'Setelah **didn\'t**, huruf -d dihapus menjadi **didn\'t use to**.',
    },
    {
      id: 'used-to-modals-q3',
      type: 'multiple_choice',
      prompt: '___ you use to live near the beach?',
      options: [
        { id: 'A', text: 'Did' },
        { id: 'B', text: 'Do' },
        { id: 'C', text: 'Were' },
        { id: 'D', text: 'Are' },
      ],
      correctOptionId: 'A',
      explanation:
        'Kalimat tanya untuk kebiasaan masa lalu diawali **Did** + subjek + **use to**.',
    },
    {
      id: 'used-to-modals-q4',
      type: 'multiple_choice',
      prompt: 'Take a jacket with you. It ___ get cold tonight.',
      options: [
        { id: 'A', text: 'has to' },
        { id: 'B', text: 'used to' },
        { id: 'C', text: 'did' },
        { id: 'D', text: 'might' },
      ],
      correctOptionId: 'D',
      explanation:
        'Menyatakan kemungkinan ("mungkin") memakai **might** atau **may** + V1.',
    },
    {
      id: 'used-to-modals-q5',
      type: 'multiple_choice',
      prompt: 'My brother ___ wake up at 5 a.m. because his office is far.',
      options: [
        { id: 'A', text: 'have to' },
        { id: 'B', text: 'has to' },
        { id: 'C', text: 'might to' },
        { id: 'D', text: 'had better to' },
      ],
      correctOptionId: 'B',
      explanation:
        '"My brother" = he, jadi bentuk kewajibannya adalah **has to**.',
    },
    {
      id: 'used-to-modals-q6',
      type: 'multiple_choice',
      prompt: 'Tomorrow is a holiday. You ___ go to school.',
      options: [
        { id: 'A', text: "don't have to" },
        { id: 'B', text: 'have to' },
        { id: 'C', text: 'must' },
        { id: 'D', text: 'used to' },
      ],
      correctOptionId: 'A',
      explanation:
        'Menyatakan "tidak wajib / tidak perlu" memakai **don\'t have to**.',
    },
    {
      id: 'used-to-modals-q7',
      type: 'multiple_choice',
      prompt: 'The sky is very dark. We ___ go home now.',
      options: [
        { id: 'A', text: 'had better to' },
        { id: 'B', text: 'better had' },
        { id: 'C', text: 'had better' },
        { id: 'D', text: 'have better' },
      ],
      correctOptionId: 'C',
      explanation:
        'Saran kuat/peringatan memakai **had better** + V1 tanpa "to".',
    },
    {
      id: 'used-to-modals-q8',
      type: 'multiple_choice',
      prompt: '___ I open the window? It is quite warm in here.',
      options: [
        { id: 'A', text: 'Must' },
        { id: 'B', text: 'Used' },
        { id: 'C', text: 'Have' },
        { id: 'D', text: 'May' },
      ],
      correctOptionId: 'D',
      explanation:
        'Meminta izin dengan sopan dan formal memakai **May I ...?**.',
    },
    {
      id: 'used-to-modals-q9',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'You had better not forget your passport.' },
        { id: 'B', text: "You don't had better forget your passport." },
        { id: 'C', text: 'You had not better to forget your passport.' },
        { id: 'D', text: 'You had better not to forget your passport.' },
      ],
      correctOptionId: 'A',
      explanation:
        'Bentuk negatif yang benar adalah **had better not** + V1 (tanpa "to").',
    },
    {
      id: 'used-to-modals-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Dulu saya punya kucing." adalah ...',
      options: [
        { id: 'A', text: 'I use to have a cat.' },
        { id: 'B', text: 'I used to have a cat.' },
        { id: 'C', text: 'I used to having a cat.' },
        { id: 'D', text: 'I am used to have a cat.' },
      ],
      correctOptionId: 'B',
      explanation:
        'Keadaan di masa lalu yang sudah berakhir memakai **I used to have a cat.**',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Used to; May and might; Have to; Had better.',
    'British Council LearnEnglish: Past habits (used to); Modals of obligation and possibility.',
  ],
};
