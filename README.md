# Minna N5 — Ứng dụng PWA Học Flashcard, Kanji & Dịch Ngữ Pháp

Ứng dụng web PWA tối ưu cho điện thoại giúp học kỹ và nhớ lâu giáo trình **Minna no Nihongo Sơ cấp 1 (Bài 1 – Bài 13)**.

## Tính năng chính

- **547 từ vựng chuẩn (Bài 1–13):** Mỗi bài chia thành nhóm **10 từ/nhóm** kèm chế độ **Tổng hợp toàn bài**, **Xáo trộn từ**, **Nhật → Việt** và **Việt → Nhật**.
- **Flashcard 2 mặt thông minh:** Mặt trước có nút **Bật/Tắt chữ Hán**, ô nhập nghĩa tiếng Việt (hoặc tiếng Nhật kèm bộ chuyển Romaji → Kana); mặt sau hiển thị nổi bật **Hiragana/Katakana**, Kanji, nghĩa, ghi chú và phát âm (`ja-JP`).
- **Kỷ luật "Sai 1 từ → Học lại toàn bộ":** Trả lời sai bất kỳ từ nào sẽ reset phiên hiện tại về `0` (có thêm chế độ Siêu nghiêm khắc reset cả bài trong Cài đặt).
- **Lộ trình 13 bài & SRS nhớ lâu:** Tự động nhắc ôn theo chu kỳ `1 → 3 → 7 → 14 → 30 ngày` và lưu vào **Sổ tay từ hay sai**.
- **Luyện tập 317 Chữ Hán:** Đầy đủ **Âm Hán Việt**, **Âm On**, **Âm Kun**, số nét, từ ghép mẫu và chế độ kiểm tra trực tiếp.
- **195 Câu luyện dịch Việt → Nhật:** `15 câu/bài × 13 bài` bám sát ngữ pháp Minna no Nihongo N5.
- **PWA Offline & Sao lưu JSON:** Cài đặt lên màn hình chính iOS/Android, hoạt động ngoại tuyến với IndexedDB & Workbox Service Worker.

## Phát triển & Kiểm thử

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
```

## Thiết kế Figma

- File Figma đã khởi tạo: `https://www.figma.com/design/sxdqgjmNZvOVGtEwZLBVZ3`
- Token & Script dựng màn hình mobile (`390×844`): xem `figma/design-tokens.json` và `figma/build-figma-ui.js`.
