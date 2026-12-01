import type { ServerChapter } from '../../../shared/schemas.js';

export const babRelativeClauses: ServerChapter = {
  id: 'relative-clauses',
  slug: 'relative-clauses',
  order: 28,
  title: 'Klausa Relatif (who, which, that)',
  titleEn: 'Relative Clauses: who, which, that, where & whose',
  description:
    'Menggabungkan informasi deskriptif tentang orang, benda, tempat, dan kepemilikan menggunakan who, which, that, where, dan whose.',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'relative-clauses-m1',
      title: 'Menjelaskan Orang & Benda (who, which, that)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dalam bahasa Indonesia kita sering memakai kata **"yang"** untuk menjelaskan orang atau benda (*"guru **yang** mengajar kami"*, *"buku **yang** saya beli"*). Dalam bahasa Inggris, kita memakai **Relative Pronouns**: **who**, **which**, dan **that**.',
        },
        {
          type: 'table',
          caption: 'Memilih who, which, dan that',
          headers: ['Kata', 'Dipakai untuk', 'Contoh', 'Arti'],
          rows: [
            ['who', 'Orang (person)', 'The woman who lives next door is a doctor.', 'Wanita yang tinggal di sebelah adalah dokter.'],
            ['which', 'Benda / hewan', 'The phone which I bought yesterday is fast.', 'Ponsel yang saya beli kemarin cepat.'],
            ['that', 'Orang atau benda (santai & umum)', 'This is the book that I told you about.', 'Ini adalah buku yang saya ceritakan padamu.'],
          ],
          audioColumns: [0, 2],
        },
        {
          type: 'example',
          en: 'I have a friend who speaks three languages.',
          id: 'Saya punya teman yang berbicara tiga bahasa.',
        },
        {
          type: 'example',
          en: 'The laptop which is on the desk belongs to Andi.',
          id: 'Laptop yang ada di atas meja itu milik Andi.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Jangan mengulang kata ganti subjek (*he/she/it*) setelah **who/which/that**! Salah: *"The man who **he** helped me..."* Benar: **The man who helped me...**.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Dalam percakapan sehari-hari, **who / which / that** boleh dihilangkan jika berfungsi sebagai **objek** (diikuti subjek baru): *The book (that) I bought yesterday*. Namun **tidak boleh** dihilangkan jika langsung diikuti kata kerja: *The man **who** called me*.',
        },
      ],
    },
    {
      id: 'relative-clauses-m2',
      title: 'Menjelaskan Tempat & Kepemilikan (where & whose)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Selain orang dan benda, kita juga bisa menjelaskan **tempat** dengan **where** dan **kepemilikan** dengan **whose**.',
        },
        {
          type: 'formula',
          label: 'where (tempat di mana...) & whose (yang ...-nya)',
          pattern: 'Tempat + where + Subjek + V   |   Orang/Benda + whose + Kata Benda',
          examples: [
            {
              en: 'This is the cafe where we first met.',
              id: 'Ini adalah kafe tempat kami pertama kali bertemu.',
            },
            {
              en: 'I met a student whose father is a pilot.',
              id: 'Saya bertemu seorang siswa yang ayahnya adalah pilot.',
            },
          ],
        },
        {
          type: 'example',
          en: 'Yogyakarta is the city where I grew up.',
          id: 'Yogyakarta adalah kota tempat saya tumbuh besar.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Bedakan **who\'s** (= *who is / who has*) dengan **whose** (kepemilikan: *yang ...-nya*). Contoh: **The boy whose bag is blue** (Anak laki-laki yang tasnya biru).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'relative-clauses-q1',
      type: 'multiple_choice',
      prompt: 'The teacher ___ teaches us English is very patient.',
      options: [
        { id: 'A', text: 'which' },
        { id: 'B', text: 'who' },
        { id: 'C', text: 'where' },
        { id: 'D', text: 'whose' },
      ],
      correctOptionId: 'B',
      explanation:
        '"The teacher" adalah orang, jadi kata penghubung yang tepat adalah **who**.',
    },
    {
      id: 'relative-clauses-q2',
      type: 'multiple_choice',
      prompt: 'This is the dictionary ___ I use every day.',
      options: [
        { id: 'A', text: 'who' },
        { id: 'B', text: 'where' },
        { id: 'C', text: 'which' },
        { id: 'D', text: 'whose' },
      ],
      correctOptionId: 'C',
      explanation:
        '"the dictionary" adalah benda, jadi memakai **which** (atau *that*).',
    },
    {
      id: 'relative-clauses-q3',
      type: 'multiple_choice',
      prompt: 'That is the restaurant ___ we had dinner last week.',
      options: [
        { id: 'A', text: 'where' },
        { id: 'B', text: 'who' },
        { id: 'C', text: 'whose' },
        { id: 'D', text: 'which' },
      ],
      correctOptionId: 'A',
      explanation:
        '"the restaurant" adalah tempat terjadinya aksi (*we had dinner there*), jadi memakai **where**.',
    },
    {
      id: 'relative-clauses-q4',
      type: 'multiple_choice',
      prompt: 'She is the girl ___ sister won the singing contest.',
      options: [
        { id: 'A', text: 'who' },
        { id: 'B', text: "who's" },
        { id: 'C', text: 'which' },
        { id: 'D', text: 'whose' },
      ],
      correctOptionId: 'D',
      explanation:
        'Menyatakan kepemilikan ("yang kakak/adiknya...") memakai **whose** + kata benda (*sister*).',
    },
    {
      id: 'relative-clauses-q5',
      type: 'multiple_choice',
      prompt: 'A baker is a person ___ makes bread and cakes.',
      options: [
        { id: 'A', text: 'which' },
        { id: 'B', text: 'who' },
        { id: 'C', text: 'where' },
        { id: 'D', text: 'whose' },
      ],
      correctOptionId: 'B',
      explanation:
        '"a person" adalah orang, jadi memakai **who**.',
    },
    {
      id: 'relative-clauses-q6',
      type: 'multiple_choice',
      prompt: 'The movie ___ we watched last night was very funny.',
      options: [
        { id: 'A', text: 'that' },
        { id: 'B', text: 'who' },
        { id: 'C', text: 'where' },
        { id: 'D', text: 'whose' },
      ],
      correctOptionId: 'A',
      explanation:
        '**that** dapat dipakai untuk benda ("the movie") dalam klausa relatif.',
    },
    {
      id: 'relative-clauses-q7',
      type: 'multiple_choice',
      prompt: 'This is the school ___ my mother studied.',
      options: [
        { id: 'A', text: 'who' },
        { id: 'B', text: 'whose' },
        { id: 'C', text: 'where' },
        { id: 'D', text: 'what' },
      ],
      correctOptionId: 'C',
      explanation:
        'Menjelaskan tempat di mana ibu belajar memakai **where**.',
    },
    {
      id: 'relative-clauses-q8',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'The man who he called me is my uncle.' },
        { id: 'B', text: 'The man which called me is my uncle.' },
        { id: 'C', text: 'The man where called me is my uncle.' },
        { id: 'D', text: 'The man who called me is my uncle.' },
      ],
      correctOptionId: 'D',
      explanation:
        'Jangan mengulang subjek *he* setelah **who**: **The man who called me is my uncle.**',
    },
    {
      id: 'relative-clauses-q9',
      type: 'multiple_choice',
      prompt: 'I know a neighbor ___ dog is very friendly.',
      options: [
        { id: 'A', text: 'whose' },
        { id: 'B', text: 'who' },
        { id: 'C', text: 'which' },
        { id: 'D', text: 'where' },
      ],
      correctOptionId: 'A',
      explanation:
        '"yang anjingnya sangat ramah" menyatakan kepemilikan, jadi memakai **whose**.',
    },
    {
      id: 'relative-clauses-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Ini adalah tas yang saya beli kemarin." adalah ...',
      options: [
        { id: 'A', text: 'This is the bag who I bought yesterday.' },
        { id: 'B', text: 'This is the bag which I bought yesterday.' },
        { id: 'C', text: 'This is the bag where I bought yesterday.' },
        { id: 'D', text: 'This is the bag whose I bought yesterday.' },
      ],
      correctOptionId: 'B',
      explanation:
        '"the bag" adalah benda, jadi memakai **which** (atau *that*): **This is the bag which I bought yesterday.**',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Relative clauses; Relative pronouns.',
    'British Council LearnEnglish: Defining relative clauses.',
  ],
};
