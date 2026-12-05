import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ClipboardCheck, RotateCcw, ShieldCheck } from 'lucide-react';
import { buildLessonPassExam } from '../../core/grammar/grammar-practice-engine';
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
    { label: 'Test Pass Bài JLPT', ok: passDone }
  ];

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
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
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
          <ShieldCheck className="h-4 w-4 text-[var(--ux-accent)]" /> Kiểm tra tổng hợp Pass Bài{' '}
          {lessonId}
        </h3>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Hoàn thành các phần luyện tập rồi làm Bài Test Pass chuẩn JLPT (Từ vựng + Kanji + Ngữ pháp
          + Bẫy ★ + Đọc hiểu).
        </p>
      </div>
      <span
        className={`rounded-full px-3 py-1 text-xs font-extrabold ${
          alreadyPassed
            ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]'
            : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'
        }`}
      >
        {alreadyPassed ? '✓ ĐÃ PASS BÀI' : 'Chưa làm Test Pass'}
      </span>
    </div>
  );
}

/**
 * Step 3 consolidated checklist, 2 lesson exams, and unified JLPT Pass Test verifying whether the lesson is passed.
 */
export function LessonPassStep({
  lessonId,
  db,
  progress,
  onOpenExam,
  onPassLessonTest
}: LessonPassStepProps) {
  const exams = getExamsByLesson(lessonId);
  const examDone = (progress?.exam1BestScore ?? 0) >= 8 || (progress?.exam2BestScore ?? 0) >= 8;
  const alreadyPassed = (db.passedLessonTestIds ?? []).includes(lessonId);
  const [seed, setSeed] = useState(0);
  const [active, setActive] = useState(false);
  const questions = useMemo(() => buildLessonPassExam(lessonId, seed), [lessonId, seed]);
  const passThreshold = Math.ceil(questions.length * 0.7);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
        <PassHeaderBanner lessonId={lessonId} alreadyPassed={alreadyPassed} />
        <ChecklistGrid lessonId={lessonId} db={db} progress={progress} examDone={examDone} />
        <button
          type="button"
          onClick={() => {
            setSeed((s) => s + 1);
            setActive(true);
          }}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--ux-accent)] px-4 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          {active ? <RotateCcw className="h-4 w-4" /> : <Award className="h-4 w-4" />}
          {active
            ? `Tạo đề Pass mới (${questions.length} câu)`
            : alreadyPassed
              ? `Làm lại Bài Test Pass Bài ${lessonId} (${questions.length} câu)`
              : `Bắt đầu Bài Test Pass chuẩn JLPT (${questions.length} câu • Đạt ≥ ${passThreshold})`}
        </button>
      </section>
      {active && (
        <PassQuizRunner
          key={`${lessonId}-${seed}`}
          lessonId={lessonId}
          questions={questions}
          passThreshold={passThreshold}
          onPassLessonTest={onPassLessonTest}
        />
      )}
      <ExamPairButtons exams={exams} progress={progress} onOpenExam={onOpenExam} />
    </div>
  );
}
