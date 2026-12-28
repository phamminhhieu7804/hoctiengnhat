import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App';
import {
  buildJlptMockPapers,
  buildVocabReadingQuestion,
  MOCK_EXAM_SET_COUNT
} from '../src/core/exam/jlpt-n5-generator';
import {
  buildCumulativePlacementExam,
  buildLessonPlacementExam,
  getPlacementChecklist
} from '../src/core/exam/jlpt-placement-builder';
import { isVietnameseAnswerOptions } from '../src/core/exam/vietnamese-answer';
import { getDerivedCompletedUnits } from '../src/core/planner/progress-sync';
import { generateStudySchedule } from '../src/core/planner/schedule-engine';
import { buildCurriculumCatalog } from '../src/core/planner/unit-catalog';
import { JLPT_2024_07_REFERENCE_EXAM } from '../src/data/exams/jlpt-2024-reference';
import { ALL_VOCAB } from '../src/data/vocab';
import { createInitialDatabaseState } from '../src/storage/defaults';
import { withPlacementLessonPassed } from '../src/storage/state-updaters';

function resetStorage() {
  if (typeof window !== 'undefined' && typeof window.localStorage?.clear === 'function') {
    window.localStorage.clear();
  }
}

describe('JLPT N5 Reference & Scoped Mock Generator', () => {
  it('provides full July 2024 non-listening reference exam with 43 questions', () => {
    expect(JLPT_2024_07_REFERENCE_EXAM.questions.length).toBe(43);
    expect(JLPT_2024_07_REFERENCE_EXAM.proctored).toBe(true);
    const hasListening = JLPT_2024_07_REFERENCE_EXAM.questions.some((q) =>
      /nghe|聴解/i.test(q.sectionLabel)
    );
    expect(hasListening).toBe(false);
  });

  it('generates 15 shuffled proctored mock N5 papers strictly scoped to learned lessons', () => {
    const papers = buildJlptMockPapers(14);
    expect(papers).toHaveLength(MOCK_EXAM_SET_COUNT);
    expect(MOCK_EXAM_SET_COUNT).toBe(15);
    const remixed = buildJlptMockPapers(14, 1);
    expect(remixed[0].questions.map((q) => q.prompt)).not.toEqual(
      papers[0].questions.map((q) => q.prompt)
    );
    for (const p of papers) {
      expect(p.proctored).toBe(true);
      expect(p.questions.length).toBeGreaterThanOrEqual(25);
      expect(p.questions.some((q) => /Bài 1[5-9]|Bài 2[0-5]/.test(q.prompt))).toBe(false);
      expect(p.questions.some((q) => /Mondai 1 \(Đọc Kanji\)/.test(q.sectionLabel))).toBe(true);
      expect(p.questions.some((q) => /Mondai 2 \(Chọn Kanji\)/.test(q.sectionLabel))).toBe(true);
      expect(p.questions.some((q) => /Mondai 2 \(Sắp xếp câu ★\)/.test(q.sectionLabel))).toBe(true);
    }
  });
});

describe('Vocab Disambiguation & Authentic Mondai 1 Phonetics', () => {
  it('separates kaishain vs shain and generates realistic Mondai 1 distractors', () => {
    const kaishain = ALL_VOCAB.find((v) => v.kana === 'かいしゃいん')!;
    const shain = ALL_VOCAB.find((v) => v.kana === 'しゃいん')!;
    expect(kaishain.meaningVi).toBe('nhân viên công ty');
    expect(shain.acceptedMeaningsVi).not.toContain('nhân viên công ty');

    const q = buildVocabReadingQuestion(shain, 'test-shain', 0);
    expect(q.options).toHaveLength(4);
    expect(q.options?.some((o) => /(こと|さん|もの)$/.test(o))).toBe(false);
  });
});

