# JLPT N5 Drills, Verb Mastery & 6-Book Curriculum Sync Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the Minna N5 PWA with (1) full JLPT N5-format practice drills (Mondai 1–6: Kanji reading, Kanji writing, vocab-in-context, grammar & trap drills, `★` star sentence ordering, and short reading comprehension), (2) a complete Verb Group I/II/III classification & 2-phase "Master Verbs → Apply" trainer starting with Bài 14 rules and covering all verb lessons (4–7, 9–11, 13–25), and (3) complete content synchronization from all 6 scanned PDF textbooks in `tài liệu tiếng nhật`.

**Architecture:** Extend existing strict-TypeScript data modules (`src/data/vocab/`, `src/data/kanji/`, `src/data/conjugation*.ts`, `src/data/grammar/`, `src/data/guides/`, `src/data/reading/`) and deterministic practice engines (`src/core/grammar/`, `src/core/conjugation/`) while preserving backward compatibility for IndexedDB (`mergeStudyStateWithDefaults`). Deliver UI enhancements inside modular, <= 300-line React components (`LessonVerbTrainer`, `GrammarTrapDrillModal`/`Panel`, `StarOrderingCard`, `LessonReadingPanel`, updated `GrammarCheckpointPanel`/`Runner`) wired through `LessonDetailScreen`, `HomeScreen`, and `PracticeHubScreen`.

**Tech Stack:** React 18, TypeScript (strict), Tailwind CSS, Vite PWA, Vitest + React Testing Library, ESLint (`max-lines: 300`, `max-lines-per-function: 50`), Prettier, Gitleaks.

