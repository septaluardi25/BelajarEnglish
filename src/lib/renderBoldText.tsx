import { Fragment, type ReactNode } from 'react';

const INLINE_FORMAT_PATTERN = /(\*\*[^*]+\*\*|\*[^*\n]+\*)/g;

export function renderBoldText(text: string): ReactNode[] {
  const segments = text.split(INLINE_FORMAT_PATTERN);

  return segments.map((segment, index) => {
    if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
      return (
        <strong key={index} className="font-semibold">
          {segment.slice(2, -2)}
        </strong>
      );
    }

    if (segment.startsWith('*') && segment.endsWith('*') && segment.length > 2) {
      return (
        <em key={index} className="italic">
          {segment.slice(1, -1)}
        </em>
      );
    }

    return <Fragment key={index}>{segment}</Fragment>;
  });
}
