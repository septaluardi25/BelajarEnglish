import type { ServerChapter } from '../../../shared/schemas.js';

export const bab05Articles: ServerChapter = {
  id: 'articles',
  slug: 'articles',
  order: 6,
  title: 'Kata Sandang',
  titleEn: 'Articles: a, an, the',
  estimatedMinutes: 25,
  description:
    'Kapan memakai a, an, the, dan kapan tidak memakai kata sandang sama sekali.',
  lessons: [
    {
      id: 'articles-m1',
      title: 'a dan an',
      blocks: [
        {
          type: 'paragraph',
          text: '**A** dan **an** berarti "sebuah", "seorang", atau "seekor". Keduanya hanya dipakai untuk **satu benda yang bisa dihitung** (kata benda tunggal), dan biasanya saat benda itu **baru pertama kali disebut** atau tidak spesifik.',
        },
        {
          type: 'heading',
          text: 'Yang menentukan adalah BUNYI, bukan huruf',
        },
        {
          type: 'table',
          caption: 'Aturan a dan an',
          headers: ['Contoh', 'Aturan'],
          rows: [
            ['a book', 'a dipakai sebelum **bunyi konsonan**'],
            ['a cat', 'a dipakai sebelum **bunyi konsonan**'],
            ['an apple', 'an dipakai sebelum **bunyi vokal** (a, i, u, e, o)'],
            ['an egg', 'an dipakai sebelum **bunyi vokal**'],
            ['an umbrella', 'an dipakai sebelum **bunyi vokal**'],
          ],
          audioColumns: [0],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Perhatikan bunyinya, bukan hurufnya. **an hour** (huruf h tidak dibaca, bunyinya "aur"), **an honest man** (h tidak dibaca), tetapi **a university** dan **a uniform** (bunyi awalnya "yu", termasuk bunyi konsonan).',
        },
        {
          type: 'example',
          en: 'She is a teacher.',
          id: 'Dia (perempuan) seorang guru.',
          note: 'Pekerjaan untuk satu orang memakai a/an.',
        },
        {
          type: 'example',
          en: 'I eat an orange every day.',
          id: 'Saya makan sebuah jeruk setiap hari.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: '**A/an tidak dipakai** untuk kata benda jamak (salah: "a books") dan kata benda yang tidak bisa dihitung (salah: "a water"). Gunakan **some**: some books, some water.',
        },
      ],
    },
    {
      id: 'articles-m2',
      title: 'the, dan tanpa kata sandang',
      blocks: [
        {
          type: 'paragraph',
          text: '**The** dipakai untuk benda yang **sudah jelas atau spesifik**, yaitu pembicara dan pendengar sama-sama tahu benda mana yang dimaksud. The bisa dipakai untuk benda tunggal maupun jamak.',
        },
        {
          type: 'example',
          en: 'I have a cat. The cat is black.',
          id: 'Saya punya seekor kucing. Kucing itu hitam.',
          note: 'Pertama kali disebut memakai "a". Setelah itu kucingnya sudah jelas, jadi memakai "the".',
        },
        {
          type: 'example',
          en: 'The sun rises in the east.',
          id: 'Matahari terbit di timur.',
          note: 'Benda yang hanya ada satu (the sun, the moon) memakai "the".',
        },
        {
          type: 'example',
          en: 'Please close the door.',
          id: 'Tolong tutup pintunya.',
          note: 'Pendengar tahu pintu mana yang dimaksud.',
        },
        {
          type: 'example',
          en: 'She is the best student in my class.',
          id: 'Dia (perempuan) murid terbaik di kelasku.',
          note: 'Bentuk paling (best, tallest) dan urutan (first, second) memakai "the".',
        },
        {
          type: 'example',
          en: 'My brother can play the guitar.',
          id: 'Kakak laki-lakiku bisa bermain gitar.',
          note: 'Bermain alat musik biasanya memakai "the".',
        },
        {
          type: 'heading',
          text: 'Tanpa kata sandang',
        },
        {
          type: 'table',
          caption: 'Contoh yang tidak memakai kata sandang',
          headers: ['Contoh', 'Alasan'],
          rows: [
            ['I live in Jakarta.', 'nama kota'],
            ['Budi is from Indonesia.', 'nama orang dan nama negara'],
            ['Cats are cute.', 'membicarakan hal secara umum (jamak)'],
            ['I like milk.', 'membicarakan hal secara umum (tak terhitung)'],
            ['They play football.', 'nama olahraga'],
          ],
          audioColumns: [0],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Ada beberapa nama negara yang memakai "the", misalnya **the United States** dan **the Philippines**.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'articles-q1',
      type: 'multiple_choice',
      prompt: 'I eat ___ apple every day.',
      options: [
        { id: 'A', text: 'a' },
        { id: 'B', text: 'an' },
        { id: 'C', text: 'the' },
        { id: 'D', text: '(tanpa kata sandang)' },
      ],
      correctOptionId: 'B',
      explanation: '"apple" diawali bunyi vokal, jadi memakai **an**.',
    },
    {
      id: 'articles-q2',
      type: 'multiple_choice',
      prompt: 'She is ___ university student.',
      options: [
        { id: 'A', text: 'a' },
        { id: 'B', text: 'an' },
        { id: 'C', text: 'the' },
        { id: 'D', text: '(tanpa kata sandang)' },
      ],
      correctOptionId: 'A',
      explanation:
        '"university" diawali bunyi "yu" (bunyi konsonan), jadi memakai **a**.',
    },
    {
      id: 'articles-q3',
      type: 'multiple_choice',
      prompt: 'We waited for ___ hour.',
      options: [
        { id: 'A', text: 'a' },
        { id: 'B', text: 'the' },
        { id: 'C', text: 'an' },
        { id: 'D', text: '(tanpa kata sandang)' },
      ],
      correctOptionId: 'C',
      explanation:
        'Huruf h pada "hour" tidak dibaca, sehingga bunyi awalnya vokal. Jadi memakai **an**.',
    },
    {
      id: 'articles-q4',
      type: 'multiple_choice',
      prompt: 'I have a dog. ___ dog is very friendly.',
      options: [
        { id: 'A', text: 'A' },
        { id: 'B', text: 'An' },
        { id: 'C', text: '(tanpa kata sandang)' },
        { id: 'D', text: 'The' },
      ],
      correctOptionId: 'D',
      explanation:
        'Anjingnya sudah disebut sebelumnya, jadi sudah jelas. Memakai **The**.',
    },
    {
      id: 'articles-q5',
      type: 'multiple_choice',
      prompt: '___ moon is very bright tonight.',
      options: [
        { id: 'A', text: 'The' },
        { id: 'B', text: 'A' },
        { id: 'C', text: 'An' },
        { id: 'D', text: '(tanpa kata sandang)' },
      ],
      correctOptionId: 'A',
      explanation: 'Bulan hanya ada satu, jadi memakai **The**.',
    },
    {
      id: 'articles-q6',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar.',
      options: [
        { id: 'A', text: 'I live in the Jakarta.' },
        { id: 'B', text: 'I live in a Jakarta.' },
        { id: 'C', text: 'I live in Jakarta.' },
        { id: 'D', text: 'I live in an Jakarta.' },
      ],
      correctOptionId: 'C',
      explanation: 'Nama kota tidak memakai kata sandang: **I live in Jakarta.**',
    },
    {
      id: 'articles-q7',
      type: 'multiple_choice',
      prompt: 'Kata sandang yang tepat untuk melengkapi "___ egg" adalah ...',
      options: [
        { id: 'A', text: 'a' },
        { id: 'B', text: 'an' },
        { id: 'C', text: 'these' },
        { id: 'D', text: 'many' },
      ],
      correctOptionId: 'B',
      explanation: '"egg" diawali bunyi vokal, jadi **an egg**.',
    },
    {
      id: 'articles-q8',
      type: 'multiple_choice',
      prompt: 'Kata sandang yang tepat untuk melengkapi "___ uniform" adalah ...',
      options: [
        { id: 'A', text: 'a' },
        { id: 'B', text: 'an' },
        { id: 'C', text: 'these' },
        { id: 'D', text: 'those' },
      ],
      correctOptionId: 'A',
      explanation:
        '"uniform" dibaca "yuniform" (bunyi konsonan), jadi **a uniform**.',
    },
    {
      id: 'articles-q9',
      type: 'multiple_choice',
      prompt: 'There is a cat in the garden. ___ cat is sleeping.',
      options: [
        { id: 'A', text: 'A' },
        { id: 'B', text: 'An' },
        { id: 'C', text: 'The' },
        { id: 'D', text: 'Some' },
      ],
      correctOptionId: 'C',
      explanation:
        'Kucingnya sudah disebut di kalimat pertama, jadi memakai **The**.',
    },
    {
      id: 'articles-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang benar untuk "Dia (laki-laki) adalah seorang dokter." adalah ...',
      options: [
        { id: 'A', text: 'He is doctor.' },
        { id: 'B', text: 'He is an doctor.' },
        { id: 'C', text: 'He are a doctor.' },
        { id: 'D', text: 'He is a doctor.' },
      ],
      correctOptionId: 'D',
      explanation:
        'Pekerjaan untuk satu orang memakai a/an: **He is a doctor.**',
    },
  ],
  sources: [
    'Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab I Articles — acuan topik, ditulis ulang dan dikoreksi.',
    'Cambridge Dictionary, English Grammar Today: A/an and the.',
    'British Council LearnEnglish: Definite and indefinite articles.',
  ],
};
