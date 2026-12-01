import type {
  CheckQuizResponse,
  GradedQuestionResult,
  PublicChapterDetail,
  PublicQuestion,
  ServerChapter,
  ServerQuestion,
} from '../../shared/schemas.js';

export function normalizeEssayAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[‘’`´]/g, "'")
    .replace(/[.,!?;:"()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function toPublicQuestion(question: ServerQuestion): PublicQuestion {
  if (question.type === 'multiple_choice') {
    return {
      id: question.id,
      type: 'multiple_choice',
      prompt: question.prompt,
      options: question.options.map((opt) => ({
        id: opt.id,
        text: opt.text,
      })),
    };
  }

  return {
    id: question.id,
    type: 'essay',
    prompt: question.prompt,
  };
}

export function toPublicChapter(chapter: ServerChapter): PublicChapterDetail {
  return {
    id: chapter.id,
    slug: chapter.slug,
    order: chapter.order,
    title: chapter.title,
    titleEn: chapter.titleEn,
    description: chapter.description,
    estimatedMinutes: chapter.estimatedMinutes,
    lessonCount: chapter.lessons.length,
    lessonIds: chapter.lessons.map((lesson) => lesson.id),
    questionCount: chapter.exercises.length,
    lessons: chapter.lessons,
    exercises: chapter.exercises.map(toPublicQuestion),
    sources: chapter.sources,
  };
}

export function gradeChapterQuiz(
  chapter: ServerChapter,
  answers: Record<string, string>
): CheckQuizResponse {
  const results: GradedQuestionResult[] = chapter.exercises.map((question) => {
    const rawAnswer = Object.hasOwn(answers, question.id)
      ? answers[question.id]
      : '';

    if (question.type === 'multiple_choice') {
      const normalizedChoice = rawAnswer.trim().toUpperCase();
      const isCorrect = normalizedChoice === question.correctOptionId;
      const correctOption = question.options.find(
        (opt) => opt.id === question.correctOptionId
      );

      return {
        questionId: question.id,
        type: 'multiple_choice',
        isCorrect,
        userAnswer: rawAnswer,
        correctOptionId: question.correctOptionId,
        correctAnswer: correctOption ? correctOption.text : question.correctOptionId,
        explanation: question.explanation,
      };
    }

    const normalizedUser = normalizeEssayAnswer(rawAnswer);
    const isCorrect =
      normalizedUser !== '' &&
      question.acceptedAnswers.some(
        (accepted) => normalizeEssayAnswer(accepted) === normalizedUser
      );

    return {
      questionId: question.id,
      type: 'essay',
      isCorrect,
      userAnswer: rawAnswer,
      correctAnswer: question.sampleAnswer,
      explanation: question.explanation,
    };
  });

  const score = results.filter((item) => item.isCorrect).length;
  const totalQuestions = chapter.exercises.length;
  const percentage = Math.round((score / totalQuestions) * 100);
  const passed = percentage >= 70;

  return {
    chapterSlug: chapter.slug,
    score,
    totalQuestions,
    percentage,
    passed,
    results,
  };
}
