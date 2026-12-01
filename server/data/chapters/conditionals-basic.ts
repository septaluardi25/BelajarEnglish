import type { ServerChapter } from '../../../shared/schemas.js';

export const babConditionalsBasic: ServerChapter = {
  id: 'conditionals-basic',
  slug: 'conditionals-basic',
  order: 27,
  title: 'Kalimat Pengandaian Dasar',
  titleEn: 'Zero & First Conditional (If ...)',
  description:
    'Membuat kalimat syarat dengan "If" untuk fakta umum (Zero Conditional) dan kemungkinan nyata di masa depan (First Conditional).',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'conditionals-basic-m1',
      title: 'Zero Conditional (Fakta Umum & Kebiasaan)',
      blocks: [
        {
          type: 'paragraph',
          text: '**Zero Conditional** dipakai untuk hal yang **selalu benar** (fakta alam, aturan, atau kebiasaan tetap). Kedua bagian kalimatnya memakai **Simple Present Tense**.',
        },
        {
          type: 'formula',
          label: 'Rumus Zero Conditional',
          pattern: 'If + Simple Present, Simple Present',
          examples: [
            {
              en: 'If you heat ice, it melts.',
              id: 'Jika kamu memanaskan es, es itu mencair.',
            },
            {
              en: 'If I drink coffee at night, I cannot sleep.',
              id: 'Jika saya minum kopi di malam hari, saya tidak bisa tidur.',
            },
          ],
        },
        {
          type: 'example',
          en: 'Plants die if they do not get water.',
          id: 'Tanaman mati jika tidak mendapatkan air.',
          note: 'Jika klausa "if" diletakkan di belakang, tidak perlu memakai koma.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Aturan tanda koma: **If di depan → pakai koma** (*If it rains, ...*). **If di tengah → tanpa koma** (*... if it rains.*). Khusus pada Zero Conditional, kata **if** sering bisa diganti **when** (*When you heat ice, it melts.*).',
        },
      ],
    },
    {
      id: 'conditionals-basic-m2',
      title: 'First Conditional (Kemungkinan Nyata di Masa Depan)',
      blocks: [
        {
          type: 'paragraph',
          text: '**First Conditional** dipakai untuk membicarakan **rencana, janji, atau kemungkinan nyata di masa depan** (*"Jika ... terjadi, maka saya akan ..."*).',
        },
        {
          type: 'formula',
          label: 'Rumus First Conditional',
          pattern: 'If + Simple Present, Subjek + will (won’t) + V1',
          examples: [
            {
              en: 'If it rains tomorrow, I will stay at home.',
              id: 'Jika besok hujan, saya akan tinggal di rumah.',
            },
            {
              en: 'If you study hard, you will pass the exam.',
              id: 'Jika kamu belajar giat, kamu akan lulus ujian.',
            },
            {
              en: "We won't catch the bus if we don't hurry.",
              id: 'Kita tidak akan sempat naik bus jika kita tidak bergegas.',
            },
          ],
        },
        {
          type: 'table',
          caption: 'Ringkasan Zero vs First Conditional',
          headers: ['Jenis', 'Kapan Dipakai', 'Pola'],
          rows: [
            ['Zero Conditional', 'Fakta umum / selalu benar', 'If + Present, Present'],
            ['First Conditional', 'Kemungkinan nyata masa depan', 'If + Present, will + V1'],
          ],
          audioColumns: [],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Jangan pernah memakai **will** tepat setelah **if**! Salah: *"If it will rain tomorrow, I will stay home."* Benar: **If it rains tomorrow, I will stay home.**',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Selain *will*, klausa hasil pada First Conditional juga bisa memakai modal (**can, may, should**) atau kalimat perintah (**V1**). Contoh: **If you are tired, you should rest.** atau **If you need help, call me.**',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'conditionals-basic-q1',
      type: 'multiple_choice',
      prompt: 'If you mix blue and yellow, you ___ green.',
      options: [
        { id: 'A', text: 'got' },
        { id: 'B', text: 'get' },
        { id: 'C', text: 'getting' },
        { id: 'D', text: 'to get' },
      ],
      correctOptionId: 'B',
      explanation: 'Fakta umum (Zero Conditional) memakai Simple Present di kedua klausa: **get**.',
    },
    {
      id: 'conditionals-basic-q2',
      type: 'multiple_choice',
      prompt: 'If it rains tomorrow, we ___ cancel the picnic.',
      options: [
        { id: 'A', text: 'are' },
        { id: 'B', text: 'did' },
        { id: 'C', text: 'will' },
        { id: 'D', text: 'were' },
      ],
      correctOptionId: 'C',
      explanation: 'Kemungkinan nyata di masa depan (First Conditional) memakai **will** + V1.',
    },
    {
      id: 'conditionals-basic-q3',
      type: 'multiple_choice',
      prompt: 'If she ___ hard, she will get a high score.',
      options: [
        { id: 'A', text: 'studies' },
        { id: 'B', text: 'will study' },
        { id: 'C', text: 'studied' },
        { id: 'D', text: 'studying' },
      ],
      correctOptionId: 'A',
      explanation: 'Setelah **if** selalu memakai Simple Present (bukan "will"): subjek "she" → **studies**.',
    },
    {
      id: 'conditionals-basic-q4',
      type: 'multiple_choice',
      prompt: 'Water boils if you ___ it to 100 degrees Celsius.',
      options: [
        { id: 'A', text: 'heated' },
        { id: 'B', text: 'will heat' },
        { id: 'C', text: 'heating' },
        { id: 'D', text: 'heat' },
      ],
      correctOptionId: 'D',
      explanation: 'Fakta ilmiah (Zero Conditional) memakai Simple Present: **heat**.',
    },
    {
      id: 'conditionals-basic-q5',
      type: 'multiple_choice',
      prompt: "If you don't hurry, you ___ miss the train.",
      options: [
        { id: 'A', text: 'did' },
        { id: 'B', text: 'will' },
        { id: 'C', text: 'are' },
        { id: 'D', text: 'were' },
      ],
      correctOptionId: 'B',
      explanation: 'Hasil masa depan pada First Conditional memakai **will** + V1 ("miss").',
    },
    {
      id: 'conditionals-basic-q6',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat First Conditional yang benar.',
      options: [
        { id: 'A', text: 'If I will see him, I will tell him.' },
        { id: 'B', text: 'If I saw him, I will tell him.' },
        { id: 'C', text: 'If I see him, I will tell him.' },
        { id: 'D', text: 'If I seeing him, I tell him.' },
      ],
      correctOptionId: 'C',
      explanation: 'Pola First Conditional: **If + Simple Present, will + V1** → **If I see him, I will tell him.**',
    },
    {
      id: 'conditionals-basic-q7',
      type: 'multiple_choice',
      prompt: "I ___ go to the party if I feel sick.",
      options: [
        { id: 'A', text: "won't" },
        { id: 'B', text: "didn't" },
        { id: 'C', text: "am not" },
        { id: 'D', text: "doesn't" },
      ],
      correctOptionId: 'A',
      explanation: 'Bentuk negatif "will" pada First Conditional adalah **won\'t** + V1 ("go").',
    },
    {
      id: 'conditionals-basic-q8',
      type: 'multiple_choice',
      prompt: 'If he ___ late again, the teacher will be angry.',
      options: [
        { id: 'A', text: 'will be' },
        { id: 'B', text: 'is' },
        { id: 'C', text: 'are' },
        { id: 'D', text: 'was' },
      ],
      correctOptionId: 'B',
      explanation: 'Setelah "if" memakai Simple Present: to be untuk "he" adalah **is**.',
    },
    {
      id: 'conditionals-basic-q9',
      type: 'multiple_choice',
      prompt: 'We will call you ___ we arrive at the airport.',
      options: [
        { id: 'A', text: 'but' },
        { id: 'B', text: 'or' },
        { id: 'C', text: 'if' },
        { id: 'D', text: 'so' },
      ],
      correctOptionId: 'C',
      explanation: 'Kata syarat "jika" adalah **if**.',
    },
    {
      id: 'conditionals-basic-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Jika besok hujan, saya akan tinggal di rumah." adalah ...',
      options: [
        { id: 'A', text: 'If it will rain tomorrow, I stay at home.' },
        { id: 'B', text: 'If it rained tomorrow, I will stay at home.' },
        { id: 'C', text: 'If it rain tomorrow, I am stay at home.' },
        { id: 'D', text: 'If it rains tomorrow, I will stay at home.' },
      ],
      correctOptionId: 'D',
      explanation: 'Subjek "it" memakai **rains** (Simple Present), diikuti **I will stay at home**.',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Conditionals: if (zero and first).',
    'British Council LearnEnglish: Conditionals: zero and first.',
  ],
};
