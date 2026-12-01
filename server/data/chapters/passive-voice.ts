import type { ServerChapter } from '../../../shared/schemas.js';

export const babPassiveVoice: ServerChapter = {
  id: 'passive-voice',
  slug: 'passive-voice',
  order: 29,
  title: 'Kalimat Pasif Dasar (Passive Voice)',
  titleEn: 'Basic Passive Voice (am/is/are + V3 & was/were + V3)',
  description:
    'Membuat kalimat pasif ("di-...") di masa sekarang dan lampau dengan to be + Verb 3, serta kapan menyebut pelaku dengan by.',
  estimatedMinutes: 25,
  lessons: [
    {
      id: 'passive-voice-m1',
      title: 'Kalimat Pasif Masa Kini (Present Simple Passive)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Dalam bahasa Indonesia, kalimat pasif memakai awalan **di-** (*"Kopi **ditanam** di Indonesia"*, *"Ruangan ini **dibersihkan** setiap hari"*). Dalam bahasa Inggris, kalimat pasif selalu memakai **to be + Verb 3 (Past Participle)**.',
        },
        {
          type: 'formula',
          label: 'Present Simple Passive (fakta umum / rutinitas)',
          pattern: 'Subjek (Objek yang dikenai aksi) + am / is / are + V3',
          examples: [
            {
              en: 'English is spoken in many countries.',
              id: 'Bahasa Inggris digunakan (diucapkan) di banyak negara.',
            },
            {
              en: 'These cars are made in Japan.',
              id: 'Mobil-mobil ini dibuat di Jepang.',
            },
          ],
        },
        {
          type: 'table',
          caption: 'Perubahan dari Kalimat Aktif ke Pasif (Present)',
          headers: ['Aktif (Me-...)', 'Pasif (Di-...)'],
          rows: [
            ['People speak English here.', 'English is spoken here.'],
            ['They clean the classroom every day.', 'The classroom is cleaned every day.'],
            ['Farmers grow rice in Java.', 'Rice is grown in Java.'],
          ],
          audioColumns: [0, 1],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Kalimat pasif dipakai ketika **hasil/objeknya lebih penting daripada pelakunya**, atau pelakunya tidak diketahui / sudah jelas. Cek bentuk **V3** kapan saja di halaman **Kamus Verb 1–2–3**.',
        },
      ],
    },
    {
      id: 'passive-voice-m2',
      title: 'Kalimat Pasif Masa Lampau (Past Simple Passive) & by',
      blocks: [
        {
          type: 'paragraph',
          text: 'Untuk kejadian pasif yang **sudah terjadi di masa lampau**, cukup ganti *am/is/are* menjadi **was / were** + **V3**. Jika kita ingin menyebut siapa pelakunya, tambahkan **by + pelaku** di akhir kalimat.',
        },
        {
          type: 'formula',
          label: 'Past Simple Passive (+ by pelaku jika penting)',
          pattern: 'Subjek + was / were + V3 (+ by + pelaku)',
          examples: [
            {
              en: 'This house was built in 1995.',
              id: 'Rumah ini dibangun pada tahun 1995.',
            },
            {
              en: 'The letter was written by Rina.',
              id: 'Surat itu ditulis oleh Rina.',
            },
            {
              en: 'The windows were broken yesterday.',
              id: 'Jendela-jendela itu dipecahkan kemarin.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Bentuk Negatif & Tanya',
          pattern: "Subjek + isn't/aren't/wasn't/weren't + V3   |   Is/Are/Was/Were + Subjek + V3 ...?",
          examples: [
            {
              en: "The email wasn't sent yesterday.",
              id: 'Email itu tidak dikirim kemarin.',
            },
            {
              en: 'Was this song written by him?',
              id: 'Apakah lagu ini ditulis olehnya?',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Selalu pakai **V3** (bukan V1 atau V2) setelah *to be*! Salah: *"The cake was ate"* atau *"The cake was eat"*. Benar: **The cake was eaten**.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Kapan **tidak perlu** menulis **by ...**? Lewati *by* jika pelakunya tidak diketahui, tidak penting, atau terlalu umum (*someone, people, they*). Contoh: **My bicycle was stolen yesterday.** (tidak perlu *"by someone"*).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'passive-voice-q1',
      type: 'multiple_choice',
      prompt: 'Coffee ___ grown in many parts of Indonesia.',
      options: [
        { id: 'A', text: 'are' },
        { id: 'B', text: 'is' },
        { id: 'C', text: 'were' },
        { id: 'D', text: 'does' },
      ],
      correctOptionId: 'B',
      explanation:
        '"Coffee" adalah uncountable (tunggal) dan merupakan fakta masa kini, jadi memakai **is** + V3 (*grown*).',
    },
    {
      id: 'passive-voice-q2',
      type: 'multiple_choice',
      prompt: 'These shoes ___ made in Bandung.',
      options: [
        { id: 'A', text: 'are' },
        { id: 'B', text: 'is' },
        { id: 'C', text: 'was' },
        { id: 'D', text: 'do' },
      ],
      correctOptionId: 'A',
      explanation:
        '"These shoes" adalah jamak (plural), jadi Present Passive memakai **are**.',
    },
    {
      id: 'passive-voice-q3',
      type: 'multiple_choice',
      prompt: 'This bridge ___ built ten years ago.',
      options: [
        { id: 'A', text: 'is' },
        { id: 'B', text: 'were' },
        { id: 'C', text: 'was' },
        { id: 'D', text: 'did' },
      ],
      correctOptionId: 'C',
      explanation:
        '"ten years ago" menunjukkan masa lampau dan "This bridge" tunggal, jadi memakai **was**.',
    },
    {
      id: 'passive-voice-q4',
      type: 'multiple_choice',
      prompt: 'The classroom is ___ every afternoon.',
      options: [
        { id: 'A', text: 'clean' },
        { id: 'B', text: 'cleaning' },
        { id: 'C', text: 'cleans' },
        { id: 'D', text: 'cleaned' },
      ],
      correctOptionId: 'D',
      explanation:
        'Kalimat pasif selalu memakai **V3**: **is cleaned** ("dibersihkan").',
    },
    {
      id: 'passive-voice-q5',
      type: 'multiple_choice',
      prompt: 'All the cookies were ___ by the children.',
      options: [
        { id: 'A', text: 'eat' },
        { id: 'B', text: 'eaten' },
        { id: 'C', text: 'ate' },
        { id: 'D', text: 'eating' },
      ],
      correctOptionId: 'B',
      explanation:
        'Setelah *were* dibutuhkan bentuk **V3** dari *eat*, yaitu **eaten**.',
    },
    {
      id: 'passive-voice-q6',
      type: 'multiple_choice',
      prompt: 'The novel was written ___ a famous Indonesian author.',
      options: [
        { id: 'A', text: 'by' },
        { id: 'B', text: 'for' },
        { id: 'C', text: 'to' },
        { id: 'D', text: 'from' },
      ],
      correctOptionId: 'A',
      explanation:
        'Menyebutkan pelaku ("oleh ...") dalam kalimat pasif memakai preposisi **by**.',
    },
    {
      id: 'passive-voice-q7',
      type: 'multiple_choice',
      prompt: 'The invitations ___ sent yesterday.',
      options: [
        { id: 'A', text: 'was' },
        { id: 'B', text: 'is' },
        { id: 'C', text: 'were' },
        { id: 'D', text: 'are' },
      ],
      correctOptionId: 'C',
      explanation:
        '"The invitations" jamak dan "yesterday" masa lampau, jadi memakai **were**.',
    },
    {
      id: 'passive-voice-q8',
      type: 'multiple_choice',
      prompt: '___ this picture taken in Bali?',
      options: [
        { id: 'A', text: 'Did' },
        { id: 'B', text: 'Were' },
        { id: 'C', text: 'Are' },
        { id: 'D', text: 'Was' },
      ],
      correctOptionId: 'D',
      explanation:
        'Kalimat tanya pasif lampau untuk subjek tunggal ("this picture") diawali **Was**.',
    },
    {
      id: 'passive-voice-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk pasif yang benar dari "Andi painted this picture." adalah ...',
      options: [
        { id: 'A', text: 'This picture was painted by Andi.' },
        { id: 'B', text: 'This picture is painted by Andi.' },
        { id: 'C', text: 'This picture were painted by Andi.' },
        { id: 'D', text: 'This picture painted by Andi.' },
      ],
      correctOptionId: 'A',
      explanation:
        '"painted" adalah Simple Past dan "This picture" tunggal, jadi pasifnya **This picture was painted by Andi.**',
    },
    {
      id: 'passive-voice-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Bahasa Inggris digunakan di seluruh dunia." adalah ...',
      options: [
        { id: 'A', text: 'English is speak around the world.' },
        { id: 'B', text: 'English is spoken around the world.' },
        { id: 'C', text: 'English are spoken around the world.' },
        { id: 'D', text: 'English was spoke around the world.' },
      ],
      correctOptionId: 'B',
      explanation:
        'Fakta masa kini pasif memakai **is** + V3 dari *speak* (**spoken**): **English is spoken around the world.**',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Passive voice (present simple and past simple).',
    'British Council LearnEnglish: Passives.',
  ],
};
