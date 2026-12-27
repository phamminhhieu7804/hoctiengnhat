import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ClipboardCheck, Layers, ShieldCheck } from 'lucide-react';
import {
  buildLessonPassExamSets,
  type LessonPassExamSet
} from '../../core/grammar/lesson-pass-builder';
import { N5_VERB_CONJUGATIONS } from '../../data/conjugation';
import { getExamsByLesson } from '../../data/exams';
import type { ExamPaper } from '../../types/exam';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import { PassQuizRunner } from './LessonPassRunner';

interface LessonPassStepProps {
  readonly lessonId: number;
  readonly db: StudyDatabaseState;
  readonly progress: LessonProgress | undefined;
  readonly onOpenExam: (examId: string) => void;
  readonly onPassLessonTest: (lessonId: number) => void;
}

function ChecklistGrid({
  lessonId,
  db,
  progress,
  examDone
}: {
  lessonId: number;
  db: StudyDatabaseState;
  progress: LessonProgress | undefined;
  examDone: boolean;
}) {
  const hasVerbs = N5_VERB_CONJUGATIONS.some((v) => v.lessonId === lessonId);
  const verbDone = !hasVerbs || (db.masteredVerbLessons ?? []).includes(lessonId);
  const readingDone = (db.completedReadingIds ?? []).includes(
    `read-l${String(lessonId).padStart(2, '0')}`
  );
  const vocabDone =
    Boolean(progress?.passedFullLesson) || (progress?.passedChunksJaToVi.length ?? 0) > 0;
  const passDone = (db.passedLessonTestIds ?? []).includes(lessonId);
  const items = [
    { label: 'Từ vựng / Kanji', ok: vocabDone || Boolean(progress?.passedKanji) },
    ...(hasVerbs ? [{ label: 'Pha 1 Động từ', ok: verbDone }] : []),
    { label: 'Đọc hiểu Bài', ok: readingDone },
    { label: '2 Đề Minna', ok: examDone },
    { label: 'Pass ≥ 95% (Bài 1→' + lessonId + ')', ok: passDone }
  ];
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {items.map((it) => (
        <div
          key={it.label}
          className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
            it.ok
              ? 'border-[var(--ux-mint)]/40 bg-[var(--ux-mint)]/10 text-[var(--ux-mint)]'
              : 'border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
          <span>{it.label}</span>
        </div>
      ))}
    </div>
  );
}

function ExamPairButtons({
  exams,
  progress,
  onOpenExam
}: {
  exams: readonly ExamPaper[];
  progress: LessonProgress | undefined;
  onOpenExam: (id: string) => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {exams.map((ex, i) => {
        const best = i === 0 ? progress?.exam1BestScore : progress?.exam2BestScore;
        const ok = best !== undefined && best >= ex.passScore;
        return (
          <div
            key={ex.id}
            className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg bg-[var(--ux-accent-soft)] px-2 py-0.5 text-[11px] font-bold text-[var(--ux-accent)]">
                Đề {ex.lessonId}.{i + 1}
              </span>
              {best !== undefined && (
                <span
                  className={`text-xs font-extrabold ${ok ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-warn)]'}`}
                >
                  Cao nhất: {best}/{ex.maxScore}
                </span>
              )}
            </div>
            <h4 className="text-sm font-extrabold">{ex.title}</h4>
            <button
              type="button"
              onClick={() => onOpenExam(ex.id)}
              className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--ux-surface-2)] px-4 text-xs font-extrabold hover:border hover:border-[var(--ux-accent)]"
            >
              <ClipboardCheck className="h-4 w-4 text-[var(--ux-accent)]" />
              {best === undefined ? 'Mở đề luyện tập' : 'Làm lại nâng điểm'}
            </button>
          </div>
        );
      })}
    </div>
  );
}

