import type { ServerChapter } from '../../../shared/schemas.js';

export const bab11SimpleFuture: ServerChapter = {
  id: 'simple-future',
  slug: 'simple-future',
  order: 17,
  title: 'Simple Future Tense',
  titleEn: 'Simple Future Tense',
  estimatedMinutes: 25,
  description:
    'Membicarakan rencana, keputusan spontan, janji, dan prediksi masa depan dengan will dan be going to.',
  lessons: [
    {
      id: 'simple-future-m1',
      title: 'Menggunakan will',
      blocks: [
        {
          type: 'paragraph',
          text: '**Will** dipakai untuk membicarakan masa depan, terutama untuk **keputusan spontan**, **janji atau tawaran**, dan **prediksi** (perkiraan pribadi).',
        },
        {
          type: 'formula',
          label: 'Kalimat positif',
          pattern: 'Subjek + will + V1',
          examples: [
            { en: 'I will help you.', id: 'Saya akan membantumu.' },
            {
              en: 'She will call you tonight.',
              id: 'Dia (perempuan) akan meneleponmu malam ini.',
            },
            { en: "They'll arrive tomorrow.", id: 'Mereka akan tiba besok.' },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat negatif',
          pattern: "Subjek + will not (won't) + V1",
          examples: [
            {
              en: "He won't come to the meeting.",
              id: 'Dia (laki-laki) tidak akan datang ke rapat itu.',
            },
            {
              en: 'I will not forget your name.',
              id: 'Saya tidak akan melupakan namamu.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat tanya',
          pattern: 'Will + subjek + V1 ...?',
          examples: [
            {
              en: 'Will you help me?',
              id: 'Maukah / apakah kamu akan membantuku?',
            },
            {
              en: 'Will it rain tomorrow?',
              id: 'Apakah besok akan hujan?',
            },
          ],
        },
        {
          type: 'example',
          en: "Yes, I will. / No, I won't.",
          id: 'Ya, saya mau. / Tidak, saya tidak akan.',
          audioText: "Yes, I will. No, I won't.",
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Setelah **will** atau **won\'t**, selalu pakai kata kerja dasar (**V1**) tanpa "to" dan tanpa "-s". Salah: "She will to go" atau "He will goes". Benar: **She will go** dan **He will go**.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Jika kalimat tidak memakai kata kerja aksi (hanya kata sifat, kata benda, atau lokasi), tambahkan **be** setelah will. Contoh: **The test will be easy.** (Salah: "The test will easy.")',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Dalam bahasa Inggris modern, **will** dipakai untuk semua subjek. Kata **shall** sekarang jarang dipakai untuk rencana biasa; biasanya dipakai untuk ajakan sopan dengan "I" atau "we", misalnya **Shall we go?** (Bagaimana kalau kita pergi?).',
        },
      ],
    },
    {
      id: 'simple-future-m2',
      title: 'Menggunakan be going to',
      blocks: [
        {
          type: 'paragraph',
          text: '**Be going to** dipakai untuk **rencana yang sudah dipikirkan sebelumnya** dan **prediksi berdasarkan tanda yang terlihat sekarang**.',
        },
        {
          type: 'formula',
          label: 'Kalimat positif',
          pattern: 'Subjek + am/is/are + going to + V1',
          examples: [
            {
              en: 'I am going to visit Bali next month.',
              id: 'Saya berencana mengunjungi Bali bulan depan.',
            },
            {
              en: 'Adam is going to stay at a hotel tonight.',
              id: 'Adam akan menginap di hotel malam ini.',
            },
            {
              en: 'Look at those dark clouds! It is going to rain.',
              id: 'Lihat awan gelap itu! Sebentar lagi akan hujan.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat negatif dan tanya',
          pattern:
            'Subjek + am/is/are + not + going to + V1 / Am/Is/Are + subjek + going to + V1?',
          examples: [
            {
              en: "He isn't going to wash his car today.",
              id: 'Dia (laki-laki) tidak jadi mencuci mobilnya hari ini.',
            },
            {
              en: 'Are you going to watch the movie tonight?',
              id: 'Apakah kamu akan menonton film itu malam ini?',
            },
          ],
        },
        {
          type: 'heading',
          text: 'Kapan memilih will vs be going to?',
        },
        {
          type: 'table',
          caption: 'Perbedaan will dan be going to',
          headers: ['Situasi', 'Pilihan', 'Contoh'],
          rows: [
            [
              'Keputusan spontan saat bicara',
              'will',
              "I'm thirsty. I'll get some water.",
            ],
            [
              'Rencana yang sudah dipikirkan',
              'be going to',
              "I'm going to buy a laptop next week.",
            ],
            [
              'Prediksi (pendapat pribadi)',
              'will',
              'I think our team will win.',
            ],
            [
              'Prediksi (ada bukti terlihat)',
              'be going to',
              'Look! That glass is going to fall!',
            ],
          ],
          audioColumns: [2],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Keterangan waktu masa depan: **tomorrow** (besok), **tonight** (malam ini), **next week** (minggu depan), **next month** (bulan depan), **next year** (tahun depan), **in two days** (dalam dua hari lagi), **soon** (segera).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'simple-future-q1',
      type: 'multiple_choice',
      prompt: 'I think we ___ pass the exam.',
      options: [
        { id: 'A', text: 'will' },
        { id: 'B', text: 'are' },
        { id: 'C', text: 'going' },
        { id: 'D', text: 'did' },
      ],
      correctOptionId: 'A',
      explanation:
        'Prediksi dengan "I think" memakai **will** + V1 ("pass").',
    },
    {
      id: 'simple-future-q2',
      type: 'multiple_choice',
      prompt: 'Look at those dark clouds! It ___ rain.',
      options: [
        { id: 'A', text: 'will to' },
        { id: 'B', text: 'is going to' },
        { id: 'C', text: 'going to' },
        { id: 'D', text: 'are going to' },
      ],
      correctOptionId: 'B',
      explanation:
        'Ada tanda yang terlihat (awan gelap) dan subjeknya "it", jadi memakai **is going to**.',
    },
    {
      id: 'simple-future-q3',
      type: 'multiple_choice',
      prompt: 'She ___ come to the party tomorrow because she is sick.',
      options: [
        { id: 'A', text: "doesn't will" },
        { id: 'B', text: 'will not to' },
        { id: 'C', text: "isn't will" },
        { id: 'D', text: "won't" },
      ],
      correctOptionId: 'D',
      explanation:
        'Bentuk negatif dari "will" adalah **will not** atau singkatannya **won\'t**.',
    },
    {
      id: 'simple-future-q4',
      type: 'multiple_choice',
      prompt: '___ you help me carry this box?',
      options: [
        { id: 'A', text: 'Are' },
        { id: 'B', text: 'Do' },
        { id: 'C', text: 'Will' },
        { id: 'D', text: 'Is' },
      ],
      correctOptionId: 'C',
      explanation: 'Meminta bantuan dengan sopan memakai **Will you ...?**.',
    },
    {
      id: 'simple-future-q5',
      type: 'multiple_choice',
      prompt: 'The test will ___ easy if you study.',
      options: [
        { id: 'A', text: 'is' },
        { id: 'B', text: 'be' },
        { id: 'C', text: 'being' },
        { id: 'D', text: 'was' },
      ],
      correctOptionId: 'B',
      explanation:
        '"easy" adalah kata sifat. Setelah **will** harus diikuti bentuk dasar **be**.',
    },
    {
      id: 'simple-future-q6',
      type: 'multiple_choice',
      prompt: 'We ___ going to visit our grandparents next week.',
      options: [
        { id: 'A', text: 'am' },
        { id: 'B', text: 'is' },
        { id: 'C', text: 'will' },
        { id: 'D', text: 'are' },
      ],
      correctOptionId: 'D',
      explanation:
        'Rumus "be going to" untuk subjek "we" memakai to be **are**.',
    },
    {
      id: 'simple-future-q7',
      type: 'multiple_choice',
      prompt: 'Singkatan dari "will not" untuk melengkapi "I ___ forget your birthday." adalah ...',
      options: [
        { id: 'A', text: "willn't" },
        { id: 'B', text: "won't" },
        { id: 'C', text: "don't will" },
        { id: 'D', text: "isn't will" },
      ],
      correctOptionId: 'B',
      explanation: 'Singkatan dari "will not" adalah **won\'t**.',
    },
    {
      id: 'simple-future-q8',
      type: 'multiple_choice',
      prompt: 'She ___ buy a new phone next month.',
      options: [
        { id: 'A', text: 'are going to' },
        { id: 'B', text: 'going to' },
        { id: 'C', text: 'is going to' },
        { id: 'D', text: 'am going to' },
      ],
      correctOptionId: 'C',
      explanation: 'Subjek "she" memakai to be **is**, diikuti **going to**.',
    },
    {
      id: 'simple-future-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk negatif yang benar dari "He will wash his car tomorrow." adalah ...',
      options: [
        { id: 'A', text: "He won't wash his car tomorrow." },
        { id: 'B', text: "He doesn't will wash his car tomorrow." },
        { id: 'C', text: "He won't washes his car tomorrow." },
        { id: 'D', text: 'He is not will wash his car tomorrow.' },
      ],
      correctOptionId: 'A',
      explanation:
        'Bentuk negatifnya memakai **will not** atau **won\'t** sebelum V1 ("wash").',
    },
    {
      id: 'simple-future-q10',
      type: 'multiple_choice',
      prompt: 'Bentuk kalimat tanya yang benar dari "They will arrive tonight." adalah ...',
      options: [
        { id: 'A', text: 'Do they will arrive tonight?' },
        { id: 'B', text: 'Are they will arrive tonight?' },
        { id: 'C', text: 'Will they arrives tonight?' },
        { id: 'D', text: 'Will they arrive tonight?' },
      ],
      correctOptionId: 'D',
      explanation:
        'Pindahkan **Will** ke awal kalimat diikuti V1 ("arrive"): **Will they arrive tonight?**',
    },
  ],
  sources: [
    'Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab XII (bagian kedua) Simple Future Tense — acuan topik, ditulis ulang dan dikoreksi (kesalahan "tomorrow = besok lusa" dan "two later days" di PDF diperbaiki).',
    'Cambridge Dictionary, English Grammar Today: Future: will and shall; Future: be going to.',
    'British Council LearnEnglish: Talking about the future.',
  ],
};
