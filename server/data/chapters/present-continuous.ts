import type { ServerChapter } from '../../../shared/schemas.js';

export const bab09PresentContinuous: ServerChapter = {
  id: 'present-continuous',
  slug: 'present-continuous',
  order: 13,
  title: 'Present Continuous Tense',
  titleEn: 'Present Continuous Tense',
  estimatedMinutes: 25,
  description:
    'Membicarakan kejadian yang sedang berlangsung sekarang, situasi sementara, dan rencana dekat.',
  lessons: [
    {
      id: 'present-continuous-m1',
      title: 'Fungsi dan Rumus',
      blocks: [
        {
          type: 'paragraph',
          text: '**Present Continuous Tense** dipakai untuk menceritakan tindakan yang **sedang berlangsung** di sekitar waktu sekarang.',
        },
        {
          type: 'table',
          caption: 'Fungsi Present Continuous',
          headers: ['Fungsi', 'Contoh', 'Arti'],
          rows: [
            [
              'Sedang terjadi tepat saat ini',
              'She is reading a book right now.',
              'Dia (perempuan) sedang membaca buku sekarang juga.',
            ],
            [
              'Situasi sementara di periode sekarang',
              'I am studying English this month.',
              'Saya sedang belajar bahasa Inggris bulan ini.',
            ],
            [
              'Rencana dekat yang sudah pasti',
              'We are meeting at seven tonight.',
              'Kami akan bertemu pukul tujuh malam ini.',
            ],
          ],
          audioColumns: [1],
        },
        {
          type: 'formula',
          label: 'Kalimat positif',
          pattern: 'Subjek + am/is/are + V-ing',
          examples: [
            { en: 'I am eating lunch now.', id: 'Saya sedang makan siang sekarang.' },
            { en: 'He is watching TV.', id: 'Dia (laki-laki) sedang menonton TV.' },
            {
              en: 'They are playing football.',
              id: 'Mereka sedang bermain sepak bola.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat negatif',
          pattern: 'Subjek + am/is/are + not + V-ing',
          examples: [
            { en: "I'm not sleeping.", id: 'Saya tidak sedang tidur.' },
            {
              en: "She isn't working today.",
              id: 'Dia (perempuan) tidak sedang bekerja hari ini.',
            },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat tanya',
          pattern: 'Am/Is/Are + subjek + V-ing?',
          examples: [
            {
              en: 'Are you studying now?',
              id: 'Apakah kamu sedang belajar sekarang?',
            },
            {
              en: 'Is he cooking dinner?',
              id: 'Apakah dia (laki-laki) sedang memasak makan malam?',
            },
          ],
        },
        {
          type: 'example',
          en: "Yes, I am. / No, he isn't.",
          id: 'Ya, (saya sedang belajar). / Tidak, (dia tidak sedang memasak).',
          audioText: "Yes, I am. No, he isn't.",
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Keterangan waktu yang sering dipakai: **now** (sekarang), **right now** (sekarang juga), **at the moment** (saat ini), **today** (hari ini), **this week** (minggu ini).',
        },
      ],
    },
    {
      id: 'present-continuous-m2',
      title: 'Ejaan V-ing dan Kata Kerja Keadaan',
      blocks: [
        {
          type: 'paragraph',
          text: 'Saat menambahkan **-ing** di akhir kata kerja, ada beberapa aturan ejaan yang perlu diperhatikan.',
        },
        {
          type: 'table',
          caption: 'Aturan penulisan V-ing',
          headers: ['Dasar', 'V-ing', 'Aturan'],
          rows: [
            ['read', 'reading', 'umumnya langsung + ing'],
            ['write', 'writing', 'akhiran -e (tak dibaca) → hapus e + ing'],
            ['make', 'making', 'akhiran -e (tak dibaca) → hapus e + ing'],
            [
              'run',
              'running',
              '1 suku kata konsonan-vokal-konsonan → gandakan huruf akhir',
            ],
            [
              'sit',
              'sitting',
              '1 suku kata konsonan-vokal-konsonan → gandakan huruf akhir',
            ],
            [
              'swim',
              'swimming',
              '1 suku kata konsonan-vokal-konsonan → gandakan huruf akhir',
            ],
            ['lie', 'lying', 'akhiran -ie → ubah jadi y + ing'],
          ],
          audioColumns: [0, 1],
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Kata kerja berakhiran **w, x, y** tidak digandakan huruf akhirnya. Contoh: play → **playing**, snow → **snowing**, fix → **fixing**.',
        },
        {
          type: 'heading',
          text: 'Kata kerja yang jarang memakai -ing',
        },
        {
          type: 'paragraph',
          text: 'Kata kerja yang menyatakan **perasaan, pikiran, atau kepemilikan** (bukan tindakan fisik) biasanya memakai **Simple Present**, bukan Present Continuous. Contohnya: **like, love, know, want, need, understand, believe**.',
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Salah: "I am knowing the answer." Benar: **I know the answer.** Salah: "She is wanting some water." Benar: **She wants some water.**',
        },
        {
          type: 'heading',
          text: 'Bedanya dengan Simple Present',
        },
        {
          type: 'example',
          en: 'I work every day.',
          id: 'Saya bekerja setiap hari.',
          note: 'Kebiasaan / rutinitas → Simple Present.',
        },
        {
          type: 'example',
          en: 'I am working right now.',
          id: 'Saya sedang bekerja sekarang juga.',
          note: 'Sedang terjadi sekarang → Present Continuous.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'present-continuous-q1',
      type: 'multiple_choice',
      prompt: 'Look! The children ___ in the park.',
      options: [
        { id: 'A', text: 'play' },
        { id: 'B', text: 'plays' },
        { id: 'C', text: 'are playing' },
        { id: 'D', text: 'is playing' },
      ],
      correctOptionId: 'C',
      explanation:
        '"Look!" menandakan sedang terjadi sekarang. "The children" jamak, jadi **are playing**.',
    },
    {
      id: 'present-continuous-q2',
      type: 'multiple_choice',
      prompt: 'She ___ a letter right now.',
      options: [
        { id: 'A', text: 'is writing' },
        { id: 'B', text: 'is writeing' },
        { id: 'C', text: 'writes' },
        { id: 'D', text: 'are writing' },
      ],
      correctOptionId: 'A',
      explanation:
        'Subjek "she" memakai **is**, dan "write" menghapus huruf e sebelum +ing menjadi **writing**.',
    },
    {
      id: 'present-continuous-q3',
      type: 'multiple_choice',
      prompt: '___ you listening to me?',
      options: [
        { id: 'A', text: 'Do' },
        { id: 'B', text: 'Is' },
        { id: 'C', text: 'Am' },
        { id: 'D', text: 'Are' },
      ],
      correctOptionId: 'D',
      explanation:
        'Present Continuous memakai to be. Untuk subjek "you", kalimat tanya diawali **Are**.',
    },
    {
      id: 'present-continuous-q4',
      type: 'multiple_choice',
      prompt: 'Bentuk -ing yang benar dari kata "run" adalah ...',
      options: [
        { id: 'A', text: 'runing' },
        { id: 'B', text: 'running' },
        { id: 'C', text: 'runeing' },
        { id: 'D', text: 'runs' },
      ],
      correctOptionId: 'B',
      explanation:
        '"run" adalah 1 suku kata dengan pola konsonan-vokal-konsonan, jadi huruf n digandakan: **running**.',
    },
    {
      id: 'present-continuous-q5',
      type: 'multiple_choice',
      prompt: 'My mother ___ cooking dinner at the moment.',
      options: [
        { id: 'A', text: 'are' },
        { id: 'B', text: 'am' },
        { id: 'C', text: 'is' },
        { id: 'D', text: 'does' },
      ],
      correctOptionId: 'C',
      explanation: '"My mother" = she, jadi to be yang tepat adalah **is**.',
    },
    {
      id: 'present-continuous-q6',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat yang benar.',
      options: [
        { id: 'A', text: 'I am wanting some water.' },
        { id: 'B', text: 'I wanting some water.' },
        { id: 'C', text: 'I am want some water.' },
        { id: 'D', text: 'I want some water.' },
      ],
      correctOptionId: 'D',
      explanation:
        '"want" adalah kata kerja keadaan, jadi dipakai dalam Simple Present: **I want some water.**',
    },
    {
      id: 'present-continuous-q7',
      type: 'multiple_choice',
      prompt: 'Bentuk V-ing yang benar dari kata kerja "swim" adalah ...',
      options: [
        { id: 'A', text: 'swiming' },
        { id: 'B', text: 'swimming' },
        { id: 'C', text: 'swimeing' },
        { id: 'D', text: 'swims' },
      ],
      correctOptionId: 'B',
      explanation:
        '"swim" berpola konsonan-vokal-konsonan (1 suku kata), jadi huruf m digandakan: **swimming**.',
    },
    {
      id: 'present-continuous-q8',
      type: 'multiple_choice',
      prompt: 'He ___ a book now.',
      options: [
        { id: 'A', text: 'reading' },
        { id: 'B', text: 'are reading' },
        { id: 'C', text: 'is reading' },
        { id: 'D', text: 'is read' },
      ],
      correctOptionId: 'C',
      explanation:
        'Subjek "he" memakai **is**, diikuti "read" + ing = **is reading**.',
    },
    {
      id: 'present-continuous-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk negatif yang benar dari "They are sleeping now." adalah ...',
      options: [
        { id: 'A', text: 'They are not sleeping now.' },
        { id: 'B', text: "They don't sleeping now." },
        { id: 'C', text: 'They not are sleeping now.' },
        { id: 'D', text: 'They is not sleeping now.' },
      ],
      correctOptionId: 'A',
      explanation:
        "Tambahkan **not** setelah to be: **They are not sleeping now.** (atau They aren't sleeping now.)",
    },
    {
      id: 'present-continuous-q10',
      type: 'multiple_choice',
      prompt: 'Bentuk kalimat tanya yang benar dari "She is studying English." adalah ...',
      options: [
        { id: 'A', text: 'Does she studying English?' },
        { id: 'B', text: 'Are she studying English?' },
        { id: 'C', text: 'She is studying English?' },
        { id: 'D', text: 'Is she studying English?' },
      ],
      correctOptionId: 'D',
      explanation:
        'Pindahkan **Is** ke awal kalimat: **Is she studying English?**',
    },
  ],
  sources: [
    'Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab XII Present Continuous Tense — acuan topik, ditulis ulang dan dikoreksi.',
    'Cambridge Dictionary, English Grammar Today: Present continuous.',
    'British Council LearnEnglish: Present continuous.',
  ],
};
