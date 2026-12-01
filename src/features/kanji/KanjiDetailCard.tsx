import { Eye, EyeOff } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { getSampleVocabForKanji } from '../../data/kanji';
import type { KanjiEntry } from '../../types/kanji';
import type { VocabItem } from '../../types/vocab';

interface KanjiDetailCardProps {
  readonly entry: KanjiEntry;
  readonly revealed: boolean;
  readonly onToggleReveal: () => void;
}

function ReadingBlock({ entry }: { entry: KanjiEntry }) {
  return (
    <div className="space-y-2.5 text-sm">
      <div className="rounded-xl bg-[var(--color-brand-primary-soft)] px-3.5 py-2.5 text-center">
        <span className="text-[11px] font-bold uppercase text-[var(--color-brand-primary)]">
          Âm Hán Việt
        </span>
        <p className="text-lg font-extrabold tracking-wide text-[var(--color-brand-primary)]">
          {entry.hanViet}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-[var(--color-bg-subtle)] p-2.5">
          <p className="text-[11px] font-bold text-[var(--color-text-secondary)]">Âm On (Âm Hán)</p>
          <p className="font-jp mt-0.5 text-sm font-bold">{entry.onyomi.join('・') || '—'}</p>
        </div>
        <div className="rounded-xl bg-[var(--color-bg-subtle)] p-2.5">
          <p className="text-[11px] font-bold text-[var(--color-text-secondary)]">
            Âm Kun (Thuần Nhật)
          </p>
          <p className="font-jp mt-0.5 text-sm font-bold">{entry.kunyomi.join('・') || '—'}</p>
        </div>
      </div>
      <p className="text-xs">
        <strong className="text-[var(--color-text-secondary)]">Nghĩa:</strong> {entry.meaningVi} •{' '}
        <span className="font-mono-num">{entry.strokeCount} nét</span>
      </p>
    </div>
  );
}

function SampleVocabList({ samples }: { samples: readonly VocabItem[] }) {
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-bold uppercase text-[var(--color-text-secondary)]">
        Từ vựng mẫu trong 13 bài
      </p>
      {samples.map((s) => (
        <div
          key={s.id}
          className="flex items-center justify-between gap-2 rounded-xl bg-[var(--color-bg-canvas)] px-3 py-2"
        >
          <div className="min-w-0">
            <p className="font-jp text-sm font-bold">
              {s.kanji}{' '}
              <span className="font-normal text-[var(--color-text-secondary)]">({s.kana})</span>
            </p>
            <p className="truncate text-xs text-[var(--color-text-secondary)]">{s.meaningVi}</p>
          </div>
          <AudioButton text={s.kana} label="" size="sm" />
        </div>
      ))}
    </div>
  );
}

/**
 * Interactive flashcard for studying a single Kanji with On'yomi, Kun'yomi, and Han-Viet readings.
 */
export function KanjiDetailCard({ entry, revealed, onToggleReveal }: KanjiDetailCardProps) {
  const samples = getSampleVocabForKanji(entry.char, 4);
  return (
    <div className="space-y-4 rounded-3xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="rounded-lg bg-[var(--color-bg-subtle)] px-2.5 py-1 text-xs font-bold text-[var(--color-text-secondary)]">
          Bài {entry.lessonIds.join(', ')}
        </span>
        <button
          type="button"
          onClick={onToggleReveal}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[var(--color-border-default)] px-3 text-xs font-bold text-[var(--color-brand-primary)]"
        >
          {revealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {revealed ? 'Ẩn âm đọc' : 'Lật xem On/Kun/Hán Việt'}
        </button>
      </div>
      <p className="font-jp py-2 text-center text-7xl font-bold">{entry.char}</p>
      {revealed && (
        <div className="space-y-3 border-t border-[var(--color-border-default)] pt-3">
          <ReadingBlock entry={entry} />
          <SampleVocabList samples={samples} />
        </div>
      )}
    </div>
  );
}
