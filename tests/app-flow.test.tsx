import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../src/App';

describe('App E2E Flow: Planner, 25-Lesson Roadmap, Notes, Theme & Exams', () => {
  beforeEach(() => {
    if (typeof window !== 'undefined' && typeof window.localStorage?.clear === 'function') {
      window.localStorage.clear();
    }
  });

  it('loads Today Planner with Lucian #431 calendar, toggles dark mode (#447), opens Lesson 14 studio & Quick Note', async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByRole('region', { name: 'Lịch phân bổ học tập' })).toBeInTheDocument();
    });

    // Toggle dark mode via Lucian #447 SkyThemeToggle
    const themeSwitch = screen.getAllByRole('switch', { name: 'Dark mode' })[0];
    fireEvent.click(themeSwitch);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    // Open Quick Note drawer and save a note
    fireEvent.click(screen.getAllByRole('button', { name: /ghi chú nhanh|mở ghi chú nhanh/i })[0]);
    fireEvent.change(screen.getByPlaceholderText(/tiêu đề ngắn/i), {
      target: { value: 'Nhớ thể て' }
    });
    fireEvent.change(screen.getByPlaceholderText(/viết quy tắc/i), {
      target: { value: '行きます → いって' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Lưu ghi chú' }));

    // Navigate to Roadmap tab and open Lesson 14
    fireEvent.click(screen.getAllByRole('button', { name: 'Lộ trình' })[0]);
    await waitFor(() => {
      expect(screen.getByText('Lộ trình Minna N5 • 25 Bài')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Bài 14'));
    await waitFor(() => {
      expect(screen.getByText('2. Ngữ pháp & Bẫy')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: '2. Ngữ pháp & Bẫy' }));
    expect(screen.getByText(/Ngữ pháp trọng tâm/i)).toBeInTheDocument();

    // Navigate to Notes tab and confirm saved note appears
    fireEvent.click(screen.getAllByRole('button', { name: 'Ghi chép' })[0]);
    await waitFor(() => {
      expect(screen.getByText('Nhớ thể て')).toBeInTheDocument();
    });
  });
});
