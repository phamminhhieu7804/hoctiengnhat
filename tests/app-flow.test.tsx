import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App';

function resetStorage() {
  if (typeof window !== 'undefined' && typeof window.localStorage?.clear === 'function') {
    window.localStorage.clear();
  }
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

describe('App E2E Flow: Quick Notes & Synced Roadmap', () => {
  beforeEach(resetStorage);

  it('creates note, opens Lesson 14, syncs step progress, and displays note in hub', async () => {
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

    fireEvent.click(screen.getByText('Bài 14'));
    await waitFor(() => expect(screen.getByText(/Tiến độ đồng bộ lộ trình/i)).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: /Xong Bước 1/i }));
    expect(screen.getByText(/Tiến độ đồng bộ lộ trình: 2\/8 mục/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '2. Ngữ pháp & Bẫy' }));
    expect(screen.getByText(/Ngữ pháp trọng tâm/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Ví dụ làm quen \(3 câu mẫu\):/i).length).toBeGreaterThanOrEqual(5);
    expect(screen.getAllByText(/Luyện Cụm 5 mẫu #/i).length).toBeGreaterThanOrEqual(1);
    fireEvent.click(screen.getAllByRole('button', { name: /Làm bài tập \(10 câu\)/i })[0]);
    expect(screen.getByText(/Câu 1\/10/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: 'Ghi chép' })[0]);
    await waitFor(() => expect(screen.getByText('Nhớ thể て')).toBeInTheDocument());
  });
});
