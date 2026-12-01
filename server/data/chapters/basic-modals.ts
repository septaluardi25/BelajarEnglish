import type { ServerChapter } from '../../../shared/schemas.js';

export const bab15BasicModals: ServerChapter = {
  id: 'basic-modals',
  slug: 'basic-modals',
  order: 19,
  title: 'Kata Kerja Bantu Dasar',
  titleEn: 'Basic Modals: can, must, should',
  description:
    'Menggunakan can, can’t, must, dan should untuk menyatakan kemampuan, permintaan sopan, kewajiban, dan saran.',
  estimatedMinutes: 20,
  lessons: [
    {
      id: 'basic-modals-m1',
      title: 'can dan can’t (Kemampuan & Permintaan Sopan)',
      blocks: [
        {
          type: 'paragraph',
          text: '**Modal verb** adalah kata kerja bantu seperti **can**, **must**, dan **should**. Kelebihannya sangat mudah: bentuknya **sama untuk semua subjek** (I, you, we, they, he, she, it) dan selalu diikuti **kata kerja dasar (V1)** tanpa "to".',
        },
        {
          type: 'formula',
          label: 'Pola can / can’t (bisa / tidak bisa)',
          pattern: 'Subjek + can / cannot (can’t) + V1',
          examples: [
            {
              en: 'I can swim very well.',
              id: 'Saya bisa berenang dengan sangat baik.',
            },
            {
              en: "She can't drive a car yet.",
              id: 'Dia (perempuan) belum bisa menyetir mobil.',
            },
            {
              en: 'Can you help me open this box?',
              id: 'Bisakah kamu membantu saya membuka kotak ini?',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat tanya & jawaban singkat',
          pattern: 'Can / Should + Subjek + V1 ...?  →  Yes, Subjek + can/should. / No, Subjek + can’t/shouldn’t.',
          examples: [
            {
              en: 'Can she speak English? Yes, she can.',
              id: 'Bisakah dia berbahasa Inggris? Ya, dia bisa.',
            },
            {
              en: 'Should we wait here? No, we should go now.',
              id: 'Sebaiknya kita menunggu di sini? Tidak, kita sebaiknya pergi sekarang.',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Ingin meminta tolong dengan **lebih sopan** kepada orang yang baru dikenal? Ganti **Can you ...?** menjadi **Could you ...?** (misalnya: **Could you open the window, please?**).',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Jangan pernah menambahkan **-s** atau **to** setelah modal! Salah: *"He cans swim"* atau *"She can to cook"*. Benar: **He can swim** dan **She can cook**.',
        },
      ],
    },
    {
      id: 'basic-modals-m2',
      title: 'must dan should (Kewajiban & Saran)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Selain **can**, dua modal yang sangat sering dipakai sehari-hari adalah **must** (wajib/harus keras) dan **should** (sebaiknya/saran).',
        },
        {
          type: 'table',
          caption: 'Perbedaan fungsi can, must, dan should',
          headers: ['Modal', 'Fungsi Utama', 'Contoh'],
          rows: [
            ['can / can’t', 'Kemampuan, izin, permintaan', 'Can I sit here?'],
            ['must / mustn’t', 'Kewajiban kuat / larangan tegas', 'You must wear a helmet.'],
            ['should / shouldn’t', 'Saran atau nasihat baik', 'You should drink more water.'],
          ],
          audioColumns: [0, 2],
        },
        {
          type: 'example',
          en: 'Students must arrive before 7:30 a.m.',
          id: 'Siswa harus tiba sebelum pukul 07.30 pagi.',
          audioText: 'Students must arrive before seven thirty a.m.',
        },
        {
          type: 'example',
          en: 'You look tired. You should take a rest.',
          id: 'Kamu terlihat lelah. Kamu sebaiknya beristirahat.',
        },
        {
          type: 'example',
          en: "You shouldn't stay up too late before an exam.",
          id: 'Kamu sebaiknya tidak begadang terlalu malam sebelum ujian.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Bedakan **mustn\'t** (dilarang keras: *You mustn\'t smoke here.*) dengan **don\'t have to** (tidak wajib / boleh memilih: *You don\'t have to come early.*).',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Untuk memberi saran sopan kepada teman, gunakan **should** (sebaiknya), bukan **must** yang terdengar seperti perintah keras.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'basic-modals-q1',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'He cans play the guitar.' },
        { id: 'B', text: 'He can to play the guitar.' },
        { id: 'C', text: 'He can play the guitar.' },
        { id: 'D', text: 'He can playing the guitar.' },
      ],
      correctOptionId: 'C',
      explanation: 'Setelah modal **can**, kata kerja selalu bentuk dasar (V1) tanpa -s dan tanpa "to": **He can play the guitar.**',
    },
    {
      id: 'basic-modals-q2',
      type: 'multiple_choice',
      prompt: '___ you speak English? — Yes, a little.',
      options: [
        { id: 'A', text: 'Do' },
        { id: 'B', text: 'Can' },
        { id: 'C', text: 'Are' },
        { id: 'D', text: 'Is' },
      ],
      correctOptionId: 'B',
      explanation: 'Menanyakan kemampuan berbahasa memakai **Can you ...?**.',
    },
    {
      id: 'basic-modals-q3',
      type: 'multiple_choice',
      prompt: 'You have a headache. You ___ see a doctor.',
      options: [
        { id: 'A', text: 'should' },
        { id: 'B', text: "can't" },
        { id: 'C', text: "shouldn't" },
        { id: 'D', text: "mustn't" },
      ],
      correctOptionId: 'A',
      explanation: 'Memberi saran baik memakai **should** (sebaiknya).',
    },
    {
      id: 'basic-modals-q4',
      type: 'multiple_choice',
      prompt: 'You ___ smoke inside the hospital. It is forbidden.',
      options: [
        { id: 'A', text: 'can' },
        { id: 'B', text: 'should' },
        { id: 'C', text: 'must' },
        { id: 'D', text: "mustn't" },
      ],
      correctOptionId: 'D',
      explanation: 'Larangan tegas (forbidden) memakai **must not / mustn\'t**.',
    },
    {
      id: 'basic-modals-q5',
      type: 'multiple_choice',
      prompt: 'My little sister is only two years old. She ___ read yet.',
      options: [
        { id: 'A', text: 'can' },
        { id: 'B', text: "can't" },
        { id: 'C', text: 'must' },
        { id: 'D', text: 'should' },
      ],
      correctOptionId: 'B',
      explanation: 'Ketidakmampuan memakai **cannot / can\'t**.',
    },
    {
      id: 'basic-modals-q6',
      type: 'multiple_choice',
      prompt: 'All riders ___ wear a helmet on the road.',
      options: [
        { id: 'A', text: 'must' },
        { id: 'B', text: "can't" },
        { id: 'C', text: "shouldn't" },
        { id: 'D', text: 'must to' },
      ],
      correctOptionId: 'A',
      explanation: 'Aturan wajib memakai **must** + V1 tanpa "to".',
    },
    {
      id: 'basic-modals-q7',
      type: 'multiple_choice',
      prompt: '(Menyatakan kemampuan) Rina ___ cook delicious soup.',
      options: [
        { id: 'A', text: 'cans' },
        { id: 'B', text: 'can' },
        { id: 'C', text: 'can to' },
        { id: 'D', text: 'is can' },
      ],
      correctOptionId: 'B',
      explanation: 'Menyatakan kemampuan ("bisa") memakai **can** tanpa -s dan tanpa "to".',
    },
    {
      id: 'basic-modals-q8',
      type: 'multiple_choice',
      prompt: '(Memberi saran baik) You ___ eat more vegetables.',
      options: [
        { id: 'A', text: "mustn't" },
        { id: 'B', text: "can't" },
        { id: 'C', text: 'should' },
        { id: 'D', text: 'should to' },
      ],
      correctOptionId: 'C',
      explanation: 'Memberi saran ("sebaiknya") memakai **should** + V1.',
    },
    {
      id: 'basic-modals-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk kalimat tanya yang benar dari "You can help me." adalah ...',
      options: [
        { id: 'A', text: 'Can you help me?' },
        { id: 'B', text: 'Do you can help me?' },
        { id: 'C', text: 'Are you can help me?' },
        { id: 'D', text: 'Can you to help me?' },
      ],
      correctOptionId: 'A',
      explanation: 'Pindahkan **Can** ke depan subjek: **Can you help me?**',
    },
    {
      id: 'basic-modals-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Saya tidak bisa berenang." adalah ...',
      options: [
        { id: 'A', text: "I don't can swim." },
        { id: 'B', text: 'I not can swim.' },
        { id: 'C', text: "I can't swimming." },
        { id: 'D', text: "I can't swim." },
      ],
      correctOptionId: 'D',
      explanation: 'Tidak bisa = **can\'t / cannot**, diikuti V1 (**swim**): **I can\'t swim.**',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Can; Must; Should.',
    'British Council LearnEnglish: Modal verbs — ability, obligation, and advice.',
  ],
};
