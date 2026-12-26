import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Languages } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { getN5KanjiByLesson } from '../../data/kanji';
import type { KanjiEntry } from '../../types/kanji';
import type { VocabItem } from '../../types/vocab';

function VocabPreviewRow({
  item,
  index,
  showKanji,
  showFurigana
}: {
  item: VocabItem;
  index: number;
  showKanji: boolean;
  showFurigana: boolean;
}) {
  const mainText = showKanji && item.kanji ? item.kanji : item.kana;
  return (
    <div className="flex items-start justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] px-3 py-2 text-xs">
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex flex-wrap items-baseline gap-1.5">
          <span className="text-[11px] font-bold text-[var(--ux-ink-3)]">{index + 1}.</span>
          <span className="font-jp text-sm font-extrabold">{mainText}</span>
          {showFurigana && item.kanji && (
            <span className="font-jp text-[11px] text-[var(--ux-ink-2)]">({item.kana})</span>
          )}
        </div>
        <p className="text-[var(--ux-ink-2)]">{item.meaningVi}</p>
        {item.noteVi && (
          <p className="text-[11px] font-semibold text-[var(--ux-accent)]">{item.noteVi}</p>
        )}
      </div>
      <AudioButton text={item.kana} size="sm" label="" />
    </div>
  );
}

function KanjiPreviewGrid({
  kanjiList,
  onOpenKanji
}: {
  kanjiList: readonly KanjiEntry[];
  onOpenKanji: () => void;
}) {
  if (kanjiList.length === 0) return null;
  return (
    <div className="space-y-2 border-t border-[var(--ux-line)] pt-3">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--ux-accent)]">
          <Languages className="h-3.5 w-3.5" /> Toàn bộ Kanji trong bài ({kanjiList.length} chữ N5)
        </span>
        <button
          type="button"
          onClick={onOpenKanji}
          className="text-[11px] font-bold text-[var(--ux-accent)] hover:underline"
        >
          Làm bài tập Kanji →
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {kanjiList.map((k) => (
          <div
            key={k.char}
            className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-2.5 text-xs"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-jp text-lg font-extrabold">{k.char}</span>
              <span className="rounded-md bg-[var(--ux-accent-soft)] px-1.5 py-0.5 text-[10px] font-extrabold text-[var(--ux-accent)]">
                {k.hanViet}
              </span>
            </div>
            <p className="mt-0.5 truncate font-semibold">{k.meaningVi}</p>
            <p className="font-jp truncate text-[10px] text-[var(--ux-ink-3)]">
              On: {k.onyomi.join('・') || '—'} | Kun: {k.kunyomi.join('・') || '—'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

interface LessonVocabKanjiPreviewProps {
  readonly lessonId: number;
  readonly vocab: readonly VocabItem[];
  readonly showKanji: boolean;
  readonly showFurigana: boolean;
  readonly onOpenKanji: () => void;
}

function VocabPreviewHeader({
  lessonId,
  vocabCount,
  kanjiCount,
  expanded,
  onToggle
}: {
  lessonId: number;
  vocabCount: number;
  kanjiCount: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
          <BookOpen className="h-3 w-3" /> Tổng quan Từ vựng ({vocabCount} từ) & Kanji ({kanjiCount}{' '}
          chữ)
        </span>
        <h3 className="mt-1 text-sm font-extrabold">
          Xem trước toàn bộ Từ vựng & Chữ Hán Bài {lessonId} trước khi luyện tập
        </h3>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-1.5 text-xs font-bold"
      >
        {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        {expanded ? 'Thu gọn danh sách' : `Mở đủ ${vocabCount} từ & ${kanjiCount} Kanji`}
      </button>
    </div>
  );
}

/**
 * Displays the complete list of lesson vocabulary and Kanji upfront before flashcard chunk practice.
 */
export function LessonVocabKanjiPreview({
  lessonId,
  vocab,
  showKanji,
  showFurigana,
  onOpenKanji
}: LessonVocabKanjiPreviewProps) {
  const [expanded, setExpanded] = useState(false);
  const kanjiList = getN5KanjiByLesson(lessonId);

  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <VocabPreviewHeader
        lessonId={lessonId}
        vocabCount={vocab.length}
        kanjiCount={kanjiList.length}
        expanded={expanded}
        onToggle={() => setExpanded((e) => !e)}
      />
      {expanded && (
        <div className="space-y-3">
          <div className="grid gap-1.5 sm:grid-cols-2">
            {vocab.map((item, idx) => (
              <VocabPreviewRow
                key={item.id}
                item={item}
                index={idx}
                showKanji={showKanji}
                showFurigana={showFurigana}
              />
            ))}
          </div>
          <KanjiPreviewGrid kanjiList={kanjiList} onOpenKanji={onOpenKanji} />
        </div>
      )}
    </section>
  );
}
