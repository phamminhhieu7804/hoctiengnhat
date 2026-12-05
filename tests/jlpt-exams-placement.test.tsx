import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App';
import { buildJlptMockPapers } from '../src/core/exam/jlpt-n5-generator';
import { buildFullPlacementExam } from '../src/core/exam/jlpt-placement-builder';
import { getDerivedCompletedUnits } from '../src/core/planner/progress-sync';
import { generateStudySchedule } from '../src/core/planner/schedule-engine';
import { buildCurriculumCatalog } from '../src/core/planner/unit-catalog';
import { JLPT_2024_07_REFERENCE_EXAM } from '../src/data/exams/jlpt-2024-reference';
import { ALL_VOCAB } from '../src/data/vocab';
import { createInitialDatabaseState } from '../src/storage/defaults';
import { withPlacementUnlocked } from '../src/storage/state-updaters';

function resetStorage() {
  if (typeof window !== 'undefined' && typeof window.localStorage?.clear === 'function') {
    window.localStorage.clear();
  }
}

describe('JLPT N5 Reference, Scoped Mock Generator & Full Placement Gate', () => {
  it('provides full July 2024 non-listening reference exam with 43 questions', () => {
    expect(JLPT_2024_07_REFERENCE_EXAM.questions.length).toBe(43);
    expect(JLPT_2024_07_REFERENCE_EXAM.proctored).toBe(true);
    const hasListening = JLPT_2024_07_REFERENCE_EXAM.questions.some((q) =>
      /nghe|聴解/i.test(q.sectionLabel)
    );
    expect(hasListening).toBe(false);
  });

  it('generates 6 proctored mock N5 papers strictly scoped to learned lessons', () => {
    const papers = buildJlptMockPapers(14);
    expect(papers).toHaveLength(6);
    for (const p of papers) {
      expect(p.proctored).toBe(true);
      expect(p.questions.length).toBeGreaterThanOrEqual(25);
      expect(p.questions.some((q) => /Bài 1[5-9]|Bài 2[0-5]/.test(q.prompt))).toBe(false);
      expect(p.questions.some((q) => /Mondai 1 \(Đọc Kanji\)/.test(q.sectionLabel))).toBe(true);
      expect(p.questions.some((q) => /Mondai 2 \(Sắp xếp câu ★\)/.test(q.sectionLabel))).toBe(true);
    }
  });

  it('builds full placement exam covering 100% vocab + Kanji + grammar up to targetLesson - 1', () => {
    const paper = buildFullPlacementExam(5);
    const expectedVocab = ALL_VOCAB.filter((v) => v.lessonId <= 4).length;
    const vocabQuestions = paper.questions.filter(
      (q) => q.id.startsWith('pl-vr-') || q.id.startsWith('pl-vm-')
    );
    expect(vocabQuestions.length).toBe(expectedVocab);
    expect(paper.questions.some((q) => q.id.startsWith('pl-kj-'))).toBe(true);
    expect(paper.questions.some((q) => q.id.startsWith('pl-g-'))).toBe(true);
    expect(paper.questions.some((q) => q.id.startsWith('pl-star-'))).toBe(true);
    expect(paper.targetUnlockLesson).toBe(5);
    expect(paper.passScore).toBe(Math.ceil(paper.maxScore * 0.85));
    expect(paper.proctored).toBe(true);
  });
});

describe('Target Lesson Placement Sync with Today Schedule', () => {
  it('unlocking target lesson 14 syncs Today schedule & reduces remaining minutes', () => {
    const base = createInitialDatabaseState();
    const cat1 = buildCurriculumCatalog(true, base.lessonProgress);
    const plan1 = generateStudySchedule(cat1, base.completedUnitIds, 0, base.scheduleConfig);

    const unlocked = withPlacementUnlocked(base, 14);
    const derived = getDerivedCompletedUnits(unlocked);
    const cat14 = buildCurriculumCatalog(true, unlocked.lessonProgress);
    const plan14 = generateStudySchedule(cat14, derived, 0, unlocked.scheduleConfig);

    expect(unlocked.activeStartLesson).toBe(14);
    expect(unlocked.unlockedUpToLesson).toBe(14);
    expect(derived).toContain('u-milestone-c1-exam');
    expect(plan14.totalRemainingMinutes).toBeLessThan(plan1.totalRemainingMinutes);
    const firstDay = plan14.days[plan14.orderedDateKeys[0]];
    expect(firstDay.blocks.length).toBeGreaterThan(0);
    expect(firstDay.blocks.some((b) => b.lessonId === 14)).toBe(true);
  });
});

describe('Task 3 Ôn thi N5 Hub, Roadmap Placement & Proctored Anti-Cheat Shield', () => {
  beforeEach(resetStorage);

  it('opens Task 3 Ôn thi N5 tab, launches reference exam, and enforces anti-cheat lock', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());

    const examTab = screen.getAllByRole('button', { name: 'Ôn thi N5' })[0];
    fireEvent.click(examTab);
    expect(screen.getByText(/Trung tâm Ôn Thi JLPT N5/i)).toBeInTheDocument();
    expect(screen.getByText(/Đề Tham Khảo Chính Thức JLPT N5/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Chọn bộ đề luyện thi N5')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Làm đề →/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Vào phòng Thi Thật/i }));
    expect(screen.getByText(/Quy chế Môi Trường Thi Thật Nghiêm Ngặt/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Cam kết & Bắt đầu Thi Thật/i }));
    expect(screen.getByText(/Thi Thật đang bật/i)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'PrintScreen' });
    expect(screen.getByText(/CẢNH BÁO VI PHẠM \(1\/3\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tôi đã hiểu & Tiếp tục làm bài/i }));

    fireEvent(window, new Event('blur'));
    expect(screen.getByText(/CẢNH BÁO VI PHẠM \(2\/3\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tôi đã hiểu & Tiếp tục làm bài/i }));

    fireEvent(window, new Event('blur'));
    expect(screen.getByText(/BÀI THI ĐÃ BỊ HỦY DO VI PHẠM!/i)).toBeInTheDocument();
  });

  it('selects target lesson on Roadmap and triggers Full Placement Exam to unlock', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'Lộ trình' })[0]);
    const select = await screen.findByLabelText('Chọn bài muốn học');
    fireEvent.change(select, { target: { value: '14' } });

    const unlockBtn = screen.getByRole('button', { name: /Làm Test JLPT Mở Khóa Bài 14/i });
    fireEvent.click(unlockBtn);
    expect(screen.getByText(/Kiểm Tra Vượt Cấp JLPT để chọn học Bài 14/i)).toBeInTheDocument();
  });
});
