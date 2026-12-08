import assert from 'node:assert/strict';
import {
  ChapterSummarySchema,
  CheckQuizRequestSchema,
  CheckQuizResponseSchema,
  PublicChapterDetailSchema,
  ServerChapterSchema,
  VerbEntrySchema,
  VerbsListResponseSchema,
} from '../shared/schemas.js';
import {
  ALL_CHAPTERS,
  getAllChapterSummaries,
  getChapterNavigation,
  getServerChapterBySlug,
} from '../server/data/chapters/index.js';
import { ALL_VERBS } from '../server/data/verbs.js';
import {
  gradeChapterQuiz,
  normalizeEssayAnswer,
  toPublicChapter,
} from '../server/utils/grading.js';

function validateAllChapters(): void {
  // Invariant 2: Tepat 30 bab dengan order 1..30 berurutan
  assert.equal(ALL_CHAPTERS.length, 30, 'Harus ada tepat 30 bab.');

  const seenSlugs = new Set<string>();
  const seenLessonIds = new Set<string>();
  const seenQuestionIds = new Set<string>();
  const forbiddenPublicKeys = [
    '"correctOptionId"',
    '"acceptedAnswers"',
    '"sampleAnswer"',
    '"explanation"',
  ];

  const assertBalancedFormatting = (text: string, ctx: string) => {
    const boldCount = (text.match(/\*\*/g) ?? []).length;
    assert.equal(
      boldCount % 2,
      0,
      `Format **bold** tidak berpasangan pada ${ctx}: "${text.slice(0, 60)}"`
    );
    const withoutBold = text.replace(/\*\*[^*]*\*\*/g, '');
    const singleCount = (withoutBold.match(/\*/g) ?? []).length;
    assert.equal(
      singleCount % 2,
      0,
      `Format *italic* tidak berpasangan pada ${ctx}: "${text.slice(0, 60)}"`
    );
  };

  ALL_CHAPTERS.forEach((chapter, idx) => {
    const expectedOrder = idx + 1;

    // Invariant 1: Lulus ServerChapterSchema.parse
    const parsed = ServerChapterSchema.parse(chapter);

    // Invariant 2 (lanjutan): Urutan order 1..30 tanpa celah/duplikat
    assert.equal(
      parsed.order,
      expectedOrder,
      `Order bab ${parsed.slug} harus ${expectedOrder}, ditemukan ${parsed.order}.`
    );

    // Invariant 3: id === slug dan semua slug unik
    assert.equal(
      parsed.id,
      parsed.slug,
      `Bab ${parsed.slug}: id (${parsed.id}) harus sama dengan slug.`
    );
    assert.ok(
      !seenSlugs.has(parsed.slug),
      `Duplikat slug ditemukan: ${parsed.slug}.`
    );
    seenSlugs.add(parsed.slug);

    // Invariant 4: Minimal 2 lesson, lesson.id unik global & pola <slug>-m<nomor>
    assert.ok(
      parsed.lessons.length >= 2,
      `Bab ${parsed.slug} harus memiliki minimal 2 sub-materi.`
    );
    parsed.lessons.forEach((lesson, lessonIdx) => {
      const expectedLessonId = `${parsed.slug}-m${lessonIdx + 1}`;
      assert.equal(
        lesson.id,
        expectedLessonId,
        `Bab ${parsed.slug}: lesson.id harus ${expectedLessonId}, ditemukan ${lesson.id}.`
      );
      assert.ok(
        !seenLessonIds.has(lesson.id),
        `Duplikat lesson.id global: ${lesson.id}.`
      );
      seenLessonIds.add(lesson.id);

      // Invariant 8: Validasi TableBlock (jumlah kolom, rentang audioColumns) & balanced **bold** / *italic*
      lesson.blocks.forEach((block, blockIdx) => {
        if (block.type === 'paragraph' || block.type === 'tip') {
          assertBalancedFormatting(block.text, `${lesson.id}#b${blockIdx}`);
        } else if (block.type === 'example' && block.note) {
          assertBalancedFormatting(block.note, `${lesson.id}#b${blockIdx}.note`);
        }
        if (block.type === 'table') {
          const headerCount = block.headers.length;
          block.rows.forEach((row, rowIdx) => {
            assert.equal(
              row.length,
              headerCount,
              `Tabel ${lesson.id} blok #${blockIdx} baris #${rowIdx}: jumlah kolom (${row.length}) != headers (${headerCount}).`
            );
            row.forEach((cell, colIdx) => {
              if (!block.audioColumns.includes(colIdx)) {
                assertBalancedFormatting(
                  cell,
                  `Tabel ${lesson.id}#b${blockIdx}.r${rowIdx}c${colIdx}`
                );
              }
            });
          });
          block.audioColumns.forEach((colIdx) => {
            assert.ok(
              colIdx >= 0 && colIdx < headerCount,
              `Tabel ${lesson.id} blok #${blockIdx}: audioColumn ${colIdx} di luar rentang 0..${headerCount - 1}.`
            );
          });
        }
      });
    });

    // Invariant 5 & 6: Tepat 10 soal pilihan ganda (Q1-Q10) & question.id unik global
    assert.equal(
      parsed.exercises.length,
      10,
      `Bab ${parsed.slug} harus memiliki tepat 10 soal.`
    );
    parsed.exercises.forEach((question, qIdx) => {
      const qNum = qIdx + 1;
      const expectedQId = `${parsed.slug}-q${qNum}`;
      assert.equal(
        question.id,
        expectedQId,
        `Bab ${parsed.slug}: question.id harus ${expectedQId}, ditemukan ${question.id}.`
      );
      assert.ok(
        !seenQuestionIds.has(question.id),
        `Duplikat question.id global: ${question.id}.`
      );
      seenQuestionIds.add(question.id);
      assertBalancedFormatting(question.prompt, `${question.id}.prompt`);
      assertBalancedFormatting(question.explanation, `${question.id}.explanation`);

      assert.equal(
        question.type,
        'multiple_choice',
        `Soal ${question.id} harus bertipe multiple_choice.`
      );
      // Invariant 7: Tepat 4 opsi unik A, B, C, D, teks opsi unik & correctOptionId valid
      const optionIds = question.options.map((o) => o.id);
      assert.deepEqual(
        optionIds,
        ['A', 'B', 'C', 'D'],
        `Soal ${question.id} harus memiliki opsi berurutan A, B, C, D.`
      );
      const uniqueOptionTexts = new Set(question.options.map((o) => o.text.trim()));
      assert.equal(
        uniqueOptionTexts.size,
        4,
        `Soal ${question.id} memiliki opsi jawaban duplikat.`
      );
      assert.ok(
        optionIds.includes(question.correctOptionId),
        `Soal ${question.id}: correctOptionId ${question.correctOptionId} tidak valid.`
      );
    });

    // Invariant 9: Output toPublicChapter lulus PublicChapterDetailSchema & bebas field sensitif
    const publicChapter = toPublicChapter(parsed);
    PublicChapterDetailSchema.parse(publicChapter);

    const serializedExercises = JSON.stringify(publicChapter.exercises);
    for (const key of forbiddenPublicKeys) {
      assert.ok(
        !serializedExercises.includes(key),
        `KEBOCORAN DATA pada ${parsed.slug}: ditemukan ${key} pada exercises publik!`
      );
    }
  });

  // Validasi repository summaries & navigasi
  const summaries = getAllChapterSummaries();
  assert.equal(summaries.length, 30);
  summaries.forEach((summary) => ChapterSummarySchema.parse(summary));

  assert.equal(getChapterNavigation('alphabet-greetings').previous, null);
  assert.equal(getChapterNavigation('alphabet-greetings').next?.slug, 'numbers');
  assert.equal(getChapterNavigation('numbers').next?.slug, 'time-dates');
  assert.equal(getChapterNavigation('time-dates').next?.slug, 'pronouns');
  assert.equal(getChapterNavigation('singular-plural').next?.slug, 'possessive-imperatives');
  assert.equal(getChapterNavigation('possessive-imperatives').next?.slug, 'demonstratives');
  assert.equal(getChapterNavigation('simple-past').next?.slug, 'past-continuous');
  assert.equal(getChapterNavigation('past-continuous').next?.slug, 'wh-questions');
  assert.equal(getChapterNavigation('simple-future').next?.slug, 'present-perfect');
  assert.equal(getChapterNavigation('present-perfect').next?.slug, 'basic-modals');
  assert.equal(getChapterNavigation('basic-modals').next?.slug, 'used-to-modals');
  assert.equal(getChapterNavigation('adjectives-comparatives').next?.slug, 'quantifiers-intensifiers');
  assert.equal(getChapterNavigation('quantifiers-intensifiers').next?.slug, 'preferences-rather');
  assert.equal(getChapterNavigation('preferences-rather').next?.slug, 'conjunctions');
  assert.equal(getChapterNavigation('conjunctions').next?.slug, 'contrast-conjunctions');
  assert.equal(getChapterNavigation('contrast-conjunctions').next?.slug, 'gerund-infinitive');
  assert.equal(getChapterNavigation('conditionals-basic').next?.slug, 'relative-clauses');
  assert.equal(getChapterNavigation('relative-clauses').next?.slug, 'passive-voice');
  assert.equal(getChapterNavigation('passive-voice').next?.slug, 'daily-expressions');
  assert.equal(getChapterNavigation('daily-expressions').previous?.slug, 'passive-voice');
  assert.equal(getChapterNavigation('daily-expressions').next, null);
}

