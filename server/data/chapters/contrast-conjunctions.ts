import type { ServerChapter } from '../../../shared/schemas.js';

export const babContrastConjunctions: ServerChapter = {
  id: 'contrast-conjunctions',
  slug: 'contrast-conjunctions',
  order: 25,
  title: 'Penghubung Kontras & Waktu',
  titleEn: 'Linking Words: although, however, while, during & unless',
  description:
    'Memperkaya kalimat dengan penghubung kontras (although, even though, however), waktu (while vs during), dan syarat negatif (unless).',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'contrast-conjunctions-m1',
      title: 'Menyatakan Kontras (although, even though, however)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Selain *but* (Bab 24), bahasa Inggris memakai **although**, **even though**, dan **however** untuk menunjukkan dua hal yang **berlawanan atau di luar dugaan**.',
        },
        {
          type: 'table',
          caption: 'Perbedaan although, even though, dan however',
          headers: ['Kata', 'Arti', 'Posisi & Aturan', 'Contoh'],
          rows: [
            ['although', 'meskipun / walaupun', 'Diikuti Subjek + Kata Kerja (satu kalimat)', 'Although it rained, we went out.'],
            ['even though', 'walaupun (penekanan lebih kuat)', 'Diikuti Subjek + Kata Kerja (satu kalimat)', 'Even though he was tired, he finished his work.'],
            ['however', 'namun / akan tetapi', 'Mengawali kalimat baru (diikuti koma)', 'It rained heavily. However, we still went out.'],
          ],
          audioColumns: [0, 3],
        },
        {
          type: 'example',
          en: 'We enjoyed the trip although the weather was hot.',
          id: 'Kami menikmati perjalanan itu meskipun cuacanya panas.',
          note: 'Jika "although" di tengah kalimat, biasanya tidak perlu tanda koma sebelumnya.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Sama seperti *because + so*, **jangan menggabungkan "although" dan "but" dalam satu kalimat!** Salah: *"Although he is rich, but he is humble."* Benar: **Although he is rich, he is humble.**',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Bonus A2+: jika setelah "meskipun" kamu hanya memakai **kata benda atau V-ing** (tanpa subjek + kata kerja), gunakan **despite** atau **in spite of**. Contoh: **Despite the rain, we went out.** (= *Although it rained, we went out.*).',
        },
      ],
    },
    {
      id: 'contrast-conjunctions-m2',
      title: 'Waktu & Syarat Khusus (while vs during, unless)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dua pasangan lain yang sangat sering muncul di percakapan maupun tes adalah **while vs during** ("selama") dan **unless** ("kecuali jika / jika tidak").',
        },
        {
          type: 'formula',
          label: 'while (+ Subjek + V) vs during (+ Kata Benda)',
          pattern: 'while + Subjek + Kata Kerja   |   during + Kata Benda (Noun)',
          examples: [
            {
              en: 'I listened to music while I was studying.',
              id: 'Saya mendengarkan musik sambil / selama saya sedang belajar.',
            },
            {
              en: 'Please turn off your phone during the exam.',
              id: 'Tolong matikan ponselmu selama ujian berlangsung.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'unless (= if ... not / kecuali jika)',
          pattern: 'Kalimat utama + unless + Subjek + V1 (positif)',
          examples: [
            {
              en: 'We will miss the train unless we hurry.',
              id: 'Kita akan ketinggalan kereta kecuali jika kita bergegas.',
            },
            {
              en: 'You cannot enter unless you have a ticket.',
              id: 'Kamu tidak bisa masuk kecuali jika kamu punya tiket.',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Karena **unless** sudah bermakna negatif (*if ... not*), kata kerja setelahnya **tetap positif**! Salah: *"unless you don\'t study"*. Benar: **unless you study** (= *if you don\'t study*).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'contrast-conjunctions-q1',
      type: 'multiple_choice',
      prompt: '___ she was very busy, she still helped me.',
      options: [
        { id: 'A', text: 'During' },
        { id: 'B', text: 'Although' },
        { id: 'C', text: 'However' },
        { id: 'D', text: 'Unless' },
      ],
      correctOptionId: 'B',
      explanation:
        'Menghubungkan dua klausa kontras dalam satu kalimat diawali **Although** ("Meskipun").',
    },
    {
      id: 'contrast-conjunctions-q2',
      type: 'multiple_choice',
      prompt: 'The hotel was expensive. ___, the service was excellent.',
      options: [
        { id: 'A', text: 'Although' },
        { id: 'B', text: 'During' },
        { id: 'C', text: 'However' },
        { id: 'D', text: 'While' },
      ],
      correctOptionId: 'C',
      explanation:
        'Mengawali kalimat baru dengan tanda koma setelahnya memakai **However,** ("Namun,").',
    },
    {
      id: 'contrast-conjunctions-q3',
      type: 'multiple_choice',
      prompt: 'I fell asleep ___ the movie.',
      options: [
        { id: 'A', text: 'during' },
        { id: 'B', text: 'while' },
        { id: 'C', text: 'unless' },
        { id: 'D', text: 'although' },
      ],
      correctOptionId: 'A',
      explanation:
        '"the movie" adalah kata benda (noun), bukan subjek+kata kerja, jadi memakai **during**.',
    },
    {
      id: 'contrast-conjunctions-q4',
      type: 'multiple_choice',
      prompt: 'She called me ___ I was cooking dinner.',
      options: [
        { id: 'A', text: 'during' },
        { id: 'B', text: 'however' },
        { id: 'C', text: 'unless' },
        { id: 'D', text: 'while' },
      ],
      correctOptionId: 'D',
      explanation:
        'Diikuti klausa lengkap ("I was cooking dinner"), jadi memakai **while**.',
    },
    {
      id: 'contrast-conjunctions-q5',
      type: 'multiple_choice',
      prompt: 'You will be late ___ you leave right now.',
      options: [
        { id: 'A', text: 'during' },
        { id: 'B', text: 'unless' },
        { id: 'C', text: 'however' },
        { id: 'D', text: 'even though' },
      ],
      correctOptionId: 'B',
      explanation:
        'Bermakna "kecuali jika / jika kamu tidak berangkat sekarang" → **unless**.',
    },
    {
      id: 'contrast-conjunctions-q6',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'Although it was cold, but we went swimming.' },
        { id: 'B', text: 'Although it was cold, so we went swimming.' },
        { id: 'C', text: 'Although it was cold, we went swimming.' },
        { id: 'D', text: 'However it was cold, we went swimming.' },
      ],
      correctOptionId: 'C',
      explanation:
        'Jangan menggabungkan *although* dengan *but*. Kalimat yang tepat: **Although it was cold, we went swimming.**',
    },
    {
      id: 'contrast-conjunctions-q7',
      type: 'multiple_choice',
      prompt: '___ he studied all night, he still felt nervous before the test.',
      options: [
        { id: 'A', text: 'Even though' },
        { id: 'B', text: 'During' },
        { id: 'C', text: 'Unless' },
        { id: 'D', text: 'However' },
      ],
      correctOptionId: 'A',
      explanation:
        '**Even though** menekankan kontras kuat ("Walaupun dia sudah belajar semalaman...").',
    },
    {
      id: 'contrast-conjunctions-q8',
      type: 'multiple_choice',
      prompt: 'We stayed in Bali ___ the school holiday.',
      options: [
        { id: 'A', text: 'while' },
        { id: 'B', text: 'unless' },
        { id: 'C', text: 'although' },
        { id: 'D', text: 'during' },
      ],
      correctOptionId: 'D',
      explanation:
        '"the school holiday" adalah frasa kata benda, jadi memakai **during**.',
    },
    {
      id: 'contrast-conjunctions-q9',
      type: 'multiple_choice',
      prompt: 'Kalimat yang maknanya sama dengan "If you don\'t hurry, we will miss the bus." adalah ...',
      options: [
        { id: 'A', text: 'Unless you hurry, we will miss the bus.' },
        { id: 'B', text: "Unless you don't hurry, we will miss the bus." },
        { id: 'C', text: 'During you hurry, we will miss the bus.' },
        { id: 'D', text: 'Although you hurry, we will miss the bus.' },
      ],
      correctOptionId: 'A',
      explanation:
        '**Unless you hurry** = *If you don\'t hurry* (klausa setelah *unless* berbentuk positif).',
    },
    {
      id: 'contrast-conjunctions-q10',
      type: 'multiple_choice',
      prompt: 'Please do not talk ___ the teacher is explaining.',
      options: [
        { id: 'A', text: 'during' },
        { id: 'B', text: 'while' },
        { id: 'C', text: 'however' },
        { id: 'D', text: 'unless' },
      ],
      correctOptionId: 'B',
      explanation:
        'Diikuti Subjek + Kata Kerja ("the teacher is explaining"), jadi memakai **while**.',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Although or though; However; During and while; Unless.',
    'British Council LearnEnglish: Linking words of contrast; Conditionals with unless.',
  ],
};
