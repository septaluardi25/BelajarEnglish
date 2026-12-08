import type { FormulaBlock as FormulaBlockData } from '../../../shared/schemas.js';
import { AudioButton } from '../common/AudioButton.js';

interface FormulaBlockProps {
  block: FormulaBlockData;
  speechIdPrefix: string;
}

export function FormulaBlock({ block, speechIdPrefix }: FormulaBlockProps) {
  return (
    <section className="flex flex-col gap-3.5 rounded-2xl border border-blue-200 bg-blue-50 p-4 shadow-xs sm:p-5">
      <div>
        <span className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
          {block.label}
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-blue-200 bg-surface px-4 py-3">
        <code className="font-mono text-sm font-medium text-blue-800 sm:text-[15px]">
          {block.pattern}
        </code>
      </div>

      <div className="flex flex-col gap-2.5">
        {block.examples.map((example, index) => (
          <div
            key={index}
            className="flex items-start gap-3 rounded-xl border border-border bg-surface p-3.5"
          >
            <AudioButton
              text={example.audioText ?? example.en}
              label={example.en}
              speechId={`${speechIdPrefix}-ex-${index}`}
            />
            <div className="min-w-0 flex-1">
              <p className="text-base leading-snug font-semibold text-ink-900 sm:text-[17px]">
                {example.en}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-ink-600 sm:text-base">
                {example.id}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
