import { ArrowLeft, BookCheck, Languages, Layers, PenTool } from 'lucide-react';
import { buildVocabChunks, type VocabChunk } from '../../core/session/chunk-builder';
import { LESSONS } from '../../data/lessons';
import { getVocabByLesson } from '../../data/vocab';
import type { LessonProgress } from '../../types/progress';
import type { StudyDirection } from '../../types/vocab';
import { ChunkCard } from './ChunkCard';
import { StudyConfigBar } from './StudyConfigBar';

interface LessonDetailScreenProps {
  readonly lessonId: number;
  readonly progress: LessonProgress | undefined;
  readonly direction: StudyDirection;
  readonly shuffle: boolean;
  readonly showKanji: boolean;
  readonly onBack: () => void;
  readonly onChangeDirection: (dir: StudyDirection) => void;
  readonly onToggleShuffle: () => void;
  readonly onToggleKanji: () => void;
  readonly onStartChunk: (chunk: VocabChunk) => void;
  readonly onStartFullLesson: () => void;
  readonly onOpenKanji: (lessonId: number) => void;
  readonly onOpenSentences: (lessonId: number) => void;
}

function LessonHeader({
  title,
  topic,
  grammarSummary,
  onBack
}: {
  title: string;
  topic: string;
  grammarSummary: readonly string[];
  onBack: () => void;
}) {
  return (
    <header className="space-y-2">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Quay lại danh sách bài"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-extrabold">{title}</h1>
          <p className="text-xs text-[var(--color-text-secondary)]">{topic}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {grammarSummary.map((item) => (
          <span
            key={item}
            className="font-jp rounded-lg bg-[var(--color-bg-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--color-text-secondary)]"
          >
            {item}
          </span>
        ))}
      </div>
    </header>
  );
}

function FullLessonButton({
  title,
  vocabCount,
  passedFull,
  onStartFullLesson
}: {
  title: string;
  vocabCount: number;
  passedFull: boolean;
  onStartFullLesson: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onStartFullLesson}
      className="flex w-full items-center justify-between rounded-2xl bg-[var(--color-brand-primary)] p-4 text-left text-[var(--color-text-on-primary)] shadow-sm"
    >
      <div>
        <div className="flex items-center gap-1.5 text-sm font-bold">
          <Layers className="h-4 w-4" />
          <span>
            Tổng hợp toàn bộ {title} ({vocabCount} từ)
          </span>
        </div>
        <p className="mt-0.5 text-xs text-[var(--color-text-on-primary)]/85">
          Sai 1 từ sẽ học lại từ đầu {passedFull ? '• Đã vượt qua ✓' : ''}
        </p>
      </div>
      <BookCheck className="h-5 w-5 shrink-0" />
    </button>
  );
}

function LessonPracticeShortcuts({
  title,
  lessonId,
  onOpenKanji,
  onOpenSentences
}: {
  title: string;
  lessonId: number;
  onOpenKanji: (id: number) => void;
  onOpenSentences: (id: number) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        onClick={() => onOpenKanji(lessonId)}
        className="flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-3 text-xs font-bold"
      >
        <PenTool className="h-4 w-4 text-[var(--color-brand-primary)]" /> Kanji {title}
      </button>
      <button
        type="button"
        onClick={() => onOpenSentences(lessonId)}
        className="flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-bg-surface)] px-3 text-xs font-bold"
      >
        <Languages className="h-4 w-4 text-[var(--color-brand-primary)]" /> 15 Câu dịch {title}
      </button>
    </div>
  );
}

/**
 * Displays a lesson's 10-word groups, full-lesson cumulative quiz, Kanji drill, and sentence drill.
 */
export function LessonDetailScreen(props: LessonDetailScreenProps) {
  const lesson = LESSONS.find((l) => l.id === props.lessonId) ?? LESSONS[0];
  const vocab = getVocabByLesson(lesson.id);
  const chunks = buildVocabChunks(vocab);
  const passedJa = new Set(props.progress?.passedChunksJaToVi ?? []);
  const passedVi = new Set(props.progress?.passedChunksViToJa ?? []);

  return (
    <div className="space-y-4">
      <LessonHeader
        title={lesson.title}
        topic={lesson.topic}
        grammarSummary={lesson.grammarSummary}
        onBack={props.onBack}
      />
      <StudyConfigBar
        direction={props.direction}
        shuffle={props.shuffle}
        showKanji={props.showKanji}
        onChangeDirection={props.onChangeDirection}
        onToggleShuffle={props.onToggleShuffle}
        onToggleKanji={props.onToggleKanji}
      />
      <FullLessonButton
        title={lesson.title}
        vocabCount={vocab.length}
        passedFull={props.progress?.passedFullLesson ?? false}
        onStartFullLesson={props.onStartFullLesson}
      />
      <LessonPracticeShortcuts
        title={lesson.title}
        lessonId={lesson.id}
        onOpenKanji={props.onOpenKanji}
        onOpenSentences={props.onOpenSentences}
      />
      <section className="space-y-2.5">
        <h3 className="text-sm font-bold">Chia nhóm học (10 từ/nhóm)</h3>
        {chunks.map((chunk) => (
          <ChunkCard
            key={chunk.chunkIndex}
            chunk={chunk}
            passedJaToVi={passedJa.has(chunk.chunkIndex)}
            passedViToJa={passedVi.has(chunk.chunkIndex)}
            onStart={props.onStartChunk}
          />
        ))}
      </section>
    </div>
  );
}
