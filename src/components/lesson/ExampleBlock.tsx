import type { ExampleBlock as ExampleBlockData } from '../../../shared/schemas.js';
import { renderBoldText } from '../../lib/renderBoldText.js';
import { AudioButton } from '../common/AudioButton.js';

interface ExampleBlockProps {
  block: ExampleBlockData;
  speechId: string;
}

export function ExampleBlock({ block, speechId }: ExampleBlockProps) {
  return (
    <div className="flex items-start gap-3.5 rounded-2xl border border-border border-l-4 border-l-pink-600 bg-surface p-4 shadow-[0_2px_6px_rgba(219,39,119,0.05)] sm:p-5">
      <AudioButton
        text={block.audioText ?? block.en}
        label={block.en}
        speechId={speechId}
      />
      <div className="min-w-0 flex-1">
        <p className="text-[17px] leading-snug font-semibold text-ink-900">
          {block.en}
        </p>
        <p className="mt-1 text-base leading-relaxed text-ink-600">{block.id}</p>
        {block.note ? (
          <p className="mt-2 text-sm italic text-ink-500">
            Catatan: {renderBoldText(block.note)}
          </p>
        ) : null}
      </div>
    </div>
  );
}