describe('JLPT N5 Mondai 2 (Hiragana -> Choose Kanji)', () => {
  it('builds authentic JLPT Mondai 2 (Hiragana -> Choose Kanji) without Hán Việt typing across all lessons', () => {
    for (const lid of [1, 14, 25]) {
      const paper = buildLessonPlacementExam(lid, 25);
      const mondai2 = paper.questions.filter((q) => q.id.includes('-kj-'));
      expect(mondai2.length).toBeGreaterThan(0);
      for (const q of mondai2) {
        expect(q.sectionLabel).toBe('Chữ Hán • Mondai 2 (Chọn Kanji)');
        expect(q.prompt).not.toContain('Hán Việt');
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.acceptedAnswers[0]);
        expect(isVietnameseAnswerOptions(q.options)).toBe(false);
        expect(q.options?.every((o) => /[\u4e00-\u9faf]/.test(o))).toBe(true);
      }
    }
  });
});

describe('Per-Lesson Placement Exams (1..N-1) & Sequential Unlock', () => {
  it('builds focused single-lesson exam with 100% vocab meaning/reading, Kanji, grammar & shuffle variants', () => {
    const paper = buildLessonPlacementExam(14, 16, 0);
    const altPaper = buildLessonPlacementExam(14, 16, 1);
    const l14Vocab = ALL_VOCAB.filter((v) => v.lessonId === 14);
    const l14KanjiVocab = l14Vocab.filter((v) => v.kanji && /[\u4e00-\u9faf]/.test(v.kanji));
    expect(paper.questions.filter((q) => q.id.startsWith('pl14-vm-'))).toHaveLength(
      l14Vocab.length
    );
    expect(paper.questions.filter((q) => q.id.startsWith('pl14-vr-'))).toHaveLength(
      l14KanjiVocab.length
    );
    expect(altPaper.questions.map((q) => q.id)).not.toEqual(paper.questions.map((q) => q.id));
    expect(paper.questions.length).toBeLessThan(150);
    for (const lid of [1, 14, 25])
      expect(buildLessonPlacementExam(lid, 25).timeLimitMinutes).toBe(90);
    expect(paper.questions.some((q) => q.id.startsWith('pl14-kj-'))).toBe(true);
    expect(paper.questions.some((q) => q.id.startsWith('pl14-kw-'))).toBe(true);
    expect(paper.questions.some((q) => q.id.startsWith('pl-wb-'))).toBe(true);
    expect(paper.questions.some((q) => q.id.startsWith('pl-verb-'))).toBe(true);
    expect(paper.questions.some((q) => q.id.startsWith('pl-g-'))).toBe(true);
    expect(paper.questions.some((q) => q.id.startsWith('pl-trap-'))).toBe(true);
    expect(paper.questions.some((q) => q.id.startsWith('pl-read-'))).toBe(true);
    expect(paper.placementSourceLesson).toBe(14);
    expect(paper.placementGoalLesson).toBe(16);
    expect(paper.passScore).toBe(Math.ceil(paper.maxScore * 0.85));

    for (let lid = 1; lid <= 25; lid++) {
      const p = buildLessonPlacementExam(lid, 25, 0);
      expect(p.questions.length).toBeLessThan(150);
      for (const q of p.questions) {
        expect(q.prompt).not.toContain('【】');
        expect(q.acceptedAnswers[0]?.trim().length).toBeGreaterThan(0);
      }
    }
    const cumPaper = buildCumulativePlacementExam(1, 16, 0);
    expect(cumPaper.targetUnlockLesson).toBe(16);
    expect(cumPaper.questions.length).toBeGreaterThanOrEqual(40);
    expect(
      cumPaper.questions.some((q) => q.id.startsWith('jmp-wb-') || q.id.includes('pl-wb-'))
    ).toBe(true);
  });
});