function runGradingUnitTests(): void {
  // Invariant 10: Minimal 10 unit test normalizeEssayAnswer & gradeChapterQuiz

  // Test 1: Curly apostrophe, whitespace, dan tanda seru
  assert.equal(
    normalizeEssayAnswer('  They’re teachers! '),
    "they're teachers"
  );

  // Test 2: Titik akhir & kapitalisasi
  assert.equal(normalizeEssayAnswer("I'm happy."), "i'm happy");

  // Test 3: Spasi ganda di tengah
  assert.equal(normalizeEssayAnswer('  He   does not  go  '), 'he does not go');

  // Test 4: Tanda tanya
  assert.equal(normalizeEssayAnswer('Were they late?'), 'were they late');

  // Test 5: Apostrof miring pada kontraksi negatif
  assert.equal(normalizeEssayAnswer('won’t'), "won't");

  // Test 6: Apostrof dipertahankan (it's != its)
  assert.notEqual(normalizeEssayAnswer("it's"), normalizeEssayAnswer('its'));

  // Test 7: Tanda hubung dipertahankan
  assert.equal(normalizeEssayAnswer('Twenty-One!'), 'twenty-one');

  const pronounsChapter = getServerChapterBySlug('pronouns');
  assert.ok(pronounsChapter, 'Bab pronouns harus ditemukan.');

  // Test 8: Skor 10/10 lulus (termasuk PG huruf kecil & key asing diabaikan)
  const perfectResult = gradeChapterQuiz(pronounsChapter, {
    'pronouns-q1': ' c ',
    'pronouns-q2': 'A',
    'pronouns-q3': 'b',
    'pronouns-q4': 'D',
    'pronouns-q5': 'a',
    'pronouns-q6': 'C',
    'pronouns-q7': 'b',
    'pronouns-q8': 'c',
    'pronouns-q9': 'D',
    'pronouns-q10': 'a',
    'unknown-foreign-key': 'ignored',
  });
  CheckQuizResponseSchema.parse(perfectResult);
  assert.equal(perfectResult.score, 10);
  assert.equal(perfectResult.totalQuestions, 10);
  assert.equal(perfectResult.percentage, 100);
  assert.equal(perfectResult.passed, true);
  assert.equal(perfectResult.results[0]?.correctOptionId, 'C');
  assert.equal(perfectResult.results[0]?.correctAnswer, 'He');
  assert.equal(perfectResult.results[6]?.correctOptionId, 'B');
  assert.equal(perfectResult.results[6]?.correctAnswer, 'We');

  // Test 9: Batas bawah kelulusan (7/10 = 70% -> passed: true)
  const boundaryPassResult = gradeChapterQuiz(pronounsChapter, {
    'pronouns-q1': 'C',
    'pronouns-q2': 'A',
    'pronouns-q3': 'B',
    'pronouns-q4': 'D',
    'pronouns-q5': 'A',
    'pronouns-q6': 'C',
    'pronouns-q7': 'B',
    'pronouns-q8': 'A',
    'pronouns-q9': 'A',
    'pronouns-q10': 'B',
  });
  assert.equal(boundaryPassResult.score, 7);
  assert.equal(boundaryPassResult.percentage, 70);
  assert.equal(boundaryPassResult.passed, true);

  // Test 10: Tidak lulus (6/10 = 60% -> passed: false)
  const failResult = gradeChapterQuiz(pronounsChapter, {
    'pronouns-q1': 'C',
    'pronouns-q2': 'A',
    'pronouns-q3': 'B',
    'pronouns-q4': 'D',
    'pronouns-q5': 'A',
    'pronouns-q6': 'C',
    'pronouns-q7': 'A',
    'pronouns-q8': 'A',
    'pronouns-q9': 'A',
    'pronouns-q10': 'B',
  });
  assert.equal(failResult.score, 6);
  assert.equal(failResult.percentage, 60);
  assert.equal(failResult.passed, false);

  // Test 11: Jawaban kosong semua ({}) -> skor 0, tidak crash
  const emptyResult = gradeChapterQuiz(pronounsChapter, {});
  assert.equal(emptyResult.score, 0);
  assert.equal(emptyResult.percentage, 0);
  assert.equal(emptyResult.passed, false);
  assert.equal(emptyResult.results.length, 10);
  assert.ok(emptyResult.results.every((r) => !r.isCorrect && r.userAnswer === ''));

  // Test 12: Keamanan — CheckQuizRequestSchema menolak key invalid & tidak meloloskan __proto__
  const protoParsed = CheckQuizRequestSchema.safeParse(
    JSON.parse('{"answers":{"__proto__":"A"}}')
  );
  if (protoParsed.success) {
    assert.equal(Object.hasOwn(protoParsed.data.answers, '__proto__'), false);
  }
  assert.equal(
    CheckQuizRequestSchema.safeParse({ answers: { constructor: 'A' } }).success,
    false
  );
  assert.equal(
    CheckQuizRequestSchema.safeParse({ answers: { 'pronouns-q1': 'C' } }).success,
    true
  );
}

