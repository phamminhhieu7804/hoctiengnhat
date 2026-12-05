import { useMemo, useState } from 'react';
import { Award, FileCheck2, ShieldAlert, Sparkles } from 'lucide-react';
import { buildJlptMockPapers } from '../../core/exam/jlpt-n5-generator';
import { buildFullPlacementExam } from '../../core/exam/jlpt-placement-builder';
import { JLPT_2024_07_REFERENCE_EXAM } from '../../data/exams/jlpt-2024-reference';
import type { ExamPaper } from '../../types/exam';
import type { StudyDatabaseState } from '../../types/progress';

interface JlptExamHubProps {
  readonly db: StudyDatabaseState;
  readonly onStartPaper: (paper: ExamPaper) => void;
}

function ReferenceExamHero({ bestScore, onStart }: { bestScore?: number; onStart: () => void }) {
  const ref = JLPT_2024_07_REFERENCE_EXAM;
  return (
    <div className="rounded-2xl border border-[var(--ux-accent)]/40 bg-[var(--ux-accent-soft)] p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ux-accent)] px-2.5 py-0.5 text-[11px] font-extrabold text-[var(--ux-accent-ink)]">
          <Award className="h-3 w-3" /> Đề Gốc Tham Khảo • Tháng 7/2024
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--ux-danger)]">
          <ShieldAlert className="h-3.5 w-3.5" /> Môi trường Thi Thật
        </span>
      </div>
      <h2 className="text-sm font-extrabold">{ref.title}</h2>
      <p className="text-xs text-[var(--ux-ink-2)]">{ref.subtitle}</p>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span className="text-xs font-bold">
          {bestScore !== undefined ? `Cao nhất: ${bestScore}/${ref.maxScore}` : `43 câu • 60 phút`}
        </span>
        <button
          type="button"
          onClick={onStart}
          className="rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          Vào phòng Thi Thật
        </button>
      </div>
    </div>
  );
}

