import { useMemo, useState, type FormEvent } from 'react';
import {
  buildKanjiLessonExercises,
  type KanjiExerciseFilter,
  type KanjiExerciseQuestion
} from '../../core/kanji/kanji-exercises';
import { gradeKanjiHanViet, gradeKanjiReading } from '../../core/kanji/kanji-quiz';
import type { KanjiEntry } from '../../types/kanji';
import {
  ExerciseChoiceGrid,
  ExerciseFeedbackBanner,
  ExerciseFilterBar,
  ExerciseSummaryCard,
  ExerciseWriteForm
} from './KanjiExerciseParts';

interface KanjiExercisePanelProps {
  readonly lesson: number | 'all';
  readonly isBookScope?: boolean;
  readonly entries: readonly KanjiEntry[];
  readonly romajiEnabled: boolean;
  readonly isLessonPassed?: boolean;
  readonly onRecordKanji: (char: string, isCorrect: boolean) => void;
  readonly onPassedAll: () => void;
  readonly onGoNextLesson?: () => void;
}

interface RunnerFields {
  idx: number;
  correctCount: number;
  selectedOpt: string | null;
  hvIn: string;
  rdIn: string;
  result: boolean | null;
  finished: boolean;
}

const INITIAL_FIELDS: RunnerFields = {
  idx: 0,
  correctCount: 0,
  selectedOpt: null,
  hvIn: '',
  rdIn: '',
  result: null,
  finished: false
};

function useExerciseRunner(props: KanjiExercisePanelProps) {
  const [filter, setFilter] = useState<KanjiExerciseFilter>('book-quiz');
  const [attempt, setAttempt] = useState(1);
  const [st, setSt] = useState<RunnerFields>(INITIAL_FIELDS);
  const isBook = props.isBookScope ?? true;
  const questions = useMemo(
    () => buildKanjiLessonExercises(props.entries, props.lesson, filter, attempt, isBook),
    [props.entries, props.lesson, filter, attempt, isBook]
  );

  const applyAnswer = (q: KanjiExerciseQuestion, ok: boolean, opt: string | null) => {
    setSt((p) => ({
      ...p,
      selectedOpt: opt,
      result: ok,
      correctCount: ok ? p.correctCount + 1 : p.correctCount
    }));
    props.onRecordKanji(q.entry.char, ok);
  };

  const advance = () => {
    if (st.idx + 1 >= questions.length) {
      const pct = questions.length > 0 ? Math.round((st.correctCount / questions.length) * 100) : 0;
      if (pct >= 80 && typeof props.lesson === 'number') props.onPassedAll();
      setSt((p) => ({ ...p, finished: true }));
      return;
    }
    setSt((p) => ({ ...INITIAL_FIELDS, idx: p.idx + 1, correctCount: p.correctCount }));
  };

  return {
    filter,
    st,
    setSt,
    questions,
    applyAnswer,
    advance,
    changeFilter: (f: KanjiExerciseFilter) => {
      setFilter(f);
      setSt(INITIAL_FIELDS);
    },
    retry: () => {
      setAttempt((a) => a + 1);
      setSt(INITIAL_FIELDS);
    }
  };
}

function QuestionHeader({
  props,
  q,
  idx,
  total
}: {
  props: KanjiExercisePanelProps;
  q: KanjiExerciseQuestion;
  idx: number;
  total: number;
}) {
  const showBig = q.kind === 'han-viet' || q.kind === 'write-recall';
  const unitName = props.isBookScope === false ? 'Bài' : 'Unit';
  const scopeLabel =
    props.lesson === 'all' ? 'Tổng hợp Sách Kanji' : `Bài tập ${unitName} ${props.lesson}`;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--ux-ink-2)]">
        <span>
          {scopeLabel} • Câu {idx + 1}/{total}
        </span>
        <span className="rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] text-[var(--ux-accent)]">
          {q.kindLabel} {props.isLessonPassed ? '• ✓ Đã đạt' : ''}
        </span>
      </div>
      {showBig && <p className="font-jp py-1 text-center text-6xl font-bold">{q.entry.char}</p>}
      <div className="space-y-1">
        <p className="text-sm font-extrabold">{q.prompt}</p>
        {q.subPrompt && <p className="text-xs text-[var(--ux-ink-2)]">{q.subPrompt}</p>}
      </div>
    </>
  );
}

function ExerciseQuestionCard({
  props,
  q,
  runner
}: {
  props: KanjiExercisePanelProps;
  q: KanjiExerciseQuestion;
  runner: ReturnType<typeof useExerciseRunner>;
}) {
  const { st, setSt, questions, applyAnswer, advance } = runner;
  const onSubmitWrite = (e: FormEvent) => {
    e.preventDefault();
    const ok =
      gradeKanjiHanViet(st.hvIn, q.entry).isCorrect &&
      gradeKanjiReading(st.rdIn, q.entry, props.romajiEnabled).isCorrect;
    applyAnswer(q, ok, null);
  };
  return (
    <div className="space-y-4 rounded-3xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-5">
      <QuestionHeader props={props} q={q} idx={st.idx} total={questions.length} />
      {q.kind === 'write-recall' ? (
        <ExerciseWriteForm
          hvIn={st.hvIn}
          rdIn={st.rdIn}
          romajiEnabled={props.romajiEnabled}
          locked={st.result !== null}
          onHv={(hvIn) => setSt((p) => ({ ...p, hvIn }))}
          onRd={(rdIn) => setSt((p) => ({ ...p, rdIn }))}
          onSubmit={onSubmitWrite}
        />
      ) : (
        <ExerciseChoiceGrid
          q={q}
          selectedOpt={st.selectedOpt}
          onPick={(opt) => applyAnswer(q, opt === q.correctOption, opt)}
        />
      )}
      {st.result !== null && (
        <ExerciseFeedbackBanner
          q={q}
          isCorrect={st.result}
          isLast={st.idx + 1 >= questions.length}
          onNext={advance}
        />
      )}
    </div>
  );
}

/**
 * Interactive 4-format Kanji exercise suite per lesson (1..25) or N5 pool.
 */
export function KanjiExercisePanel(props: KanjiExercisePanelProps) {
  const runner = useExerciseRunner(props);
  const q = runner.questions[runner.st.idx];
  if (!q) return <p className="text-sm text-[var(--ux-ink-2)]">Không có câu hỏi Kanji.</p>;
  return (
    <div className="space-y-3">
      <ExerciseFilterBar filter={runner.filter} onSelect={runner.changeFilter} />
      {runner.st.finished ? (
        <ExerciseSummaryCard
          lesson={props.lesson}
          unitLabel={props.isBookScope === false ? 'Bài' : 'Unit'}
          maxStep={props.isBookScope === false ? 25 : 20}
          correctCount={runner.st.correctCount}
          total={runner.questions.length}
          onRetry={runner.retry}
          onNextLesson={props.onGoNextLesson}
        />
      ) : (
        <ExerciseQuestionCard props={props} q={q} runner={runner} />
      )}
    </div>
  );
}
