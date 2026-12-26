import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { getLessonGuide } from '../../data/guides';
import { LESSONS } from '../../data/lessons';
import { getReadingByLesson } from '../../data/reading';
import { getVocabByLesson } from '../../data/vocab';
import { LessonHeaderBar } from './LessonHeaderBar';
import { LessonSectionAdvanceBar } from './LessonSectionAdvanceBar';
import { LessonSectionContent, type LessonDetailScreenProps } from './LessonSectionContent';
import { LessonSyncBar } from './LessonSyncBar';
import {
  buildLessonSections,
  getSectionUnitIds,
  type LessonSectionId,
  type LessonSectionMeta
} from './lesson-sections';

export type { LessonDetailScreenProps } from './LessonSectionContent';

function SectionTabButton({
  s,
  active,
  onSelect
}: {
  s: LessonSectionMeta;
  active: boolean;
  onSelect: (id: LessonSectionId) => void;
}) {
  const tone = active
    ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)] shadow-xs'
    : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)] hover:border-[var(--ux-accent)]/50';
  return (
    <button
      type="button"
      aria-current={active ? 'step' : undefined}
      onClick={(e) => {
        e.currentTarget.scrollIntoView?.({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
        onSelect(s.id);
      }}
      className={`inline-flex min-h-10 shrink-0 snap-start items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-bold transition ${tone}`}
    >
      <span>
        {s.stepNum}. {s.shortLabel}
      </span>
      {s.done && (
        <CheckCircle2
          className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[var(--ux-accent-ink)]' : 'text-[var(--ux-mint)]'}`}
          aria-hidden="true"
        />
      )}
    </button>
  );
}

function SectionTabStrip({
  sections,
  activeId,
  onSelect
}: {
  sections: readonly LessonSectionMeta[];
  activeId: LessonSectionId;
  onSelect: (id: LessonSectionId) => void;
}) {
  return (
    <nav
      aria-label="Các phần trong bài học"
      className="scroll-fade-x flex gap-1.5 pb-1 pr-6 snap-x"
    >
      {sections.map((s) => (
        <SectionTabButton key={s.id} s={s} active={s.id === activeId} onSelect={onSelect} />
      ))}
    </nav>
  );
}

function persistSectionSideEffects(
  lessonId: number,
  sectionId: LessonSectionId,
  props: LessonDetailScreenProps
) {
  if (sectionId === 'kanji-ex') props.onLessonKanjiPassed?.(lessonId);
  if (sectionId === 'grammar') props.onMasterVerbLesson(lessonId);
  if (sectionId === 'grammar-ex') props.onPassTrapDrill(`trap-l${lessonId}`);
  if (sectionId === 'reading') {
    const reading = getReadingByLesson(lessonId);
    if (reading) props.onCompleteReading(reading.id);
  }
}

function scrollTopSmooth() {
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function useSectionFlow(lessonId: number, props: LessonDetailScreenProps) {
  const [sectionId, setSectionId] = useState<LessonSectionId>('vocab');
  const [manualDone, setManualDone] = useState<ReadonlySet<LessonSectionId>>(() => new Set());
  const sections = buildLessonSections(
    lessonId,
    props.db,
    props.progress,
    props.completedUnitIds,
    manualDone
  );
  const activeIdx = Math.max(
    0,
    sections.findIndex((s) => s.id === sectionId)
  );
  const activeSection = sections[activeIdx] ?? sections[0];
  const nextSection = sections[activeIdx + 1];

  const markSectionDone = (target: LessonSectionMeta, done: boolean) => {
    setManualDone((prev) => {
      const next = new Set(prev);
      if (done) next.add(target.id);
      else next.delete(target.id);
      return next;
    });
    const unitIds = getSectionUnitIds(lessonId, target.id);
    if (unitIds.length > 0) props.onToggleUnits(unitIds, done, target.id === 'pass' ? 45 : 15);
    if (done) persistSectionSideEffects(lessonId, target.id, props);
  };

  const goToSection = (id: LessonSectionId) => {
    setSectionId(id);
    scrollTopSmooth();
  };

  const completeAndNext = () => {
    if (!activeSection.done) markSectionDone(activeSection, true);
    if (nextSection) goToSection(nextSection.id);
  };

  return { sections, activeSection, nextSection, markSectionDone, goToSection, completeAndNext };
}

function LessonDetailHeader({
  lesson,
  hoursLabel,
  props,
  flow
}: {
  lesson: (typeof LESSONS)[number];
  hoursLabel: string;
  props: LessonDetailScreenProps;
  flow: ReturnType<typeof useSectionFlow>;
}) {
  return (
    <header className="space-y-2.5">
      <LessonHeaderBar
        lesson={lesson}
        hoursLabel={hoursLabel}
        showFurigana={props.db.settings.defaultShowFurigana}
        onBack={props.onBack}
        onToggleFurigana={props.onToggleFurigana}
        onQuickNote={() =>
          props.onQuickNote({
            anchorType: 'lesson',
            anchorId: `lesson-${lesson.id}`,
            lessonId: lesson.id,
            defaultTitle: `Ghi chú ${lesson.title}`
          })
        }
      />
      <SectionTabStrip
        sections={flow.sections}
        activeId={flow.activeSection.id}
        onSelect={flow.goToSection}
      />
      <LessonSyncBar
        lessonId={lesson.id}
        progress={props.progress}
        completedUnitIds={props.completedUnitIds}
      />
    </header>
  );
}

function LessonDetailInner(props: LessonDetailScreenProps) {
  const lesson = LESSONS.find((l) => l.id === props.lessonId) ?? LESSONS[0];
  const guide = getLessonGuide(lesson.id);
  const vocab = getVocabByLesson(lesson.id);
  const flow = useSectionFlow(lesson.id, props);
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.scrollY > 0 &&
      typeof window.scrollTo === 'function'
    ) {
      window.scrollTo({ top: 0 });
    }
  }, [lesson.id]);

  return (
    <div className="space-y-4">
      <LessonDetailHeader
        lesson={lesson}
        hoursLabel={guide?.estimatedHoursLabel ?? '3–5g'}
        props={props}
        flow={flow}
      />
      <LessonSectionContent
        sectionId={flow.activeSection.id}
        lesson={lesson}
        vocab={vocab}
        props={props}
        onSelectSection={flow.goToSection}
      />
      <LessonSectionAdvanceBar
        current={flow.activeSection}
        next={flow.nextSection}
        onNextOnly={() => flow.nextSection && flow.goToSection(flow.nextSection.id)}
        onCompleteAndNext={flow.completeAndNext}
      />
    </div>
  );
}

/**
 * Lesson Detail screen with separated per-part tabs and sequential completion-to-next-part progression.
 */
export function LessonDetailScreen(props: LessonDetailScreenProps) {
  return <LessonDetailInner key={props.lessonId} {...props} />;
}
