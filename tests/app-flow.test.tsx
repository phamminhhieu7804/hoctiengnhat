import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../src/App';

describe('Minna N5 PWA End-to-End UI Flow', () => {
  it('renders 13 lessons and runs flashcard Kanji toggle, grading, and zero-mistake reset', async () => {
    render(<App />);
    expect(await screen.findByText(/Minna N5 • 13 Bài/i)).toBeInTheDocument();
    expect(screen.getByText('Bài 1')).toBeInTheDocument();
    expect(screen.getByText('Bài 13')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Bài 1'));
    expect(screen.getByText(/Chia nhóm học/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: 'Học' })[0]);
    const toggleBtn = screen.getByRole('button', { name: /Chữ Hán:/i });
    expect(toggleBtn).toHaveTextContent('BẬT');
    fireEvent.click(toggleBtn);
    expect(toggleBtn).toHaveTextContent('TẮT');

    const input = screen.getByPlaceholderText(/Ví dụ: học sinh/i);
    fireEvent.change(input, { target: { value: 'sai hoàn toàn' } });
    fireEvent.click(screen.getByRole('button', { name: /Kiểm tra đáp án/i }));

    expect(screen.getByText(/Mặt sau • Hiragana/i)).toBeInTheDocument();
    const resetBtn = screen.getByRole('button', { name: /Học lại toàn bộ từ đầu/i });
    fireEvent.click(resetBtn);
    expect(
      screen.getByText((_, node) => node?.textContent === 'Thẻ 1/10 • Đã làm lại 1 lần')
    ).toBeInTheDocument();
  });

  it('switches to Kanji On/Kun/Han-Viet and 195 Sentences tabs', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Chữ Hán/i }));
    expect(await screen.findByText(/317 chữ Hán/i)).toBeInTheDocument();
    expect(screen.getByText('Âm Hán Việt')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Luyện dịch/i }));
    expect(await screen.findByText(/Luyện Dịch 195 Câu/i)).toBeInTheDocument();
  });

  it('toggles animated Dark mode sky switch and updates data-theme attribute', async () => {
    render(<App />);
    const toggle = await screen.findByRole('switch', { name: 'Dark mode' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
