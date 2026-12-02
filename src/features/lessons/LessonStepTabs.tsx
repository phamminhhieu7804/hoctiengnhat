import { CheckCircle2, ClipboardCheck, Globe2 } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { getExamsByLesson } from '../../data/exams';
import type { LessonGuideData } from '../../types/curriculum';
import type { ExamPaper } from '../../types/exam';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import { AiCompanionPanel } from '../ai-analytics/AiCompanionPanel';

export { GrammarAndTrapsStep } from './GrammarTabPanel';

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
          <Globe2 className="h-4 w-4 text-[var(--ux-accent)]" /> {guide.cultureTopicTitle}
        </h3>
        {guide.cultureItems.map((c) => (
          <div key={c.termJa} className="rounded-xl bg-[var(--ux-surface-2)] p-3 text-xs">
            <p className="font-jp font-bold text-[var(--ux-accent)]">{c.termJa}</p>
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

function ExamCardRow({
  paper,
  best,
  onOpen
}: {
  paper: ExamPaper;
  best?: number;
  onOpen: (id: string) => void;
}) {
  const passed = best !== undefined && best >= paper.passScore;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4">
      <div>
        <span className="text-[11px] font-extrabold uppercase text-[var(--ux-accent)]">
          {paper.category === 'lesson-grammar' ? 'Đề x.1 • Ngữ pháp' : 'Đề x.2 • Từ vựng & Kanji'}
        </span>
        <h4 className="text-sm font-extrabold">{paper.title}</h4>
        <p className="text-xs text-[var(--ux-ink-2)]">{paper.subtitle}</p>
      </div>
      <div className="flex items-center gap-2">
        {best !== undefined && (
          <span
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-extrabold ${passed ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-warn)]/15 text-[var(--ux-warn)]'}`}
          >
            {passed && <CheckCircle2 className="h-3.5 w-3.5" />} {best}/{paper.maxScore}
          </span>
        )}
        <button
          type="button"
          onClick={() => onOpen(paper.id)}
          className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          <ClipboardCheck className="h-3.5 w-3.5" /> Làm đề
        </button>
      </div>
    </div>
  );
}

export function LessonExamsStep({
  lessonId,
  progress,
  onOpenExam
}: {
  lessonId: number;
  progress: LessonProgress | undefined;
  onOpenExam: (examId: string) => void;
}) {
  const exams = getExamsByLesson(lessonId);
  return (
    <div className="space-y-3">
      {exams.map((paper, idx) => (
        <ExamCardRow
          key={paper.id}
          paper={paper}
          best={idx === 0 ? progress?.exam1BestScore : progress?.exam2BestScore}
          onOpen={onOpenExam}
        />
      ))}
    </div>
  );
}
