import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { getLessonGuide } from '../../data/guides';
import { getN5KanjiByLesson } from '../../data/kanji';
import { LESSONS } from '../../data/lessons';
import { getReadingByLesson } from '../../data/reading';
import { getVocabByLesson } from '../../data/vocab';
import { LessonHeaderBar } from './LessonHeaderBar';
import { LessonOverviewHub } from './LessonOverviewHub';
import { LessonSectionAdvanceBar } from './LessonSectionAdvanceBar';
import { LessonSectionContent, type LessonDetailScreenProps } from './LessonSectionContent';
import { buildLessonSections, getSectionUnitIds, type LessonSectionId, type LessonSectionMeta } from './lesson-sections';

export type { LessonDetailScreenProps } from './LessonSectionContent';
type ViewMode = 'overview' | LessonSectionId;

function SectionTabStrip({ sections, activeId, onSelect }: { sections: readonly LessonSectionMeta[]; activeId: LessonSectionId; onSelect: (id: LessonSectionId) => void }) {
  const doneCount = sections.filter((s) => s.done).length;
  const pct = Math.round((doneCount / sections.length) * 100);
  return (
    <div className="flex items-center gap-2">
      <nav aria-label="Các phần trong bài học" className="scroll-fade-x flex min-w-0 flex-1 snap-x gap-1.5 pb-0.5 pr-6 lg:pr-0">
        {sections.map((s) => {
          const active = s.id === activeId;
          const tone = active ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)] shadow-xs' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)] hover:border-[var(--ux-accent)]/50';
          return (
            <button key={s.id} type="button" aria-current={active ? 'step' : undefined} onClick={(e) => { e.currentTarget.scrollIntoView?.({ behavior: 'smooth', block: 'nearest', inline: 'center' }); onSelect(s.id); }} className={`inline-flex min-h-9 shrink-0 snap-start items-center gap-1 whitespace-nowrap rounded-full px-3 text-xs font-bold transition lg:px-2.5 lg:text-[11px] ${tone}`}>
              <span>{s.stepNum}. {s.shortLabel}</span>
              {s.done && <CheckCircle2 className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[var(--ux-accent-ink)]' : 'text-[var(--ux-mint)]'}`} aria-hidden="true" />}
            </button>
          );
        })}
      </nav>
      <span className="tabular-nums hidden shrink-0 whitespace-nowrap text-[11px] font-bold text-[var(--ux-mint)] lg:inline">{doneCount}/{sections.length} ({pct}%)</span>
    </div>
  );
}

function persistSectionSideEffects(lessonId: number, sectionId: LessonSectionId, props: LessonDetailScreenProps) {
  if (sectionId === 'kanji-ex') props.onLessonKanjiPassed?.(lessonId);
  if (sectionId === 'grammar') props.onMasterVerbLesson(lessonId);
  if (sectionId === 'grammar-ex') props.onPassTrapDrill(`trap-l${lessonId}`);
  if (sectionId === 'reading') {
    const reading = getReadingByLesson(lessonId);
    if (reading) props.onCompleteReading(reading.id);
  }
}

function useSectionFlow(lessonId: number, props: LessonDetailScreenProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('overview');
  const [manualDone, setManualDone] = useState<ReadonlySet<LessonSectionId>>(() => new Set());
  const sections = buildLessonSections(lessonId, props.db, props.progress, props.completedUnitIds, manualDone);
  const activeIdx = viewMode === 'overview' ? -1 : Math.max(0, sections.findIndex((s) => s.id === viewMode));
  const activeSection = activeIdx >= 0 ? sections[activeIdx] : sections[0];
  const nextSection = activeIdx >= 0 ? sections[activeIdx + 1] : undefined;
  const goToMode = (next: ViewMode) => { setViewMode(next); if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const completeAndNext = () => {
    if (!activeSection.done) {
      setManualDone((prev) => new Set(prev).add(activeSection.id));
      const unitIds = getSectionUnitIds(lessonId, activeSection.id);
      if (unitIds.length > 0) props.onToggleUnits(unitIds, true, activeSection.id === 'pass' ? 45 : 15);
      persistSectionSideEffects(lessonId, activeSection.id, props);
    }
    if (nextSection) goToMode(nextSection.id);
  };
  return { viewMode, sections, activeSection, nextSection, goToSection: (id: LessonSectionId) => goToMode(id), goToOverview: () => goToMode('overview'), completeAndNext };
}

function LessonDetailInner(props: LessonDetailScreenProps) {
  const lesson = LESSONS.find((l) => l.id === props.lessonId) ?? LESSONS[0];
  const guide = getLessonGuide(lesson.id);
  const vocab = getVocabByLesson(lesson.id);
  const kanjiCount = getN5KanjiByLesson(lesson.id).length;
  const flow = useSectionFlow(lesson.id, props);
  useEffect(() => { if (typeof window !== 'undefined' && window.scrollY > 0 && typeof window.scrollTo === 'function') window.scrollTo({ top: 0 }); }, [lesson.id]);
  const meta = `${vocab.length} từ · ${guide?.grammarPoints.length ?? 0} mẫu · ${kanjiCount} Kanji`;
  return (
    <div className="space-y-3">
      <header className="space-y-2.5">
        <LessonHeaderBar lesson={lesson} hoursLabel={guide?.estimatedHoursLabel ?? '3–5g'} subtitleMeta={meta} showFurigana={props.db.settings.defaultShowFurigana} onBack={flow.viewMode === 'overview' ? props.onBack : flow.goToOverview} onToggleFurigana={props.onToggleFurigana} onQuickNote={() => props.onQuickNote({ anchorType: 'lesson', anchorId: `lesson-${lesson.id}`, lessonId: lesson.id, defaultTitle: `Ghi chú ${lesson.title}` })} />
        {flow.viewMode !== 'overview' && <SectionTabStrip sections={flow.sections} activeId={flow.viewMode} onSelect={flow.goToSection} />}
      </header>
      {flow.viewMode === 'overview' ? (
        <LessonOverviewHub lessonId={lesson.id} topic={lesson.topic} vocabCount={vocab.length} sections={flow.sections} onSelectSection={flow.goToSection} onOpenPlacementTest={props.onStartPlacementTest ? () => props.onStartPlacementTest?.(lesson.id) : undefined} />
      ) : (
        <>
          <LessonSectionContent sectionId={flow.viewMode} lesson={lesson} vocab={vocab} props={props} onSelectSection={flow.goToSection} />
          <LessonSectionAdvanceBar current={flow.activeSection} next={flow.nextSection} onNextOnly={() => flow.nextSection && flow.goToSection(flow.nextSection.id)} onCompleteAndNext={flow.completeAndNext} />
        </>
      )}
    </div>
  );
}

/**
 * Lesson Detail screen with clean Overview Hub (Demo 02) and exact 7-button strip on one desktop line (Demo 06).
 */
export function LessonDetailScreen(props: LessonDetailScreenProps) {
  return <LessonDetailInner key={props.lessonId} {...props} />;
}
