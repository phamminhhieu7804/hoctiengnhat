import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { createInitialDatabaseState } from '../src/storage/defaults';
import * as progressRepo from '../src/storage/progress-repo';

function resetStorage() {
  vi.restoreAllMocks();
  if (typeof window !== 'undefined' && typeof window.localStorage?.clear === 'function') {
    window.localStorage.clear();
  }
}

function seedUnlockedLesson14() {
  vi.spyOn(progressRepo, 'loadStudyDatabase').mockResolvedValueOnce({
    ...createInitialDatabaseState(),
    unlockedUpToLesson: 14,
    activeStartLesson: 14
  });
}

describe('App E2E Flow: Planner Weekly View & Theme', () => {
  beforeEach(resetStorage);

  it('loads Today Planner with #431 calendar, Mon-Sun weekly plan & toggles dark mode (#447)', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('region', { name: 'Lịch phân bổ học tập' })).toBeInTheDocument();
      expect(screen.getByText(/Lịch học tuần \(Thứ 2 → Chủ nhật\)/i)).toBeInTheDocument();
    });
    const themeSwitch = screen.getAllByRole('switch', { name: 'Dark mode' })[0];
    fireEvent.click(themeSwitch);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});

async function setupNoteAndOpenLesson14() {
  seedUnlockedLesson14();
  render(<App />);
  await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());

  fireEvent.click(screen.getAllByRole('button', { name: /ghi chú nhanh|mở ghi chú nhanh/i })[0]);
  fireEvent.change(screen.getByPlaceholderText(/tiêu đề ngắn/i), {
    target: { value: 'Nhớ thể て' }
  });
  fireEvent.change(screen.getByPlaceholderText(/viết quy tắc/i), {
    target: { value: '行きます → いって' }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Lưu ghi chú' }));

  fireEvent.click(screen.getAllByRole('button', { name: 'Lộ trình' })[0]);
  await waitFor(() => expect(screen.getByText('Lộ trình Minna N5 • 25 Bài')).toBeInTheDocument());
  fireEvent.click(screen.getByRole('button', { name: /^Bài 14\b/i }));
  await waitFor(() => expect(screen.getByText(/Tiến độ đồng bộ lộ trình/i)).toBeInTheDocument());
}

describe('App E2E Flow: Quick Notes & Synced Roadmap', () => {
  beforeEach(resetStorage);
  afterEach(() => vi.restoreAllMocks());

  it('creates note and opens Lesson 14 separated tabs + completion advance flow', async () => {
    await setupNoteAndOpenLesson14();
    expect(screen.getByText(/Tổng quan Từ vựng \(45 từ\) & Kanji/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Bài tập Kanji Bài 14/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xong Từ vựng → Học tiếp: Kanji/i }));
    expect(screen.getByRole('button', { name: /Bài tập Kanji Bài 14/i })).toBeInTheDocument();
    expect(screen.getByText(/Tiến độ đồng bộ lộ trình: 1\/8 mục/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /4\. Động từ/i }));
    expect(screen.getByText(/Pha 1 • Thuộc Động từ & Chia Nhóm/i)).toBeInTheDocument();
    expect(screen.getByText(/Nhóm I \(Ngũ đoạn\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /2\. Bài tập Nhóm từ & Chia thể/i }));
    expect(screen.getByText(/1\. Nhận diện Nhóm từ/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /5\. Ngữ pháp/i }));
    expect(screen.getAllByText(/Bài tập nhỏ áp dụng ngay/i).length).toBeGreaterThanOrEqual(5);
    expect(screen.getByText(/Tổng hợp Bài 14/i)).toBeInTheDocument();
    expect(screen.queryByText(/Bài 13, 14/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Làm bài tập \(14 câu\)/i })[0]);
    expect(screen.getByText(/Câu 1\/14/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /6\. BT Ngữ pháp/i }));
    expect(screen.getByText(/Bài tập Ngữ pháp Sách Bài Tập/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /7\. Đọc hiểu/i }));
    expect(screen.getByText(/Đọc hiểu \(読解 Bài 14\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /8\. Pass Bài/i }));
    expect(screen.getByText(/Kiểm tra tổng hợp Pass Bài 14/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Bộ đề #1$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Bộ đề #5$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Bắt đầu Bộ đề #1/i })).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: 'Ghi chép' })[0]);
    await waitFor(() => expect(screen.getByText('Nhớ thể て')).toBeInTheDocument());
  });
});

