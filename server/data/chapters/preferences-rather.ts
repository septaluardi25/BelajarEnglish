import type { ServerChapter } from '../../../shared/schemas.js';

export const babPreferencesRather: ServerChapter = {
  id: 'preferences-rather',
  slug: 'preferences-rather',
  order: 23,
  title: 'Preferensi & Pilihan (Rather Than)',
  titleEn: 'Preferences: prefer, would rather, rather than & instead of',
  description:
    'Menyatakan pilihan dan perbandingan preferensi dengan prefer ... to ..., would rather ... than ..., rather than, dan instead of.',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'preferences-rather-m1',
      title: 'Menggunakan prefer dan would rather',
      blocks: [
        {
          type: 'paragraph',
          text: 'Saat membandingkan dua hal untuk mengatakan **"lebih suka A daripada B"**, bahasa Inggris punya dua pola utama yang sangat sering dipakai: **prefer** (preferensi umum) dan **would rather** (pilihan saat ini/spesifik).',
        },
        {
          type: 'formula',
          label: 'Pola prefer (memakai "to", BUKAN "than")',
          pattern: 'Subjek + prefer + Benda / V-ing + to + Benda / V-ing',
          examples: [
            {
              en: 'I prefer tea to coffee.',
              id: 'Saya lebih suka teh daripada kopi.',
            },
            {
              en: 'She prefers walking to driving.',
              id: 'Dia (perempuan) lebih suka berjalan kaki daripada menyetir.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Pola would rather (memakai V1 + "than" + V1)',
          pattern: "Subjek + would rather ('d rather) + V1 + than + V1",
          examples: [
            {
              en: "I'd rather stay at home than go out tonight.",
              id: 'Saya lebih memilih tinggal di rumah daripada keluar malam ini.',
            },
            {
              en: 'We would rather take the train than wait for the bus.',
              id: 'Kami lebih memilih naik kereta daripada menunggu bus.',
            },
          ],
        },
        {
          type: 'example',
          en: "I'd rather not go out tonight.",
          id: 'Saya lebih memilih tidak keluar malam ini.',
          note: 'Bentuk negatifnya adalah "would rather not + V1" (bukan "wouldn\'t rather").',
        },
        {
          type: 'example',
          en: 'Would you rather have tea or coffee?',
          id: 'Kamu lebih memilih minum teh atau kopi?',
          note: 'Kalimat tanya pilihan memakai "Would + subjek + rather + V1 ... or ...?".',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Kesalahan yang sangat sering terjadi: menulis *"I prefer tea than coffee"* atau *"I would rather to stay"*. Ingat pasangan tetapnya: **prefer A to B** dan **would rather + V1 + than + V1** (tanpa "to").',
        },
      ],
    },
    {
      id: 'preferences-rather-m2',
      title: 'Menggunakan rather than dan instead of',
      blocks: [
        {
          type: 'paragraph',
          text: 'Untuk mengatakan **"daripada ..."** atau **"alih-alih / sebagai ganti ..."**, kita memakai **rather than** dan **instead of**. Keduanya terdengar sangat natural dalam percakapan maupun tulisan.',
        },
        {
          type: 'table',
          caption: 'Perbedaan pola rather than vs instead of',
          headers: ['Ungkapan', 'Arti', 'Diikuti oleh', 'Contoh'],
          rows: [
            ['rather than', 'daripada (menekankan pilihan yang disukai)', 'Kata benda, kata sifat, V1, atau V-ing (setara dengan bagian depan)', 'I prefer to cook rather than eat out.'],
            ['instead of', 'sebagai ganti / alih-alih', 'Kata benda atau V-ing', 'He drank water instead of soda.'],
          ],
          audioColumns: [0, 3],
        },
        {
          type: 'example',
          en: 'I decided to walk rather than take a taxi.',
          id: 'Saya memutuskan berjalan kaki daripada naik taksi.',
          note: 'Setelah "prefer to + V1" atau "decide to + V1", pakai "rather than + V1".',
        },
        {
          type: 'example',
          en: 'She chose the blue jacket rather than the red one.',
          id: 'Dia (perempuan) memilih jaket biru daripada yang merah.',
        },
        {
          type: 'example',
          en: 'We watched a movie at home instead of going to the cinema.',
          id: 'Kami menonton film di rumah alih-alih pergi ke bioskop.',
          note: 'Setelah "instead of", kata kerja selalu berbentuk V-ing ("going").',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Ringkasan cepat: jika diikuti **kata kerja**, **instead of** wajib memakai **V-ing** (*instead of driving*), sedangkan **rather than** fleksibel mengikuti pola paralel bagian depannya (*to walk rather than drive* atau *walking rather than driving*).',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Bedakan **instead of** (harus diikuti benda/V-ing: *I drank water instead of soda.*) dengan **instead** tanpa *of* (berdiri sendiri di akhir kalimat: *I didn\'t drink soda; I drank water instead.*).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'preferences-rather-q1',
      type: 'multiple_choice',
      prompt: 'My father prefers coffee ___ tea in the morning.',
      options: [
        { id: 'A', text: 'than' },
        { id: 'B', text: 'to' },
        { id: 'C', text: 'from' },
        { id: 'D', text: 'of' },
      ],
      correctOptionId: 'B',
      explanation:
        'Pasangan tetap untuk kata benda setelah **prefer** adalah **to**: **prefer coffee to tea**.',
    },
    {
      id: 'preferences-rather-q2',
      type: 'multiple_choice',
      prompt: "I'm tired. I would rather ___ at home tonight.",
      options: [
        { id: 'A', text: 'stay' },
        { id: 'B', text: 'to stay' },
        { id: 'C', text: 'staying' },
        { id: 'D', text: 'stayed' },
      ],
      correctOptionId: 'A',
      explanation:
        'Setelah **would rather**, selalu gunakan kata kerja dasar (**V1**) tanpa "to": **would rather stay**.',
    },
    {
      id: 'preferences-rather-q3',
      type: 'multiple_choice',
      prompt: 'She would rather read a book ___ watch TV.',
      options: [
        { id: 'A', text: 'to' },
        { id: 'B', text: 'instead' },
        { id: 'C', text: 'than' },
        { id: 'D', text: 'from' },
      ],
      correctOptionId: 'C',
      explanation:
        'Pasangan untuk **would rather** adalah **than**: **would rather read ... than watch ...**.',
    },
    {
      id: 'preferences-rather-q4',
      type: 'multiple_choice',
      prompt: 'I prefer to cook at home ___ eat at a restaurant.',
      options: [
        { id: 'A', text: 'instead' },
        { id: 'B', text: 'to' },
        { id: 'C', text: 'more than' },
        { id: 'D', text: 'rather than' },
      ],
      correctOptionId: 'D',
      explanation:
        'Setelah pola **prefer to + V1**, kita memakai **rather than + V1** (*prefer to cook rather than eat*).',
    },
    {
      id: 'preferences-rather-q5',
      type: 'multiple_choice',
      prompt: 'He walked to the office instead of ___ the bus.',
      options: [
        { id: 'A', text: 'take' },
        { id: 'B', text: 'taking' },
        { id: 'C', text: 'to take' },
        { id: 'D', text: 'took' },
      ],
      correctOptionId: 'B',
      explanation:
        '**instead of** adalah preposisi, sehingga kata kerja sesudahnya wajib berbentuk **V-ing** (**taking**).',
    },
    {
      id: 'preferences-rather-q6',
      type: 'multiple_choice',
      prompt: 'Andi prefers swimming ___ running.',
      options: [
        { id: 'A', text: 'to' },
        { id: 'B', text: 'than' },
        { id: 'C', text: 'rather' },
        { id: 'D', text: 'instead' },
      ],
      correctOptionId: 'A',
      explanation:
        'Pola perbandingan dua aktivitas dengan V-ing memakai **prefer + V-ing + to + V-ing**.',
    },
    {
      id: 'preferences-rather-q7',
      type: 'multiple_choice',
      prompt: 'We should buy fruit ___ candy for the trip.',
      options: [
        { id: 'A', text: 'would rather' },
        { id: 'B', text: 'prefer to' },
        { id: 'C', text: 'rather than' },
        { id: 'D', text: 'than rather' },
      ],
      correctOptionId: 'C',
      explanation:
        '**rather than** ("daripada") dapat langsung menghubungkan dua kata benda: **fruit rather than candy**.',
    },
    {
      id: 'preferences-rather-q8',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'I would rather to drink water than soda.' },
        { id: 'B', text: 'I prefer water than soda.' },
        { id: 'C', text: 'I drank water instead of to drink soda.' },
        { id: 'D', text: 'I would rather drink water than soda.' },
      ],
      correctOptionId: 'D',
      explanation:
        'Pola yang tepat adalah **would rather + V1 + than**: **I would rather drink water than soda.**',
    },
    {
      id: 'preferences-rather-q9',
      type: 'multiple_choice',
      prompt: 'She ordered salad ___ fried chicken.',
      options: [
        { id: 'A', text: 'instead of' },
        { id: 'B', text: 'instead' },
        { id: 'C', text: 'rather' },
        { id: 'D', text: 'would rather' },
      ],
      correctOptionId: 'A',
      explanation:
        'Di depan kata benda (*fried chicken*), kita memakai **instead of** (harus ada kata *of*).',
    },
    {
      id: 'preferences-rather-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Saya lebih suka naik kereta daripada naik bus." adalah ...',
      options: [
        { id: 'A', text: 'I would rather taking the train than the bus.' },
        { id: 'B', text: 'I prefer taking the train to taking the bus.' },
        { id: 'C', text: 'I prefer to take the train than take the bus.' },
        { id: 'D', text: 'I would rather to take the train than the bus.' },
      ],
      correctOptionId: 'B',
      explanation:
        '**prefer + V-ing + to + V-ing** adalah bentuk yang tepat: **I prefer taking the train to taking the bus.**',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Prefer; Would rather; Rather than; Instead of.',
    'British Council LearnEnglish: Expressing preferences.',
  ],
};
