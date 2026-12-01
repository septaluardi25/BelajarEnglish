import type { ContentBlock } from '../../../shared/schemas.js';
import { renderBoldText } from '../../lib/renderBoldText.js';
import { ExampleBlock } from './ExampleBlock.js';
import { FormulaBlock } from './FormulaBlock.js';
import { TableBlock } from './TableBlock.js';
import { TipBlock } from './TipBlock.js';
import { VocabBlock } from './VocabBlock.js';

interface BlockRendererProps {
  block: ContentBlock;
  speechIdPrefix: string;
}

export function BlockRenderer({ block, speechIdPrefix }: BlockRendererProps) {
  switch (block.type) {
    case 'heading':
      return (
        <h3 className="pt-2 text-xl font-bold text-ink-900 sm:text-[22px]">
          {block.text}
        </h3>
      );

    case 'paragraph':
      return (
        <p className="text-base leading-[1.7] text-ink-600 text-pretty">
          {renderBoldText(block.text)}
        </p>
      );

    case 'example':
      return <ExampleBlock block={block} speechId={speechIdPrefix} />;

    case 'formula':
      return <FormulaBlock block={block} speechIdPrefix={speechIdPrefix} />;

    case 'table':
      return <TableBlock block={block} speechIdPrefix={speechIdPrefix} />;

    case 'vocab':
      return <VocabBlock block={block} speechIdPrefix={speechIdPrefix} />;

    case 'tip':
      return <TipBlock block={block} />;

    default: {
      const exhaustiveCheck: never = block;
      return exhaustiveCheck;
    }
  }
}
