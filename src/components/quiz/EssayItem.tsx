import type { UseFormRegisterReturn } from 'react-hook-form';
import type {
  GradedQuestionResult,
  PublicEssayQuestion,
} from '../../../shared/schemas.js';
import { renderBoldText } from '../../lib/renderBoldText.js';
import { Icon } from '../common/Icon.js';

interface EssayItemProps {
  question: PublicEssayQuestion;
  number: number;
  registration: UseFormRegisterReturn;
  disabled: boolean;
  errorMessage?: string;
  gradedResult?: GradedQuestionResult;
}

export function EssayItem({
  question,
  number,
  registration,
  disabled,
  errorMessage,
  gradedResult,
}: EssayItemProps) {
  const inputId = `input-${question.id}`;

  let borderClass =
    'border-border focus:border-pink-600 focus:ring-2 focus:ring-pink-200';
  if (gradedResult) {
    borderClass = gradedResult.isCorrect
      ? 'border-success bg-success-soft/40'
      : 'border-error bg-error-soft/40';
  } else if (errorMessage) {
    borderClass = 'border-error focus:border-error focus:ring-2 focus:ring-error-border';
  }

  return (
    <article
      id={`question-${question.id}`}
      className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 shadow-[0_2px_6px_rgba(219,39,119,0.05)] sm:p-6"
    >
      <label
        htmlFor={inputId}
        className="text-base leading-relaxed font-semibold text-ink-900 sm:text-[17px]"
      >
        <span className="mr-1.5 text-pink-600 tabular-nums">{number}.</span>
        {renderBoldText(question.prompt)}
      </label>

      <input
        id={inputId}
        type="text"
        autoComplete="off"
        spellCheck={false}
        disabled={disabled}
        placeholder="Ketik jawaban dalam bahasa Inggris..."
        {...registration}
        className={`h-12 w-full rounded-xl border bg-surface px-4 text-base text-ink-900 placeholder:text-ink-500/70 transition-colors focus:outline-none disabled:cursor-not-allowed disabled:opacity-80 ${borderClass}`}
      />

      {!gradedResult && errorMessage ? (
        <p
          role="alert"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-error"
        >
          <Icon name="error" className="text-[18px]" />
          <span>{errorMessage}</span>
        </p>
      ) : null}

      {gradedResult ? (
        <div
          className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm sm:text-base ${
            gradedResult.isCorrect
              ? 'border-success-border bg-success-soft text-success'
              : 'border-error-border bg-error-soft text-error'
          }`}
        >
          <Icon
            name={gradedResult.isCorrect ? 'check_circle' : 'cancel'}
            className="mt-0.5 shrink-0 text-[20px]"
          />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">
              {gradedResult.isCorrect
                ? 'Benar'
                : `Salah — Contoh jawaban: ${gradedResult.correctAnswer}`}
            </p>
            {gradedResult.isCorrect ? (
              <p className="mt-0.5 text-xs font-medium opacity-90 sm:text-sm">
                Contoh jawaban lengkap: {gradedResult.correctAnswer}
              </p>
            ) : null}
            <p className="mt-1 leading-relaxed">
              {renderBoldText(gradedResult.explanation)}
            </p>
          </div>
        </div>
      ) : null}
    </article>
  );
}
