import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Globe2,
  PenSquare
} from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { getExamsByLesson } from '../../data/exams';
import type {
  GrammarExample,
  GrammarPoint,
  LessonGuideData,
  TrapNote
} from '../../types/curriculum';
import type { ExamPaper } from '../../types/exam';
import type { ActiveNoteTarget } from '../../types/navigation';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import { AiCompanionPanel } from '../ai-analytics/AiCompanionPanel';

function ExampleRow({ ex, showFurigana }: { ex: GrammarExample; showFurigana: boolean }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] p-3">
      <div>
        <p className="font-jp text-xs font-bold">{ex.ja}</p>
        {showFurigana && ex.kana && (
          <p className="font-jp text-[11px] text-[var(--ux-ink-3)]">{ex.kana}</p>
        )}
        <p className="mt-0.5 text-xs text-[var(--ux-ink-2)]">{ex.vi}</p>
      </div>
      <AudioButton text={ex.kana ?? ex.ja} size="sm" label="" />
    </div>
  );
}

function GrammarCard({
  gp,
  index,
  lessonId,
  showFurigana,
  onQuickNote
}: {
  gp: GrammarPoint;
  index: number;
  lessonId: number;
  showFurigana: boolean;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <article className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h4 className="font-jp text-sm font-extrabold text-[var(--ux-accent)]">
            {index + 1}. {gp.pattern}
          </h4>
          <p className="text-xs font-bold">{gp.meaningVi}</p>
        </div>
        <button
          type="button"
          onClick={() =>
            onQuickNote({
              anchorType: 'grammar',
              anchorId: gp.id,
              lessonId,
              defaultTitle: gp.pattern
            })
          }
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--ux-surface-2)] px-2.5 py-1 text-[11px] font-bold hover:text-[var(--ux-accent)]"
        >
          <PenSquare className="h-3 w-3" /> Ghi chú
        </button>
      </div>
      <p className="text-xs leading-relaxed text-[var(--ux-ink-2)]">{gp.explanationVi}</p>
      {gp.examples.map((ex) => (
        <ExampleRow key={ex.ja} ex={ex} showFurigana={showFurigana} />
      ))}
    </article>
  );
}

function TrapNoteCard({
  t,
  lessonId,
  onQuickNote
}: {
  t: TrapNote;
  lessonId: number;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-2 text-xs">
      <div className="flex items-center justify-between gap-2">
        <strong className="text-amber-700 dark:text-amber-300">{t.title}</strong>
        <button
          type="button"
          onClick={() =>
            onQuickNote({
              anchorType: 'grammar',
              anchorId: t.id,
              lessonId,
              defaultTitle: `Bẫy: ${t.title}`
            })
          }
          className="rounded-lg bg-[var(--ux-surface)] px-2 py-1 text-[11px] font-bold"
        >
          + Lưu sổ tay
        </button>
      </div>
      <p className="leading-relaxed">{t.detailVi}</p>
      {(t.wrongExample || t.rightExample) && (
        <div className="font-jp space-y-1 rounded-xl bg-[var(--ux-surface)] p-2.5">
          {t.wrongExample && <p className="text-[var(--ux-danger)]">✗ {t.wrongExample}</p>}
          {t.rightExample && <p className="text-[var(--ux-mint)]">✓ {t.rightExample}</p>}
        </div>
      )}
    </div>
  );
}

export function GrammarAndTrapsStep({
  guide,
  showFurigana,
  onQuickNote
}: {
  guide: LessonGuideData;
  showFurigana: boolean;
  onQuickNote: (target: ActiveNoteTarget) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <h3 className="flex items-center gap-2 text-sm font-extrabold">
          <BookOpen className="h-4 w-4 text-[var(--ux-accent)]" /> Ngữ pháp trọng tâm (
          {guide.grammarPoints.length} mẫu)
        </h3>
        {guide.grammarPoints.map((gp, idx) => (
          <GrammarCard
            key={gp.id}
            gp={gp}
            index={idx}
            lessonId={guide.lessonId}
            showFurigana={showFurigana}
            onQuickNote={onQuickNote}
          />
        ))}
      </div>
      <div className="space-y-2.5">
        <h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-600 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4" /> Ghi chú Bẫy vàng dễ mất điểm
        </h3>
        {guide.trapNotes.map((t) => (
          <TrapNoteCard key={t.id} t={t} lessonId={guide.lessonId} onQuickNote={onQuickNote} />
        ))}
      </div>
    </div>
  );
}

