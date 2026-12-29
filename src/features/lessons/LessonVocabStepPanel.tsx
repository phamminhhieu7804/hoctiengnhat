import { useState } from 'react';
import { ArrowRight, Headphones } from 'lucide-react';
import { buildVocabChunks, type VocabChunk } from '../../core/session/chunk-builder';
import { getN5KanjiByLesson } from '../../data/kanji';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import type { StudyDirection, VocabItem } from '../../types/vocab';
import { ChunkCard } from './ChunkCard';
import { StudyConfigBar } from './StudyConfigBar';
import { VocabListSheet } from './VocabListSheet';
import { VocabListeningOverlay } from '../../components/VocabListeningOverlay';

interface LessonVocabStepProps {
  readonly lessonId: number;
  readonly db: StudyDatabaseState;
  readonly progress: LessonProgress | undefined;
  readonly vocab: readonly VocabItem[];
  readonly direction: StudyDirection;
  readonly shuffle: boolean;
  readonly showKanji: boolean;
  readonly onChangeDirection: (dir: StudyDirection) => void;
  readonly onToggleShuffle: () => void;
  readonly onToggleKanji: () => void;
  readonly onStartChunk: (chunk: VocabChunk) => void;
  readonly onStartFullLesson: () => void;
  readonly onJumpKanjiSection: () => void;
}

function VocabActionGrid({ total, passedFull, mistakeCount, onStartFull, onStartMistakes }: { total: number; passedFull: boolean; mistakeCount: number; onStartFull: () => void; onStartMistakes: () => void }) {
  return (
    <div className="grid grid-cols-[1.45fr_1fr] gap-2">
      <button type="button" onClick={onStartFull} className="flex min-h-14 items-center justify-between rounded-2xl bg-[var(--ux-accent)] px-4 py-2.5 text-left text-[var(--ux-accent-ink)] shadow-sm transition active:scale-[0.99]">
        <span>
          <span className="block text-sm font-extrabold">Ôn cả {total} từ</span>
          <span className="block text-[10px] opacity-90">{passedFull ? 'Đã đạt ✓' : 'Lật nhanh / Luyện gõ'}</span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>
      <button type="button" disabled={mistakeCount === 0} onClick={onStartMistakes} className="flex min-h-14 flex-col justify-center rounded-2xl border border-[var(--ux-amber)]/25 bg-[var(--ux-amber-soft)] px-3 py-2 text-left text-[var(--ux-amber)] transition disabled:opacity-55">
        <span className="tabular-nums text-xs font-extrabold">Từ hay sai ({mistakeCount})</span>
        <span className="text-[10px]">{mistakeCount > 0 ? 'Ôn lại ngay' : 'Chưa có lỗi'}</span>
      </button>
    </div>
  );
}

/**
 * Decluttered Vocab tab panel: compact config toolbar, full/mistake CTAs, 10-word chunks, and word list sheet.
 */
export function LessonVocabStepPanel(p: LessonVocabStepProps) {
  const [listOpen, setListOpen] = useState(false);
  const [listeningOpen, setListeningOpen] = useState(false);
  const chunks = buildVocabChunks(p.vocab);
  const kanjiCount = getN5KanjiByLesson(p.lessonId).length;
  const passedJa = new Set(p.progress?.passedChunksJaToVi ?? []);
  const passedVi = new Set(p.progress?.passedChunksViToJa ?? []);
  const mistakeItems = p.vocab.filter((v) => (p.db.vocabProgress[v.id]?.mistakeCount ?? 0) > 0);
  const openMistakes = () => mistakeItems.length > 0 && p.onStartChunk({ chunkIndex: -1, label: `Từ hay sai (${mistakeItems.length} từ)`, items: mistakeItems });
  return (
    <div className="space-y-3">
      <StudyConfigBar direction={p.direction} shuffle={p.shuffle} showKanji={p.showKanji} vocabCount={p.vocab.length} onChangeDirection={p.onChangeDirection} onToggleShuffle={p.onToggleShuffle} onToggleKanji={p.onToggleKanji} onOpenList={() => setListOpen(true)} />
      <VocabActionGrid total={p.vocab.length} passedFull={Boolean(p.progress?.passedFullLesson)} mistakeCount={mistakeItems.length} onStartFull={p.onStartFullLesson} onStartMistakes={openMistakes} />
      <button type="button" onClick={() => setListeningOpen(true)} className="apple-card flex min-h-12 w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition active:scale-[0.99]">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--ux-accent-soft)] text-[var(--ux-accent)]"><Headphones className="h-4 w-4" aria-hidden="true" /></span>
          <span className="min-w-0">
            <span className="block truncate text-xs font-extrabold text-[var(--ux-ink)]">Nghe & gõ từ vựng ({p.vocab.length} từ)</span>
            <span className="block truncate text-[10px] text-[var(--ux-ink-2)]">Bấm nghe phát âm rồi điền lại · Tự nhận đúng tức thì</span>
          </span>
        </span>
        <span className="shrink-0 text-xs font-bold text-[var(--ux-accent)]">Bắt đầu ›</span>
      </button>
      <p className="px-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[var(--ux-ink-3)]">Chia nhóm 10 từ để nhớ lâu</p>
      <div className="space-y-2">{chunks.map((c) => <ChunkCard key={c.chunkIndex} chunk={c} passedJaToVi={passedJa.has(c.chunkIndex)} passedViToJa={passedVi.has(c.chunkIndex)} onStart={p.onStartChunk} />)}</div>
      {kanjiCount > 0 && <button type="button" onClick={p.onJumpKanjiSection} className="apple-card flex min-h-11 w-full items-center justify-between px-3.5 text-xs font-bold"><span className="text-[var(--ux-ink-2)]">Xem trước {kanjiCount} chữ Hán Bài {p.lessonId}</span><span className="text-[var(--ux-accent)]">Mở ›</span></button>}
      <VocabListSheet open={listOpen} lessonId={p.lessonId} vocab={p.vocab} showKanji={p.showKanji} showFurigana={p.db.settings.defaultShowFurigana} onClose={() => setListOpen(false)} />
      {listeningOpen && <VocabListeningOverlay lessonId={p.lessonId} vocab={p.vocab} romajiEnabled={p.db.settings.romajiImeEnabled} autoPlayAudio={p.db.settings.autoPlayAudio} onClose={() => setListeningOpen(false)} />}
    </div>
  );
}
