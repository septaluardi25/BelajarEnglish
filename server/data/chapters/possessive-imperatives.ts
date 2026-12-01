import type { ServerChapter } from '../../../shared/schemas.js';

export const bab19PossessiveImperatives: ServerChapter = {
  id: 'possessive-imperatives',
  slug: 'possessive-imperatives',
  order: 8,
  title: 'Kepemilikan ’s & Kalimat Perintah',
  titleEn: 'Possessive ’s & Imperatives',
  description:
    'Menyatakan kepemilikan dengan ’s / s’ (Rina’s book) serta membuat kalimat perintah, larangan, dan ajakan (Let’s).',
  estimatedMinutes: 20,
  lessons: [
    {
      id: 'possessive-imperatives-m1',
      title: 'Kepemilikan dengan ’s dan s’ (Possessive ’s)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Untuk menyatakan kepemilikan orang atau hewan dalam bahasa Inggris, kita menambahkan **’s** di belakang nama pemiliknya (**Rina’s book** = buku milik Rina), bukan *"the book of Rina"*.',
        },
        {
          type: 'table',
          caption: 'Aturan penulisan kepemilikan ’s dan s’',
          headers: ['Pemilik', 'Aturan', 'Contoh'],
          rows: [
            ['1 orang / benda tunggal', 'Tambah ’s', "Rina's bag, my father's car"],
            ['Jamak berakhiran -s', 'Tambah ’ saja di akhir', "the students' classroom, my parents' house"],
            ['Jamak tidak berakhiran -s', 'Tambah ’s', "children's books, men's shoes"],
          ],
          audioColumns: [2],
        },
        {
          type: 'example',
          en: "That is Andi's bicycle.",
          id: 'Itu adalah sepeda milik Andi.',
        },
        {
          type: 'example',
          en: "My parents' room is upstairs.",
          id: 'Kamar orang tua saya ada di lantai atas.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Hati-hati: **Rina’s** bisa berarti milik Rina (**Rina’s book**) atau singkatan "Rina is" (**Rina’s happy**). Lihat kata setelahnya: jika diikuti kata benda = kepemilikan!',
        },
      ],
    },
    {
      id: 'possessive-imperatives-m2',
      title: 'Kalimat Perintah, Larangan & Ajakan (Imperatives)',
      blocks: [
        {
          type: 'paragraph',
          text: '**Kalimat perintah (Imperative)** dipakai untuk memberi instruksi, petunjuk, larangan, atau ajakan. Ciri utamanya: **langsung diawali kata kerja dasar (V1)** tanpa subjek "You".',
        },
        {
          type: 'formula',
          label: 'Perintah (+) & Larangan (-)',
          pattern: 'V1 ...!   |   Please + V1 ...   |   Do not (Don’t) + V1 ...!',
          examples: [
            {
              en: 'Open your book to page ten.',
              id: 'Buka bukumu ke halaman sepuluh.',
            },
            {
              en: 'Please sit down.',
              id: 'Silakan duduk.',
            },
            {
              en: "Don't forget your umbrella!",
              id: 'Jangan lupa payungmu!',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Perintah & Larangan dengan Kata Sifat (Be / Don’t be)',
          pattern: "Be + Kata Sifat!   |   Don't be + Kata Sifat!",
          examples: [
            {
              en: 'Be quiet, please.',
              id: 'Tolong tenang.',
            },
            {
              en: "Don't be late for class!",
              id: 'Jangan terlambat masuk kelas!',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Ajakan Bersama (Let’s)',
          pattern: "Let's + V1 ...!   |   Let's not + V1 ...",
          examples: [
            {
              en: "Let's study together!",
              id: 'Ayo belajar bersama!',
            },
            {
              en: "Let's go home now.",
              id: 'Ayo pulang sekarang.',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Tambahkan kata **Please** di awal atau akhir kalimat perintah agar terdengar sopan: **Please close the door.** / **Close the door, please.**',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'possessive-imperatives-q1',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang paling alami untuk "tas milik Sinta" adalah ...',
      options: [
        { id: 'A', text: 'the bag of Sinta' },
        { id: 'B', text: "Sinta's bag" },
        { id: 'C', text: 'Sinta bag' },
        { id: 'D', text: "Sintas' bag" },
      ],
      correctOptionId: 'B',
      explanation: 'Kepemilikan untuk satu orang memakai **’s**: **Sinta\'s bag**.',
    },
    {
      id: 'possessive-imperatives-q2',
      type: 'multiple_choice',
      prompt: 'Penulisan yang benar untuk "rumah orang tua saya" (parents = jamak berakhiran -s) adalah ...',
      options: [
        { id: 'A', text: "my parent's house" },
        { id: 'B', text: 'my parents house' },
        { id: 'C', text: "my parents' house" },
        { id: 'D', text: "my parentss' house" },
      ],
      correctOptionId: 'C',
      explanation: 'Kata benda jamak yang sudah berakhiran -s cukup ditambah tanda apostrof (**’**): **my parents\' house**.',
    },
    {
      id: 'possessive-imperatives-q3',
      type: 'multiple_choice',
      prompt: '___ the window, please. It is hot in here.',
      options: [
        { id: 'A', text: 'Open' },
        { id: 'B', text: 'Opens' },
        { id: 'C', text: 'Opening' },
        { id: 'D', text: 'To open' },
      ],
      correctOptionId: 'A',
      explanation: 'Kalimat perintah langsung diawali kata kerja dasar (V1): **Open**.',
    },
    {
      id: 'possessive-imperatives-q4',
      type: 'multiple_choice',
      prompt: '___ late for class tomorrow!',
      options: [
        { id: 'A', text: 'Not be' },
        { id: 'B', text: "Doesn't be" },
        { id: 'C', text: "Don't are" },
        { id: 'D', text: "Don't be" },
      ],
      correctOptionId: 'D',
      explanation: 'Larangan dengan kata sifat ("late") memakai **Don\'t be** + kata sifat.',
    },
    {
      id: 'possessive-imperatives-q5',
      type: 'multiple_choice',
      prompt: "___ play badminton after school!",
      options: [
        { id: 'A', text: 'Let' },
        { id: 'B', text: "Let's" },
        { id: 'C', text: "Let's to" },
        { id: 'D', text: 'Letsing' },
      ],
      correctOptionId: 'B',
      explanation: 'Ajakan "Ayo ..." memakai **Let\'s** + V1 tanpa "to".',
    },
    {
      id: 'possessive-imperatives-q6',
      type: 'multiple_choice',
      prompt: 'Penulisan yang benar untuk "buku anak-anak" (children = jamak tak beraturan) adalah ...',
      options: [
        { id: 'A', text: "childrens' books" },
        { id: 'B', text: 'children books' },
        { id: 'C', text: "children's books" },
        { id: 'D', text: "child's books" },
      ],
      correctOptionId: 'C',
      explanation: 'Jamak tak beraturan yang tidak berakhiran -s tetap ditambah **’s**: **children\'s books**.',
    },
    {
      id: 'possessive-imperatives-q7',
      type: 'multiple_choice',
      prompt: '___ touch the hot pan!',
      options: [
        { id: 'A', text: "Don't" },
        { id: 'B', text: "Doesn't" },
        { id: 'C', text: 'Not' },
        { id: 'D', text: 'No' },
      ],
      correctOptionId: 'A',
      explanation: 'Kalimat larangan diawali **Don\'t** + V1 (**touch**).',
    },
    {
      id: 'possessive-imperatives-q8',
      type: 'multiple_choice',
      prompt: 'Kalimat perintah yang paling sopan adalah ...',
      options: [
        { id: 'A', text: 'You give me water!' },
        { id: 'B', text: 'Please pass me the water.' },
        { id: 'C', text: 'Passing me the water.' },
        { id: 'D', text: 'To pass me the water.' },
      ],
      correctOptionId: 'B',
      explanation: 'Menambahkan **Please** di depan V1 membuat perintah terdengar sopan.',
    },
    {
      id: 'possessive-imperatives-q9',
      type: 'multiple_choice',
      prompt: 'This is my ___ phone. (adik laki-laki saya)',
      options: [
        { id: 'A', text: 'brother' },
        { id: 'B', text: 'brothers' },
        { id: 'C', text: "brother's" },
        { id: 'D', text: "brothers's" },
      ],
      correctOptionId: 'C',
      explanation: 'Satu pemilik ("my brother") memakai **’s**: **my brother\'s phone**.',
    },
    {
      id: 'possessive-imperatives-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Ayo belajar bahasa Inggris!" adalah ...',
      options: [
        { id: 'A', text: "Let's studying English!" },
        { id: 'B', text: "Let's to study English!" },
        { id: 'C', text: 'Let study English!' },
        { id: 'D', text: "Let's study English!" },
      ],
      correctOptionId: 'D',
      explanation: '**Let\'s** selalu diikuti kata kerja dasar (V1): **Let\'s study English!**',
    },
  ],
  sources: [
    "Cambridge Dictionary, English Grammar Today: Possessives (’s); Imperative clauses.",
    "British Council LearnEnglish: Possessives: nouns; Imperatives.",
  ],
};
