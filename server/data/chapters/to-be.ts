import type { ServerChapter } from '../../../shared/schemas.js';

export const bab04ToBe: ServerChapter = {
  id: 'to-be',
  slug: 'to-be',
  order: 5,
  title: 'To Be',
  titleEn: 'To Be: am, is, are, was, were',
  estimatedMinutes: 25,
  description:
    'Memakai am, is, are untuk masa sekarang dan was, were untuk masa lampau.',
  lessons: [
    {
      id: 'to-be-m1',
      title: 'am, is, are (Masa Sekarang)',
      blocks: [
        {
          type: 'paragraph',
          text: '**To be** dipakai ketika kalimat **tidak punya kata kerja utama**. Biasanya artinya "adalah", "berada", atau tidak diterjemahkan sama sekali.',
        },
        {
          type: 'table',
          caption: 'Pasangan subjek dan to be (sekarang)',
          headers: ['Subjek', 'To be', 'Singkatan'],
          rows: [
            ['I', 'am', "I'm"],
            ['he / she / it', 'is', "he's / she's / it's"],
            ['you / we / they', 'are', "you're / we're / they're"],
          ],
          audioColumns: [0, 1, 2],
        },
        {
          type: 'paragraph',
          text: 'Setelah to be biasanya ada **kata benda**, **kata sifat**, atau **keterangan tempat**.',
        },
        {
          type: 'formula',
          label: 'Kalimat positif',
          pattern: 'Subjek + am/is/are + kata benda / kata sifat / keterangan tempat',
          examples: [
            { en: 'I am a student.', id: 'Saya (adalah) seorang murid.' },
            { en: 'She is happy.', id: 'Dia (perempuan) senang.' },
            { en: 'They are at school.', id: 'Mereka (berada) di sekolah.' },
          ],
        },
        {
          type: 'formula',
          label: 'Kalimat negatif',
          pattern: 'Subjek + am/is/are + not + ...',
          examples: [
            { en: 'I am not tired.', id: 'Saya tidak lelah.' },
            { en: 'He is not a doctor.', id: 'Dia (laki-laki) bukan dokter.' },
            { en: "We aren't busy.", id: 'Kami tidak sibuk.' },
          ],
        },
        {
          type: 'tip',
          variant: 'warning',
          text: 'Singkatan "is not" = **isn\'t**, "are not" = **aren\'t**. Tidak ada singkatan "amn\'t". Untuk "I am not" pakai **I\'m not**.',
        },
        {
          type: 'formula',
          label: 'Kalimat tanya',
          pattern: 'Am/Is/Are + subjek + ...?',
          examples: [
            { en: 'Are you a student?', id: 'Apakah kamu seorang murid?' },
            { en: 'Is she at home?', id: 'Apakah dia (perempuan) di rumah?' },
          ],
        },
        {
          type: 'example',
          en: 'Yes, I am.',
          id: 'Ya, (saya murid).',
          note: 'Jawaban singkat positif tidak boleh disingkat. Salah: "Yes, I\'m."',
        },
        {
          type: 'example',
          en: "No, she isn't.",
          id: 'Tidak, dia (perempuan) tidak di rumah.',
        },
      ],
    },
    {
      id: 'to-be-m2',
      title: 'was, were (Masa Lampau)',
      blocks: [
        {
          type: 'paragraph',
          text: 'Untuk keadaan di **masa lampau**, am dan is berubah menjadi **was**, sedangkan are berubah menjadi **were**.',
        },
        {
          type: 'table',
          caption: 'Perubahan to be',
          headers: ['Sekarang', 'Lampau', 'Subjek'],
          rows: [
            ['am', 'was', 'I'],
            ['is', 'was', 'he / she / it'],
            ['are', 'were', 'you / we / they'],
          ],
          audioColumns: [0, 1, 2],
        },
        {
          type: 'formula',
          label: 'Positif, negatif, dan tanya',
          pattern: 'Subjek + was/were (+ not) + ... / Was/Were + subjek + ...?',
          examples: [
            { en: 'I was tired yesterday.', id: 'Saya lelah kemarin.' },
            {
              en: "They weren't at home last night.",
              id: 'Mereka tidak di rumah tadi malam.',
            },
            { en: 'Were you sick?', id: 'Apakah kamu sakit?' },
          ],
        },
        {
          type: 'example',
          en: "Yes, I was. / No, I wasn't.",
          id: 'Ya, saya sakit. / Tidak, saya tidak sakit.',
          audioText: "Yes, I was. No, I wasn't.",
          note: 'Jawaban singkat lampau memakai was/were sesuai subjek.',
        },
        {
          type: 'example',
          en: "Yes, they were. / No, they weren't.",
          id: 'Ya, mereka di rumah. / Tidak, mereka tidak di rumah.',
          audioText: "Yes, they were. No, they weren't.",
        },
        {
          type: 'tip',
          variant: 'info',
          text: 'Singkatan "was not" = **wasn\'t**, "were not" = **weren\'t**. Keterangan waktu yang sering dipakai: **yesterday** (kemarin), **last night** (tadi malam), **last week** (minggu lalu), **two days ago** (dua hari lalu).',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'to-be-q1',
      type: 'multiple_choice',
      prompt: 'She ___ a doctor.',
      options: [
        { id: 'A', text: 'am' },
        { id: 'B', text: 'is' },
        { id: 'C', text: 'are' },
        { id: 'D', text: 'be' },
      ],
      correctOptionId: 'B',
      explanation: 'Subjek "she" memakai **is**.',
    },
    {
      id: 'to-be-q2',
      type: 'multiple_choice',
      prompt: 'We ___ in the classroom now.',
      options: [
        { id: 'A', text: 'are' },
        { id: 'B', text: 'is' },
        { id: 'C', text: 'am' },
        { id: 'D', text: 'was' },
      ],
      correctOptionId: 'A',
      explanation: 'Subjek "we" untuk masa sekarang ("now") memakai **are**.',
    },
    {
      id: 'to-be-q3',
      type: 'multiple_choice',
      prompt: 'I ___ tired yesterday.',
      options: [
        { id: 'A', text: 'am' },
        { id: 'B', text: 'were' },
        { id: 'C', text: 'was' },
        { id: 'D', text: 'is' },
      ],
      correctOptionId: 'C',
      explanation:
        '"yesterday" menunjukkan masa lampau, dan subjek "I" memakai **was**.',
    },
    {
      id: 'to-be-q4',
      type: 'multiple_choice',
      prompt: 'They ___ at the zoo last Sunday.',
      options: [
        { id: 'A', text: 'was' },
        { id: 'B', text: 'are' },
        { id: 'C', text: 'is' },
        { id: 'D', text: 'were' },
      ],
      correctOptionId: 'D',
      explanation:
        '"last Sunday" adalah masa lampau, dan subjek "they" memakai **were**.',
    },
    {
      id: 'to-be-q5',
      type: 'multiple_choice',
      prompt: '___ you a student?',
      options: [
        { id: 'A', text: 'Is' },
        { id: 'B', text: 'Are' },
        { id: 'C', text: 'Am' },
        { id: 'D', text: 'Do' },
      ],
      correctOptionId: 'B',
      explanation: 'Kalimat tanya dengan subjek "you" diawali **Are**.',
    },
    {
      id: 'to-be-q6',
      type: 'multiple_choice',
      prompt: 'Pilih kalimat negatif yang benar.',
      options: [
        { id: 'A', text: "I amn't hungry." },
        { id: 'B', text: 'I is not hungry.' },
        { id: 'C', text: 'I am not hungry.' },
        { id: 'D', text: 'I are not hungry.' },
      ],
      correctOptionId: 'C',
      explanation:
        'Bentuk negatif untuk "I" adalah **I am not** (singkatan: I\'m not). "Amn\'t" tidak dipakai.',
    },
    {
      id: 'to-be-q7',
      type: 'multiple_choice',
      prompt: 'My parents ___ teachers.',
      options: [
        { id: 'A', text: 'is' },
        { id: 'B', text: 'am' },
        { id: 'C', text: 'are' },
        { id: 'D', text: 'was' },
      ],
      correctOptionId: 'C',
      explanation: '"My parents" = they (jamak, masa sekarang), jadi memakai **are**.',
    },
    {
      id: 'to-be-q8',
      type: 'multiple_choice',
      prompt: 'Bentuk negatif yang benar dari kalimat "He is at home." adalah ...',
      options: [
        { id: 'A', text: 'He is not at home.' },
        { id: 'B', text: 'He not is at home.' },
        { id: 'C', text: "He doesn't is at home." },
        { id: 'D', text: 'He are not at home.' },
      ],
      correctOptionId: 'A',
      explanation: 'Tambahkan **not** setelah to be: **He is not at home.** (atau He isn\'t at home.)',
    },
    {
      id: 'to-be-q9',
      type: 'multiple_choice',
      prompt: 'Bentuk kalimat tanya yang benar dari "They were late." adalah ...',
      options: [
        { id: 'A', text: 'Did they were late?' },
        { id: 'B', text: 'Were they late?' },
        { id: 'C', text: 'Was they late?' },
        { id: 'D', text: 'Are they were late?' },
      ],
      correctOptionId: 'B',
      explanation: 'Pindahkan to be ke depan subjek: **Were they late?**',
    },
    {
      id: 'to-be-q10',
      type: 'multiple_choice',
      prompt: 'Terjemahan yang benar untuk "Saya senang." adalah ...',
      options: [
        { id: 'A', text: 'I happy.' },
        { id: 'B', text: 'I is happy.' },
        { id: 'C', text: 'I are happy.' },
        { id: 'D', text: 'I am happy.' },
      ],
      correctOptionId: 'D',
      explanation: 'Saya = I, dan pasangan to be untuk I adalah **am**: **I am happy.**',
    },
  ],
  sources: [
    'Basic English for Young Learners (Mujahidah dkk., IAIN Parepare, 2020), Bab V Verbs dan Bab XI Sentences (bagian non-verbal sentence) — acuan topik, ditulis ulang dan dikoreksi.',
    'Cambridge Dictionary, English Grammar Today: Be.',
    "British Council LearnEnglish: Verb 'be'.",
  ],
};
