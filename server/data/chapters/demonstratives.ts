import type { ServerChapter } from '../../../shared/schemas.js';

export const bab07Demonstratives: ServerChapter = {
  id: 'demonstratives',
  slug: 'demonstratives',
  order: 9,
  title: 'Kata Tunjuk',
  titleEn: 'This, That, These, Those',
  estimatedMinutes: 15,
  description:
    'Menunjuk benda dekat atau jauh, tunggal atau jamak, dengan this, that, these, those.',
  lessons: [
    {
      id: 'demonstratives-m1',
      title: 'this, that, these, those',
      blocks: [
        {
          type: 'paragraph',
          text: 'Kata tunjuk dipilih berdasarkan dua hal: **jarak** (dekat atau jauh) dan **jumlah** (satu atau banyak).',
        },
        {
          type: 'table',
          caption: 'Empat kata tunjuk',
          headers: ['Kata', 'Jarak', 'Jumlah', 'Contoh'],
          rows: [
            ['this', 'dekat (ini)', 'satu', 'This is my pen.'],
            ['that', 'jauh (itu)', 'satu', 'That is a bird.'],
            ['these', 'dekat (ini)', 'banyak', 'These are my pens.'],
            ['those', 'jauh (itu)', 'banyak', 'Those are birds.'],
          ],
          audioColumns: [0, 3],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Pasangan to be harus sesuai: **this/that + is**, **these/those + are**. Salah: "These is my pens."',
        },
        {
          type: 'paragraph',
          text: 'Kata tunjuk juga bisa diletakkan **langsung sebelum kata benda**. Kata bendanya harus sesuai jumlah.',
        },
        {
          type: 'example',
          en: 'This book is interesting.',
          id: 'Buku ini menarik.',
        },
        {
          type: 'example',
          en: 'Those shoes are expensive.',
          id: 'Sepatu-sepatu itu mahal.',
        },
      ],
    },
    {
      id: 'demonstratives-m2',
      title: 'Bertanya dan Memperkenalkan',
      blocks: [
        {
          type: 'paragraph',
          text: '**This, that, these, those** bisa berdiri sendiri (**This is a pen**) atau langsung diikuti kata benda (**This pen is blue**). Di bawah ini contoh penggunaannya untuk bertanya, menyangkal, dan memperkenalkan orang.',
        },
        {
          type: 'example',
          en: "What is this? It's a pen.",
          id: 'Apa ini? Ini sebuah pulpen.',
          note: 'Saat menjawab, "this/that" diganti dengan "it".',
        },
        {
          type: 'example',
          en: "What are those? They're birds.",
          id: 'Apa itu? Itu burung-burung.',
          note: 'Saat menjawab, "these/those" diganti dengan "they".',
        },
        {
          type: 'example',
          en: "This isn't my umbrella, and those aren't my shoes.",
          id: 'Ini bukan payung saya, dan itu bukan sepatu saya.',
          note: 'Untuk bentuk negatif cukup tambahkan not (isn\'t / aren\'t).',
        },
        {
          type: 'example',
          en: 'This is my friend, Dina.',
          id: 'Ini temanku, Dina.',
          note: '"This is ..." dipakai untuk memperkenalkan orang yang ada di dekat kita.',
        },
        {
          type: 'example',
          en: 'Hello, this is Budi.',
          id: 'Halo, ini Budi (yang berbicara).',
          note: 'Di telepon, kita memperkenalkan diri dengan "This is ...".',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Bandingkan: **This is a good book.** (this berdiri sendiri sebagai subjek) vs **This book is good.** (this menjelaskan kata benda "book"). Keduanya benar!',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'demonstratives-q1',
      type: 'multiple_choice',
      prompt: '(Kamu memegang sebuah buku.) ___ is my book.',
      options: [
        { id: 'A', text: 'This' },
        { id: 'B', text: 'These' },
        { id: 'C', text: 'Those' },
        { id: 'D', text: 'They' },
      ],
      correctOptionId: 'A',
      explanation: 'Satu benda yang dekat memakai **This**.',
    },
    {
      id: 'demonstratives-q2',
      type: 'multiple_choice',
      prompt: '(Kamu menunjuk beberapa burung di pohon yang jauh.) ___ are birds.',
      options: [
        { id: 'A', text: 'This' },
        { id: 'B', text: 'That' },
        { id: 'C', text: 'Those' },
        { id: 'D', text: 'These' },
      ],
      correctOptionId: 'C',
      explanation: 'Banyak benda yang jauh memakai **Those**.',
    },
    {
      id: 'demonstratives-q3',
      type: 'multiple_choice',
      prompt: 'These ___ my shoes.',
      options: [
        { id: 'A', text: 'is' },
        { id: 'B', text: 'am' },
        { id: 'C', text: 'be' },
        { id: 'D', text: 'are' },
      ],
      correctOptionId: 'D',
      explanation: '"These" (jamak) berpasangan dengan **are**.',
    },
    {
      id: 'demonstratives-q4',
      type: 'multiple_choice',
      prompt: 'Look at ___ car over there!',
      options: [
        { id: 'A', text: 'these' },
        { id: 'B', text: 'that' },
        { id: 'C', text: 'those' },
        { id: 'D', text: 'this' },
      ],
      correctOptionId: 'B',
      explanation:
        '"car" tunggal dan "over there" berarti jauh, jadi memakai **that**.',
    },
    {
      id: 'demonstratives-q5',
      type: 'multiple_choice',
      prompt: 'A: What is this? B: ...',
      options: [
        { id: 'A', text: 'This is pens.' },
        { id: 'B', text: 'These is a pen.' },
        { id: 'C', text: "It's a pen." },
        { id: 'D', text: "They're a pen." },
      ],
      correctOptionId: 'C',
      explanation:
        'Jawaban untuk "What is this?" memakai "it": **It\'s a pen.**',
    },
    {
      id: 'demonstratives-q6',
      type: 'multiple_choice',
      prompt:
        '(Dina berdiri di sampingmu. Kamu memperkenalkannya kepada guru.) ___ is my friend, Dina.',
      options: [
        { id: 'A', text: 'These' },
        { id: 'B', text: 'This' },
        { id: 'C', text: 'Those' },
        { id: 'D', text: 'They' },
      ],
      correctOptionId: 'B',
      explanation:
        'Memperkenalkan satu orang yang ada di dekat kita memakai **This is ...**.',
    },
    {
      id: 'demonstratives-q7',
      type: 'multiple_choice',
      prompt: 'Bentuk jamak (plural) yang benar dari "This is a pencil." adalah ...',
      options: [
        { id: 'A', text: 'These are pencils.' },
        { id: 'B', text: 'This are pencils.' },
        { id: 'C', text: 'These is pencils.' },
        { id: 'D', text: 'Those are a pencil.' },
      ],
      correctOptionId: 'A',
      explanation:
        'this → **these**, is → **are**, a pencil → **pencils** (a dihapus).',
    },
    {
      id: 'demonstratives-q8',
      type: 'multiple_choice',
      prompt: 'Bentuk jamak (plural) yang benar dari "That is a cat." adalah ...',
      options: [
        { id: 'A', text: 'That are cats.' },
        { id: 'B', text: 'These are cats.' },
        { id: 'C', text: 'Those are cats.' },
        { id: 'D', text: 'Those is cats.' },
      ],
      correctOptionId: 'C',
      explanation: 'that → **those**, is → **are**, a cat → **cats**.',
    },
    {
      id: 'demonstratives-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk tunggal (singular) yang benar dari "These are apples." adalah ...',
      options: [
        { id: 'A', text: 'This is a apple.' },
        { id: 'B', text: 'This is an apple.' },
        { id: 'C', text: 'That is an apple.' },
        { id: 'D', text: 'These is an apple.' },
      ],
      correctOptionId: 'B',
      explanation:
        'these → **this**, are → **is**, apples → **an apple** (apple diawali bunyi vokal, jadi memakai an).',
    },
    {
      id: 'demonstratives-q10',
      type: 'multiple_choice',
      prompt: '(Benda jauh, jumlahnya banyak) ___ houses are big.',
      options: [
        { id: 'A', text: 'This' },
        { id: 'B', text: 'That' },
        { id: 'C', text: 'These' },
        { id: 'D', text: 'Those' },
      ],
      correctOptionId: 'D',
      explanation: 'Banyak benda yang jauh memakai **Those**.',
    },
  ],
  sources: [
    'Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab III Pronouns (Demonstrative Pronoun) — acuan topik, ditulis ulang dan dikoreksi.',
    'Cambridge Dictionary, English Grammar Today: This, that, these, those.',
    'British Council LearnEnglish: Demonstratives.',
  ],
};
