import { useEffect, useState } from 'react';
import { CheckCircle2, LayoutGrid } from 'lucide-react';
import { getLessonGuide } from '../../data/guides';
import { LESSONS } from '../../data/lessons';
import { getReadingByLesson } from '../../data/reading';
import { getVocabByLesson } from '../../data/vocab';
import { LessonHeaderBar } from './LessonHeaderBar';
import { LessonOverviewHub } from './LessonOverviewHub';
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
type ViewMode = 'overview' | LessonSectionId;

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
      className={`inline-flex min-h-10 shrink-0 snap-start items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-bold transition lg:px-3 ${tone}`}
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
  onOpenOverview,
  onSelect
}: {
  sections: readonly LessonSectionMeta[];
  activeId: ViewMode;
  onOpenOverview: () => void;
  onSelect: (id: LessonSectionId) => void;
}) {
  return (
    <nav
      aria-label="Các phần trong bài học"
      className="scroll-fade-x flex snap-x gap-1.5 pb-1 pr-6 lg:flex-wrap lg:overflow-visible lg:pr-0 lg:[mask-image:none]"
    >
      <button
        type="button"
        onClick={onOpenOverview}
        aria-label="Tổng quan 7 bước"
        className={`inline-flex min-h-10 shrink-0 snap-start items-center gap-1 whitespace-nowrap rounded-full px-3 text-xs font-bold transition lg:px-2.5 ${
          activeId === 'overview'
            ? 'bg-[var(--ux-ink)] text-[var(--ux-page)]'
            : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Tổng quan</span>
      </button>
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
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [manualDone, setManualDone] = useState<ReadonlySet<LessonSectionId>>(() => new Set());
  const sections = buildLessonSections(
    lessonId,
    props.db,
    props.progress,
    props.completedUnitIds,
    manualDone
  );
  const activeIdx =
    viewMode === 'overview'
      ? -1
      : Math.max(
          0,
          sections.findIndex((s) => s.id === viewMode)
        );
  const activeSection = activeIdx >= 0 ? sections[activeIdx] : sections[0];
  const nextSection = activeIdx >= 0 ? sections[activeIdx + 1] : undefined;

  const goToMode = (next: ViewMode) => {
    setViewMode(next);
    scrollTopSmooth();
  };
  const completeAndNext = () => {
    if (!activeSection.done) {
      setManualDone((prev) => new Set(prev).add(activeSection.id));
      const unitIds = getSectionUnitIds(lessonId, activeSection.id);
      if (unitIds.length > 0)
        props.onToggleUnits(unitIds, true, activeSection.id === 'pass' ? 45 : 15);
      persistSectionSideEffects(lessonId, activeSection.id, props);
    }
    if (nextSection) goToMode(nextSection.id);
  };
  return {
    viewMode,
    sections,
    activeSection,
    nextSection,
    goToSection: (id: LessonSectionId) => goToMode(id),
    goToOverview: () => goToMode('overview'),
    completeAndNext
  };
}

function LessonHeaderBlock({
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
        onBack={flow.viewMode === 'overview' ? props.onBack : flow.goToOverview}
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
        activeId={flow.viewMode}
        onOpenOverview={flow.goToOverview}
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

function LessonActiveBody({
  flow,
  lesson,
  vocab,
  props
}: {
  flow: ReturnType<typeof useSectionFlow>;
  lesson: (typeof LESSONS)[number];
  vocab: ReturnType<typeof getVocabByLesson>;
  props: LessonDetailScreenProps;
}) {
  if (flow.viewMode === 'overview') {
    return (
      <LessonOverviewHub
        lessonId={lesson.id}
        topic={lesson.topic}
        vocabCount={vocab.length}
        sections={flow.sections}
        onSelectSection={flow.goToSection}
        onOpenPlacementTest={
          props.onStartPlacementTest ? () => props.onStartPlacementTest?.(lesson.id) : undefined
        }
      />
    );
  }
  return (
    <>
      <LessonSectionContent
        sectionId={flow.viewMode}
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
    </>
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
    )
      window.scrollTo({ top: 0 });
  }, [lesson.id]);
  return (
    <div className="space-y-4">
      <LessonHeaderBlock
        lesson={lesson}
        hoursLabel={guide?.estimatedHoursLabel ?? '3–5g'}
        props={props}
        flow={flow}
      />
      <LessonActiveBody flow={flow} lesson={lesson} vocab={vocab} props={props} />
    </div>
  );
}

/**
 * Lesson Detail screen with 7-step Overview Hub and separated per-part tabs.
 */
export function LessonDetailScreen(props: LessonDetailScreenProps) {
  return <LessonDetailInner key={props.lessonId} {...props} />;
}
