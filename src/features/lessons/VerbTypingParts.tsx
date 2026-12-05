import { useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  PenSquare,
  XCircle
} from 'lucide-react';
import { classifyVerbHint } from '../../core/conjugation/conjugation-engine';
import {
  ALL_TYPING_FORMS,
  checkVerbTypingAnswer,
  explainVerbConjugationStep,
  toTypingKanaPreview,
  TYPING_FORM_LECTURES,
  type TypingVerbForm,
  type VerbTypingScope
} from '../../core/conjugation/verb-typing-engine';
import type { VerbConjugationItem } from '../../data/conjugation';
import type { ActiveNoteTarget } from '../../types/navigation';

export function LecturePanel({ form }: { readonly form: TypingVerbForm }) {
  const [open, setOpen] = useState(true);
  const meta = TYPING_FORM_LECTURES[form];
  return (
    <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs space-y-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between text-left font-extrabold text-amber-800 dark:text-amber-300"
      >
        <span className="flex items-center gap-1.5">
          <BookOpenCheck className="h-3.5 w-3.5 shrink-0" /> Bài giảng trước khi làm: Nhóm I / II /
          III → {meta.label}
        </span>
        {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>
      {open && (
        <ul className="space-y-1.5 text-[var(--ux-ink-2)] leading-relaxed">
          <li>
            <strong className="text-[var(--ux-ink)]">Nhóm I:</strong> {meta.group1Rule}
          </li>
          <li>
            <strong className="text-[var(--ux-ink)]">Nhóm II (gồm Ngoại lệ cột い):</strong>{' '}
            {meta.group2Rule}
          </li>
          <li>
            <strong className="text-[var(--ux-ink)]">Nhóm III:</strong> {meta.group3Rule}
          </li>
        </ul>
      )}
    </div>
  );
}

function ScopeButtonsRow(p: {
  lessonId?: number;
  scope: VerbTypingScope;
  lessonPoolLen: number;
  allN5Len: number;
  cls: (active: boolean) => string;
  onScope: (s: VerbTypingScope) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {p.lessonId !== undefined && (
        <button
          type="button"
          onClick={() => p.onScope('lesson-with-exceptions')}
          className={p.cls(p.scope === 'lesson-with-exceptions')}
        >
          Bài {p.lessonId} + Ngoại lệ Nhóm II ({p.lessonPoolLen} từ)
        </button>
      )}
      <button
        type="button"
        onClick={() => p.onScope('all-n5')}
        className={p.cls(p.scope === 'all-n5')}
      >
        Toàn bộ từ vựng N5 ({p.allN5Len} từ)
      </button>
      <button
        type="button"
        onClick={() => p.onScope('exceptions-only')}
        className={p.cls(p.scope === 'exceptions-only')}
      >
        Chỉ Ngoại lệ (I/II/III)
      </button>
    </div>
  );
}

export function ScopeAndFormBar(p: {
  lessonId?: number;
  scope: VerbTypingScope;
  form: TypingVerbForm;
  lessonPoolLen: number;
  allN5Len: number;
  onScope: (s: VerbTypingScope) => void;
  onForm: (f: TypingVerbForm) => void;
}) {
  const cls = (active: boolean) =>
    `rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
      active
        ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
        : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'
    }`;
  return (
    <div className="space-y-2 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-2.5">
      <ScopeButtonsRow {...p} cls={cls} />
      <div className="flex flex-wrap gap-1">
        {ALL_TYPING_FORMS.map((f) => (
          <button key={f} type="button" onClick={() => p.onForm(f)} className={cls(p.form === f)}>
            {TYPING_FORM_LECTURES[f].shortBadge}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Step1GroupSelector({
  verb,
  pickedGroup,
  onPickGroup
}: {
  readonly verb: VerbConjugationItem;
  readonly pickedGroup: 1 | 2 | 3 | null;
  readonly onPickGroup: (g: 1 | 2 | 3) => void;
}) {
  const hint = classifyVerbHint(verb.masu);
  const ok = pickedGroup === verb.group;
  const label = verb.group === 1 ? 'I' : verb.group === 2 ? 'II' : 'III';
  return (
    <div className="space-y-2 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3">
      <p className="text-xs font-extrabold">Bước 1: Động từ này thuộc Nhóm mấy?</p>
      <div className="flex flex-wrap gap-2">
        {([1, 2, 3] as const).map((g) => {
          const tone =
            pickedGroup === null
              ? 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] hover:border-[var(--ux-accent)]'
              : g === verb.group
                ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
                : pickedGroup === g
                  ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/15 text-[var(--ux-danger)]'
                  : 'opacity-45 border-[var(--ux-line)]';
          return (
            <button
              key={g}
              type="button"
              disabled={pickedGroup !== null}
              onClick={() => onPickGroup(g)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${tone}`}
            >
              Nhóm {g === 1 ? 'I' : g === 2 ? 'II' : 'III'}
            </button>
          );
        })}
      </div>
      {pickedGroup !== null && (
        <p
          className={`text-xs font-bold ${ok ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-danger)]'}`}
        >
          {ok ? '✓ Chuẩn xác! ' : `✗ Chưa đúng — đây là Nhóm ${label}. `}
          <span className="font-normal text-[var(--ux-ink-2)]">{verb.noteVi ?? hint.tipVi}</span>
        </p>
      )}
    </div>
  );
}

function TypingFeedbackBox(p: {
  verb: VerbConjugationItem;
  form: TypingVerbForm;
  lessonId?: number;
  status: 'correct' | 'wrong';
  expectedKana: string;
  expectedKanji: string | null;
  onQuickNote?: (t: ActiveNoteTarget) => void;
}) {
  const formLabel = TYPING_FORM_LECTURES[p.form].label;
  const shown =
    p.expectedKanji && p.expectedKanji !== p.expectedKana
      ? `${p.expectedKanji} (${p.expectedKana})`
      : p.expectedKana;
  return (
    <div className="space-y-2 rounded-xl bg-[var(--ux-surface-2)] p-3 text-xs">
      <p
        className={`flex items-center gap-1.5 font-extrabold ${
          p.status === 'correct' ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-danger)]'
        }`}
      >
        {p.status === 'correct' ? (
          <CheckCircle2 className="h-4 w-4" />
        ) : (
          <XCircle className="h-4 w-4" />
        )}
        {p.status === 'correct' ? 'Chính xác!' : `Đáp án chuẩn: ${shown}`}
      </p>
      <p className="text-[var(--ux-ink-2)]">{explainVerbConjugationStep(p.verb, p.form)}</p>
      {p.onQuickNote && (
        <button
          type="button"
          onClick={() =>
            p.onQuickNote?.({
              anchorType: 'grammar',
              anchorId: `vtype-${p.verb.id}-${p.form}`,
              lessonId: p.lessonId ?? p.verb.lessonId,
              defaultTitle: `${p.verb.masu} → ${p.expectedKana} (${formLabel})`
            })
          }
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--ux-line)] px-2.5 py-1 text-[11px] font-bold hover:text-[var(--ux-accent)]"
        >
          <PenSquare className="h-3 w-3" /> + Note lại
        </button>
      )}
    </div>
  );
}

function Step2InputRow(p: {
  input: string;
  status: 'idle' | 'correct' | 'wrong';
  onChangeInput: (val: string) => void;
  onCheck: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={p.input}
        onChange={(e) => p.onChangeInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && (p.status === 'idle' ? p.onCheck() : p.onNext())}
        placeholder="VD: okite / おきて / 起きて..."
        className="font-jp flex-1 rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3 py-2 text-sm font-bold"
      />
      <button
        type="button"
        onClick={p.status === 'idle' ? p.onCheck : p.onNext}
        className="rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
      >
        {p.status === 'idle' ? 'Kiểm tra' : 'Tiếp theo'}
      </button>
    </div>
  );
}

export function Step2TypingSection(p: {
  verb: VerbConjugationItem;
  form: TypingVerbForm;
  lessonId?: number;
  input: string;
  status: 'idle' | 'correct' | 'wrong';
  onChangeInput: (val: string) => void;
  onCheck: () => void;
  onNext: () => void;
  onQuickNote?: (target: ActiveNoteTarget) => void;
}) {
  const preview = toTypingKanaPreview(p.input);
  const res = checkVerbTypingAnswer(p.input, p.verb, p.form);
  return (
    <div className="space-y-2 rounded-xl border border-[var(--ux-accent)]/35 bg-[var(--ux-surface)] p-3">
      <p className="text-xs font-extrabold">
        Bước 2: Nhập cách chia sang{' '}
        <span className="text-[var(--ux-accent)]">{TYPING_FORM_LECTURES[p.form].label}</span> (gõ
        Tiếng Nhật hoặc Romaji):
      </p>
      <Step2InputRow
        input={p.input}
        status={p.status}
        onChangeInput={p.onChangeInput}
        onCheck={p.onCheck}
        onNext={p.onNext}
      />
      {preview && p.status === 'idle' && (
        <p className="text-[11px] font-semibold text-[var(--ux-ink-2)]">
          Chuyển sang Kana:{' '}
          <span className="font-jp font-extrabold text-[var(--ux-accent)]">{preview}</span>
        </p>
      )}
      {p.status !== 'idle' && (
        <TypingFeedbackBox
          verb={p.verb}
          form={p.form}
          lessonId={p.lessonId}
          status={p.status}
          expectedKana={res.expectedKana}
          expectedKanji={res.expectedKanji}
          onQuickNote={p.onQuickNote}
        />
      )}
    </div>
  );
}
