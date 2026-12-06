import { useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { formatJaWithKana } from '../../core/grader/format-term';
import {
  buildVerbTypingPool,
  checkVerbTypingAnswer,
  TYPING_FORM_LECTURES,
  type TypingVerbForm,
  type VerbTypingScope
} from '../../core/conjugation/verb-typing-engine';
import type { VerbConjugationItem } from '../../data/conjugation';
import type { ActiveNoteTarget } from '../../types/navigation';
import {
  LecturePanel,
  ScopeAndFormBar,
  Step1GroupSelector,
  Step2TypingSection
} from './VerbTypingParts';

interface VerbTypingDrillProps {
  readonly lessonId?: number;
  readonly defaultForm?: TypingVerbForm;
  readonly defaultScope?: VerbTypingScope;
  readonly onQuickNote?: (target: ActiveNoteTarget) => void;
}

const INIT_TYPING = {
  idx: 0,
  pickedGroup: null as 1 | 2 | 3 | null,
  input: '',
  status: 'idle' as 'idle' | 'correct' | 'wrong',
  correctCount: 0,
  retries: [] as VerbConjugationItem[],
  retriedIds: [] as string[]
};

function TypingCompleteCard({
  formLabel,
  correctCount,
  total,
  onRestart
}: {
  formLabel: string;
  correctCount: number;
  total: number;
  onRestart: () => void;
}) {
  return (
    <div className="rounded-xl border border-[var(--ux-mint)]/35 bg-[var(--ux-surface-2)] p-4 text-center space-y-2">
      <p className="text-sm font-extrabold text-[var(--ux-mint)]">
        Hoàn thành lượt chia {formLabel}: {correctCount}/{total} câu đúng!
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Luyện lại lượt mới
      </button>
    </div>
  );
}

function TypingVerbBanner(p: {
  current: VerbConjugationItem;
  idx: number;
  total: number;
  correctCount: number;
  retryCount: number;
}) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[var(--ux-ink-2)]">
        <span className="inline-flex items-center gap-1 text-[var(--ux-accent)]">
          <Sparkles className="h-3.5 w-3.5" /> Từ {p.idx + 1}/{p.total} (Bài {p.current.lessonId})
        </span>
        <span>
          Đúng: {p.correctCount} • Ôn lại: {p.retryCount}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface)] px-3.5 py-2.5">
        <div>
          <p className="font-jp text-lg font-extrabold">
            {formatJaWithKana(p.current.kanji, p.current.masu)}
          </p>
          <p className="text-xs font-semibold text-[var(--ux-ink-2)]">
            Nghĩa: {p.current.meaningVi}
          </p>
        </div>
        <AudioButton text={p.current.masu} size="sm" label="" />
      </div>
    </>
  );
}

function TypingActiveCard(p: {
  current: VerbConjugationItem;
  form: TypingVerbForm;
  lessonId?: number;
  st: typeof INIT_TYPING;
  total: number;
  onPickGroup: (g: 1 | 2 | 3) => void;
  onChangeInput: (val: string) => void;
  onCheck: () => void;
  onNext: () => void;
  onQuickNote?: (t: ActiveNoteTarget) => void;
}) {
  return (
    <div className="space-y-2.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3.5">
      <TypingVerbBanner
        current={p.current}
        idx={p.st.idx}
        total={p.total}
        correctCount={p.st.correctCount}
        retryCount={p.st.retries.length}
      />
      <Step1GroupSelector
        verb={p.current}
        pickedGroup={p.st.pickedGroup}
        onPickGroup={p.onPickGroup}
      />
      {p.st.pickedGroup !== null && (
        <Step2TypingSection
          verb={p.current}
          form={p.form}
          lessonId={p.lessonId}
          input={p.st.input}
          status={p.st.status}
          onChangeInput={p.onChangeInput}
          onCheck={p.onCheck}
          onNext={p.onNext}
          onQuickNote={p.onQuickNote}
        />
      )}
    </div>
  );
}

function useVerbTypingSession(
  lessonId: number | undefined,
  defaultForm: TypingVerbForm,
  defaultScope?: VerbTypingScope
) {
  const [scope, setScope] = useState<VerbTypingScope>(
    defaultScope ?? (lessonId !== undefined ? 'lesson-with-exceptions' : 'all-n5')
  );
  const [form, setForm] = useState<TypingVerbForm>(defaultForm);
  const basePool = useMemo(() => buildVerbTypingPool(scope, lessonId), [scope, lessonId]);
  const [st, setSt] = useState(INIT_TYPING);
  const queue = [...basePool, ...st.retries];
  const current = queue[st.idx];
  const reset = (s?: VerbTypingScope, f?: TypingVerbForm) => {
    if (s) setScope(s);
    if (f) setForm(f);
    setSt(INIT_TYPING);
  };
  const checkStep2 = () => {
    if (!current || !st.input.trim() || st.status !== 'idle') return;
    const ok = checkVerbTypingAnswer(st.input, current, form).isCorrect;
    const addRetry =
      (st.pickedGroup !== current.group || !ok) && !st.retriedIds.includes(current.id);
    setSt((p) => ({
      ...p,
      status: ok ? 'correct' : 'wrong',
      correctCount: p.correctCount + (ok ? 1 : 0),
      retries: addRetry ? [...p.retries, current] : p.retries,
      retriedIds: addRetry ? [...p.retriedIds, current.id] : p.retriedIds
    }));
  };
  return { scope, form, st, setSt, queue, current, reset, checkStep2 };
}

/**
 * Unified 2-step verb conjugation drill: shows 3-group lecture upfront, enforces Group identification (Step 1) before Romaji/Japanese conjugation input (Step 2), covers Group 2 exceptions + full N5 verb pool, and re-queues missed verbs.
 */
export function VerbTypingDrill(props: VerbTypingDrillProps) {
  const { lessonId, defaultForm = 'te', defaultScope, onQuickNote } = props;
  const s = useVerbTypingSession(lessonId, defaultForm, defaultScope);
  const lessonLen = useMemo(
    () =>
      lessonId !== undefined ? buildVerbTypingPool('lesson-with-exceptions', lessonId).length : 0,
    [lessonId]
  );
  const allN5Len = useMemo(() => buildVerbTypingPool('all-n5').length, []);
  return (
    <div className="space-y-3">
      <LecturePanel form={s.form} />
      <ScopeAndFormBar
        lessonId={lessonId}
        scope={s.scope}
        form={s.form}
        lessonPoolLen={lessonLen}
        allN5Len={allN5Len}
        onScope={(v) => s.reset(v)}
        onForm={(v) => s.reset(undefined, v)}
      />
      {!s.current ? (
        <TypingCompleteCard
          formLabel={TYPING_FORM_LECTURES[s.form].label}
          correctCount={s.st.correctCount}
          total={s.queue.length}
          onRestart={() => s.reset()}
        />
      ) : (
        <TypingActiveCard
          current={s.current}
          form={s.form}
          lessonId={lessonId}
          st={s.st}
          total={s.queue.length}
          onPickGroup={(g) => s.setSt((p) => ({ ...p, pickedGroup: g }))}
          onChangeInput={(val) => s.setSt((p) => ({ ...p, input: val }))}
          onCheck={s.checkStep2}
          onNext={() =>
            s.setSt((p) => ({ ...p, idx: p.idx + 1, pickedGroup: null, input: '', status: 'idle' }))
          }
          onQuickNote={onQuickNote}
        />
      )}
    </div>
  );
}