function DialoguePanel({ dialogue }: { dialogue: LessonGuideData['dialogue'] }) {
  return (
    <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <div>
        <span className="text-[11px] font-bold uppercase text-[var(--ux-accent)]">
          Hội thoại thực tế
        </span>
        <h3 className="text-sm font-extrabold">{dialogue.titleVi}</h3>
        <p className="text-xs text-[var(--ux-ink-2)]">{dialogue.contextVi}</p>
      </div>
      {dialogue.lines.map((line, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] p-3"
        >
          <div>
            <span className="text-[11px] font-extrabold text-[var(--ux-accent)]">
              {line.speaker}
            </span>
            {line.ja && <p className="font-jp text-xs font-bold">{line.ja}</p>}
            <p className="text-xs text-[var(--ux-ink-2)]">{line.vi}</p>
          </div>
          {line.ja && <AudioButton text={line.ja} size="sm" label="" />}
        </div>
      ))}
    </div>
  );
}

export function DialogueCultureAiStep({
  guide,
  db,
  onUpdateAiConfig
}: {
  guide: LessonGuideData;
  db: StudyDatabaseState;
  onUpdateAiConfig: (patch: Partial<StudyDatabaseState['aiConfig']>) => void;
}) {
  return (
    <div className="space-y-4">
      <DialoguePanel dialogue={guide.dialogue} />
      <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2.5">
        <h3 className="flex items-center gap-2 text-sm font-extrabold">
          <Globe2 className="h-4 w-4 text-[var(--ux-accent-2)]" /> {guide.cultureTopicTitle}
        </h3>
        {guide.cultureItems.map((c) => (
          <div key={c.termJa} className="rounded-xl bg-[var(--ux-surface-2)] p-3 text-xs">
            <p className="font-jp font-bold">{c.termJa}</p>
            <p className="mt-0.5 text-[var(--ux-ink-2)]">{c.meaningVi}</p>
          </div>
        ))}
      </div>
      <AiCompanionPanel
        config={db.aiConfig}
        defaultLessonId={guide.lessonId}
        mistakes={db.mistakeLogs}
        onUpdateConfig={onUpdateAiConfig}
      />
    </div>
  );
}

function ExamTile({ ex, best, onOpen }: { ex: ExamPaper; best?: number; onOpen: () => void }) {
  const passed = best !== undefined && best >= ex.passScore;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex flex-col justify-between rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 text-left hover:border-[var(--ux-accent)]"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[var(--ux-accent)]">
            <ClipboardCheck className="h-4 w-4" /> {ex.title}
          </span>
          {passed && <CheckCircle2 className="h-4 w-4 text-[var(--ux-mint)]" />}
        </div>
        <p className="mt-1 text-xs text-[var(--ux-ink-2)]">
          {ex.questions.length} câu • {ex.timeLimitMinutes} phút
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-[var(--ux-line)] pt-2.5 text-xs font-bold">
        <span>Cao nhất: {best !== undefined ? `${best}/${ex.maxScore}` : 'Chưa làm'}</span>
        <span className="text-[var(--ux-accent)]">Bắt đầu →</span>
      </div>
    </button>
  );
}

export function LessonExamsStep({
  lessonId,
  progress,
  onOpenExam
}: {
  lessonId: number;
  progress?: LessonProgress;
  onOpenExam: (examId: string) => void;
}) {
  const exams = getExamsByLesson(lessonId);
  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 text-xs text-[var(--ux-ink-2)]">
        Hoàn thành cả 2 đề kiểm tra với tổng điểm ≥ 16/20 (mỗi đề ≥ 8/10) để mở khóa trọn vẹn Bài{' '}
        {lessonId}.
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {exams.map((ex, idx) => (
          <ExamTile
            key={ex.id}
            ex={ex}
            best={idx === 0 ? progress?.exam1BestScore : progress?.exam2BestScore}
            onOpen={() => onOpenExam(ex.id)}
          />
        ))}
      </div>
    </div>
  );
}