function PassHeaderBanner({
  lessonId,
  alreadyPassed
}: {
  lessonId: number;
  alreadyPassed: boolean;
}) {
  const scopeLabel = lessonId === 1 ? 'Bài 1' : `Bài 1 → Bài ${lessonId}`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
          <ShieldCheck className="h-4 w-4 text-[var(--ux-accent)]" /> Kiểm tra tổng hợp Pass Bài{' '}
          {lessonId}
        </h3>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Tổng hợp kiến thức tích lũy <strong>{scopeLabel}</strong> • Chọn 1 trong 5 bộ đề tách biệt
          (đạt <strong>≥ 95%</strong> mới tính PASS).
        </p>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-xs font-extrabold ${
          alreadyPassed
            ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
        }`}
      >
        {alreadyPassed ? '✓ ĐÃ PASS BÀI' : 'Chưa đạt (≥ 95%)'}
      </span>
    </div>
  );
}

function ExamSetSelector({
  sets,
  activeSetIdx,
  triedSets,
  onSelectSet
}: {
  sets: readonly LessonPassExamSet[];
  activeSetIdx: number;
  triedSets: ReadonlySet<number>;
  onSelectSet: (idx: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="flex items-center gap-1 text-[11px] font-bold text-[var(--ux-ink-2)]">
        <Layers className="h-3.5 w-3.5 text-[var(--ux-accent)]" /> 5 Bộ đề chuẩn bị sẵn (chuyển bộ
        khác nếu làm lại):
      </p>
      <div className="flex flex-wrap gap-1.5">
        {sets.map((s) => {
          const isCur = s.setIndex === activeSetIdx;
          const tried = triedSets.has(s.setIndex);
          return (
            <button
              key={s.setIndex}
              type="button"
              onClick={() => onSelectSet(s.setIndex)}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
                isCur
                  ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
                  : tried
                    ? 'border border-[var(--ux-line)] bg-[var(--ux-surface-3)] text-[var(--ux-ink-2)]'
                    : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] hover:border-[var(--ux-accent)]'
              }`}
            >
              {s.label} {tried ? '• Đã làm' : ''}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PassSetupSection({
  lessonId,
  db,
  progress,
  examDone,
  alreadyPassed,
  examSets,
  activeSetIdx,
  triedSets,
  curSet,
  onLaunch
}: {
  lessonId: number;
  db: StudyDatabaseState;
  progress: LessonProgress | undefined;
  examDone: boolean;
  alreadyPassed: boolean;
  examSets: readonly LessonPassExamSet[];
  activeSetIdx: number;
  triedSets: ReadonlySet<number>;
  curSet: LessonPassExamSet;
  onLaunch: (idx: number) => void;
}) {
  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <PassHeaderBanner lessonId={lessonId} alreadyPassed={alreadyPassed} />
      <ChecklistGrid lessonId={lessonId} db={db} progress={progress} examDone={examDone} />
      <ExamSetSelector
        sets={examSets}
        activeSetIdx={activeSetIdx}
        triedSets={triedSets}
        onSelectSet={onLaunch}
      />
      <button
        type="button"
        onClick={() => onLaunch(activeSetIdx)}
        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--ux-accent)] px-4 text-xs font-extrabold text-[var(--ux-accent-ink)]"
      >
        <Award className="h-4 w-4" />
        Bắt đầu {curSet.label} ({curSet.questions.length} câu Bài 1→{lessonId} • Đạt ≥{' '}
        {curSet.passThreshold}/{curSet.questions.length})
      </button>
    </section>
  );
}

const INIT_PASS_UI = { idx: 0, active: false, tried: [] as number[], nonce: 0 };

/**
 * Step 3 consolidated checklist, 2 lesson exams, and 5 pre-built cumulative JLPT Pass Test sets (>95% to pass).
 */
export function LessonPassStep(props: LessonPassStepProps) {
  const { lessonId, db, progress, onOpenExam, onPassLessonTest } = props;
  const exams = getExamsByLesson(lessonId);
  const examDone = (progress?.exam1BestScore ?? 0) >= 8 || (progress?.exam2BestScore ?? 0) >= 8;
  const alreadyPassed = (db.passedLessonTestIds ?? []).includes(lessonId);
  const examSets = useMemo(() => buildLessonPassExamSets(lessonId), [lessonId]);
  const [ui, setUi] = useState(INIT_PASS_UI);
  const curSet = examSets[ui.idx] ?? examSets[0];
  const launchSet = (idx: number) => {
    setUi((p) => ({
      idx,
      active: true,
      nonce: p.nonce + 1,
      tried: p.tried.includes(idx) ? p.tried : [...p.tried, idx]
    }));
  };
  return (
    <div className="space-y-4">
      <PassSetupSection
        lessonId={lessonId}
        db={db}
        progress={progress}
        examDone={examDone}
        alreadyPassed={alreadyPassed}
        examSets={examSets}
        activeSetIdx={ui.idx}
        triedSets={new Set(ui.tried)}
        curSet={curSet}
        onLaunch={launchSet}
      />
      {ui.active && (
        <PassQuizRunner
          key={`${lessonId}-${ui.idx}-${ui.nonce}`}
          lessonId={lessonId}
          setLabel={curSet.label}
          questions={curSet.questions}
          passThreshold={curSet.passThreshold}
          onPassLessonTest={onPassLessonTest}
          onSwitchNextSet={() => launchSet((ui.idx + 1) % examSets.length)}
        />
      )}
      <ExamPairButtons exams={exams} progress={progress} onOpenExam={onOpenExam} />
    </div>
  );
}
