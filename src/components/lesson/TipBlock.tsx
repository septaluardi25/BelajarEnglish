import type { TipBlock as TipBlockData } from '../../../shared/schemas.js';
import { renderBoldText } from '../../lib/renderBoldText.js';
import { Icon } from '../common/Icon.js';

interface TipBlockProps {
  block: TipBlockData;
}

export function TipBlock({ block }: TipBlockProps) {
  const isWarning = block.variant === 'warning';

  return (
    <aside
      role="note"
      className={`flex items-start gap-3 rounded-2xl border p-4 sm:p-5 ${
        isWarning
          ? 'border-warning-border bg-warning-soft text-warning'
          : 'border-pink-200 bg-pink-50 text-ink-900'
      }`}
    >
      <Icon
        name={isWarning ? 'warning' : 'info'}
        className={`mt-0.5 shrink-0 text-[22px] ${
          isWarning ? 'text-warning' : 'text-pink-600'
        }`}
      />
      <div className="min-w-0 flex-1">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider">
          {isWarning ? 'Perhatian' : 'Catatan'}
        </p>
        <p className="text-sm leading-relaxed sm:text-base">
          {renderBoldText(block.text)}
        </p>
      </div>
    </aside>
  );
}
