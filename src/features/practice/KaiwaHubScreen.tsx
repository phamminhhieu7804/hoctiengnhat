import { useState } from 'react';
import { Globe2, MessageSquare } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { getLessonGuide } from '../../data/guides';
import { LESSONS } from '../../data/lessons';
import type { LessonGuideData } from '../../types/curriculum';
import type { StudyDatabaseState } from '../../types/progress';
import { AiCompanionPanel } from '../ai-analytics/AiCompanionPanel';

function KaiwaDialogueBox({ guide }: { guide: LessonGuideData }) {
  return (
    <div className="space-y-2.5">
      <p className="text-xs font-bold text-[var(--ux-ink-2)]">
        {guide.dialogue.titleVi} — {guide.dialogue.contextVi}
      </p>
      {guide.dialogue.lines.map((line, i) => (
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

function KaiwaCultureSection({ guide }: { guide: LessonGuideData }) {
  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2.5">
      <h3 className="flex items-center gap-2 text-sm font-extrabold">
        <Globe2 className="h-4 w-4 text-[var(--ux-accent)]" /> {guide.cultureTopicTitle}
      </h3>
      {guide.cultureItems.map((c) => (
        <div key={c.termJa} className="rounded-xl bg-[var(--ux-surface-2)] p-3 text-xs">
          <p className="font-jp font-bold text-[var(--ux-accent)]">{c.termJa}</p>
          <p className="mt-0.5 text-[var(--ux-ink-2)]">{c.meaningVi}</p>
        </div>
      ))}
    </section>
  );
}

interface KaiwaHubScreenProps {
  readonly state: StudyDatabaseState;
  readonly initialLesson?: number;
  readonly onUpdateAiConfig: (patch: Partial<StudyDatabaseState['aiConfig']>) => void;
}

/**
 * Standalone Kaiwa, Cultural Notes, and AI Tutor hub separated from the lesson pass workflow.
 */
export function KaiwaHubScreen({ state, initialLesson, onUpdateAiConfig }: KaiwaHubScreenProps) {
  const [lessonId, setLessonId] = useState<number>(initialLesson ?? 1);
  const guide = getLessonGuide(lessonId);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent)]">
              <MessageSquare className="h-3 w-3" /> Mục riêng • Kaiwa & Giao tiếp N5
            </span>
            <h2 className="mt-1 text-base font-extrabold">
              Hội thoại thực tế, Văn hóa Nhật & Gia sư AI (Bài 1–25)
            </h2>
          </div>
          <select
            aria-label="Chọn bài Kaiwa"
            value={lessonId}
            onChange={(e) => setLessonId(Number(e.target.value))}
            className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-bold"
          >
            {LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}: {l.topic}
              </option>
            ))}
          </select>
        </div>
        {guide && <KaiwaDialogueBox guide={guide} />}
      </section>
      {guide && <KaiwaCultureSection guide={guide} />}
      <AiCompanionPanel
        config={state.aiConfig}
        defaultLessonId={lessonId}
        mistakes={state.mistakeLogs}
        onUpdateConfig={onUpdateAiConfig}
      />
    </div>
  );
}