**Source Materials Audited (`C:\Users\phamm\.gemini\antigravity\scratch\tài liệu tiếng nhật\`):**

1. `Sách giáo khoa - Minna no Nihongo - Tập 1.pdf.pdf` (265p: 文型・例文・会話・練習A-C・問題・復習A-G・動詞のフォーム p.229・副詞/接続詞まとめ)
2. `Bản dịch và giải thích ngữ pháp - Tập 1.pdf` (201p: Từ vựng gắn nhóm I/II/III, Giải thích ngữ pháp, Văn hóa/Từ tham khảo)
3. `Sách Bài tập ngữ pháp - Tập 1.pdf` (67p: `標準問題集` Bài 1–25 + Tổng ôn 59–60)
4. `25 Bài đọc hiểu sơ cấp - Tập 1.pdf` (88p: Khởi động Bài 1–5 + Bài đọc chính Bài 6–25 + Plus Alpha + Câu hỏi trắc nghiệm)
5. `Sách Kanji bài học - Tập 1.pdf` (218p: `Kanji I` 20 Unit = 220 Kanji + Bộ thủ + 漢字忍者 + Quiz)
6. `Bài Tập Chữ Hán - Tập 1.pdf` (134p: 218 Kanji phân theo `1・2課`..`25課` + 8 nét cơ bản + chữ dễ nhầm `万・何・門・馬・必`)

---

## Global Constraints

- **File & Function Size:** Every `.ts`/`.tsx` file `<= 300` lines AFTER Prettier formatting; every function `<= 50` lines.
- **Formatting & Static Checks:** Run `npm run format`, then `npm run lint` (0 errors, 0 warnings), `npm test`, and `npm run build` after changes.
- **Security & Git:** Run `gitleaks protect --staged --verbose` before committing on branch `feat/n5-full-planner-studio`. NEVER run `git push`.
- **Storage Safety:** Existing `StudyDatabaseState` backups and IndexedDB stores MUST upgrade seamlessly via `mergeStudyStateWithDefaults`.
- **Exact Linguistic Rules Required by User:**
  - **Bài 14 Verb Groups:** Group I (cột い), Group II (cột え + explicit special cột い exceptions highlighted before `ます`: `起きます, 見ます, います, 借ります, できます, 浴びます, 降ります[おり], 着ます[き], 足ります[り]`), Group III (`来ます, します` + N+`します`).
  - **Nhóm 3 Trick (explicitly pinned):** When written without Kanji, verbs ending in `〜します` with **>= 3 Hiragana characters before `します`** are Group III (`べんきょうします`, `さんぽします`, `うんてんします`, ...), while 1–2 Hiragana before `します` belong to Group I (`かします, けします, はなします, なおします...`; note compound exception `おもいだします`). Additionally, **any Katakana + `します` (with or without `を`, e.g. `コピーします`, `テニスをします`, `コピーをします`) is Group III**.
  - **Location Particles (`に` vs `で` vs `を`):** "Đứng đâu / ngồi đâu / vào đâu / đỗ đâu là `に`" (`いすに 座ります`, `ドアの前に 立ちます`, `喫茶店に 入ります`, `前に 車を 止めます`), contrasting with `で` (action venue) and `を` (exit `喫茶店を 出ます`).
  - **Natural Phenomena Verbs (`が`):** Natural / sensory subjects take `が` (`雨が 降ります`, `雪が 降ります`, `風が 吹きます`, `桜が 咲きます`, `電車が 来ます`), plus contrast `雨が 降ります[ふります]` (Nhóm I, `が`) vs `電車を 降ります[おります]` (Nhóm II ngoại lệ, `を`).

## Review Focus

1. **Verb Group Trick Edge Cases:** Compound verbs ending in `します`/`だします` (like `おもいだします` = Group I, and `べんきょうします` = Group III) and Katakana verbs with optional `を` (`コピー(を)します`, `テニスをします`) must classify and grade accurately without misclassifying 1–2 kana stems or compound stems.
2. **Missing Core N5 Kanji (15 characters found in audit):** Audit showed `二, 三, 四, 五, 六, 七, 八, 九, 十, 東, 京, 門, 林, 森, 民` exist in the two Kanji books (`218`/`220`) but are missing from current `KANJI_DICTIONARY` (`496`); adding them must also satisfy all existing `Kanji` dictionary integrity tests (`getSampleVocabForKanji` > 0).
3. **Star (`★`) Question Ambiguity:** Every JLPT Mondai 5 star-ordering question (`＿ ＿ ★ ＿`) must have a single grammatically unambiguous valid permutation so learners never fail due to valid alternate word orders.
4. **Trap Particle Confusion (`に` / `で` / `を` / `が`):** Drills for Bài 10, 14, 15, 16, 23 must explicitly test `座ります・立ちます・入ります (+ に)` vs `休みます・食べます (+ で)`, `出ます・降ります (+ を)`, and `雨が降ります (+ が)`.
5. **Storage Hydration Backward Compatibility:** Adding `masteredVerbLessons: number[]`, `completedReadingIds: string[]`, and `passedTrapDrillIds: string[]` to `StudyDatabaseState` must default cleanly to `[]` in `mergeStudyStateWithDefaults` and `BackupPanel`.

---

## Task Breakdown

### Task 1: Complete Verb Tagging & Full N5 Verb Dataset (`L1–25`)

**Goal:** Tag all 51 untagged verbs across `lesson-01.ts`–`lesson-22.ts` with `Nhóm I / II / III`, update `N5_VERB_CONJUGATIONS` from ~25 verbs to cover every core N5 verb per lesson (all 21 Lesson 14 verbs + key verbs from Lessons 4–25) with recognition tips, and embed the exact Bài 14 rules into `grammar-l14.ts` and `guides-13-15.ts`.

**Files:**

- Modify: `src/data/vocab/lesson-01.ts`, `lesson-04.ts`..`lesson-14.ts`, `lesson-22.ts` (add missing `Nhóm I / II / III` tags on all ~51 verbs + particle notes `[に]`/`[が]`/`[を]`)
- Create: `src/data/conjugation-g1.ts` (Lesson 4–25 Group I verbs split to keep files `<= 250` lines)
- Modify: `src/data/conjugation-g23.ts` (all N5 Group II including all 9 cột い exceptions + Group III Hiragana `>=3` & Katakana `+ (を)します` verbs)
- Modify: `src/data/conjugation.ts` (export `VerbConjugationItem` with `isExceptionCộtI?: boolean`, `recognitionRuleVi?: string`, merge `N5_GROUP1_VERBS` + `N5_GROUP23_VERBS`)
- Modify: `src/data/grammar/grammar-l14.ts` & `src/data/guides/guides-13-15.ts` (encode the Group I / Group II cột い / Group III Hiragana>=3 & Katakana+を trick, `に` for `座ります・立ちます`, `が` for natural phenomenon `雨が降ります`, and updated trap notes)
- Test: `tests/data-vocab.test.ts` (assert 100% of verbs ending in `ます` across L4–L25 have a group tag, all L14 verbs appear in `N5_VERB_CONJUGATIONS`, and Group 3 trick rules verify cleanly)

**Interfaces:**

- Consumes: `VocabItem` (`src/types/vocab.ts`), `GrammarPoint` (`src/types/curriculum.ts`)
- Produces:

  ```ts
  export interface VerbConjugationItem {
    readonly id: string;
    readonly lessonId: number;
    readonly group: 1 | 2 | 3;
    readonly kanji?: string;
    readonly masu: string;
    readonly te: string;
    readonly nai: string;
    readonly dict: string;
    readonly ta: string;
    readonly meaningVi: string;
    readonly isException?: boolean;
    readonly recognitionRuleVi?: string;
    readonly noteVi?: string;
  }
  export function classifyVerbHint(masuKana: string): { groupGuess: 1 | 2 | 3; tipVi: string };
  ```

- [ ] **Step 1:** Add failing tests in `tests/data-vocab.test.ts` verifying every lesson verb has `Nhóm I|II|III` and all 21 Bài 14 verbs are present in `N5_VERB_CONJUGATIONS`.
- [ ] **Step 2:** Tag all untagged verbs across `src/data/vocab/lesson-*.ts` (`51` entries) and note `[に]` on `すわります`/`たちます`/`はいります`, `[が]` on `ふります`.
- [ ] **Step 3:** Create `src/data/conjugation-g1.ts`, expand `src/data/conjugation-g23.ts` & `src/data/conjugation.ts`, and implement `classifyVerbHint` helper in `src/core/conjugation/conjugation-engine.ts`.
- [ ] **Step 4:** Enrich `src/data/grammar/grammar-l14.ts` and `src/data/guides/guides-13-15.ts` with the Group II `cột い` table, Group III `>=3 Hiragana / Katakana+(を)します` trick, `に` standing/sitting rule, and `が` natural phenomenon rule.
- [ ] **Step 5:** Run `npm test -- tests/data-vocab.test.ts tests/core-kanji.test.ts` and verify pass.

---

### Task 2: Sync Missing N5 Kanji, Radicals & Confusing-Pairs from the 2 Kanji Books

**Goal:** Add the 15 missing foundational Kanji (`二, 三, 四, 五, 六, 七, 八, 九, 十, 東, 京, 門, 林, 森, 民` -> `511` total Kanji) to `KANJI_DICTIONARY`, map them cleanly to `lessonIds`, add sample compounds in `VOCAB` if missing, and expose structured Kanji learning hints (8 basic strokes, 9 key radicals from `Bài Tập Chữ Hán` / `Kanji I`, and easily-confused lookalikes like `万・何・門・馬・必`).

**Files:**

- Create: `src/data/kanji/kanji-g10.ts` (15 core book Kanji + radical/confusing-pair metadata)
- Modify: `src/types/kanji.ts` (optional `radical?: string; lookalikes?: readonly string[]; strokeNoteVi?: string`)
- Modify: `src/data/kanji/index.ts` (register `KANJI_GROUP_10`, export `KANJI_RADICAL_NOTES` & `KANJI_LOOKALIKE_TRAPS`)
- Modify: `src/data/vocab/lesson-01.ts`, `lesson-03.ts`, `lesson-05.ts`, `lesson-22.ts` if any sample compound is needed so `getSampleVocabForKanji(char)` returns >= 1 item for every added Kanji (preserving `テスト`/meaning invariants)
- Modify: `tests/data-kanji-sentences.test.ts` (update expected count `496 → 511` and assert zero missing core book Kanji)

**Interfaces:**

- Produces: `KANJI_RADICAL_NOTES: readonly KanjiRadicalGroup[]`, `KANJI_LOOKALIKE_TRAPS: readonly KanjiLookalikeGroup[]`, `getKanjiByLesson(lessonId)` covering all 511 Kanji.

- [ ] **Step 1:** Update `tests/data-kanji-sentences.test.ts` with core 228-Kanji coverage check and run to observe failure on the 15 missing Kanji.
- [ ] **Step 2:** Create `src/data/kanji/kanji-g10.ts`, update `src/types/kanji.ts` and `src/data/kanji/index.ts`, and verify every added Kanji resolves >= 1 sample word via `getSampleVocabForKanji`.
- [ ] **Step 3:** Run `npm test -- tests/data-kanji-sentences.test.ts` and confirm 100% Kanji pass.

---

### Task 3: Integrate 25 Reading Passages (`25 Bài đọc hiểu sơ cấp` & `SGK 問題`) Across Lessons 1–25

**Goal:** Add `src/data/reading/` containing 25 authentic lesson-aligned N5 reading passages (Warm-ups for Lessons 1–5 + Main Readings for Lessons 6–25 mapped directly to themes like `いつの電車/いつ行きますか`, `もらいました・あげました`, `沖縄旅行`, `犬の生活`, `雨降って地固まる`, `将来は…`, `わたしが欲しい物`) with glossary, Hiragana furigana toggle, and JLPT 読解 multiple-choice questions + explanations.

**Files:**

- Modify: `src/types/curriculum.ts` (add `ReadingPassage` & `ReadingQuestion` types)
- Create: `src/data/reading/reading-s1.ts` (Lessons 1–13), `src/data/reading/reading-s2.ts` (Lessons 14–25), `src/data/reading/index.ts` (`ALL_READINGS`, `getReadingByLesson`)
- Test: `tests/data-kanji-sentences.test.ts` (verify 25 passages cover L1..L25, each has title, Japanese text, glossary >= 2, and >= 2 JLPT comprehension questions)

**Interfaces:**

- Produces:

  ```ts
  export interface ReadingQuestion {
    readonly id: string;
    readonly promptJa: string;
    readonly promptVi: string;
    readonly options: readonly string[];
    readonly correctIndex: number;
    readonly explanationVi: string;
  }
  export interface ReadingPassage {
    readonly id: string;
    readonly lessonId: number;
    readonly kind: 'warm-up' | 'main-reading' | 'plus-alpha';
    readonly titleJa: string;
    readonly titleVi: string;
    readonly paragraphsJa: readonly string[];
    readonly paragraphsKana: readonly string[];
    readonly summaryVi: string;
    readonly questions: readonly ReadingQuestion[];
  }
  ```

- [ ] **Step 1:** Add `ReadingPassage` types and failing test for 25 lesson reading passages.
- [ ] **Step 2:** Populate `reading-s1.ts`, `reading-s2.ts`, and `reading/index.ts`.
- [ ] **Step 3:** Run tests to verify all 25 reading passages pass validation.

---

### Task 4: JLPT N5 Multi-Mondai Drill Engine (`Mondai 1–6`, Star `★` Ordering, Trap Drills & Kanji/Vocab Integration)

**Goal:** Upgrade `src/core/grammar/grammar-practice-engine.ts` and add `src/core/grammar/jlpt-question-builders.ts` + `src/data/grammar/trap-jlpt-drills.ts` so that:

1. Every **5-grammar checkpoint** (`GRAMMAR_CHECKPOINTS`, 30 checkpoints) builds a rich **12-question Mini-JLPT Mixed Drill** covering:
   - Mondai 1: Kanji Reading (`漢字読み`, 2 questions from the checkpoint's lesson Kanji)
   - Mondai 2: Kanji Writing / Expression (`表記`, 2 questions: Kana → pick right Kanji)
   - Mondai 3: Vocab in Context (`文脈規定`, 2 questions from `VOCAB_BY_LESSON` + adverbs/counters)
   - Mondai 4: Grammar & Trap Contrast (`文の文法 1`, 3 questions from the 5 grammar points & `TrapNote` traps)
   - Mondai 5: Star Sentence Ordering `★` (`＿ ＿ ★ ＿`, 2 questions from curated/structured star drills)
   - Mondai 6: Short Reading Comprehension (`読解`, 1 question tied to `getReadingByLesson`)
2. Every individual **`TrapNote`** in every lesson also gets an interactive **JLPT Trap Drill** (`getTrapDrillsForLesson(lessonId)`) so users can drill tricky traps (`に vs で`, `が vs を`, `知りません`, `いって`, `Nhóm II cột い`, etc.) directly under the trap card!

**Files:**

- Modify: `src/types/curriculum.ts` (add `StarOrderingQuestion` & `JlptTrapDrill` types)
- Create: `src/data/grammar/trap-jlpt-drills.ts` (star-ordering `★` items & trap-specific JLPT drills across Chặng 1 & Chặng 2, split cleanly if > 250 lines into `trap-drills-s1.ts` & `trap-drills-s2.ts`)
- Create: `src/core/grammar/jlpt-question-builders.ts` (pure functions <= 45 lines each for Mondai 1 Kanji Reading, Mondai 2 Kanji Selection, Mondai 3 Vocab Context, Mondai 5 `★` Star Ordering, Mondai 6 Reading Q)
- Modify: `src/core/grammar/grammar-practice-engine.ts` (integrate `jlpt-question-builders` into `buildCheckpointExercise` -> 12 questions across Mondai 1–6)
- Test: `tests/core-grammar-jlpt.test.ts` (verify every checkpoint outputs 12 valid questions across all Mondai kinds, star-ordering options have length 4 with valid `starSlot` `0..3` & unique answer, kanji reading/writing items produce distinct 4 options)

**Interfaces:**

- Produces: `MixedExerciseQuestion` (extended with `mondaiLabel: string`, `kind: 'grammar' | 'vocab' | 'kanji-read' | 'kanji-write' | 'star-sort' | 'reading'`, `segments?: readonly [string, string, string, string]`, `starIndex?: 0 | 1 | 2 | 3`), `buildLessonTrapQuiz(lessonId, seed)`.

- [ ] **Step 1:** Write failing tests in `tests/core-grammar-jlpt.test.ts` validating Mondai 1–6 distribution across checkpoints and uniqueness of `★` star permutations.
- [ ] **Step 2:** Create `trap-drills-s1.ts` & `trap-drills-s2.ts` (covering Lessons 1–25 traps & star-ordering sentences).
- [ ] **Step 3:** Implement `src/core/grammar/jlpt-question-builders.ts` and wire into `grammar-practice-engine.ts`.
- [ ] **Step 4:** Run `npm test -- tests/core-grammar-jlpt.test.ts tests/data-kanji-sentences.test.ts`.

---

### Task 5: 2-Phase "Master Verbs → Apply" UI + JLPT Quiz Runner + Reading & Kanji Enhancements

**Goal:** Update persistent progress + UI components so learners get:

1. **Verb Group Cheat-Sheet & 2-Phase Lesson Verb Trainer (`src/features/lessons/LessonVerbTrainer.tsx`):** Appears in Step 2 (and quick link in Step 1) for every lesson that introduces verbs (especially Bài 4–7, 13–25). Lets learners inspect Group I / Group II (`cột い` exceptions badged!) / Group III (`>=3 Hiragana` & `Katakana + (を)します` tips shown!), complete a fast **"Thuộc Nhóm & Chia thể động từ của bài"** mini-drill (`Pha 1`), mark the lesson's verbs as mastered (`masteredVerbLessons`), and unlock/launch **"Ứng dụng đặt câu & Bẫy JLPT" (`Pha 2`)**.
2. **Interactive JLPT Multi-Mondai Runner (`GrammarCheckpointRunner.tsx`, `StarOrderingQuestionCard.tsx`, `LessonTrapQuizBox.tsx`):**
   - Renders `Mondai` badges (`Mondai 1: Đọc Kanji`, `Mondai 2: Chọn Hán tự`, `Mondai 3: Từ vựng`, `Mondai 4: Ngữ pháp & Bẫy`, `Mondai 5: Sắp xếp câu ★`, `Mondai 6: Đọc hiểu`), interactive clickable tile/slot builder for `★` star questions, Audio playback, instant JLPT feedback, and 1-click **"Lưu ghi chú"**.
   - Adds interactive **"Luyện bẫy dạng JLPT"** section right inside `GrammarTabPanel.tsx` alongside the `TrapNoteCard` list!
3. **Reading Comprehension Panel (`src/features/lessons/LessonReadingPanel.tsx`) & Enhanced `MOCK_JLPT_N5_FINAL` / `ConjugationLabScreen`:**
   - Adds a collapsible/tabbed **Đọc hiểu JLPT (`25 Bài đọc hiểu`)** card inside Lesson Detail (Step 3 `Kaiwa, Đọc hiểu & AI`) + Kanji `Bộ thủ & Chữ dễ nhầm` badges inside `KanjiDetailCard.tsx` / `KanjiScreen.tsx`.

**Files:**

- Modify: `src/types/progress.ts`, `src/storage/defaults.ts`, `src/storage/progress-repo.ts`, `src/storage/state-updaters.ts`, `src/hooks/useStudyStore.ts`, `src/AppRoutes.tsx` (add `masteredVerbLessons`, `completedReadingIds`, `passedTrapDrillIds` safely merged in `mergeStudyStateWithDefaults`)
- Create: `src/features/lessons/LessonVerbTrainer.tsx` (`<= 240` lines), `src/features/lessons/StarOrderingWidget.tsx` (`<= 120` lines), `src/features/lessons/LessonReadingPanel.tsx` (`<= 140` lines)
- Modify: `src/features/lessons/GrammarTabPanel.tsx` (wire `LessonVerbTrainer` banner/trainer at top of verb lessons + interactive `TrapDrill` button under Trap Notes)
- Modify: `src/features/lessons/GrammarCheckpointRunner.tsx` (support Mondai 1–6 including interactive `★` star ordering)
- Modify: `src/features/lessons/LessonStepTabs.tsx` (add `LessonReadingPanel` inside `DialogueCultureAiStep`, show step count label cleanly)
- Modify: `src/features/kanji/KanjiDetailCard.tsx` (display `radical` & `lookalikes` hints when available)
- Test: `tests/app-flow.test.tsx` (E2E test: Bài 14 opens Group I/II/III Trainer -> marks verb drill -> plays JLPT `★` star & Kanji/Vocab Mondai -> opens Reading passage in Step 3)

- [ ] **Step 1:** Extend `StudyDatabaseState`, `defaults.ts`, `progress-repo.ts`, `state-updaters.ts`, and `useStudyStore.ts`; test legacy state hydration in `tests/core-exam-notes.test.ts`.
- [ ] **Step 2:** Create `LessonVerbTrainer.tsx`, `StarOrderingWidget.tsx`, and `LessonReadingPanel.tsx` (all `<= 250` lines, all functions `<= 45` lines).
- [ ] **Step 3:** Wire UI into `GrammarTabPanel.tsx`, `GrammarCheckpointRunner.tsx`, `LessonStepTabs.tsx`, `LessonDetailScreen.tsx`, `KanjiDetailCard.tsx`, and `AppRoutes.tsx`.
- [ ] **Step 4:** Add/update E2E tests in `tests/app-flow.test.tsx`.
- [ ] **Step 5:** Run full verification & commit:
  - `npm run format`
  - `npm run lint`
  - `npm test`
  - `npm run build`
  - `git add -A; gitleaks protect --staged --verbose`
  - Local commit on `feat/n5-full-planner-studio` (no `git push`).

---

## Self-Review Checklist

- [x] Every user request item mapped: JLPT drills for grammar + traps + vocab + Kanji (Tasks 2, 4, 5); Bài 14 Group 1/2/3 verbs + cột い exceptions + Nhóm 3 Hiragana>=3 & Katakana+(を)します trick (Tasks 1, 5); `に` for standing/sitting (Task 1, 4); `が` for natural phenomena (Task 1, 4); Full 6-book scan integrated per lesson including 25 Readings & 218/220 Kanji (Tasks 1, 2, 3); 2-phase Master Verbs → Apply flow for all verb lessons (Task 5).
- [x] Every file planned `<= 300` lines and functions `<= 50` lines via cohesive splits (`conjugation-g1.ts`, `trap-drills-s1/s2.ts`, `jlpt-question-builders.ts`, `StarOrderingWidget.tsx`, `LessonVerbTrainer.tsx`, `LessonReadingPanel.tsx`).
- [x] Storage backward compatibility preserved via `mergeStudyStateWithDefaults`.
