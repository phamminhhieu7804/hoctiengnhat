# Minna N5 Studio — Hệ Thống Học Tiếng Nhật Toàn Diện 25 Bài

Ứng dụng web PWA Local-First (hỗ trợ Desktop & Mobile, chạy offline hoàn toàn với IndexedDB & Workbox Service Worker) bao phủ trọn bộ giáo trình **Minna no Nihongo Sơ cấp I (Bài 0 – Bài 25)** và luyện thi **JLPT N5**.

## Tính năng nổi bật

- **Lịch học phân bổ linh hoạt (Lucian #431):** Cho phép nhập tự do bất kỳ số phút/ngày nào (15p, 25p, 45p, 90p, 110p...) cho từng thứ trong tuần hoặc điều chỉnh riêng theo từng ngày; hệ thống tự động chia nhỏ bài học và dự báo ngày hoàn thành Chặng 1 & toàn bộ N5.
- **Chuỗi học thích ứng (Schedule-Aware Streak):** Các ngày chủ động đặt nghỉ (`0 phút`) không làm đứt chuỗi; tích hợp vé đóng băng chuỗi và bản đồ nhiệt 15 tuần.
- **Sáng / Tối không nhấp nháy (Lucian #447):** Chuyển đổi theme mượt mà kèm lưu trạng thái No-FOUC.
- **Giáo trình 25 Bài + Bài 0 (896 từ vựng, 496 Kanji, 375 câu dịch):** Mỗi bài gồm 4 bước khoa học (Từ vựng & Kanji → Ngữ pháp & Bẫy vàng → Hội thoại, Văn hóa & AI → 2 Đề kiểm tra).
- **Phòng luyện 5 Thể & Lượng từ:** Luyện chia chéo `ます / て / ない / る / た` và các bẫy biến âm giờ/ngày/tầng/hàng trăm.
- **Ngân hàng 52 đề kiểm tra:** 50 đề theo bài (25 bài × 2 đề) + Mini Test Chặng 1 (30 câu) + Đề Thi Thử Tổng Hợp JLPT N5 (40 câu) có giải thích chi tiết và tự động lưu Sổ lỗi sai.
- **Ghi chú ngữ cảnh & Bẫy vàng:** Tạo ghi chú gắn với bài học/ngữ pháp, hỗ trợ Romaji → Kana inline, phân loại màu và xuất Markdown (`.md`).
- **Gia sư AI (Offline & Open-Source Local AI):** Hoạt động cả ở chế độ Trợ lý Offline có sẵn, kết nối AI mã nguồn mở cục bộ (Ollama / LM Studio `http://localhost:11434/v1/chat/completions`), hoặc sao chép 3 Smart Prompt khóa phạm vi `Bài 1–X`.

## Phát triển & Kiểm thử

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
```
