import { Volume2 } from 'lucide-react';
import { useSpeech } from '../hooks/useSpeech';

interface AudioButtonProps {
  readonly text: string;
  readonly label?: string;
  readonly size?: 'sm' | 'md';
  readonly rate?: number;
}

/**
 * Pronunciation button speaking Japanese text via Web Speech API.
 */
export function AudioButton({ text, label = 'Nghe', size = 'md', rate = 0.92 }: AudioButtonProps) {
  const { speak, speaking, supported } = useSpeech();
  if (!supported) return null;

  const sizeClass = size === 'sm' ? 'min-h-9 px-2.5 text-xs' : 'min-h-11 px-3.5 text-sm';

  return (
    <button
      type="button"
      onClick={() => speak(text, rate)}
      aria-label={`Phát âm ${text}`}
      className={`inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-subtle)] font-semibold text-[var(--color-text-primary)] transition active:scale-95 ${sizeClass} ${
        speaking ? 'ring-2 ring-[var(--color-brand-primary)]' : ''
      }`}
    >
      <Volume2 className="h-4 w-4 text-[var(--color-brand-primary)]" />
      <span>{label}</span>
    </button>
  );
}
