import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  buildVocabSummaryChunks,
  clampChunkSize,
  extractKanjiHanViet,
  formatHanVietLine,
  getVocabPoolForLesson
} from '../src/core/vocab/vocab-summary-helpers';
import { KANJI_MAP } from '../src/data/kanji';
import { VOCAB_BY_LESSON } from '../src/data/vocab';
import { PracticeHubScreen } from '../src/features/practice/PracticeHubScreen';
import { createInitialDatabaseState } from '../src/storage/defaults';

function stubSpeechSynthesis() {
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: { cancel: vi.fn(), speak: vi.fn() }
  });
  Object.defineProperty(globalThis, 'SpeechSynthesisUtterance', {
    configurable: true,
    value: vi.fn().mockImplementation((text: string) => ({ text, lang: '', rate: 1 }))
  });
}

function renderPractice(dueCount = 4) {
  return render(
    <PracticeHubScreen
      state={createInitialDatabaseState()}
      dueVocabCount={dueCount}
      onStartDueReview={vi.fn()}
      onRecordKanji={vi.fn()}
      onLessonKanjiPassed={vi.fn()}
      onPassedSentence={vi.fn()}
      onOpenExam={vi.fn()}
    />
  );
}

describe('N5 Vocab Summary helpers & UI', () => {
  beforeEach(stubSpeechSynthesis);

  it('chunks each lesson by 10 words and extracts Hán Việt tags', () => {
    const lesson1 = getVocabPoolForLesson(1, VOCAB_BY_LESSON, 1, 25);
    const chunks = buildVocabSummaryChunks(lesson1, 10);
    expect(chunks[0].items).toHaveLength(10);
    expect(clampChunkSize(0)).toBe(1);
    expect(clampChunkSize(999)).toBe(100);
    const parts = extractKanjiHanViet('会社員', (ch) => KANJI_MAP.get(ch)?.hanViet);
    expect(formatHanVietLine(parts)).toBe('HỘI · XÃ · VIÊN');
    expect(getVocabPoolForLesson('all', VOCAB_BY_LESSON, 1, 25).length).toBeGreaterThan(700);
  });

  it('renames SRS tab to Tổng hợp từ vựng and keeps SRS due banner', () => {
    renderPractice(4);
    expect(screen.getByRole('button', { name: 'Tổng hợp từ vựng' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Ôn SRS \(4\)/i })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ôn SRS đến hạn \(4\)/i })).toBeInTheDocument();
    expect(screen.getByText(/Nhật → Việt \(Gõ hoặc lật thẻ\)/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Phát âm/i })).toBeInTheDocument();
  });

  it('supports custom chunk size, direction toggle, Hán Việt toggle, typing, and flip', () => {
    renderPractice(0);
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    expect(screen.getByRole('button', { name: /Cụm 1 \(5 từ\)/i })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Số từ mỗi cụm'), { target: { value: '7' } });
    expect(screen.getByText(/Thẻ 1\/7/i)).toBeInTheDocument();

    const firstWord = VOCAB_BY_LESSON[1][0];
    fireEvent.change(screen.getByPlaceholderText(/Nhập nghĩa tiếng Việt/i), {
      target: { value: firstWord.meaningVi }
    });
    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra đáp án/i }));
    expect(screen.getByText(/Chính xác!/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Lật thẻ/i }));
    expect(screen.getByRole('button', { name: /Đã nhớ · Tiếp/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Mặt trước/i }));

    fireEvent.click(screen.getByRole('button', { name: /Nhật → Việt/i }));
    expect(screen.getByPlaceholderText(/Nhập Kana, Kanji hoặc Romaji/i)).toBeInTheDocument();

    const hvBtn = screen.getByRole('button', { name: /Hán Việt: Bật/i });
    fireEvent.click(hvBtn);
    expect(screen.getByRole('button', { name: /Hán Việt: Tắt/i })).toBeInTheDocument();
  });
});
