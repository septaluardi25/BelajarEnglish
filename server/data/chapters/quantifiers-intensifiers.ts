import type { ServerChapter } from '../../../shared/schemas.js';

export const babQuantifiersIntensifiers: ServerChapter = {
  id: 'quantifiers-intensifiers',
  slug: 'quantifiers-intensifiers',
  order: 22,
  title: 'Jumlah & Tingkat (Quantifiers)',
  titleEn: 'Quantifiers & Intensifiers: a lot of, a few, a little, too, enough',
  description:
    'Menyatakan jumlah benda dengan a lot of, a few, a little, serta tingkat berlebihan atau cukup dengan too dan enough.',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'quantifiers-intensifiers-m1',
      title: 'Menggunakan a lot of, a few, dan a little',
      blocks: [
        {
          type: 'paragraph',
          text: 'Untuk menyebut jumlah benda secara lebih spesifik daripada *some* atau *any*, kita memakai **Quantifiers**. Pemilihannya bergantung pada apakah benda itu **bisa dihitung (countable)** atau **tidak bisa dihitung (uncountable)**.',
        },
        {
          type: 'table',
          caption: 'Pilihan kata jumlah berdasarkan jenis kata benda',
          headers: ['Quantifier', 'Arti', 'Jenis Benda', 'Contoh'],
          rows: [
            ['a lot of / lots of', 'banyak', 'Keduanya (countable & uncountable)', 'She has a lot of friends.'],
            ['many', 'banyak', 'Bisa dihitung (jamak)', "I don't have many books."],
            ['much', 'banyak', 'Tidak bisa dihitung', "We don't have much time."],
            ['a few', 'beberapa (sedikit, tapi cukup)', 'Bisa dihitung (jamak)', 'I bought a few apples.'],
            ['a little', 'sedikit (tapi cukup)', 'Tidak bisa dihitung', 'Add a little sugar, please.'],
          ],
          audioColumns: [0, 3],
        },
        {
          type: 'example',
          en: 'There is a lot of water in the bottle.',
          id: 'Ada banyak air di dalam botol itu.',
          note: 'Di kalimat positif, "a lot of" terdengar lebih natural daripada "much" atau "many".',
        },
        {
          type: 'example',
          en: 'I have a little money, so I can buy lunch.',
          id: 'Saya punya sedikit uang, jadi saya bisa membeli makan siang.',
          note: '"a little" berarti sedikit tetapi masih cukup.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Perbedaan nuansa penting: **a few / a little** bermakna positif (*sedikit, tapi masih cukup*), sedangkan **few / little** (tanpa "a") bermakna negatif (*sangat sedikit / hampir tidak ada*). Contoh: **I have a few friends** (cukup) vs **I have few friends** (hampir tidak punya).',
        },
      ],
    },
    {
      id: 'quantifiers-intensifiers-m2',
      title: 'Membedakan too (Terlalu) dan enough (Cukup)',
      blocks: [
        {
          type: 'paragraph',
          text: '**Too** berarti *"terlalu"* (berlebihan / bermakna masalah), sedangkan **enough** berarti *"cukup"*. Kuncinya ada pada **posisi kata** terhadap kata sifat dan kata benda!',
        },
        {
          type: 'formula',
          label: 'Posisi too (selalu SEBELUM kata sifat / much / many)',
          pattern: 'too + Kata Sifat   |   too much + Uncountable   |   too many + Countable Jamak',
          examples: [
            {
              en: 'This coffee is too hot to drink.',
              id: 'Kopi ini terlalu panas untuk diminum.',
            },
            {
              en: 'There are too many cars on the road.',
              id: 'Ada terlalu banyak mobil di jalan.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Posisi enough (SETELAH kata sifat, tetapi SEBELUM kata benda)',
          pattern: 'Kata Sifat + enough   |   enough + Kata Benda',
          examples: [
            {
              en: 'He is old enough to drive a car.',
              id: 'Dia (laki-laki) sudah cukup umur untuk menyetir mobil.',
            },
            {
              en: 'We have enough money to buy the tickets.',
              id: 'Kami punya cukup uang untuk membeli tiket itu.',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Jangan menulis *"enough big"* atau *"money enough"*! Ingat rumusnya: **big enough** (sifat + enough) dan **enough money** (enough + benda).',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Bedakan **too** (*terlalu* — bermakna berlebihan/masalah) dengan **very** (*sangat* — netral/positif). Katakan **Thank you very much** dan **This cake is very delicious**, bukan *"too much"* atau *"too delicious"*.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'quantifiers-intensifiers-q1',
      type: 'multiple_choice',
      prompt: 'Can I have ___ milk in my tea, please?',
      options: [
        { id: 'A', text: 'a few' },
        { id: 'B', text: 'many' },
        { id: 'C', text: 'a little' },
        { id: 'D', text: 'too many' },
      ],
      correctOptionId: 'C',
      explanation:
        '"milk" adalah benda tidak bisa dihitung (uncountable), jadi memakai **a little**.',
    },
    {
      id: 'quantifiers-intensifiers-q2',
      type: 'multiple_choice',
      prompt: 'I only need ___ minutes to finish this task.',
      options: [
        { id: 'A', text: 'a few' },
        { id: 'B', text: 'a little' },
        { id: 'C', text: 'much' },
        { id: 'D', text: 'too much' },
      ],
      correctOptionId: 'A',
      explanation:
        '"minutes" adalah benda jamak yang bisa dihitung, jadi memakai **a few**.',
    },
    {
      id: 'quantifiers-intensifiers-q3',
      type: 'multiple_choice',
      prompt: 'This box is ___ heavy for me to carry alone.',
      options: [
        { id: 'A', text: 'enough' },
        { id: 'B', text: 'too' },
        { id: 'C', text: 'many' },
        { id: 'D', text: 'a few' },
      ],
      correctOptionId: 'B',
      explanation:
        'Menyatakan berlebihan ("terlalu berat") memakai **too** sebelum kata sifat *heavy*.',
    },
    {
      id: 'quantifiers-intensifiers-q4',
      type: 'multiple_choice',
      prompt: 'Is this room ___ for ten people?',
      options: [
        { id: 'A', text: 'enough big' },
        { id: 'B', text: 'too enough' },
        { id: 'C', text: 'big too' },
        { id: 'D', text: 'big enough' },
      ],
      correctOptionId: 'D',
      explanation:
        '**enough** diletakkan **setelah** kata sifat: **big enough**.',
    },
    {
      id: 'quantifiers-intensifiers-q5',
      type: 'multiple_choice',
      prompt: "Don't worry, we still have ___ to catch the bus.",
      options: [
        { id: 'A', text: 'time enough' },
        { id: 'B', text: 'enough time' },
        { id: 'C', text: 'many time' },
        { id: 'D', text: 'a few time' },
      ],
      correctOptionId: 'B',
      explanation:
        '**enough** diletakkan **sebelum** kata benda: **enough time**.',
    },
    {
      id: 'quantifiers-intensifiers-q6',
      type: 'multiple_choice',
      prompt: 'There is ___ salt in this soup. I cannot eat it.',
      options: [
        { id: 'A', text: 'too many' },
        { id: 'B', text: 'a few' },
        { id: 'C', text: 'too much' },
        { id: 'D', text: 'many' },
      ],
      correctOptionId: 'C',
      explanation:
        '"salt" tidak bisa dihitung, jadi "terlalu banyak garam" adalah **too much salt**.',
    },
    {
      id: 'quantifiers-intensifiers-q7',
      type: 'multiple_choice',
      prompt: 'She reads ___ books every year.',
      options: [
        { id: 'A', text: 'a lot of' },
        { id: 'B', text: 'much' },
        { id: 'C', text: 'a little' },
        { id: 'D', text: 'too much' },
      ],
      correctOptionId: 'A',
      explanation:
        '**a lot of** dipakai untuk menyatakan "banyak" pada kalimat positif (termasuk benda jamak *books*).',
    },
    {
      id: 'quantifiers-intensifiers-q8',
      type: 'multiple_choice',
      prompt: 'There are ___ people in this small elevator.',
      options: [
        { id: 'A', text: 'too much' },
        { id: 'B', text: 'a little' },
        { id: 'C', text: 'much' },
        { id: 'D', text: 'too many' },
      ],
      correctOptionId: 'D',
      explanation:
        '"people" adalah jamak bisa dihitung, jadi "terlalu banyak orang" memakai **too many**.',
    },
    {
      id: 'quantifiers-intensifiers-q9',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'He is not enough tall to reach the shelf.' },
        { id: 'B', text: 'He is not tall enough to reach the shelf.' },
        { id: 'C', text: 'He is not tall too to reach the shelf.' },
        { id: 'D', text: 'He is enough not tall to reach the shelf.' },
      ],
      correctOptionId: 'B',
      explanation:
        'Pola yang benar adalah kata sifat + enough: **not tall enough**.',
    },
    {
      id: 'quantifiers-intensifiers-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Saya hanya punya sedikit uang, tapi cukup untuk makan siang." adalah ...',
      options: [
        { id: 'A', text: 'I have a few money, but it is enough for lunch.' },
        { id: 'B', text: 'I have many money, but it is enough for lunch.' },
        { id: 'C', text: 'I have a little money, but it is enough for lunch.' },
        { id: 'D', text: 'I have little a money, but it is enough for lunch.' },
      ],
      correctOptionId: 'C',
      explanation:
        '"money" tidak bisa dihitung dan bermakna "sedikit tapi cukup", jadi memakai **a little money**.',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Quantifiers (a lot of, a few, a little); Too and enough.',
    'British Council LearnEnglish: Quantifiers; Too and enough.',
  ],
};