describe('App E2E Flow: 2-Step Verb Rule Drill', () => {
  beforeEach(resetStorage);
  afterEach(() => vi.restoreAllMocks());

  it('opens 2-step Romaji/Japanese verb typing drill directly from Lesson 14 Thể て grammar card', async () => {
    seedUnlockedLesson14();
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'Lộ trình' })[0]);
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /^Bài 14\b/i })).toBeInTheDocument()
    );
    fireEvent.click(screen.getByRole('button', { name: /^Bài 14\b/i }));
    fireEvent.click(screen.getByRole('button', { name: /5\. Ngữ pháp/i }));

    const launchBtn = screen.getAllByRole('button', { name: /Luyện gõ chia Thể て \(Vて/i })[0];
    fireEvent.click(launchBtn);
    expect(screen.getByText(/Bài giảng trước khi làm: Nhóm I \/ II \/ III/i)).toBeInTheDocument();
    expect(screen.getByText(/Bước 1: Động từ này thuộc Nhóm mấy\?/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Nhóm I$/i }));
    const input = screen.getByPlaceholderText(/VD: okite/i);
    fireEvent.change(input, { target: { value: 'keshite' } });
    fireEvent.click(screen.getByRole('button', { name: 'Kiểm tra' }));
    expect(screen.getByText(/Chính xác!/i)).toBeInTheDocument();
  });
});

describe('App E2E Flow: Standalone Kaiwa & Culture Hub', () => {
  beforeEach(resetStorage);

  it('opens standalone Kaiwa hub without AI chat or JSON backup panels', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'Lộ trình' })[0]);
    await waitFor(() =>
      expect(screen.getByText('Hội thoại Kaiwa & Văn hóa Nhật')).toBeInTheDocument()
    );
    fireEvent.click(screen.getByText('Hội thoại Kaiwa & Văn hóa Nhật'));
    await waitFor(() =>
      expect(screen.getByText(/Mục riêng • Kaiwa & Giao tiếp N5/i)).toBeInTheDocument()
    );
    expect(
      screen.queryByPlaceholderText(/Hỏi ngữ pháp hoặc luyện phản xạ/i)
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: 'Tiến độ' })[0]);
    expect(screen.getByText(/Tự động lưu trên máy/i)).toBeInTheDocument();
    expect(screen.queryByText(/Xuất JSON/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Nhập JSON/i)).not.toBeInTheDocument();
  });

  it('shows 220 textbook Kanji across 20 Units and runs textbook Quizzes per Unit', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'Luyện tập' })[0]);
    const kanjiTabBtn = await screen.findByRole('button', { name: 'Kanji (220)' });
    fireEvent.click(kanjiTabBtn);
    expect(screen.getByText(/220 chữ Hán Sách Kanji Tập 1/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Unit 1\b/i }));
    expect(screen.getByText(/Unit 1 \(Bài 1–5\) • 10 chữ Hán/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Bài tập' }));
    expect(screen.getByText(/Bài tập Unit 1 • Câu 1\/9/i)).toBeInTheDocument();
    expect(screen.getByText(/Sách Kanji Unit 1 • Phần Đọc/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Hán Việt' }));
    expect(screen.getByText(/Bài tập Unit 1 • Câu 1\/10/i)).toBeInTheDocument();
    const firstChoice = screen.getAllByRole('button').find((b) => /—/.test(b.textContent ?? ''));
    expect(firstChoice).toBeDefined();
    fireEvent.click(firstChoice!);
    expect(screen.getByRole('button', { name: /Câu tiếp theo/i })).toBeInTheDocument();
  });
});

describe('App E2E Flow: In-Lesson Exercises (Lesson 1)', () => {
  beforeEach(resetStorage);
  afterEach(() => vi.restoreAllMocks());

  it('includes inline Kanji drill, 15 sentences, Grammar Workbook, and Reading directly inside Lesson 1', async () => {
    render(<App />);
    await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());
    fireEvent.click(screen.getAllByRole('button', { name: 'Lộ trình' })[0]);
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /^Bài 1\b/i })).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole('button', { name: /^Bài 1\b/i }));
    await waitFor(() =>
      expect(screen.getByRole('button', { name: /1\. Từ vựng/i })).toBeInTheDocument()
    );
    expect(screen.getByRole('button', { name: /2\. Kanji/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /3\. Câu dịch/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /4\. Ngữ pháp/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /5\. BT Ngữ pháp/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /6\. Đọc hiểu/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /7\. Pass Bài/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Xong Từ vựng → Học tiếp: Kanji/i }));
    expect(screen.getByRole('button', { name: /Bài tập Kanji Bài 1/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Xong Kanji → Học tiếp: Câu dịch/i }));
    expect(screen.getByText(/Luyện viết câu Bài 1/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /5\. BT Ngữ pháp/i }));
    expect(screen.getByText(/Bài tập Ngữ pháp Sách Bài Tập/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /6\. Đọc hiểu/i }));
    expect(screen.getByText(/Đất nước của bạn ở đâu\?/i)).toBeInTheDocument();
  });
});
