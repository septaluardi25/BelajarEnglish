import { Fragment, type ReactNode } from 'react';

const BOLD_SEGMENT_PATTERN = /(\*\*[^*]+\*\*)/g;

export function renderBoldText(text: string): ReactNode[] {
  const segments = text.split(BOLD_SEGMENT_PATTERN);

  return segments.map((segment, index) => {
    if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
      return (
        <strong key={index} className="font-semibold">
          {segment.slice(2, -2)}
        </strong>
      );
    }

    return <Fragment key={index}>{segment}</Fragment>;
  });
}