function PlacementJumpPanel({
  unlockedUpTo,
  onLaunchPlacement
}: {
  unlockedUpTo: number;
  onLaunchPlacement: (targetLesson: number) => void;
}) {
  const [target, setTarget] = useState(Math.min(25, Math.max(2, unlockedUpTo + 1)));
  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2.5">
      <h3 className="flex items-center gap-1.5 text-sm font-extrabold">
        <Sparkles className="h-4 w-4 text-[var(--ux-accent)]" /> Kiểm Tra Vượt Cấp để chọn bài muốn
        học
      </h3>
      <p className="text-xs text-[var(--ux-ink-2)]">
        Thi FULL 100% Từ vựng + Chữ Hán + Ngữ pháp/Đọc hiểu dạng JLPT (Không Nghe) từ Bài 1 đến Bài{' '}
        {target - 1}. Đạt ≥ 85% để mở khóa học thẳng từ Bài {target} và cập nhật Hôm nay + Lịch
        tuần.
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Chọn bài muốn nhảy tới"
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-2 text-xs font-bold"
        >
          {Array.from({ length: 24 }, (_, idx) => idx + 2).map((lid) => (
            <option key={lid} value={lid}>
              Muốn học từ Bài {lid} (Test Bài 1 → Bài {lid - 1})
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => onLaunchPlacement(target)}
          className="rounded-xl bg-[var(--ux-accent)] px-4 py-2 text-xs font-extrabold text-[var(--ux-accent-ink)]"
        >
          Bắt đầu Test Mở Khóa Bài {target}
        </button>
      </div>
    </section>
  );
}

function MockExamTile({
  paper,
  index,
  best,
  onStart
}: {
  paper: ExamPaper;
  index: number;
  best?: number;
  onStart: () => void;
}) {
  const passed = best !== undefined && best >= paper.passScore;
  return (
    <button
      type="button"
      onClick={onStart}
      className="flex flex-col justify-between rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3.5 text-left hover:border-[var(--ux-accent)] space-y-2"
    >
      <div>
        <span className="text-[10px] font-extrabold uppercase text-[var(--ux-accent)]">
          Bộ đề N5 #{index + 1} • Thi Thật
        </span>
        <h3 className="text-xs font-extrabold">{paper.title}</h3>
      </div>
      <div className="flex items-center justify-between text-[11px] font-bold">
        <span className="text-[var(--ux-ink-2)]">{paper.questions.length} câu</span>
        <span className={passed ? 'text-[var(--ux-mint)]' : 'text-[var(--ux-accent)]'}>
          {best !== undefined ? `${best}/${paper.maxScore}` : 'Làm đề →'}
        </span>
      </div>
    </button>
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
      className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-3 py-1.5 text-xs font-bold"
    >
      {Array.from({ length: 25 }, (_, i) => i + 1).map((lid) => (
        <option key={lid} value={lid}>
          {lid === 25 ? 'Full 25 Bài N5' : `Đã học: Bài 1 → Bài ${lid}`}
        </option>
      ))}
    </select>
  );
}

function MockExamGrid({
  papers,
  scopeLesson,
  bestMap,
  onChangeScope,
  onStartPaper
}: {
  papers: readonly ExamPaper[];
  scopeLesson: number;
  bestMap: ReadonlyMap<string, number>;
  onChangeScope: (next: number) => void;
  onStartPaper: (paper: ExamPaper) => void;
}) {
  return (
    <section className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-extrabold">
            6 Bộ Đề Thi N5 Xoay Quanh Kiến Thức Đã Học (Bài 1 → Bài {scopeLesson})
          </h2>
          <p className="text-xs text-[var(--ux-ink-2)]">
            Đủ 6 Mondai chuẩn T7-2024: Đọc Kanji, Viết Kanji, Từ vựng, Đồng nghĩa, Ngữ pháp ★ & Đọc
            hiểu.
          </p>
        </div>
        <MockExamScopeSelect scopeLesson={scopeLesson} onChangeScope={onChangeScope} />
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {papers.map((p, idx) => (
          <MockExamTile
            key={p.id}
            paper={p}
            index={idx}
            best={bestMap.get(p.id)}
            onStart={() => onStartPaper(p)}
          />
        ))}
      </div>
    </section>
  );
}

export function JlptExamHubScreen({ db, onStartPaper }: JlptExamHubProps) {
  const defaultScope = Math.max(db.activeStartLesson ?? 1, db.unlockedUpToLesson ?? 1, 14);
  const [scopeLesson, setScopeLesson] = useState(Math.min(25, defaultScope));
  const mockPapers = useMemo(() => buildJlptMockPapers(scopeLesson), [scopeLesson]);
  const bestMap = new Map<string, number>();
  for (const a of db.examAttempts)
    bestMap.set(a.examId, Math.max(bestMap.get(a.examId) ?? 0, a.score));

  return (
    <div className="space-y-4">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-extrabold">
          <FileCheck2 className="h-5 w-5 text-[var(--ux-accent)]" /> Trung tâm Ôn Thi JLPT N5
        </h1>
        <p className="text-xs text-[var(--ux-ink-2)]">
          Luyện đề chuẩn JLPT T7-2024 (Không Nghe) trong Môi trường Thi Thật chống thoát tab & chụp
          màn hình.
        </p>
      </div>
      <ReferenceExamHero
        bestScore={bestMap.get(JLPT_2024_07_REFERENCE_EXAM.id)}
        onStart={() => onStartPaper(JLPT_2024_07_REFERENCE_EXAM)}
      />
      <MockExamGrid
        papers={mockPapers}
        scopeLesson={scopeLesson}
        bestMap={bestMap}
        onChangeScope={setScopeLesson}
        onStartPaper={onStartPaper}
      />
      <PlacementJumpPanel
        unlockedUpTo={db.unlockedUpToLesson ?? 1}
        onLaunchPlacement={(target) => onStartPaper(buildFullPlacementExam(target))}
      />
    </div>
  );
}
