import { useSpeech } from '../../hooks/useSpeech.js';
import { Icon } from './Icon.js';

interface AudioButtonProps {
  text: string;
  speechId: string;
  size?: 'default' | 'compact';
  label?: string;
  className?: string;
}

export function AudioButton({
  text,
  speechId,
  size = 'default',
  label,
  className = '',
}: AudioButtonProps) {
  const { isSupported, speakingId, speak } = useSpeech();
  const isPlaying = speakingId === speechId;

  const sizeClasses =
    size === 'compact'
      ? 'min-h-[36px] min-w-[36px] h-9 w-9 text-[18px]'
      : 'min-h-[44px] min-w-[44px] h-11 w-11 text-[20px]';

  let stateClasses =
    'bg-pink-50 text-pink-600 border border-pink-200 hover:bg-pink-100 hover:border-pink-600';

  if (!isSupported) {
    stateClasses =
      'bg-pink-100 text-pink-800/50 border border-pink-200 cursor-not-allowed';
  } else if (isPlaying) {
    stateClasses =
      'bg-pink-600 text-white border border-pink-600 ring-4 ring-pink-100 hover:bg-pink-700';
  }

  const ariaLabel = !isSupported
    ? 'Fitur suara tidak didukung di browser ini'
    : isPlaying
      ? `Hentikan pelafalan: ${label ?? text}`
      : `Dengarkan pelafalan: ${label ?? text}`;

  return (
    <button
      type="button"
      onClick={() => speak(text, speechId)}
      aria-label={ariaLabel}
      aria-pressed={isPlaying}
      title={
        !isSupported
          ? 'Browser kamu belum mendukung fitur suara'
          : isPlaying
            ? 'Hentikan suara'
            : 'Dengarkan pelafalan'
      }
      className={`inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 ${sizeClasses} ${stateClasses} ${className}`.trim()}
    >
      <Icon
        name={!isSupported ? 'volume_off' : isPlaying ? 'stop_circle' : 'volume_up'}
        className={size === 'compact' ? 'text-[18px]' : 'text-[20px]'}
      />
    </button>
  );
}
