import { useMemo, useState } from 'react';
import { Award, FileCheck2, ShieldAlert, Shuffle, Sparkles } from 'lucide-react';
import { PlacementChecklistPanel } from '../../components/PlacementChecklistPanel';
import { buildJlptMockPapers, MOCK_EXAM_SET_COUNT } from '../../core/exam/jlpt-n5-generator';
import {
  buildCumulativePlacementExam,
  buildLessonPlacementExam
} from '../../core/exam/jlpt-placement-builder';
import { JLPT_2024_07_REFERENCE_EXAM } from '../../data/exams/jlpt-2024-reference';
import { GWB_REVIEW_100_EXAM } from '../../data/exams/gwb-review-100';
import type { ExamPaper } from '../../types/exam';
import type { LessonProgress, StudyDatabaseState } from '../../types/progress';
import { GwbReviewCard } from './GwbReviewCard';

interface JlptExamHubProps {
  readonly db: StudyDatabaseState;
  readonly onStartPaper: (paper: ExamPaper) => void;
}

function ReferenceExamHero({ bestScore, onStart }: { bestScore?: number; onStart: () => void }) {
  const ref = JLPT_2024_07_REFERENCE_EXAM;
  return (
    <div className="apple-hero-dark space-y-2.5 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-white">
          <Award className="h-3 w-3" aria-hidden="true" /> Đề Gốc Tham Khảo • Tháng 7/2024
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-danger)]/20 px-2 py-0.5 text-[11px] font-bold text-[#ff9ea9]">
          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" /> Môi trường Thi Thật
        </span>
      </div>
      <h2 className="text-base font-extrabold">{ref.title}</h2>
      <p className="text-xs text-white/75">{ref.subtitle}</p>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span className="tabular-nums text-xs font-bold text-white/85">
          {bestScore !== undefined ? `Cao nhất: ${bestScore}/${ref.maxScore}` : `43 câu • 60 phút`}
        </span>
        <button
          type="button"
          onClick={onStart}
          className="min-h-10 rounded-full bg-[var(--ux-accent)] px-4 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          Vào phòng Thi Thật
        </button>
      </div>
    </div>
  );
}

function PlacementJumpPanel({
  unlockedUpTo,
  passedLessonTestIds,
  lessonProgress,
  onLaunchLessonTest,
  onLaunchCumulativeTest
}: {
  unlockedUpTo: number;
  passedLessonTestIds: readonly number[];
  lessonProgress: Readonly<Record<number, LessonProgress>>;
  onLaunchLessonTest: (sourceLessonId: number, goalTargetLesson: number, variant?: number) => void;
  onLaunchCumulativeTest: (fromLesson: number, goalTargetLesson: number, variant?: number) => void;
}) {
  const [target, setTarget] = useState(Math.min(25, Math.max(2, unlockedUpTo + 1)));
  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2.5">
      <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
        <Sparkles className="h-4 w-4 text-[var(--ux-accent)]" /> Test trình độ & Đánh giá năng lực
        theo từng bài
      </h3>
      <p className="text-xs text-[var(--ux-ink-2)]">
        Mọi bài đều mở học tự do. Chọn bài mục tiêu để làm test từng bài (Bài 1 → Bài {target - 1})
        hoặc test tổng hợp (đạt ≥ 85%).
      </p>
      <select
        aria-label="Chọn bài muốn nhảy tới"
        value={target}
        onChange={(e) => setTarget(Number(e.target.value))}
        className="min-h-10 w-full min-w-0 max-w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3 text-xs font-bold sm:w-auto"
      >
        {Array.from({ length: 24 }, (_, idx) => idx + 2).map((lid) => (
          <option key={lid} value={lid}>
            Muốn học từ Bài {lid} (Test Bài 1 → Bài {lid - 1})
          </option>
        ))}
      </select>
      <PlacementChecklistPanel
        targetLesson={target}
        passedLessonTestIds={passedLessonTestIds}
        lessonProgress={lessonProgress}
        onLaunchLessonTest={onLaunchLessonTest}
        onLaunchCumulativeTest={onLaunchCumulativeTest}
      />
    </section>
  );
}

function MockExamScopeSelect({
  scopeLesson,
  onChangeScope
}: {
  scopeLesson: number;
  onChangeScope: (next: number) => void;
}) {
  return (
    <select
      aria-label="Phạm vi bài ôn thi N5"
      value={scopeLesson}
      onChange={(e) => onChangeScope(Number(e.target.value))}
      className="min-h-10 w-full min-w-0 max-w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3 text-xs font-bold sm:w-auto"
    >
      {Array.from({ length: 25 }, (_, i) => i + 1).map((lid) => (
        <option key={lid} value={lid}>
          {lid === 25 ? 'Full 25 Bài N5' : `Phạm vi: Bài 1 → Bài ${lid}`}
        </option>
      ))}
    </select>
  );
}

