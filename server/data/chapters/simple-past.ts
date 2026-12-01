import type { ServerChapter } from '../../../shared/schemas.js';

export const bab10SimplePast: ServerChapter = {
  id: 'simple-past',
  slug: 'simple-past',
  order: 14,
  title: 'Simple Past Tense',
  titleEn: 'Simple Past Tense',
  estimatedMinutes: 30,
  description:
    'Menceritakan kejadian yang sudah selesai di masa lampau dengan kata kerja bentuk kedua (V2).',
  lessons: [
    {
      id: 'simple-past-m1',
      title: 'Kata Kerja Lampau (Regular & Irregular Verbs)',
      blocks: [
        {
          type: 'paragraph',
          text: '**Simple Past Tense** dipakai untuk menceritakan kejadian yang **sudah terjadi dan sudah selesai di masa lampau**. Kata kerja bentuk kedua (**V2**) dipakai sama untuk **semua subjek** (I, you, we, they, he, she, it).',
        },
        {
          type: 'heading',
          text: 'Kata kerja beraturan (Regular Verbs)',
        },
        {
          type: 'paragraph',
          text: 'Sebagian besar kata kerja bahasa Inggris membentuk V2 dengan menambahkan **-ed**.',
        },
        {
          type: 'table',
          caption: 'Aturan penulisan -ed',
          headers: ['Dasar (V1)', 'Lampau (V2)', 'Aturan'],
          rows: [
            ['walk', 'walked', 'umumnya + ed'],
            ['live', 'lived', 'akhiran -e → + d'],
            ['study', 'studied', 'konsonan + y → ganti ied'],
            ['play', 'played', 'vokal + y → + ed'],
            [
              'stop',
              'stopped',
              '1 suku kata konsonan-vokal-konsonan → gandakan huruf akhir + ed',
            ],
          ],
          audioColumns: [0, 1],
        },
        {
          type: 'heading',
          text: 'Kata kerja tak beraturan (Irregular Verbs)',
        },
        {
          type: 'paragraph',
          text: 'Banyak kata kerja sehari-hari tidak mengikuti aturan -ed. Bentuk V2-nya harus dihafal.',
        },
        {
          type: 'table',
          caption: 'Kata kerja tak beraturan yang sering dipakai',
          headers: ['Dasar (V1)', 'Lampau (V2)', 'Arti'],
          rows: [
            ['go', 'went', 'pergi'],
            ['eat', 'ate', 'makan'],
            ['drink', 'drank', 'minum'],
            ['see', 'saw', 'melihat'],
            ['buy', 'bought', 'membeli'],
            ['come', 'came', 'datang'],
            ['take', 'took', 'mengambil'],
            ['give', 'gave', 'memberi'],
            ['write', 'wrote', 'menulis'],
            ['have', 'had', 'mempunyai'],
            ['do', 'did', 'melakukan'],
            ['make', 'made', 'membuat'],
            ['cut', 'cut', 'memotong'],
            ['sleep', 'slept', 'tidur'],
          ],
          audioColumns: [0, 1],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Bentuk V2 dari **cut** tetap **cut** (salah: "cuted"). Bentuk V2 dari **read** (membaca) tulisannya tetap "read", tetapi dibaca seperti warna merah ("red").',
        },
        {
          type: 'example',
          en: 'I read that book yesterday.',
          id: 'Saya membaca buku itu kemarin.',
          note: 'Kata "read" di sini bentuk lampau (V2), dibaca "red".',
          audioText: 'I red that book yesterday.',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Trik menghafal Irregular Verbs: kelompokkan jadi 3 pola utama — **AAA** (tetap sama: cut–cut–cut, put–put–put), **ABB** (V2 & V3 sama: buy–bought–bought, make–made–made), dan **ABC** (semua beda: go–went–gone, eat–ate–eaten). Kamu juga bisa berlatih lengkap di halaman **Kamus Verb**.',
        },
      ],
    },
    {
      id: 'simple-past-m2',
      title: 'Kalimat Positif, Negatif, Tanya, dan To Be Lampau',
      blocks: [
        {
          type: 'formula',
          label: 'Kalimat positif (dengan kata kerja aksi)',
          pattern: 'Subjek + V2',
          examples: [
            {
              en: 'I walked to school yesterday.',
              id: 'Saya berjalan kaki ke sekolah kemarin.',
            },
            {
              en: 'We ate at that restaurant two days ago.',
              id: 'Kami makan di restoran itu dua hari lalu.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat negatif',
          pattern: "Subjek + did not (didn't) + V1",
          examples: [
            {
              en: "She didn't go to the office last week.",
              id: 'Dia (perempuan) tidak pergi ke kantor minggu lalu.',
            },
            {
              en: 'I did not watch TV last night.',
              id: 'Saya tidak menonton TV tadi malam.',
            },
          ],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Setelah **did** atau **didn\'t**, kata kerja selalu **kembali ke bentuk dasar (V1)**. Salah: "She didn\'t went" atau "Did you saw him?". Benar: **She didn\'t go** dan **Did you see him?**.',
        },
        {
          type: 'formula',
          label: 'Kalimat tanya',
          pattern: 'Did + subjek + V1 ...?',
          examples: [
            {
              en: 'Did you study last night?',
              id: 'Apakah kamu belajar tadi malam?',
            },
            {
              en: 'When did you buy that phone?',
              id: 'Kapan kamu membeli ponsel itu?',
            },
          ],
        },
        {
          type: 'example',
          en: "Yes, I did. / No, I didn't.",
          id: 'Ya, (saya belajar). / Tidak, (saya tidak belajar).',
          audioText: "Yes, I did. No, I didn't.",
        },
        {
          type: 'heading',
          text: 'Kalimat tanpa kata kerja aksi (was / were)',
        },
        {
          type: 'paragraph',
          text: 'Jika kalimat di masa lampau hanya menjelaskan keadaan, profesi, atau lokasi (tanpa kata kerja aksi), pakai **was** atau **were** (lihat Bab 5), **bukan** "did".',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Untuk subjek **I, he, she, it** gunakan **was**. Untuk **you, we, they** gunakan **were**. Jangan menulis "I were tired yesterday" — yang benar **I was tired yesterday**.',
        },
        {
          type: 'example',
          en: "He wasn't here yesterday.",
          id: 'Dia (laki-laki) tidak berada di sini kemarin.',
        },
        {
          type: 'example',
          en: 'Were they at home last night?',
          id: 'Apakah mereka berada di rumah tadi malam?',
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Keterangan waktu yang sering dipakai: **yesterday** (kemarin), **last night** (tadi malam), **last week** (minggu lalu), **two days ago** (dua hari yang lalu), **in 2020** (pada tahun 2020).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'simple-past-q1',
      type: 'multiple_choice',
      prompt: 'I ___ to school alone yesterday.',
      options: [
        { id: 'A', text: 'walk' },
        { id: 'B', text: 'walked' },
        { id: 'C', text: 'walks' },
        { id: 'D', text: 'walking' },
      ],
      correctOptionId: 'B',
      explanation:
        '"yesterday" menunjukkan masa lampau. Bentuk V2 dari "walk" adalah **walked**.',
    },
    {
      id: 'simple-past-q2',
      type: 'multiple_choice',
      prompt: 'We ___ at a Japanese restaurant two days ago.',
      options: [
        { id: 'A', text: 'ate' },
        { id: 'B', text: 'eat' },
        { id: 'C', text: 'eaten' },
        { id: 'D', text: 'eating' },
      ],
      correctOptionId: 'A',
      explanation:
        '"two days ago" adalah masa lampau. Bentuk V2 dari "eat" adalah **ate**.',
    },
    {
      id: 'simple-past-q3',
      type: 'multiple_choice',
      prompt: "She didn't ___ to the party last night.",
      options: [
        { id: 'A', text: 'went' },
        { id: 'B', text: 'goes' },
        { id: 'C', text: 'going' },
        { id: 'D', text: 'go' },
      ],
      correctOptionId: 'D',
      explanation:
        "Setelah **didn't**, kata kerja kembali ke bentuk dasar (V1): **go**.",
    },
    {
      id: 'simple-past-q4',
      type: 'multiple_choice',
      prompt: '___ you see Andi yesterday?',
      options: [
        { id: 'A', text: 'Do' },
        { id: 'B', text: 'Were' },
        { id: 'C', text: 'Did' },
        { id: 'D', text: 'Are' },
      ],
      correctOptionId: 'C',
      explanation:
        'Kalimat tanya masa lampau dengan kata kerja aksi ("see") diawali **Did**.',
    },
    {
      id: 'simple-past-q5',
      type: 'multiple_choice',
      prompt: 'He ___ the paper with scissors yesterday.',
      options: [
        { id: 'A', text: 'cuted' },
        { id: 'B', text: 'cut' },
        { id: 'C', text: 'cutting' },
        { id: 'D', text: 'cuts' },
      ],
      correctOptionId: 'B',
      explanation:
        '"cut" adalah kata kerja tak beraturan; bentuk V2-nya tetap **cut**.',
    },
    {
      id: 'simple-past-q6',
      type: 'multiple_choice',
      prompt: 'I ___ very tired last night.',
      options: [
        { id: 'A', text: 'was' },
        { id: 'B', text: 'were' },
        { id: 'C', text: 'am' },
        { id: 'D', text: 'did' },
      ],
      correctOptionId: 'A',
      explanation:
        '"tired" adalah kata sifat (bukan kata kerja aksi). Untuk subjek "I" di masa lampau, to be yang tepat adalah **was**.',
    },
    {
      id: 'simple-past-q7',
      type: 'multiple_choice',
      prompt: 'Bentuk lampau (V2) yang benar dari kata kerja "study" adalah ...',
      options: [
        { id: 'A', text: 'studyed' },
        { id: 'B', text: 'studied' },
        { id: 'C', text: 'studying' },
        { id: 'D', text: 'studies' },
      ],
      correctOptionId: 'B',
      explanation:
        '"study" berakhiran konsonan + y, sehingga berubah menjadi **studied**.',
    },
    {
      id: 'simple-past-q8',
      type: 'multiple_choice',
      prompt: 'Bentuk lampau (V2) yang benar dari kata kerja "buy" adalah ...',
      options: [
        { id: 'A', text: 'buyed' },
        { id: 'B', text: 'buys' },
        { id: 'C', text: 'bought' },
        { id: 'D', text: 'buying' },
      ],
      correctOptionId: 'C',
      explanation:
        '"buy" adalah kata kerja tak beraturan; bentuk V2-nya adalah **bought**.',
    },
    {
      id: 'simple-past-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk negatif yang benar dari "He went to Jakarta." adalah ...',
      options: [
        { id: 'A', text: "He didn't went to Jakarta." },
        { id: 'B', text: "He doesn't go to Jakarta." },
        { id: 'C', text: 'He was not go to Jakarta.' },
        { id: 'D', text: "He didn't go to Jakarta." },
      ],
      correctOptionId: 'D',
      explanation:
        'Tambahkan **did not / didn\'t** dan kembalikan "went" ke bentuk dasar **go**.',
    },
    {
      id: 'simple-past-q10',
      type: 'multiple_choice',
      prompt: 'Bentuk kalimat tanya yang benar dari "You finished the homework." adalah ...',
      options: [
        { id: 'A', text: 'Did you finish the homework?' },
        { id: 'B', text: 'Did you finished the homework?' },
        { id: 'C', text: 'Do you finished the homework?' },
        { id: 'D', text: 'Were you finish the homework?' },
      ],
      correctOptionId: 'A',
      explanation:
        'Awali dengan **Did** dan kembalikan "finished" ke bentuk dasar **finish**.',
    },
  ],
  sources: [
    'Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab XII (bagian kedua) Simple Past Tense — acuan topik, ditulis ulang dan dikoreksi (kesalahan "I + were" di PDF diperbaiki menjadi "I + was").',
    'Cambridge Dictionary, English Grammar Today: Past simple.',
    'British Council LearnEnglish: Past simple.',
  ],
};
