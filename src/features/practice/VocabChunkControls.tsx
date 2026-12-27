import { ArrowLeftRight, BookOpen, Languages, Shuffle, Sparkles } from 'lucide-react';
import type {
  VocabChunk,
  VocabCardDirection,
  VocabLessonFilter
} from '../../core/vocab/vocab-summary-helpers';
import { ChunkSelector } from './VocabChunkSelector';

const CHUNK_PRESETS = [5, 10, 15, 20] as const;

interface VocabChunkControlsProps {
  readonly minLesson: number;
  readonly maxLesson: number;
  readonly lessonFilter: VocabLessonFilter;
  readonly totalPoolWords: number;
  readonly dueVocabCount: number;
  readonly chunkSize: number;
  readonly chunks: readonly VocabChunk[];
  readonly chunkIndex: number;
  readonly direction: VocabCardDirection;
  readonly showHanViet: boolean;
  readonly shuffled: boolean;
  readonly onStartDueReview: () => void;
  readonly onSelectLesson: (next: VocabLessonFilter) => void;
  readonly onChangeChunkSize: (next: number) => void;
  readonly onSelectChunk: (index: number) => void;
  readonly onChangeDirection: (next: VocabCardDirection) => void;
  readonly onToggleHanViet: () => void;
  readonly onToggleShuffle: () => void;
}

function SrsDueBanner({
  totalWords,
  dueCount,
  onStart
}: {
  totalWords: number;
  dueCount: number;
  onStart: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ux-line)] pb-2.5">
      <div className="min-w-0">
        <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[var(--ux-ink)]">
          <BookOpen className="h-4 w-4 shrink-0 text-[var(--ux-accent)]" aria-hidden="true" />
          Tổng hợp từ vựng 25 bài ({totalWords} từ)
        </h3>
      </div>
      <button
        type="button"
        disabled={dueCount === 0}
        onClick={onStart}
        className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full bg-[var(--ux-accent)] px-3 text-xs font-bold text-[var(--ux-accent-ink)] disabled:opacity-45"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {dueCount > 0 ? `Ôn SRS đến hạn (${dueCount})` : 'SRS hôm nay: 0 thẻ'}
      </button>
    </div>
  );
}

function DirectionAndToggles(props: {
  direction: VocabCardDirection;
  showHanViet: boolean;
  shuffled: boolean;
  onChangeDirection: (next: VocabCardDirection) => void;
  onToggleHanViet: () => void;
  onToggleShuffle: () => void;
}) {
  const nextDir = props.direction === 'ja-to-vi' ? 'vi-to-ja' : 'ja-to-vi';
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={() => props.onChangeDirection(nextDir)}
        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 text-xs font-bold text-[var(--ux-ink)]"
      >
        <ArrowLeftRight className="h-3.5 w-3.5 text-[var(--ux-accent)]" aria-hidden="true" />
        {props.direction === 'ja-to-vi' ? 'Nhật → Việt' : 'Việt → Nhật'}
      </button>
      <button
        type="button"
        aria-pressed={props.showHanViet}
        onClick={props.onToggleHanViet}
        className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-bold ${
          props.showHanViet
            ? 'bg-[var(--ux-accent-soft)] text-[var(--ux-accent)] ring-1 ring-[var(--ux-accent)]/35'
            : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
        }`}
      >
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
        Hán Việt: {props.showHanViet ? 'Bật' : 'Tắt'}
      </button>
      <button
        type="button"
        aria-pressed={props.shuffled}
        onClick={props.onToggleShuffle}
        className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-bold ${
          props.shuffled
            ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)] ring-1 ring-[var(--ux-mint)]/35'
            : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
        }`}
      >
        <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
        {props.shuffled ? 'Đang xáo' : 'Xáo thẻ'}
      </button>
    </div>
  );
}

function ChunkSizeSelector({
  chunkSize,
  onChange
}: {
  chunkSize: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center gap-1 text-xs">
      <span className="whitespace-nowrap font-semibold text-[var(--ux-ink-2)]">Cụm:</span>
      {CHUNK_PRESETS.map((preset) => (
        <button
          key={preset}
          type="button"
          onClick={() => onChange(preset)}
          className={`min-h-8 min-w-8 rounded-full px-2 font-bold ${
            chunkSize === preset
              ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
              : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
          }`}
        >
          {preset}
        </button>
      ))}
      <input
        type="number"
        min={1}
        max={100}
        aria-label="Số từ mỗi cụm"
        value={chunkSize}
        onChange={(e) => onChange(Number(e.target.value) || 1)}
        className="tabular-nums min-h-8 w-12 rounded-full border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-2 text-center font-bold text-[var(--ux-ink)]"
      />
    </div>
  );
}

function LessonSelector({
  minLesson,
  maxLesson,
  active,
  onSelect
}: {
  minLesson: number;
  maxLesson: number;
  active: VocabLessonFilter;
  onSelect: (next: VocabLessonFilter) => void;
}) {
  const lessons = Array.from({ length: maxLesson - minLesson + 1 }, (_, idx) => minLesson + idx);
  return (
    <div className="scroll-fade-x flex gap-1.5 pb-0.5 pr-6">
      <button
        type="button"
        onClick={() => onSelect('all')}
        className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold ${
          active === 'all'
            ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
            : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
        }`}
      >
        Tất cả 25 bài
      </button>
      {lessons.map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold ${
            active === id
              ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
              : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
          }`}
        >
          Bài {id}
        </button>
      ))}
    </div>
  );
}

/**
 * Compact single-row horizontal scroll toolbar for the Vocab Summary interactive flashcard deck.
 */
export function VocabChunkControls(props: VocabChunkControlsProps) {
  return (
    <div className="apple-card space-y-2.5 p-3.5">
      <SrsDueBanner
        totalWords={props.totalPoolWords}
        dueCount={props.dueVocabCount}
        onStart={props.onStartDueReview}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <DirectionAndToggles
          direction={props.direction}
          showHanViet={props.showHanViet}
          shuffled={props.shuffled}
          onChangeDirection={props.onChangeDirection}
          onToggleHanViet={props.onToggleHanViet}
          onToggleShuffle={props.onToggleShuffle}
        />
        <ChunkSizeSelector chunkSize={props.chunkSize} onChange={props.onChangeChunkSize} />
      </div>
      <LessonSelector
        minLesson={props.minLesson}
        maxLesson={props.maxLesson}
        active={props.lessonFilter}
        onSelect={props.onSelectLesson}
      />
      <ChunkSelector
        chunks={props.chunks}
        chunkIndex={props.chunkIndex}
        onSelect={props.onSelectChunk}
      />
    </div>
  );
}
