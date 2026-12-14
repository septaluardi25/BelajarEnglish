import type {
  GradedQuestionResult,
  PublicMultipleChoiceQuestion,
} from '../../../shared/schemas.js';
import { renderBoldText } from '../../lib/renderBoldText.js';
import { Icon } from '../common/Icon.js';

interface MultipleChoiceItemProps {
  question: PublicMultipleChoiceQuestion;
  number: number;
  selectedValue: string;
  onSelect: (value: string) => void;
  disabled: boolean;
  errorMessage?: string;
  gradedResult?: GradedQuestionResult;
}

export function MultipleChoiceItem({
  question,
  number,
  selectedValue,
  onSelect,
  disabled,
  errorMessage,
  gradedResult,
}: MultipleChoiceItemProps) {
  return (
    <article
      id={`question-${question.id}`}
      className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-[0_2px_6px_rgba(219,39,119,0.05)] sm:p-6"
    >
      <p className="text-base leading-relaxed font-semibold text-ink-900 sm:text-[17px]">
        <span className="mr-1.5 text-pink-600 tabular-nums">{number}.</span>
        {renderBoldText(question.prompt)}
      </p>

      <div
        role="radiogroup"
        aria-label={`Pilihan untuk soal nomor ${number}`}
        className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
      >
        {question.options.map((option) => {
          const isSelected = selectedValue === option.id;
          const isGraded = Boolean(gradedResult);
          const isCorrectOption =
            isGraded && gradedResult?.correctOptionId === option.id;
          const isWrongSelection =
            isGraded && !gradedResult?.isCorrect && isSelected;

          let cardClass =
            'border border-border bg-surface hover:border-pink-400';
          let badgeClass = 'bg-pink-100 text-ink-900';

          if (isGraded) {
            if (isCorrectOption) {
              cardClass = 'border-2 border-success bg-success-soft';
              badgeClass = 'bg-success text-white';
            } else if (isWrongSelection) {
              cardClass = 'border-2 border-error bg-error-soft';
              badgeClass = 'bg-error text-white';
            } else {
              cardClass = 'border border-border bg-surface opacity-70';
              badgeClass = 'bg-pink-50 text-ink-500';
            }
          } else if (isSelected) {
            cardClass = 'border-2 border-pink-600 bg-pink-50';
            badgeClass = 'bg-pink-600 text-white';
          }

          return (
            <label
              key={option.id}
              className={`flex min-h-[48px] items-center gap-3 rounded-xl px-3.5 py-3 transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-pink-600 ${
                disabled ? 'cursor-default' : 'cursor-pointer'
              } ${cardClass}`}
            >
              <input
                type="radio"
                name={question.id}
                value={option.id}
                checked={isSelected}
                disabled={disabled}
                onChange={() => onSelect(option.id)}
                className="sr-only"
              />
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${badgeClass}`}
              >
                {option.id}
              </span>
              <span
                className={`min-w-0 flex-1 text-base text-ink-900 ${
                  isSelected || isCorrectOption ? 'font-semibold' : ''
                }`}
              >
                {option.text}
              </span>
              {isCorrectOption ? (
                <Icon
                  name="check_circle"
                  className="shrink-0 text-[20px] text-success"
                />
              ) : isWrongSelection ? (
                <Icon
                  name="cancel"
                  className="shrink-0 text-[20px] text-error"
                />
              ) : null}
            </label>
          );
        })}
      </div>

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
                : `Salah — Jawaban benar: ${gradedResult.correctOptionId ?? ''} (${gradedResult.correctAnswer})`}
            </p>
            <p className="mt-1 leading-relaxed">
              {renderBoldText(gradedResult.explanation)}
            </p>
          </div>
        </div>
      ) : null}
    </article>
  );
}