describe('Sequential Roadmap Unlock & Planner Sync', () => {
  it('requires passing lessons 1..15 sequentially before unlocking Lesson 16 and syncing planner', () => {
    let state = createInitialDatabaseState();
    for (let lid = 1; lid <= 14; lid++) {
      state = withPlacementLessonPassed(state, lid, 16);
    }
    expect(state.unlockedUpToLesson).toBe(15);
    expect(state.activeStartLesson).toBe(1);
    const midChecklist = getPlacementChecklist(
      state.passedLessonTestIds ?? [],
      state.lessonProgress,
      16
    );
    expect(midChecklist.passedCount).toBe(14);
    expect(midChecklist.nextLessonId).toBe(15);

    state = withPlacementLessonPassed(state, 15, 16);
    expect(state.unlockedUpToLesson).toBe(16);
    expect(state.activeStartLesson).toBe(16);

    const derived = getDerivedCompletedUnits(state);
    const plan16 = generateStudySchedule(
      buildCurriculumCatalog(true, state.lessonProgress),
      derived,
      0,
      state.scheduleConfig
    );
    const firstDay = plan16.days[plan16.orderedDateKeys[0]];
    expect(firstDay.blocks.some((b) => b.lessonId === 16)).toBe(true);
  });
});

describe('Task 3 Ôn thi N5 Hub, Sequential Roadmap Checklist & Proctored Anti-Cheat', () => {
  beforeEach(resetStorage);

  it('opens Task 3 Ôn thi N5 tab, launches reference exam, and enforces anti-cheat lock', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());

    const examTab = screen.getAllByRole('button', { name: 'Ôn thi N5' })[0];
    fireEvent.click(examTab);
    expect(screen.getByText(/Trung tâm Ôn Thi JLPT N5/i)).toBeInTheDocument();
    expect(screen.getByLabelText('Chọn bộ đề luyện thi N5')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Vào phòng Thi Thật/i }));
    fireEvent.click(screen.getByRole('button', { name: /Cam kết & Bắt đầu Thi Thật/i }));
    expect(screen.getByText(/Thi Thật đang bật/i)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'PrintScreen' });
    expect(screen.getByText(/CẢNH BÁO VI PHẠM \(1\/3\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tôi đã hiểu & Tiếp tục làm bài/i }));

    fireEvent(window, new Event('blur'));
    fireEvent.click(screen.getByRole('button', { name: /Tôi đã hiểu & Tiếp tục làm bài/i }));
    fireEvent(window, new Event('blur'));
    expect(screen.getByText(/BÀI THI ĐÃ BỊ HỦY DO VI PHẠM!/i)).toBeInTheDocument();
  });

  it('shows per-lesson checklist (Bài 1..15) inside Ôn thi N5 tab and launches Bài 1 test', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'Ôn thi N5' })[0]);
    const select = await screen.findByLabelText('Chọn bài muốn nhảy tới');
    fireEvent.change(select, { target: { value: '16' } });

    expect(
      screen.getByText(/Mở khóa Bài 16: Hoàn thành từng bài Bài 1 → Bài 15/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Thi Vượt Cấp \(/i })).toBeInTheDocument();
    const startBtn = screen.getByRole('button', { name: /Làm Test Bài 1 \(/i });
    fireEvent.click(startBtn);
    expect(
      screen.getByText(/Test Đầy Đủ Bài 1 \(Mở khóa lộ trình → Bài 16\)/i)
    ).toBeInTheDocument();
  });
});

describe('Unlocked Roadmap & 2-Choice Lesson Action Sheet', () => {
  beforeEach(resetStorage);

  it('keeps all 25 lessons unlocked and opens 2-choice action sheet (Enter vs Test) when clicked', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'Lộ trình' })[0]);
    await waitFor(() => expect(screen.getByRole('button', { name: /^18\b.*Bài 18/i })).toBeInTheDocument());

    expect(screen.queryByText('Đã khóa')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^18\b.*Bài 18/i }));
    expect(screen.getByRole('button', { name: /1\. Vào học Bài 18 ngay/i })).toBeInTheDocument();
    expect(screen.getByText('2. Test trình độ')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Bắt đầu Test Bài 18/i }));
    expect(screen.getByText(/Test Đầy Đủ Bài 18/i)).toBeInTheDocument();
  });
});