function validateVerbsDictionary(): void {
  VerbsListResponseSchema.parse({ verbs: ALL_VERBS });
  assert.ok(
    ALL_VERBS.length >= 50,
    `Kamus Verb harus memiliki minimal 50 kata kerja, ditemukan ${ALL_VERBS.length}.`
  );

  const seenVerbIds = new Set<string>();
  for (const entry of ALL_VERBS) {
    const parsed = VerbEntrySchema.parse(entry);
    assert.ok(
      !seenVerbIds.has(parsed.id),
      `Duplikat id kamus verb ditemukan: ${parsed.id}.`
    );
    seenVerbIds.add(parsed.id);

    if (parsed.type === 'regular') {
      assert.equal(
        parsed.pattern,
        'REGULAR',
        `Verb regular "${parsed.id}" harus memiliki pattern REGULAR.`
      );
    } else {
      assert.ok(
        parsed.pattern !== 'REGULAR',
        `Verb irregular "${parsed.id}" tidak boleh memiliki pattern REGULAR.`
      );
    }
  }
}

try {
  validateAllChapters();
  validateVerbsDictionary();
  runGradingUnitTests();
  console.log(
    `[OK] Seluruh 11 invariant data (${ALL_CHAPTERS.length} bab, ${ALL_CHAPTERS.reduce((sum, ch) => sum + ch.lessons.length, 0)} materi, ${ALL_CHAPTERS.length * 10} soal), kamus verb (${ALL_VERBS.length} kata kerja), dan 11 unit test grading LULUS 100%.`
  );
} catch (error) {
  console.error('[GAGAL] Validasi konten/grading gagal:', error);
  process.exit(1);
}
