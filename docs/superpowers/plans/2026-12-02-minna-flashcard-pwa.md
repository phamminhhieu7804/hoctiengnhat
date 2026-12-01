# Minna N5 Flashcard PWA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Xây dựng ứng dụng PWA di động học 547 từ vựng Minna no Nihongo N5 (Bài 1–13), luyện chữ Hán (Âm On, Âm Kun, Âm Hán Việt) và 195 câu luyện dịch ngữ pháp Việt → Nhật kèm cơ chế sai là học lại từ đầu và ôn tập SRS nhớ lâu.

**Architecture:** Ứng dụng Offline-First Static PWA (React 19 + TypeScript + Vite + Tailwind CSS v4 + VitePWA + IndexedDB). Toàn bộ dữ liệu từ vựng, Kanji và 195 câu dịch được tách theo từng bài (`<= 300` dòng/file), kết hợp lớp `core/` thuần hàm (`<= 50` dòng/hàm) để kiểm thử chặt chẽ bằng Vitest.

**Tech Stack:** TypeScript 5.7, React 19, Vite 6, VitePWA, Tailwind CSS v4, idb, Lucide Icons, Vitest, ESLint, Prettier, Gitleaks.

**Spec:** [system-design-and-plan.md](file:///C:/Users/phamm/.gemini/antigravity/brain/43bd5d50-f405-490d-9dde-c242ecc84cbf/system-design-and-plan.md)

## Global Constraints

- Mọi mã nguồn viết bằng TypeScript strict.
- Mỗi function tối đa 50 dòng; mỗi file tối đa 300 dòng (cưỡng chế bằng ESLint).
- Đủ 547 từ vựng từ Bài 1 đến Bài 13 (Bài 1: 28, Bài 2: 37, Bài 3: 37, Bài 4: 48, Bài 5: 50, Bài 6: 48, Bài 7: 38, Bài 8: 48, Bài 9: 44, Bài 10: 43, Bài 11: 51, Bài 12: 44, Bài 13: 31).
- Chia nhóm 10 từ/nhóm + chế độ Tổng hợp toàn bài + Xáo trộn từ + 2 chiều Nhật↔Việt.
- Mặt trước Flashcard có nút Bật/Tắt chữ Hán + ô nhập tiếng Việt + chấm nghĩa; mặt sau hiển thị Hiragana/Katakana nổi bật + Kanji + nghĩa + phát âm.
- Sai 1 từ → học lại toàn bộ phiên đang học (nhóm 10 từ hoặc toàn bài), có thêm tùy chọn Siêu nghiêm khắc reset cả bài.
- Luyện tập Kanji đầy đủ Âm On, Âm Kun, Âm Hán Việt cho mọi chữ Hán trong 547 từ.
- 195 câu dịch Việt → Nhật (15 câu/bài × 13 bài) chuẩn ngữ pháp Minna N5.
- Không commit lên `main/master`; chạy ESLint, Prettier, Vitest, `vite build`, Gitleaks trước khi commit.

## Review Focus

- Nhập nghĩa tiếng Việt chỉ gõ 1 trong nhiều nghĩa (VD `sinh viên` cho `học sinh, sinh viên`) hoặc không gõ phần ghi chú trong ngoặc vẫn phải chấm đúng.
- Nhập sai dấu thanh tiếng Việt (VD `mơi` thay `mới`) phải chấm sai để tránh nhầm từ.
- Từ không có Kanji (VD `わたし`, `ノート`) khi gạt Bật/Tắt chữ Hán không bị trống thẻ mà hiển thị Kana kèm badge.
- Sai ở câu cuối (10/10) bắt buộc reset toàn bộ phiên về 0/10 và reset SRS từ sai về 0.
- Câu dịch Việt → Nhật chấp nhận cả đáp án thuần Hiragana và Kanji+Kana hợp lệ, bỏ qua dấu chấm câu `。` ở cuối.

---

### Task 1: Core Types, Normalization & Answer Graders

- [ ] Định nghĩa types (`vocab.ts`, `kanji.ts`, `sentence.ts`, `progress.ts`, `session.ts`)
- [ ] Viết `romaji-to-kana.ts`, `normalize.ts`, `grade-meaning.ts`, `grade-japanese.ts`
- [ ] Viết Vitest unit tests cho toàn bộ bộ chấm điểm & chuyển Romaji

### Task 2: Chunking, Shuffle, Zero-Mistake Session Machine & SRS

- [ ] Viết `chunk-builder.ts` (chia 10 từ/nhóm + Full Lesson), `shuffle.ts`
- [ ] Viết `session-machine.ts` (xử lý mặt trước/sau, toggle Kanji, sai reset toàn phiên)
- [ ] Viết `srs-scheduler.ts` (1 → 3 → 7 → 14 → 30 ngày) & `mastery-calculator.ts`
- [ ] Viết Vitest unit tests cho session reset & SRS

### Task 3: Full 547 Vocab Dataset (Lessons 1–13)

- [ ] Tạo `src/data/lessons.ts` và `src/data/vocab/lesson-01.ts` ... `lesson-13.ts`
- [ ] Viết `tests/data-vocab.test.ts` xác minh đủ 547 từ và từng bài khớp chính xác

### Task 4: Full Kanji Dictionary (On / Kun / Hán Việt) & 195 Translation Sentences

- [ ] Bóc tách toàn bộ chữ Hán duy nhất trong 547 từ vựng kèm Âm On, Âm Kun, Âm Hán Việt, số nét, từ mẫu
- [ ] Tạo 195 câu dịch (`15 câu/bài × 13 bài`) trong `src/data/sentences/lesson-01.ts` ... `lesson-13.ts`
- [ ] Viết `tests/data-kanji-sentences.test.ts` xác minh phủ 100% Kanji & 195 câu dịch tự chấm đạt 100%

### Task 5: IndexedDB Storage, Speech Hook & PWA Shell

- [ ] Xây dựng `src/storage/` (IndexedDB + Export/Import JSON + Local fallback)
- [ ] Xây dựng `useSpeech.ts`, `usePwaInstall.ts`, Design Tokens CSS (`src/index.css`)
- [ ] Xuất `figma/design-tokens.json` và `figma/build-figma-ui.js`

### Task 6: Mobile-First UI Screens & Final Verification

- [ ] Xây dựng 7 màn hình/luồng: Home 13 Bài & SRS, Chi tiết Bài, Flashcard Session, Luyện Kanji, Luyện Dịch 195 câu, Thống kê & Cài đặt PWA
- [ ] Viết integration test UI với `@testing-library/react`
- [ ] Chạy `npm run lint`, `npm run format:check`, `npm test`, `npm run build`, `gitleaks`, kiểm tra giao diện mobile thực tế trên trình duyệt
