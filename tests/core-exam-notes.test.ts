import { describe, expect, it } from 'vitest';
import {
  buildConjugationChallenges,
  buildCounterChallenges,
  checkConjugationAnswer
} from '../src/core/conjugation/conjugation-engine';
import { gradeExamPaper } from '../src/core/exam/exam-grader';
import { exportNotesToMarkdown, filterStudyNotes } from '../src/core/notes/notes-engine';
import { ALL_EXAMS, EXAM_MAP } from '../src/data/exams';
import type { StudyNote } from '../src/types/notes';

describe('Exam Bank & Auto-Grader', () => {
  it('contains all 50 lesson exams + Mini Test C1 + Mock JLPT N5 + GWB Review 100', () => {
    expect(ALL_EXAMS).toHaveLength(53);
    expect(EXAM_MAP.get('exam-mini-c1')?.questions).toHaveLength(30);
    expect(EXAM_MAP.get('exam-mock-n5')?.questions).toHaveLength(40);
    expect(EXAM_MAP.get('exam-gwb-review-100')?.questions).toHaveLength(100);
  });

  it('grades mixed choice, fill, and kanji-reading formats and records mistakes', () => {
    const paper = EXAM_MAP.get('exam-1-2')!;
    const { attempt, mistakes } = gradeExamPaper(
      paper,
      {
        'e1-2-1': { answer: 'せんせい', meaningVi: 'giáo viên' },
        'e1-2-6': { answer: 'はたち' }
      },
      120,
      1000
    );

    expect(attempt.results[0].isCorrect).toBe(true);
    expect(attempt.results[5].isCorrect).toBe(true);
    expect(attempt.score).toBe(2);
    expect(attempt.passed).toBe(false);
    expect(mistakes).toHaveLength(8);
  });
});

describe('Conjugation & Notes Engines', () => {
  it('builds exception conjugation drills and validates kana answers', () => {
    const verbDrills = buildConjugationChallenges(['te', 'nai'], true);
    expect(verbDrills.length).toBeGreaterThan(10);
    expect(checkConjugationAnswer('いって', 'いって')).toBe(true);
    expect(checkConjugationAnswer('カッテ', 'かって')).toBe(true);

    const counterDrills = buildCounterChallenges('time');
    expect(counterDrills.some((c) => c.expectedKana === 'よじ')).toBe(true);
  });

  it('filters notes and exports clean markdown', () => {
    const sampleNotes: StudyNote[] = [
      {
        id: 'n1',
        anchorType: 'grammar',
        anchorId: 'g14-1',
        lessonId: 14,
        title: 'Bẫy 行きます',
        content: 'Chia thể て là いって chứ không phải いいて.',
        highlightColor: 'amber',
        tags: ['te-form', 'trap'],
        isPinned: true,
        createdAt: 100,
        updatedAt: 200
      },
      {
        id: 'n2',
        anchorType: 'vocab',
        anchorId: 'v2-1',
        lessonId: 2,
        title: 'Chỉ thị từ',
        content: 'これ vs この',
        highlightColor: 'mint',
        tags: [],
        isPinned: false,
        createdAt: 150,
        updatedAt: 300
      }
    ];

    const filtered = filterStudyNotes(sampleNotes, { query: 'いって' });
    expect(filtered).toHaveLength(1);
    expect(filtered[0].id).toBe('n1');

    const md = exportNotesToMarkdown(sampleNotes);
    expect(md).toContain('# Sổ ghi chép học tiếng Nhật N5');
    expect(md).toContain('Bẫy 行きます [Ghim]');
  });
});
