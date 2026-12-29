import { useState } from 'react';
import { ArrowLeft, BookOpen, HelpCircle, MessageSquare, Volume2 } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import {
  BASIC_KANA_ROWS,
  CLASSROOM_AND_DAILY_PHRASES,
  PRONUNCIATION_RULES
} from '../../data/intro';
import { useSpeech } from '../../hooks/useSpeech';
import { KanaQuizTab } from './KanaQuizTab';

interface LessonIntroScreenProps {
  readonly onBack: () => void;
  readonly onMarkComplete: () => void;
  readonly isCompleted: boolean;
}

const INTRO_TABS = [
  { id: 'kana' as const, label: 'Bảng Hiragana & Katakana', icon: BookOpen },
  { id: 'quiz' as const, label: 'Kiểm tra Kana', icon: HelpCircle },
  { id: 'rules' as const, label: 'Trường âm, Xúc âm & Trọng âm', icon: Volume2 },
  { id: 'phrases' as const, label: 'Câu lớp học & Giao tiếp', icon: MessageSquare }
];

function ScriptSwitch({
  script,
  onChange
}: {
  script: 'hira' | 'kata';
  onChange: (s: 'hira' | 'kata') => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-xs text-[var(--ux-ink-2)]">Chạm vào từng chữ cái để nghe phát âm.</p>
      <div className="flex rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-0.5 text-xs font-bold">
        <button
          type="button"
          onClick={() => onChange('hira')}
          className={`rounded-lg px-2.5 py-1 ${script === 'hira' ? 'bg-[var(--ux-surface)] text-[var(--ux-accent)]' : ''}`}
        >
          Hiragana
        </button>
        <button
          type="button"
          onClick={() => onChange('kata')}
          className={`rounded-lg px-2.5 py-1 ${script === 'kata' ? 'bg-[var(--ux-surface)] text-[var(--ux-accent)]' : ''}`}
        >
          Katakana
        </button>
      </div>
    </div>
  );
}

function KanaGridTab() {
  const { speak } = useSpeech();
  const [script, setScript] = useState<'hira' | 'kata'>('hira');
  return (
    <div className="space-y-3">
      <ScriptSwitch script={script} onChange={setScript} />
      <div className="space-y-1.5">
        {BASIC_KANA_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="grid grid-cols-5 gap-1.5">
            {row.map((c, cIdx) =>
              c ? (
                <button
                  key={c.romaji}
                  type="button"
                  onClick={() => speak(c.hira)}
                  className="flex flex-col items-center justify-center rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] py-2 hover:border-[var(--ux-accent)]"
                >
                  <span className="font-jp text-lg font-extrabold">
                    {script === 'hira' ? c.hira : c.kata}
                  </span>
                  <span className="text-[10px] font-semibold text-[var(--ux-ink-2)]">
                    {c.romaji}
                  </span>
                </button>
              ) : (
                <div key={`e-${rIdx}-${cIdx}`} className="rounded-xl bg-[var(--ux-surface-2)]/40" />
              )
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function RulesAndPhrasesTab({ mode }: { mode: 'rules' | 'phrases' }) {
  if (mode === 'rules') {
    return (
      <div className="space-y-3">
        {PRONUNCIATION_RULES.map((r) => (
          <div
            key={r.id}
            className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4 space-y-2"
          >
            <h3 className="text-sm font-extrabold text-[var(--ux-accent)]">{r.title}</h3>
            <p className="text-xs leading-relaxed text-[var(--ux-ink-2)]">{r.summaryVi}</p>
            {r.examples.map((ex) => (
              <div
                key={ex.ja}
                className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ux-surface-2)] px-3 py-2 text-xs"
              >
                <span className="font-jp font-bold">{ex.ja}</span>
                <span className="text-[var(--ux-ink-2)]">{ex.note}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid gap-2.5 md:grid-cols-2">
      {CLASSROOM_AND_DAILY_PHRASES.map((p) => (
        <div
          key={p.ja}
          className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-3.5"
        >
          <div>
            <span className="text-[10px] font-bold uppercase text-[var(--ux-accent)]">
              {p.category === 'classroom' ? 'Lớp học' : 'Hằng ngày'}
            </span>
            <p className="font-jp text-sm font-extrabold">{p.ja}</p>
            <p className="font-jp text-[11px] text-[var(--ux-ink-2)]">{p.kana}</p>
            <p className="mt-0.5 text-xs font-medium">{p.vi}</p>
          </div>
          <AudioButton text={p.kana} size="sm" label="" />
        </div>
      ))}
    </div>
  );
}

export function LessonIntroScreen({ onBack, onMarkComplete, isCompleted }: LessonIntroScreenProps) {
  const [tab, setTab] = useState<'kana' | 'quiz' | 'rules' | 'phrases'>('kana');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <p className="text-[11px] font-bold uppercase text-[var(--ux-accent)]">
              Giai đoạn 0 • Nhập môn
            </p>
            <h1 className="text-lg font-extrabold">Bảng chữ Kana, Mora & Trọng âm</h1>
          </div>
        </div>
        <button
          type="button"
          onClick={onMarkComplete}
          className={`rounded-xl px-3.5 py-2 text-xs font-bold ${isCompleted ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]'}`}
        >
          {isCompleted ? '✓ Đã xong Bài 0' : 'Đánh dấu xong Bài 0'}
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {INTRO_TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${tab === t.id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface)]'}`}
            >
              <Icon className="h-3.5 w-3.5" /> {t.label}
            </button>
          );
        })}
      </div>
      {tab === 'kana' ? <KanaGridTab /> : tab === 'quiz' ? <KanaQuizTab /> : <RulesAndPhrasesTab mode={tab} />}
    </div>
  );
}
