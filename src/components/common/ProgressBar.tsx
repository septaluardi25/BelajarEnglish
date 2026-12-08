interface ProgressBarProps {
  value: number;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function ProgressBar({
  value,
  label = 'Progres belajar',
  size = 'md',
  className = '',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const heightClass = size === 'sm' ? 'h-2' : 'h-3';

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full overflow-hidden rounded-full bg-blue-100 ${heightClass} ${className}`.trim()}
    >
      <div
        className="h-full rounded-full bg-blue-600 transition-all duration-300 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