function MockExamSetSelect({
  papers,
  selectedSet,
  bestMap,
  onSelect
}: {
  papers: readonly ExamPaper[];
  selectedSet: number;
  bestMap: ReadonlyMap<string, number>;
  onSelect: (idx: number) => void;
}) {
  return (
    <select
      aria-label="Chọn bộ đề luyện thi N5"
      value={selectedSet}
      onChange={(e) => onSelect(Number(e.target.value))}
      className="min-h-10 w-full min-w-0 max-w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3 text-xs font-bold sm:w-auto"
    >
      {papers.map((p, idx) => {
        const b = bestMap.get(p.id);
        const scoreNote = b !== undefined ? ` • Đạt ${b}/${p.maxScore}` : '';
        return (
          <option key={p.id} value={idx}>
            Bộ đề #{idx + 1} ({p.questions.length} câu){scoreNote}
          </option>
        );
      })}
    </select>
  );
}

function MockExamActions({
  currentPaper,
  best,
  onReshuffle,
  onStartPaper
}: {
  currentPaper?: ExamPaper;
  best?: number;
  onReshuffle: () => void;
  onStartPaper: (paper: ExamPaper) => void;
}) {
  return (
    <>
      <button
        type="button"
        onClick={onReshuffle}
        className="inline-flex items-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-bold hover:border-[var(--ux-accent)]"
      >
        <Shuffle className="h-3.5 w-3.5" /> Xáo đề mới
      </button>
      {currentPaper && (
        <button
          type="button"
          onClick={() => onStartPaper(currentPaper)}
          className="rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          {best !== undefined ? `Làm lại (${best}/${currentPaper.maxScore})` : 'Làm đề →'}
        </button>
      )}
    </>
  );
}

function MockExamGrid({
  papers,
  scopeLesson,
  bestMap,
  onChangeScope,
  onReshuffle,
  onStartPaper
}: {
  papers: readonly ExamPaper[];
  scopeLesson: number;
  bestMap: ReadonlyMap<string, number>;
  onChangeScope: (next: number) => void;
  onReshuffle: () => void;
  onStartPaper: (paper: ExamPaper) => void;
}) {
  const [selectedSet, setSelectedSet] = useState(0);
  const currentPaper = papers[selectedSet] ?? papers[0];
  const best = currentPaper ? bestMap.get(currentPaper.id) : undefined;

  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <div>
        <h2 className="text-sm font-extrabold">
          {MOCK_EXAM_SET_COUNT} Bộ Đề Thi N5 Xoay Quanh Kiến Thức Đã Học (Bài 1 → Bài {scopeLesson})
        </h2>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Đủ 6 Mondai chuẩn T7-2024: Đọc Kanji, Chọn Kanji, Từ vựng, Đồng nghĩa, Ngữ pháp ★ & Đọc
          hiểu (tự động xáo câu & đáp án).
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <MockExamScopeSelect scopeLesson={scopeLesson} onChangeScope={onChangeScope} />
        <MockExamSetSelect
          papers={papers}
          selectedSet={selectedSet}
          bestMap={bestMap}
          onSelect={setSelectedSet}
        />
        <MockExamActions
          currentPaper={currentPaper}
          best={best}
          onReshuffle={onReshuffle}
          onStartPaper={onStartPaper}
        />
      </div>
    </section>
  );
}

export function JlptExamHubScreen({ db, onStartPaper }: JlptExamHubProps) {
  const defaultScope = Math.max(db.activeStartLesson ?? 1, db.unlockedUpToLesson ?? 1, 14);
  const [scopeLesson, setScopeLesson] = useState(Math.min(25, defaultScope));
  const [mixSeed, setMixSeed] = useState(0);
  const mockPapers = useMemo(() => buildJlptMockPapers(scopeLesson, mixSeed), [scopeLesson, mixSeed]);
  const bestMap = new Map<string, number>();
  for (const a of db.examAttempts) bestMap.set(a.examId, Math.max(bestMap.get(a.examId) ?? 0, a.score));
  return (
    <div className="space-y-4">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-extrabold">
          <FileCheck2 className="h-5 w-5 text-[var(--ux-accent)]" /> Trung tâm Ôn Thi JLPT N5
        </h1>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Luyện đề chuẩn JLPT T7-2024 (Không Nghe) trong Môi trường Thi Thật chống thoát tab & chụp màn hình.
        </p>
      </div>
      <ReferenceExamHero bestScore={bestMap.get(JLPT_2024_07_REFERENCE_EXAM.id)} onStart={() => onStartPaper(JLPT_2024_07_REFERENCE_EXAM)} />
      <GwbReviewCard bestScore={bestMap.get(GWB_REVIEW_100_EXAM.id)} onStart={() => onStartPaper(GWB_REVIEW_100_EXAM)} />
      <MockExamGrid papers={mockPapers} scopeLesson={scopeLesson} bestMap={bestMap} onChangeScope={setScopeLesson} onReshuffle={() => setMixSeed((s) => s + 1)} onStartPaper={onStartPaper} />
      <PlacementJumpPanel
        unlockedUpTo={db.unlockedUpToLesson ?? 1}
        passedLessonTestIds={db.passedLessonTestIds ?? []}
        lessonProgress={db.lessonProgress}
        onLaunchLessonTest={(src, goal, variant) => onStartPaper(buildLessonPlacementExam(src, goal, variant))}
        onLaunchCumulativeTest={(from, goal, variant) => onStartPaper(buildCumulativePlacementExam(from, goal, variant))}
      />
    </div>
  );
}
