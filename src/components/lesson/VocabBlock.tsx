import type { VocabBlock as VocabBlockData } from '../../../shared/schemas.js';
import { AudioButton } from '../common/AudioButton.js';

interface VocabBlockProps {
  block: VocabBlockData;
  speechIdPrefix: string;
}

export function VocabBlock({ block, speechIdPrefix }: VocabBlockProps) {
  const isDenseList = block.items.length >= 20;
  const gridClass = isDenseList
    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className={`grid gap-3 ${gridClass}`}>
      {block.items.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between gap-2.5 rounded-xl border border-border bg-surface p-3.5 shadow-[0_1px_3px_rgba(219,39,119,0.04)] transition-colors duration-150 hover:border-pink-400"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-ink-900">
              {item.en}
            </p>
            <p className="mt-0.5 text-xs leading-snug text-ink-600 sm:text-sm">
              {item.id}
            </p>
          </div>
          <AudioButton
            text={item.audioText ?? item.en}
            label={item.en}
            speechId={`${speechIdPrefix}-v-${index}`}
            size="compact"
          />
        </div>
      ))}
    </div>
  );
}
