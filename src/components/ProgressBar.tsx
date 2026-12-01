interface ProgressBarProps {
  readonly percent: number;
  readonly tone?: 'primary' | 'success' | 'danger' | 'warning';
  readonly heightClass?: string;
}

const TONE_MAP = {
  primary: 'bg-[var(--color-brand-primary)]',
  success: 'bg-[var(--color-success)]',
  danger: 'bg-[var(--color-danger)]',
  warning: 'bg-[var(--color-warning)]'
};

/**
 * Accessible horizontal progress bar clamped to 0..100%.
 */
export function ProgressBar({ percent, tone = 'primary', heightClass = 'h-2' }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full overflow-hidden rounded-full bg-[var(--color-bg-subtle)] ${heightClass}`}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${TONE_MAP[tone]}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
