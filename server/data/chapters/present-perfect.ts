import type { ServerChapter } from '../../../shared/schemas.js';

export const bab18PresentPerfect: ServerChapter = {
  id: 'present-perfect',
  slug: 'present-perfect',
  order: 18,
  title: 'Present Perfect Tense',
  titleEn: 'Present Perfect Tense (have / has + V3)',
  description:
    'Menggunakan have / has + Verb 3 untuk pengalaman hidup, aksi yang hasilnya terasa sekarang, serta for dan since.',
  estimatedMinutes: 30,
  lessons: [
    {
      id: 'present-perfect-m1',
      title: 'Rumus & Fungsi Present Perfect (have / has + V3)',
      blocks: [
        {
          type: 'paragraph',
          text: '**Present Perfect Tense** dipakai untuk membicarakan **pengalaman hidup** (tanpa menyebut waktu spesifik) atau kejadian di masa lalu yang **hasilnya masih terasa sekarang**. Di sinilah kita memakai **Verb 3 (Past Participle)** dari Kamus Verb!',
        },
        {
          type: 'formula',
          label: 'Kalimat Positif (+)',
          pattern: 'I / You / We / They + have + V3   |   He / She / It + has + V3',
          examples: [
            {
              en: 'I have visited Bali twice.',
              id: 'Saya pernah mengunjungi Bali dua kali.',
            },
            {
              en: 'She has finished her homework.',
              id: 'Dia sudah menyelesaikan pekerjaan rumahnya.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat Negatif (-) & Tanya (?)',
          pattern: "Subjek + have/has + not (haven't/hasn't) + V3   |   Have/Has + Subjek + V3 ...?",
          examples: [
            {
              en: "We haven't eaten lunch yet.",
              id: 'Kami belum makan siang.',
            },
            {
              en: 'Have you ever tried sushi?',
              id: 'Apakah kamu pernah mencoba sushi?',
            },
          ],
        },
        {
          type: 'table',
          caption: 'Simple Past vs Present Perfect',
          headers: ['Tense', 'Fokus Waktu', 'Contoh'],
          rows: [
            ['Simple Past (V2)', 'Waktu lampau spesifik & sudah selesai', 'I visited Bali last year.'],
            ['Present Perfect (have/has + V3)', 'Pengalaman / hasil terasa sekarang (tanpa waktu spesifik)', 'I have visited Bali twice.'],
          ],
          audioColumns: [2],
        },
        {
          type: 'table',
          caption: '8 kata kerja tak beraturan (V1 – V2 – V3) yang sering dipakai',
          headers: ['V1', 'V2', 'V3 (Past Participle)', 'Arti'],
          rows: [
            ['be', 'was / were', 'been', 'menjadi / berada'],
            ['go', 'went', 'gone', 'pergi'],
            ['eat', 'ate', 'eaten', 'makan'],
            ['see', 'saw', 'seen', 'melihat'],
            ['do', 'did', 'done', 'melakukan'],
            ['write', 'wrote', 'written', 'menulis'],
            ['take', 'took', 'taken', 'mengambil'],
            ['buy', 'bought', 'bought', 'membeli'],
          ],
          audioColumns: [0, 1, 2],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Untuk pengalaman hidup, gunakan **ever** (pernah) di kalimat tanya (**Have you ever been to Japan?**) dan **never** (tidak pernah) di kalimat positif (**I have never been to Japan.** — tanpa "not").',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Jangan gunakan Present Perfect jika ada waktu lampau yang **spesifik** (yesterday, last week, in 2020)! Salah: *"I have gone there yesterday."* Benar: **I went there yesterday** (Simple Past).',
        },
      ],
    },
    {
      id: 'present-perfect-m2',
      title: 'Menggunakan for, since, already, dan yet',
      blocks: [
        {
          type: 'paragraph',
          text: 'Empat kata keterangan waktu ini sangat sering muncul bersama Present Perfect Tense:',
        },
        {
          type: 'table',
          caption: 'Kata keterangan waktu khas Present Perfect',
          headers: ['Kata', 'Fungsi', 'Contoh'],
          rows: [
            ['for', 'Durasi / lamanya waktu', 'for three years, for two hours'],
            ['since', 'Titik awal waktu dimulai', 'since 2022, since Monday'],
            ['already', 'Sudah (kalimat positif)', 'He has already left.'],
            ['yet', 'Belum / sudahkah (negatif & tanya)', "I haven't called him yet."],
          ],
          audioColumns: [0, 2],
        },
        {
          type: 'example',
          en: 'I have lived in Jakarta for five years.',
          id: 'Saya sudah tinggal di Jakarta selama lima tahun.',
        },
        {
          type: 'example',
          en: 'She has studied English since January.',
          id: 'Dia sudah belajar bahasa Inggris sejak Januari.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Ingat cepat: **for** + lama waktu (*for 2 days*), **since** + titik mulai (*since 2021*). Cek bentuk V3 kata kerja tak beraturan kapan saja di halaman **Kamus Verb 1–2–3**.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'present-perfect-q1',
      type: 'multiple_choice',
      prompt: 'She ___ finished her English project.',
      options: [
        { id: 'A', text: 'have' },
        { id: 'B', text: 'has' },
        { id: 'C', text: 'is' },
        { id: 'D', text: 'did' },
      ],
      correctOptionId: 'B',
      explanation: 'Subjek "She" pada Present Perfect memakai **has** + V3 ("finished").',
    },
    {
      id: 'present-perfect-q2',
      type: 'multiple_choice',
      prompt: 'We have ___ that movie three times.',
      options: [
        { id: 'A', text: 'see' },
        { id: 'B', text: 'saw' },
        { id: 'C', text: 'seen' },
        { id: 'D', text: 'seeing' },
      ],
      correctOptionId: 'C',
      explanation: 'Setelah "have" dibutuhkan bentuk **V3** dari "see", yaitu **seen**.',
    },
    {
      id: 'present-perfect-q3',
      type: 'multiple_choice',
      prompt: 'I have lived in Bandung ___ 2019.',
      options: [
        { id: 'A', text: 'since' },
        { id: 'B', text: 'for' },
        { id: 'C', text: 'yet' },
        { id: 'D', text: 'ago' },
      ],
      correctOptionId: 'A',
      explanation: '"2019" adalah titik awal waktu, jadi memakai **since**.',
    },
    {
      id: 'present-perfect-q4',
      type: 'multiple_choice',
      prompt: 'They have studied English ___ six months.',
      options: [
        { id: 'A', text: 'since' },
        { id: 'B', text: 'from' },
        { id: 'C', text: 'at' },
        { id: 'D', text: 'for' },
      ],
      correctOptionId: 'D',
      explanation: '"six months" adalah durasi waktu, jadi memakai **for**.',
    },
    {
      id: 'present-perfect-q5',
      type: 'multiple_choice',
      prompt: "He hasn't arrived ___.",
      options: [
        { id: 'A', text: 'already' },
        { id: 'B', text: 'yet' },
        { id: 'C', text: 'since' },
        { id: 'D', text: 'ever' },
      ],
      correctOptionId: 'B',
      explanation: 'Pada akhir kalimat negatif Present Perfect dipakai **yet** ("belum").',
    },
    {
      id: 'present-perfect-q6',
      type: 'multiple_choice',
      prompt: '___ you ever been to Yogyakarta?',
      options: [
        { id: 'A', text: 'Has' },
        { id: 'B', text: 'Did' },
        { id: 'C', text: 'Have' },
        { id: 'D', text: 'Are' },
      ],
      correctOptionId: 'C',
      explanation: 'Subjek "you" pada kalimat tanya Present Perfect diawali **Have**.',
    },
    {
      id: 'present-perfect-q7',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar secara tata bahasa.',
      options: [
        { id: 'A', text: 'I have bought this bag yesterday.' },
        { id: 'B', text: 'I bought this bag yesterday.' },
        { id: 'C', text: 'I have buy this bag.' },
        { id: 'D', text: 'I has bought this bag.' },
      ],
      correctOptionId: 'B',
      explanation: 'Karena ada waktu lampau spesifik ("yesterday"), gunakan Simple Past: **I bought this bag yesterday.**',
    },
    {
      id: 'present-perfect-q8',
      type: 'multiple_choice',
      prompt: 'My mother has already ___ dinner.',
      options: [
        { id: 'A', text: 'cook' },
        { id: 'B', text: 'cooking' },
        { id: 'C', text: 'cooked' },
        { id: 'D', text: 'cooks' },
      ],
      correctOptionId: 'C',
      explanation: 'Setelah "has already" dibutuhkan V3 dari "cook", yaitu **cooked**.',
    },
    {
      id: 'present-perfect-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk negatif yang benar dari "They have done the homework." adalah ...',
      options: [
        { id: 'A', text: "They haven't done the homework." },
        { id: 'B', text: "They hasn't done the homework." },
        { id: 'C', text: "They don't have done the homework." },
        { id: 'D', text: "They haven't did the homework." },
      ],
      correctOptionId: 'A',
      explanation: 'Tambahkan **not** setelah have (**haven\'t**) dan tetap memakai V3 (**done**).',
    },
    {
      id: 'present-perfect-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang tepat untuk "Saya sudah makan." adalah ...',
      options: [
        { id: 'A', text: 'I have eat.' },
        { id: 'B', text: 'I has eaten.' },
        { id: 'C', text: 'I am eaten.' },
        { id: 'D', text: 'I have eaten.' },
      ],
      correctOptionId: 'D',
      explanation: 'Subjek "I" + **have** + V3 dari "eat" (**eaten**): **I have eaten.**',
    },
  ],
  sources: [
    'Cambridge Dictionary, English Grammar Today: Present perfect simple; For and since.',
    'British Council LearnEnglish: Present perfect.',
  ],
};
