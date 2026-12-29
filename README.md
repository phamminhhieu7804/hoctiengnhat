# Minna N5 Studio

Ứng dụng web PWA Local-First (Desktop & Mobile) bám sát trọn bộ giáo trình **Minna no Nihongo Sơ cấp I (Bài 0–25)** và luyện thi **JLPT N5**.

## Dữ liệu và tính năng chính

- **Lộ trình 25 bài mở tự do (+ Bài 0 Kana):** Bấm vào bài bất kỳ để vào học ngay hoặc làm bài test trình độ.
- **Từ vựng (896 từ):** Chia nhóm 10 từ, học theo 3 chế độ **Luyện gõ**, **Lật nhanh** và **Nghe & gõ** (phát âm MP3 tiếng Nhật qua `/api/tts`, tự lưu offline bằng Workbox).
- **Kanji (220 chữ cốt lõi / 516 chữ từ điển):** Đủ âm On, Kun, Hán Việt, **1.467 câu** bài tập từ `Bài Tập Chữ Hán - Tập 1` (gồm cả `復習テスト 1 & 2`) và **194 câu** quiz cuối sách `Sách Kanji bài học`.
- **Ngữ pháp (147 mẫu):** Accordion gọn, luyện lại từng mẫu, **Kaiwa tương tác 4 lượt** (có đóng vai, tự phản xạ và Shadowing), **1.320 câu** bài tập `標準問題集`, **375 câu dịch** Việt → Nhật (15 câu/bài) và **49 câu bẫy JLPT**.
- **Đọc hiểu (25 bài chính + 10 bài Plus Alpha):** Gồm 25 bài đọc hiểu chính và 10 bài mở rộng ở Bài 11, 12, 14, 15, 18, 20, 21, 22, 24, 25 (kèm glossary và câu hỏi trắc nghiệm).
- **Ngân hàng 53 đề kiểm tra:** 50 đề theo bài (25 × 2), Mini Test Chặng 1 (30 câu), Đề Thi Thử N5 (40 câu), Đề Tổng Ôn Ngữ Pháp 100 điểm (`標準問題集 復習 1〜25課`), cùng Đề Tham Khảo JLPT T7/2024 (43 câu).
- **Theo dõi tiến độ & Cài đặt:** Lịch học linh hoạt theo phút/ngày, chuỗi học (Streak), Heatmap 15 tuần, Sổ ghi chép/Lỗi sai, và sao lưu/khôi phục JSON.

## Phát triển & Kiểm thử

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
```
