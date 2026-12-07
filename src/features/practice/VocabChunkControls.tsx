import {
  ArrowLeftRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Languages,
  Shuffle,
  Sparkles
} from 'lucide-react';
import type {
  VocabChunk,
  VocabCardDirection,
  VocabLessonFilter
} from '../../core/vocab/vocab-summary-helpers';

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
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ux-line)] pb-3">
      <div>
        <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[var(--ux-ink)]">
          <BookOpen className="h-4 w-4 text-[var(--ux-accent)]" /> Tổng hợp từ vựng 25 bài (
          {totalWords} từ)
        </h3>
        <p className="text-[11px] text-[var(--ux-ink-2)]">
          Mặt trước flashcard cho phép gõ đáp án hoặc lật thẻ, mặc định 10 từ/cụm.
        </p>
      </div>
      <button
        type="button"
        disabled={dueCount === 0}
        onClick={onStart}
        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--ux-accent)] px-3 py-1.5 text-xs font-bold text-[var(--ux-accent-ink)] disabled:opacity-45"
      >
        <Sparkles className="h-3.5 w-3.5" />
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
        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-1.5 text-xs font-bold text-[var(--ux-ink)]"
      >
        <ArrowLeftRight className="h-3.5 w-3.5 text-[var(--ux-accent)]" />
        {props.direction === 'ja-to-vi' ? 'Nhật → Việt' : 'Việt → Nhật'}
      </button>
      <button
        type="button"
        aria-pressed={props.showHanViet}
        onClick={props.onToggleHanViet}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${props.showHanViet ? 'bg-[var(--ux-accent)]/15 text-[var(--ux-accent)] ring-1 ring-[var(--ux-accent)]/40' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
      >
        <Languages className="h-3.5 w-3.5" />
        Hán Việt: {props.showHanViet ? 'Bật' : 'Tắt'}
      </button>
      <button
        type="button"
        aria-pressed={props.shuffled}
        onClick={props.onToggleShuffle}
        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${props.shuffled ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)] ring-1 ring-[var(--ux-mint)]/40' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
      >
        <Shuffle className="h-3.5 w-3.5" />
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
    <div className="flex flex-wrap items-center gap-1.5 text-xs">
      <span className="font-semibold text-[var(--ux-ink-2)]">Số từ/cụm:</span>
      {CHUNK_PRESETS.map((preset) => (
        <button
          key={preset}
          type="button"
          onClick={() => onChange(preset)}
          className={`rounded-lg px-2 py-1 font-bold ${chunkSize === preset ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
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
        className="w-14 rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-2 py-1 text-center font-bold text-[var(--ux-ink)]"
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
    <div className="flex flex-wrap gap-1.5">
      <button
        type="button"
        onClick={() => onSelect('all')}
        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${active === 'all' ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
      >
        Tất cả 25 bài
      </button>
      {lessons.map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          className={`rounded-lg px-2 py-1 text-[11px] font-bold ${active === id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
        >
          Bài {id}
        </button>
      ))}
    </div>
  );
}

function ChunkDropdown({
  chunks,
  chunkIndex,
  onSelect
}: {
  chunks: readonly VocabChunk[];
  chunkIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <button
        type="button"
        disabled={chunkIndex === 0}
        onClick={() => onSelect(chunkIndex - 1)}
        aria-label="Cụm trước"
        className="rounded-lg border border-[var(--ux-line)] p-1.5 disabled:opacity-40"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>
      <select
        aria-label="Chọn cụm từ vựng"
        value={chunkIndex}
        onChange={(e) => onSelect(Number(e.target.value))}
        className="flex-1 rounded-lg border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-2.5 py-1.5 font-bold text-[var(--ux-ink)]"
      >
        {chunks.map((chunk) => (
          <option key={chunk.chunkIndex} value={chunk.chunkIndex}>
            Cụm {chunk.chunkIndex + 1}/{chunks.length} ({chunk.items.length} từ)
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={chunkIndex >= chunks.length - 1}
        onClick={() => onSelect(chunkIndex + 1)}
        aria-label="Cụm sau"
        className="rounded-lg border border-[var(--ux-line)] p-1.5 disabled:opacity-40"
      >
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function ChunkSelector({
  chunks,
  chunkIndex,
  onSelect
}: {
  chunks: readonly VocabChunk[];
  chunkIndex: number;
  onSelect: (index: number) => void;
}) {
  if (chunks.length === 0) return null;
  if (chunks.length > 16) {
    return <ChunkDropdown chunks={chunks} chunkIndex={chunkIndex} onSelect={onSelect} />;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {chunks.map((chunk) => (
        <button
          key={chunk.chunkIndex}
          type="button"
          onClick={() => onSelect(chunk.chunkIndex)}
          className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${chunkIndex === chunk.chunkIndex ? 'bg-[var(--ux-ink)] text-[var(--ux-surface)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
        >
          Cụm {chunk.chunkIndex + 1} ({chunk.items.length} từ)
        </button>
      ))}
    </div>
  );
}

/**
 * Toolbar and lesson/chunk filters for the Vocab Summary interactive flashcard deck.
 */
export function VocabChunkControls(props: VocabChunkControlsProps) {
  return (
    <div className="space-y-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4">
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
