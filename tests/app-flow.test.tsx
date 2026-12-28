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
  fireEvent.click(screen.getByRole('button', { name: /^14\b.*Bài 14/i }));
  fireEvent.click(await screen.findByRole('button', { name: /1\. Vào học Bài 14 ngay/i }));
  await waitFor(() => expect(screen.getByText(/Lộ trình 7 phần Bài 14/i)).toBeInTheDocument());
}

describe('App E2E Flow: Quick Notes & Synced Roadmap', () => {
  beforeEach(resetStorage);
  afterEach(() => vi.restoreAllMocks());

  it('creates note and opens Lesson 14 overview + separated 7 tabs + completion advance flow', async () => {
    await setupNoteAndOpenLesson14();
    fireEvent.click(screen.getAllByRole('button', { name: /1\. Từ vựng/i })[0]);
    expect(screen.getByRole('button', { name: /DS 45 từ/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Bài tập Kanji Bài 14/i })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xong Từ vựng → Học tiếp: Học ngữ pháp/i }));
    expect(screen.getByText(/Tiến độ đồng bộ lộ trình: 1\/8 mục/i)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Mở luyện/i })[0]);
    expect(screen.getByText(/Pha 1 • Thuộc Động từ & Chia Nhóm/i)).toBeInTheDocument();
    expect(screen.getByText(/Nhóm I \(Ngũ đoạn\)/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /2\. Bài tập Nhóm từ & Chia thể/i }));
    expect(screen.getByText(/1\. Nhận diện Nhóm từ/i)).toBeInTheDocument();

    expect(screen.getByText(/Tổng hợp Bài 14/i)).toBeInTheDocument();
    expect(screen.queryByText(/Bài 13, 14/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Làm bài tập \(14 câu\)/i })[0]);
    expect(screen.getByText(/Câu 1\/14/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /3\. Bài tập ngữ pháp/i }));
    expect(screen.getByText(/Bài tập Ngữ pháp Sách Bài Tập/i)).toBeInTheDocument();
    expect(screen.getByText(/Luyện viết câu Bài 14/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /4\. Bài đọc/i }));
    expect(screen.getByText(/Đọc hiểu \(読解 Bài 14\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /6\. Bài tập Kanji/i }));
    expect(screen.getByRole('button', { name: /Kho 220 Kanji/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /7\. Kiểm tra Pass Bài/i }));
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
      expect(screen.getByRole('button', { name: /^14\b.*Bài 14/i })).toBeInTheDocument()
    );
    fireEvent.click(screen.getByRole('button', { name: /^14\b.*Bài 14/i }));
    fireEvent.click(await screen.findByRole('button', { name: /1\. Vào học Bài 14 ngay/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /2\. Học ngữ pháp/i })[0]);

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

async function openLesson1AllTabs() {
  render(<App />);
  await waitFor(() => expect(screen.getByText(/Lịch học tuần/i)).toBeInTheDocument());
  fireEvent.click(screen.getAllByRole('button', { name: 'Lộ trình' })[0]);
  await waitFor(() => expect(screen.getByText('Bài 1')).toBeInTheDocument());
  fireEvent.click(screen.getByRole('button', { name: /^1\b.*Bài 1/i }));
  fireEvent.click(await screen.findByRole('button', { name: /1\. Vào học Bài 1 ngay/i }));
  const labels = [
    /1\. Từ vựng/i,
    /2\. Học ngữ pháp/i,
    /3\. Bài tập ngữ pháp/i,
    /4\. Bài đọc/i,
    /5\. Kanji/i,
    /6\. Bài tập Kanji/i,
    /7\. Kiểm tra Pass Bài/i
  ];
  await waitFor(() => expect(screen.getAllByRole('button', { name: labels[0] }).length).toBeGreaterThanOrEqual(1));
  for (const l of labels) expect(screen.getAllByRole('button', { name: l }).length).toBeGreaterThanOrEqual(1);
}

describe('App E2E Flow: In-Lesson Exercises (Lesson 1)', () => {
  beforeEach(resetStorage);
  afterEach(() => vi.restoreAllMocks());

  it('includes inline Kanji drill, 15 sentences, Grammar Workbook, and Reading directly inside Lesson 1', async () => {
    await openLesson1AllTabs();
    fireEvent.click(screen.getAllByRole('button', { name: /1\. Từ vựng/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Xong Từ vựng → Học tiếp: Học ngữ pháp/i }));
    expect(screen.getByText(/Pha 2 • Ngữ pháp/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xong Học ngữ pháp → Học tiếp: Bài tập ngữ pháp/i }));
    expect(screen.getByText(/Bài tập Ngữ pháp Sách Bài Tập/i)).toBeInTheDocument();
    expect(screen.getByText(/Luyện viết câu Bài 1/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xong Bài tập ngữ pháp → Học tiếp: Bài đọc/i }));
    expect(screen.getByText(/Đất nước của bạn ở đâu\?/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xong Bài đọc → Học tiếp: Kanji/i }));
    expect(screen.getByText(/Ôn mặt chữ, Âm On\/Kun\/Hán Việt/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xong Kanji → Học tiếp: Bài tập Kanji/i }));
    fireEvent.click(screen.getByRole('button', { name: /Xong Bài tập Kanji → Học tiếp: Kiểm tra Pass Bài/i }));
    expect(screen.getByText(/Kiểm tra tổng hợp Pass Bài 1/i)).toBeInTheDocument();
  });
});
