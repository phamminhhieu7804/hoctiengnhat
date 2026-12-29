import { useState } from 'react';
import { CheckCircle2, RefreshCw, Volume2, XCircle } from 'lucide-react';
import { BASIC_KANA_ROWS } from '../../data/intro';
import { useSpeech } from '../../hooks/useSpeech';

interface KanaEntry {
  readonly hira: string;
  readonly kata: string;
  readonly romaji: string;
}

const ALL_KANA: readonly KanaEntry[] = BASIC_KANA_ROWS.flat().filter((c): c is KanaEntry => Boolean(c));

type QuizScript = 'hira' | 'kata' | 'both';
type QuizMode = 'visual' | 'listen';

interface KanaQuestion {
  readonly target: KanaEntry;
  readonly useKata: boolean;
  readonly options: readonly KanaEntry[];
}

function makeKanaQuestion(script: QuizScript): KanaQuestion {
  const target = ALL_KANA[Math.floor(Math.random() * ALL_KANA.length)];
  const others: KanaEntry[] = [];
  while (others.length < 3) {
    const pick = ALL_KANA[Math.floor(Math.random() * ALL_KANA.length)];
    if (pick.romaji !== target.romaji && !others.some((o) => o.romaji === pick.romaji)) others.push(pick);
  }
  const options = [target, ...others].sort(() => Math.random() - 0.5);
  const useKata = script === 'kata' ? true : script === 'both' ? Math.random() > 0.5 : false;
  return { target, useKata, options };
}

function QuizFilterBar({ script, mode, onScript, onMode }: { script: QuizScript; mode: QuizMode; onScript: (s: QuizScript) => void; onMode: (m: QuizMode) => void }) {
  const pill = (on: boolean) => `min-h-8 rounded-full px-3 text-[11px] font-bold ${on ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)] text-[var(--ux-ink-2)]'}`;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex gap-1.5">
        {([['hira', 'Hiragana'], ['kata', 'Katakana'], ['both', 'Trộn']] as const).map(([id, label]) => (
          <button key={id} type="button" onClick={() => onScript(id)} className={pill(script === id)}>{label}</button>
        ))}
      </div>
      <div className="flex gap-1.5">
        <button type="button" onClick={() => onMode('visual')} className={pill(mode === 'visual')}>Nhìn chữ</button>
        <button type="button" onClick={() => onMode('listen')} className={pill(mode === 'listen')}>Nghe âm</button>
      </div>
    </div>
  );
}

function KanaOptionsGrid({ q, mode, picked, onPick }: { q: KanaQuestion; mode: QuizMode; picked: string | null; onPick: (romaji: string) => void }) {
  const displayChar = (c: KanaEntry) => (q.useKata ? c.kata : c.hira);
  return (
    <div className="grid grid-cols-2 gap-2">
      {q.options.map((opt) => {
        const isTarget = opt.romaji === q.target.romaji;
        const isPicked = picked === opt.romaji;
        const cls = picked === null
          ? 'border-[var(--ux-line)] bg-[var(--ux-surface)] hover:border-[var(--ux-accent)]'
          : isTarget
            ? 'border-[var(--ux-mint)] bg-[var(--ux-mint)]/12 text-[var(--ux-mint)]'
            : isPicked
              ? 'border-[var(--ux-danger)] bg-[var(--ux-danger)]/10 text-[var(--ux-danger)]'
              : 'border-[var(--ux-line)] bg-[var(--ux-surface)] opacity-55';
        return (
          <button key={opt.romaji} type="button" onClick={() => onPick(opt.romaji)} className={`flex min-h-14 items-center justify-center gap-1.5 rounded-2xl border text-lg font-extrabold transition ${mode === 'listen' ? 'font-jp text-2xl' : ''} ${cls}`}>
            <span>{mode === 'visual' ? opt.romaji : displayChar(opt)}</span>
            {picked !== null && isTarget && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
            {picked !== null && isPicked && !isTarget && <XCircle className="h-4 w-4" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Hiragana & Katakana recognition quiz (visual Romaji or audio-to-Kana) for Lesson 0.
 */
export function KanaQuizTab() {
  const { speak } = useSpeech();
  const [script, setScript] = useState<QuizScript>('hira');
  const [mode, setMode] = useState<QuizMode>('visual');
  const [q, setQ] = useState<KanaQuestion>(() => makeKanaQuestion('hira'));
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  const nextQ = (nextScript = script) => { setPicked(null); setQ(makeKanaQuestion(nextScript)); };
  const choose = (romaji: string) => {
    if (picked !== null) return;
    setPicked(romaji);
    setScore((s) => ({ ok: s.ok + (romaji === q.target.romaji ? 1 : 0), total: s.total + 1 }));
    speak(q.target.hira, 0.9);
  };
  return (
    <div className="apple-card space-y-4 p-4">
      <QuizFilterBar script={script} mode={mode} onScript={(s) => { setScript(s); nextQ(s); }} onMode={(m) => { setMode(m); nextQ(); }} />
      <div className="flex flex-col items-center gap-2 rounded-2xl bg-[var(--ux-surface-2)] py-6 text-center">
        {mode === 'visual' ? (
          <p className="font-jp text-6xl font-extrabold text-[var(--ux-ink)]">{q.useKata ? q.target.kata : q.target.hira}</p>
        ) : (
          <button type="button" onClick={() => speak(q.target.hira, 0.85)} className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[var(--ux-accent)] text-[var(--ux-accent-ink)] shadow-md">
            <Volume2 className="h-8 w-8" aria-hidden="true" />
            <span className="text-[10px] font-bold">Nghe</span>
          </button>
        )}
        <p className="text-xs font-semibold text-[var(--ux-ink-2)]">
          {mode === 'visual' ? 'Chọn cách đọc Romaji đúng' : `Chọn chữ ${q.useKata ? 'Katakana' : 'Hiragana'} bạn nghe được`} · Đúng {score.ok}/{score.total}
        </p>
      </div>
      <KanaOptionsGrid q={q} mode={mode} picked={picked} onPick={choose} />
      {picked !== null && (
        <button type="button" onClick={() => nextQ()} className="flex min-h-11 w-full items-center justify-center gap-1.5 rounded-2xl bg-[var(--ux-accent)] text-xs font-extrabold text-[var(--ux-accent-ink)]">
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" /> Câu tiếp theo
        </button>
      )}
    </div>
  );
}
