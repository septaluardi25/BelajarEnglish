import type { ServerChapter } from '../../../shared/schemas.js';

export const bab03Pronouns: ServerChapter = {
  id: 'pronouns',
  slug: 'pronouns',
  order: 4,
  title: 'Kata Ganti',
  titleEn: 'Pronouns',
  estimatedMinutes: 25,
  description:
    'Kata ganti subjek, objek, dan kepemilikan: I, you, we, they, he, she, it.',
  lessons: [
    {
      id: 'pronouns-m1',
      title: 'Kata Ganti Subjek (Subject Pronouns)',
      blocks: [
        {
          type: 'paragraph',
          text: '**Pronoun** (kata ganti) adalah kata yang dipakai untuk **menggantikan kata benda**, supaya kita tidak mengulang nama yang sama terus-menerus.',
        },
        {
          type: 'example',
          en: 'Andi is a student. He studies every day.',
          id: 'Andi adalah murid. Dia (laki-laki) belajar setiap hari.',
          note: '"He" menggantikan "Andi".',
        },
        {
          type: 'paragraph',
          text: 'Kata ganti subjek dipakai sebagai **pelaku** kalimat dan biasanya berada **di awal kalimat**, sebelum kata kerja.',
        },
        {
          type: 'table',
          caption: 'Kata ganti subjek',
          headers: ['Pronoun', 'Arti', 'Contoh'],
          rows: [
            ['I', 'saya / aku', 'I am a student.'],
            ['you', 'kamu / kalian', 'You are kind.'],
            ['we', 'kami / kita', 'We are friends.'],
            ['they', 'mereka', 'They are at school.'],
            ['he', 'dia (laki-laki)', 'He is my father.'],
            ['she', 'dia (perempuan)', 'She is my mother.'],
            ['it', 'ia / itu (benda atau hewan)', 'It is a cat.'],
          ],
          audioColumns: [0, 2],
        },
        {
          type: 'tip',
          variant: 'info',
          text: '**I** selalu ditulis dengan huruf kapital, di posisi mana pun dalam kalimat.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: '**You** bisa berarti satu orang (kamu) atau banyak orang (kalian). Bentuknya sama.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: '**It** dipakai untuk benda dan hewan, bukan untuk orang. **They** dipakai untuk banyak orang **dan** banyak benda.',
        },
        {
          type: 'example',
          en: 'I have two books. They are new.',
          id: 'Saya punya dua buku. Buku-buku itu baru.',
        },
      ],
    },
    {
      id: 'pronouns-m2',
      title: 'Kata Ganti Objek & Kepemilikan',
      blocks: [
        {
          type: 'paragraph',
          text: 'Kata ganti **objek** dipakai sebagai penerima tindakan, biasanya **setelah kata kerja** atau setelah kata depan (to, with, for). Kata **kepemilikan** menunjukkan milik siapa sesuatu.',
        },
        {
          type: 'table',
          caption: 'Bentuk-bentuk kata ganti',
          headers: [
            'Subjek',
            'Objek',
            'Kepemilikan + benda',
            'Kepemilikan (berdiri sendiri)',
          ],
          rows: [
            ['I', 'me', 'my', 'mine'],
            ['you', 'you', 'your', 'yours'],
            ['we', 'us', 'our', 'ours'],
            ['they', 'them', 'their', 'theirs'],
            ['he', 'him', 'his', 'his'],
            ['she', 'her', 'her', 'hers'],
            ['it', 'it', 'its', '-'],
          ],
          audioColumns: [0, 1, 2, 3],
        },
        {
          type: 'example',
          en: 'Please help me.',
          id: 'Tolong bantu saya.',
          note: '"me" adalah objek, karena berada setelah kata kerja "help".',
        },
        {
          type: 'example',
          en: 'I call her every day.',
          id: 'Saya menelepon dia (perempuan) setiap hari.',
        },
        {
          type: 'example',
          en: 'This is my book.',
          id: 'Ini buku saya.',
          note: '"my" selalu diikuti kata benda (my book).',
        },
        {
          type: 'example',
          en: 'This book is mine.',
          id: 'Buku ini milik saya.',
          note: '"mine" berdiri sendiri, tidak diikuti kata benda.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: '**its** (miliknya, untuk benda/hewan) berbeda dengan **it\'s** (singkatan dari "it is"), dan **your** (milikmu) berbeda dengan **you\'re** (singkatan dari "you are"). Contoh: The cat is eating **its** food. **It\'s** a cute cat. Is this **your** bag? **You\'re** very kind.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'pronouns-q1',
      type: 'multiple_choice',
      prompt: '___ is my brother. His name is Andi.',
      options: [
        { id: 'A', text: 'She' },
        { id: 'B', text: 'It' },
        { id: 'C', text: 'He' },
        { id: 'D', text: 'They' },
      ],
      correctOptionId: 'C',
      explanation:
        '"brother" dan "His" menunjukkan satu orang laki-laki, jadi subjeknya **He**.',
    },
    {
      id: 'pronouns-q2',
      type: 'multiple_choice',
      prompt: 'Rina and Sari are students. ___ study at SMA 1.',
      options: [
        { id: 'A', text: 'They' },
        { id: 'B', text: 'She' },
        { id: 'C', text: 'We' },
        { id: 'D', text: 'It' },
      ],
      correctOptionId: 'A',
      explanation: 'Rina dan Sari adalah dua orang (mereka), jadi **They**.',
    },
    {
      id: 'pronouns-q3',
      type: 'multiple_choice',
      prompt: 'I love my cat. ___ is very cute.',
      options: [
        { id: 'A', text: 'He' },
        { id: 'B', text: 'It' },
        { id: 'C', text: 'They' },
        { id: 'D', text: 'She' },
      ],
      correctOptionId: 'B',
      explanation: 'Hewan memakai kata ganti **It**.',
    },
    {
      id: 'pronouns-q4',
      type: 'multiple_choice',
      prompt: "Please help ___. I can't open this door.",
      options: [
        { id: 'A', text: 'I' },
        { id: 'B', text: 'my' },
        { id: 'C', text: 'mine' },
        { id: 'D', text: 'me' },
      ],
      correctOptionId: 'D',
      explanation:
        'Setelah kata kerja "help" dibutuhkan kata ganti objek, yaitu **me**.',
    },
    {
      id: 'pronouns-q5',
      type: 'multiple_choice',
      prompt: "This is Tom's bag. It is ___ bag.",
      options: [
        { id: 'A', text: 'his' },
        { id: 'B', text: 'he' },
        { id: 'C', text: 'him' },
        { id: 'D', text: 'her' },
      ],
      correctOptionId: 'A',
      explanation:
        'Tom adalah laki-laki, dan sebelum kata benda "bag" dipakai kata kepemilikan **his**.',
    },
    {
      id: 'pronouns-q6',
      type: 'multiple_choice',
      prompt: 'The dog is eating ___ food.',
      options: [
        { id: 'A', text: "it's" },
        { id: 'B', text: 'it' },
        { id: 'C', text: 'its' },
        { id: 'D', text: 'their' },
      ],
      correctOptionId: 'C',
      explanation:
        'Kepemilikan untuk hewan adalah **its**. "it\'s" berarti "it is".',
    },
    {
      id: 'pronouns-q7',
      type: 'multiple_choice',
      prompt:
        'Kata ganti yang tepat untuk menggantikan "(Rina and I)" pada kalimat "(Rina and I) are friends." adalah ...',
      options: [
        { id: 'A', text: 'They' },
        { id: 'B', text: 'We' },
        { id: 'C', text: 'Us' },
        { id: 'D', text: 'Our' },
      ],
      correctOptionId: 'B',
      explanation: '"Rina and I" = kami (sebagai subjek), dalam bahasa Inggris **We**.',
    },
    {
      id: 'pronouns-q8',
      type: 'multiple_choice',
      prompt:
        'Kata ganti yang tepat untuk menggantikan "(Sinta)" pada kalimat "Andi calls (Sinta) every day." adalah ...',
      options: [
        { id: 'A', text: 'she' },
        { id: 'B', text: 'hers' },
        { id: 'C', text: 'her' },
        { id: 'D', text: 'him' },
      ],
      correctOptionId: 'C',
      explanation:
        'Sinta adalah perempuan dan berada setelah kata kerja, jadi memakai kata ganti objek **her**.',
    },
    {
      id: 'pronouns-q9',
      type: 'multiple_choice',
      prompt: 'This book belongs to me. This book is ___.',
      options: [
        { id: 'A', text: 'my' },
        { id: 'B', text: 'me' },
        { id: 'C', text: 'I' },
        { id: 'D', text: 'mine' },
      ],
      correctOptionId: 'D',
      explanation:
        'Kepemilikan yang berdiri sendiri (tanpa kata benda setelahnya) untuk "I" adalah **mine**.',
    },
    {
      id: 'pronouns-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Mereka adalah guru." adalah ...',
      options: [
        { id: 'A', text: 'They are teachers.' },
        { id: 'B', text: 'Them are teachers.' },
        { id: 'C', text: 'Their are teachers.' },
        { id: 'D', text: 'They is teacher.' },
      ],
      correctOptionId: 'A',
      explanation:
        'Mereka = **They**, diikuti to be **are**, dan karena jamak "guru" menjadi **teachers**.',
    },
  ],
  sources: [
    'Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab III Pronouns — acuan topik, ditulis ulang dan dikoreksi.',
    'Cambridge Dictionary, English Grammar Today: Pronouns; Personal pronouns.',
    'British Council LearnEnglish: Pronouns.',
  ],
};
