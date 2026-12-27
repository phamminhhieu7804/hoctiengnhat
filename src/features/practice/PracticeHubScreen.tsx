import { useState } from 'react';
import {
  BookCheck,
  ClipboardList,
  Languages,
  MessageSquare,
  PenTool,
  Sparkles
} from 'lucide-react';
import { ALL_EXAMS } from '../../data/exams';
import { KANJI_MAP, N5_CORE_KANJI } from '../../data/kanji';
import { VOCAB_BY_LESSON } from '../../data/vocab';
import type { StudyDatabaseState } from '../../types/progress';
import { KanjiScreen } from '../kanji/KanjiScreen';
import { TranslationScreen } from '../translation/TranslationScreen';
import { ConjugationLabScreen } from './ConjugationLabScreen';
import { KaiwaHubScreen } from './KaiwaHubScreen';
import { VocabSummaryHub } from './VocabSummaryHub';

type SubTabId = 'srs' | 'kanji' | 'translate' | 'conjugate' | 'kaiwa' | 'exams';

interface PracticeHubScreenProps {
  readonly state: StudyDatabaseState;
  readonly dueVocabCount: number;
  readonly initialSubTab?: SubTabId;
  readonly initialLesson?: number;
  readonly initialKanjiMode?: 'study' | 'exercise' | 'quiz' | 'radicals';
  readonly onChangeSubTab?: (subTab: SubTabId) => void;
  readonly onStartDueReview: () => void;
  readonly onRecordKanji: (char: string, ok: boolean) => void;
  readonly onLessonKanjiPassed: (lessonId: number) => void;
  readonly onPassedSentence: (lessonId: number, sentenceId: string) => void;
  readonly onOpenExam: (examId: string) => void;
}

const PRACTICE_TABS = [
  { id: 'srs' as const, icon: Sparkles },
  { id: 'conjugate' as const, icon: BookCheck },
  { id: 'kanji' as const, icon: Languages },
  { id: 'translate' as const, icon: PenTool },
  { id: 'kaiwa' as const, icon: MessageSquare },
  { id: 'exams' as const, icon: ClipboardList }
];

function ExamBankList({
  onOpenExam,
  attempts
}: {
  onOpenExam: (id: string) => void;
  attempts: StudyDatabaseState['examAttempts'];
}) {
  const bestMap = new Map<string, number>();
  for (const a of attempts) bestMap.set(a.examId, Math.max(bestMap.get(a.examId) ?? 0, a.score));
  return (
    <div className="grid gap-2.5 md:grid-cols-2">
      {ALL_EXAMS.map((ex) => {
        const best = bestMap.get(ex.id);
        const passed = best !== undefined && best >= ex.passScore;
        return (
          <button
            key={ex.id}
            type="button"
            onClick={() => onOpenExam(ex.id)}
            className="flex items-center justify-between rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3.5 text-left hover:border-[var(--ux-accent)]"
          >
            <div className="min-w-0 pr-2">
              <span className="text-[10px] font-bold uppercase text-[var(--ux-accent)]">
                {ex.lessonId === 101
                  ? 'Cột mốc 1'
                  : ex.lessonId === 102
                    ? 'Đầu ra N5'
                    : `Bài ${ex.lessonId}`}
              </span>
              <h4 className="truncate text-sm font-bold">{ex.title}</h4>
              <p className="truncate text-xs text-[var(--ux-ink-2)]">
                {ex.questions.length} câu • Đạt ≥ {ex.passScore}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-xl px-2.5 py-1 text-xs font-extrabold ${passed ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`}
            >
              {best !== undefined ? `${best}/${ex.maxScore}` : 'Làm bài'}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function TabStrip({ tab, onTab }: { tab: SubTabId; onTab: (t: SubTabId) => void }) {
  const labels: Record<SubTabId, string> = {
    srs: 'Tổng hợp từ vựng',
    conjugate: '5 Thể & Lượng từ',
    kanji: `Kanji (${N5_CORE_KANJI.length})`,
    translate: 'Dịch câu (375)',
    kaiwa: 'Kaiwa (25 bài)',
    exams: 'Đề thi (52 đề)'
  };
  return (
    <div className="scroll-fade-x flex gap-1.5 pb-1 pr-6">
      {PRACTICE_TABS.map((t) => {
        const Icon = t.icon;
        return (
          <button
            key={t.id}
            type="button"
            onClick={(e) => {
              e.currentTarget.scrollIntoView?.({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
              });
              onTab(t.id);
            }}
            className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-bold transition ${
              tab === t.id
                ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'
                : 'border border-[var(--ux-line)] bg-[var(--ux-surface)] text-[var(--ux-ink-2)]'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {labels[t.id]}
          </button>
        );
      })}
    </div>
  );
}

export function PracticeHubScreen(props: PracticeHubScreenProps) {
  const [tab, setTab] = useState<SubTabId>(props.initialSubTab ?? 'srs');
  const handleTab = (next: SubTabId) => {
    setTab(next);
    props.onChangeSubTab?.(next);
  };
  return (
    <div className="space-y-4">
      <TabStrip tab={tab} onTab={handleTab} />
      {tab === 'srs' && (
        <VocabSummaryHub
          minLesson={1}
          maxLesson={25}
          initialLesson={props.initialLesson}
          dueVocabCount={props.dueVocabCount}
          romajiEnabled={props.state.settings.romajiImeEnabled}
          vocabByLesson={VOCAB_BY_LESSON}
          lookupHanViet={(char) => KANJI_MAP.get(char)?.hanViet}
          onStartDueReview={props.onStartDueReview}
        />
      )}
      {tab === 'conjugate' && (
        <ConjugationLabScreen romajiEnabled={props.state.settings.romajiImeEnabled} />
      )}
      {tab === 'kanji' && (
        <KanjiScreen
          initialLesson={props.initialLesson ?? 'all'}
          initialMode={props.initialKanjiMode}
          romajiEnabled={props.state.settings.romajiImeEnabled}
          lessonProgress={props.state.lessonProgress}
          onRecordKanji={props.onRecordKanji}
          onLessonKanjiPassed={props.onLessonKanjiPassed}
        />
      )}
      {tab === 'translate' && (
        <TranslationScreen
          initialLesson={props.initialLesson ?? 1}
          romajiEnabled={props.state.settings.romajiImeEnabled}
          lessonProgress={props.state.lessonProgress}
          onPassedSentence={props.onPassedSentence}
        />
      )}
      {tab === 'kaiwa' && <KaiwaHubScreen initialLesson={props.initialLesson} />}
      {tab === 'exams' && (
        <ExamBankList attempts={props.state.examAttempts} onOpenExam={props.onOpenExam} />
      )}
    </div>
  );
}
