import { useMemo, useState } from 'react';
import {
  DEFAULT_CHUNK_SIZE,
  buildVocabSummaryChunks,
  clampChunkSize,
  getVocabPoolForLesson,
  shuffleVocabItems,
  type VocabCardDirection,
  type VocabLessonFilter
} from '../../core/vocab/vocab-summary-helpers';
import type { VocabItem } from '../../types/vocab';
import { VocabListeningOverlay } from '../../components/VocabListeningOverlay';
import { VocabChunkControls } from './VocabChunkControls';
import { VocabSummaryFlashcard } from './VocabSummaryFlashcard';

export interface VocabSummaryHubProps {
  readonly minLesson: number;
  readonly maxLesson: number;
  readonly initialLesson?: number;
  readonly dueVocabCount: number;
  readonly romajiEnabled: boolean;
  readonly vocabByLesson: Readonly<Record<number, readonly VocabItem[]>>;
  readonly lookupHanViet: (char: string) => string | undefined;
  readonly onStartDueReview: () => void;
}

function useVocabSummaryState(props: VocabSummaryHubProps) {
  const [lessonFilter, setLessonFilter] = useState<VocabLessonFilter>(
    props.initialLesson ?? props.minLesson
  );
  const [chunkSize, setChunkSize] = useState<number>(DEFAULT_CHUNK_SIZE);
  const [chunkIndex, setChunkIndex] = useState(0);
  const [direction, setDirection] = useState<VocabCardDirection>('ja-to-vi');
  const [showHanViet, setShowHanViet] = useState(true);
  const [shuffled, setShuffled] = useState(false);

  const pool = useMemo(
    () =>
      getVocabPoolForLesson(lessonFilter, props.vocabByLesson, props.minLesson, props.maxLesson),
    [lessonFilter, props.vocabByLesson, props.minLesson, props.maxLesson]
  );
  const chunks = useMemo(
    () => buildVocabSummaryChunks(shuffled ? shuffleVocabItems(pool) : pool, chunkSize),
    [pool, shuffled, chunkSize]
  );
  const safeChunkIndex = chunks.length > 0 ? Math.min(chunkIndex, chunks.length - 1) : 0;

  return {
    lessonFilter,
    chunkSize,
    safeChunkIndex,
    direction,
    showHanViet,
    shuffled,
    filteredPoolWords: pool.length,
    pool,
    chunks,
    activeChunk: chunks[safeChunkIndex],
    setChunkIndex,
    setDirection,
    toggleHanViet: () => setShowHanViet((v) => !v),
    toggleShuffle: () => setShuffled((v) => !v),
    selectLesson: (next: VocabLessonFilter) => {
      setLessonFilter(next);
      setChunkIndex(0);
    },
    changeChunkSize: (next: number) => {
      setChunkSize(clampChunkSize(next));
      setChunkIndex(0);
    }
  };
}

/**
 * Unified 25-lesson vocabulary study screen with 10-word chunking and interactive flashcards.
 */
export function VocabSummaryHub(props: VocabSummaryHubProps) {
  const deck = useVocabSummaryState(props);
  const [listeningOpen, setListeningOpen] = useState(false);
  return (
    <div className="space-y-4">
      <VocabChunkControls
        minLesson={props.minLesson}
        maxLesson={props.maxLesson}
        lessonFilter={deck.lessonFilter}
        totalPoolWords={deck.filteredPoolWords}
        dueVocabCount={props.dueVocabCount}
        chunkSize={deck.chunkSize}
        chunks={deck.chunks}
        chunkIndex={deck.safeChunkIndex}
        direction={deck.direction}
        showHanViet={deck.showHanViet}
        shuffled={deck.shuffled}
        onStartDueReview={props.onStartDueReview}
        onSelectLesson={deck.selectLesson}
        onChangeChunkSize={deck.changeChunkSize}
        onSelectChunk={deck.setChunkIndex}
        onChangeDirection={deck.setDirection}
        onToggleHanViet={deck.toggleHanViet}
        onToggleShuffle={deck.toggleShuffle}
        onOpenListening={() => setListeningOpen(true)}
      />
      {deck.activeChunk && (
        <VocabSummaryFlashcard
          key={`${deck.lessonFilter}-${deck.safeChunkIndex}-${deck.chunkSize}-${deck.shuffled}`}
          items={deck.activeChunk.items}
          chunkIndex={deck.safeChunkIndex}
          direction={deck.direction}
          showHanViet={deck.showHanViet}
          romajiEnabled={props.romajiEnabled}
          lookupHanViet={props.lookupHanViet}
        />
      )}
      {listeningOpen && deck.pool.length > 0 && (
        <VocabListeningOverlay
          lessonId={deck.lessonFilter === 'all' ? 0 : deck.lessonFilter}
          vocab={deck.pool}
          romajiEnabled={props.romajiEnabled}
          autoPlayAudio={true}
          onClose={() => setListeningOpen(false)}
        />
      )}
    </div>
  );
}
