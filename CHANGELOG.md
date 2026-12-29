# Changelog

## [2.1.0] - 2026-12-30

### Added

- **Tổng Ôn Ngữ Pháp 100 Điểm** (`標準問題集 復習 1〜25課`, trang 61–64) trong tab `Ôn thi N5` (nâng tổng ngân hàng lên **53 đề**).
- **10 bài đọc hiểu `Plus Alpha`** (Bài 11, 12, 14, 15, 18, 20, 21, 22, 24, 25 với 49 câu hỏi mới) và huy hiệu `+ Plus Alpha` ở trang Tổng quan bài.
- **185 câu `復習テスト 1 & 2`** từ `Bài Tập Chữ Hán - Tập 1` (nâng tổng bài tập Kanji sách lên **1.467 câu**).
- **Chế độ Nghe & gõ từ vựng** (tự nhận đáp án đúng tức thì + nút Kiểm tra + nghe chậm 0.7×) ở cả mục `1. Từ vựng` từng bài, `Tổng hợp từ vựng`, và bên trong phiên Flashcard.
- **Serverless endpoint `/api/tts`** trả MP3 tiếng Nhật kèm cache offline Workbox (`japanese-tts-mp3-v1`), hoạt động cả trên thiết bị chưa cài gói giọng `ja-JP`.
- **Quiz Hiragana & Katakana** trong Bài 0 (Kana), nút đổi nhanh chế độ `Sai = cả bài` ↔ `Sai = học lại` trên header Flashcard, và **Kaiwa 4 lượt tự nhiên** cho toàn bộ 25 bài.
- **Sao lưu / khôi phục tiến độ (Xuất / Nhập JSON)** trong tab `Tiến độ`.

### Changed

- Dọn 7 file không còn sử dụng sau đợt nâng cấp giao diện v2.
- Tách bundle JS (`manualChunks`) để giảm kích thước chunk khởi động chính và cải thiện `speakSequence` trên iOS Safari.

## [2.0.0] - 2026-12-02

### Added

- Mở rộng giáo trình **Minna no Nihongo N5 lên đủ 25 bài** (+ Bài 0 Nhập môn Kana): 896 từ vựng, 375 câu dịch Việt → Nhật, 25 bộ hướng dẫn ngữ pháp, lịch học linh hoạt, chuỗi học thích ứng, ghi chép ngữ cảnh và phòng luyện 5 thể động từ.

## [1.0.0] - 2026-12-02

### Added

- Khởi tạo ứng dụng PWA Mobile-First (React 19, TypeScript, Tailwind CSS v4, VitePWA, IndexedDB) cho Bài 1–13.
