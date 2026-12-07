import { useState, type FormEvent } from 'react';
import { ChevronLeft, ChevronRight, List } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { gradeJapaneseVocab } from '../../core/grader/grade-japanese';
import { gradeVietnameseMeaning } from '../../core/grader/grade-meaning';
import {
  extractKanjiHanViet,
  type VocabCardDirection
} from '../../core/vocab/vocab-summary-helpers';
import type { GradeResult } from '../../types/session';
import type { VocabItem } from '../../types/vocab';
import { VocabChunkWordList } from './VocabChunkWordList';
import { AnswerForm, BackPanel, FrontPrompt } from './VocabSummaryCardParts';

interface VocabSummaryFlashcardProps {
  readonly items: readonly VocabItem[];
  readonly chunkIndex: number;
  readonly direction: VocabCardDirection;
  readonly showHanViet: boolean;
  readonly romajiEnabled: boolean;
  readonly lookupHanViet: (char: string) => string | undefined;
}

function getExpectedAnswer(card: VocabItem, direction: VocabCardDirection): string {
  if (direction === 'ja-to-vi') return card.meaningVi;
  return card.kanji ? `${card.kanji} (${card.kana})` : card.kana;
}

interface CardBodyProps {
  card: VocabItem;
  direction: VocabCardDirection;
  showHanViet: boolean;
  romajiEnabled: boolean;
  lookupHanViet: (char: string) => string | undefined;
  onNext: () => void;
  onRemember: (id: string, known: boolean) => void;
}

function useCardTypingState(props: CardBodyProps) {
  const [flipped, setFlipped] = useState(false);
  const [input, setInput] = useState('');
  const [result, setResult] = useState<GradeResult | null>(null);
  const hanVietParts = extractKanjiHanViet(props.card.kanji, props.lookupHanViet);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (result?.isCorrect) return props.onNext();
    setResult(
      props.direction === 'ja-to-vi'
        ? gradeVietnameseMeaning(input, props.card)
        : gradeJapaneseVocab(input, props.card, props.romajiEnabled)
    );
  };

  const changeInput = (val: string) => {
    setInput(val);
    if (result) setResult(null);
  };

  return { flipped, setFlipped, input, changeInput, result, hanVietParts, handleSubmit };
}

function CardBody(props: CardBodyProps) {
  const st = useCardTypingState(props);
  if (st.flipped) {
    return (
      <BackPanel
        card={props.card}
        showHanViet={props.showHanViet}
        hanVietParts={st.hanVietParts}
        onFlipBack={() => st.setFlipped(false)}
        onRemember={(known) => props.onRemember(props.card.id, known)}
      />
    );
  }
  return (
    <div className="space-y-3">
      <FrontPrompt
        card={props.card}
        direction={props.direction}
        showHanViet={props.showHanViet}
        hanVietParts={st.hanVietParts}
      />
      <AnswerForm
        direction={props.direction}
        romajiEnabled={props.romajiEnabled}
        input={st.input}
        result={st.result}
        expectedText={getExpectedAnswer(props.card, props.direction)}
        onChangeInput={st.changeInput}
        onSubmit={st.handleSubmit}
        onFlip={() => st.setFlipped(true)}
      />
    </div>
  );
}

function FlashcardFooter({
  total,
  showList,
  onPrev,
  onNext,
  onToggleList
}: {
  total: number;
  showList: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleList: () => void;
}) {
  return (
    <div className="mt-4 flex items-center justify-between border-t border-[var(--ux-line)] pt-3 text-xs font-bold">
      <button
        type="button"
        onClick={onPrev}
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] px-3 py-1.5"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Trước
      </button>
      <button
        type="button"
        onClick={onToggleList}
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] px-3 py-1.5 text-[var(--ux-ink-2)]"
      >
        <List className="h-3.5 w-3.5" /> {showList ? 'Ẩn danh sách' : `Danh sách (${total})`}
      </button>
      <button
        type="button"
        onClick={onNext}
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] px-3 py-1.5"
      >
        Sau <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function useDeckNavigation(items: readonly VocabItem[]) {
  const [cardIndex, setCardIndex] = useState(0);
  const [remembered, setRemembered] = useState<ReadonlySet<string>>(() => new Set());
  const [showList, setShowList] = useState(false);

  const safeIndex = items.length > 0 ? Math.min(cardIndex, items.length - 1) : 0;
  const nextCard = () => setCardIndex((prev) => (prev + 1) % items.length);
  const prevCard = () => setCardIndex((prev) => (prev - 1 + items.length) % items.length);
  const markRemembered = (id: string, known: boolean) => {
    setRemembered((prev) => {
      const next = new Set(prev);
      if (known) next.add(id);
      else next.delete(id);
      return next;
    });
    nextCard();
  };
  return {
    safeIndex,
    remembered,
    showList,
    setCardIndex,
    setShowList,
    nextCard,
    prevCard,
    markRemembered
  };
}

/**
 * Interactive front-typing and flip flashcard deck for a vocabulary chunk.
 */
export function VocabSummaryFlashcard(props: VocabSummaryFlashcardProps) {
  const nav = useDeckNavigation(props.items);
  if (props.items.length === 0) return null;
  const card = props.items[nav.safeIndex];

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[var(--ux-ink-2)]">
            Bài {card.lessonId} · Cụm {props.chunkIndex + 1} · Thẻ {nav.safeIndex + 1}/
            {props.items.length}
            {nav.remembered.size > 0 ? ` · Đã nhớ ${nav.remembered.size}` : ''}
          </span>
          <AudioButton text={card.kana} size="sm" label="Nghe" />
        </div>
        <CardBody
          key={`${card.id}-${props.direction}`}
          card={card}
          direction={props.direction}
          showHanViet={props.showHanViet}
          romajiEnabled={props.romajiEnabled}
          lookupHanViet={props.lookupHanViet}
          onNext={nav.nextCard}
          onRemember={nav.markRemembered}
        />
        <FlashcardFooter
          total={props.items.length}
          showList={nav.showList}
          onPrev={nav.prevCard}
          onNext={nav.nextCard}
          onToggleList={() => nav.setShowList((v) => !v)}
        />
      </div>
      {nav.showList && (
        <VocabChunkWordList
          items={props.items}
          showHanViet={props.showHanViet}
          lookupHanViet={props.lookupHanViet}
          activeIndex={nav.safeIndex}
          onPickCard={nav.setCardIndex}
        />
      )}
    </div>
  );
}
