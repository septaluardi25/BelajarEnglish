import type { TableBlock as TableBlockData } from '../../../shared/schemas.js';
import { renderBoldText } from '../../lib/renderBoldText.js';
import { AudioButton } from '../common/AudioButton.js';

interface TableBlockProps {
  block: TableBlockData;
  speechIdPrefix: string;
}

export function TableBlock({ block, speechIdPrefix }: TableBlockProps) {
  const audioColumnSet = new Set(block.audioColumns);

  return (
    <div className="flex flex-col gap-2">
      {block.caption ? (
        <p className="text-sm font-semibold text-ink-600">{block.caption}</p>
      ) : null}

      <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-[0_2px_6px_rgba(219,39,119,0.05)]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-pink-100 text-pink-800">
              {block.headers.map((header, colIdx) => (
                <th
                  key={colIdx}
                  scope="col"
                  className="px-4 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {block.rows.map((row, rowIdx) => (
              <tr
                key={rowIdx}
                className="transition-colors duration-150 hover:bg-canvas"
              >
                {row.map((cell, colIdx) => {
                  const trimmed = cell.trim();
                  const isAudioColumn = audioColumnSet.has(colIdx);
                  const canSpeak =
                    isAudioColumn && trimmed.length > 0 && trimmed !== '-';

                  return (
                    <td
                      key={colIdx}
                      className="px-4 py-3 align-middle text-sm text-ink-600 sm:text-base"
                    >
                      {canSpeak ? (
                        <div className="flex items-center gap-2.5">
                          <AudioButton
                            text={trimmed}
                            speechId={`${speechIdPrefix}-r${rowIdx}-c${colIdx}`}
                            size="compact"
                          />
                          <span className="font-semibold text-ink-900">
                            {cell}
                          </span>
                        </div>
                      ) : (
                        <span
                          className={
                            isAudioColumn ? 'text-ink-500' : 'text-ink-600'
                          }
                        >
                          {renderBoldText(cell)}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
