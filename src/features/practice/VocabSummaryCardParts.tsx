import type { FormEvent } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, RotateCw, Sparkles, XCircle } from 'lucide-react';
import { AudioButton } from '../../components/AudioButton';
import { romajiToHiragana } from '../../core/grader/romaji-to-kana';
import { findVocabContextExample, getVocabHanVietBreakdown } from '../../core/vocab/vocab-context';
import type { HanVietPart, VocabCardDirection } from '../../core/vocab/vocab-summary-helpers';
import type { GradeResult } from '../../types/session';
import type { VocabItem } from '../../types/vocab';

export function HanVietChips({ parts }: { parts: readonly HanVietPart[] }) {
  if (parts.length === 0) return null;
  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-[var(--ux-accent-soft)] px-3 py-1 text-[11px] font-extrabold text-[var(--ux-accent)]">
      <Sparkles className="h-3 w-3" aria-hidden="true" />
      <span>{parts.map((p) => `${p.hanViet}`).join(' ')}</span>
    </div>
  );
}

export function FrontPrompt({ card, direction, showHanViet, hanVietParts }: { card: VocabItem; direction: VocabCardDirection; showHanViet: boolean; hanVietParts: readonly HanVietPart[] }) {
  if (direction === 'vi-to-ja') {
    return (
      <div className="space-y-2 py-5 text-center">
        <span className="inline-block rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[var(--ux-accent)]">Dịch sang tiếng Nhật · Bài {card.lessonId}</span>
        <p className="text-2xl font-extrabold text-[var(--ux-ink)]">{card.meaningVi}</p>
        {showHanViet && <HanVietChips parts={hanVietParts} />}
        {card.noteVi && <p className="text-xs text-[var(--ux-ink-2)]">{card.noteVi}</p>}
      </div>
    );
  }
  const hasKanji = showHanViet && Boolean(card.kanji);
  return (
    <div className="space-y-2.5 py-5 text-center">
      <span className="inline-block rounded-full bg-[var(--ux-surface-2)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--ux-ink-2)]">Bài {card.lessonId} · Nhật → Việt</span>
      <p className="font-jp text-4xl font-extrabold tracking-wide text-[var(--ux-ink)] sm:text-5xl">{hasKanji ? card.kanji : card.kana}</p>
      {showHanViet && <HanVietChips parts={hanVietParts} />}
    </div>
  );
}

function AnswerFeedback({ result, expectedText }: { result: GradeResult; expectedText: string }) {
  const tone = result.isCorrect ? 'bg-[var(--ux-mint)]/15 text-[var(--ux-mint)]' : 'bg-[var(--ux-danger)]/12 text-[var(--ux-danger)]';
  return (
    <div className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${tone}`}>
      {result.isCorrect ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
      <span>{result.isCorrect ? 'Chính xác! Nhấn Tiếp hoặc Enter.' : `Chưa đúng — Đáp án: ${expectedText}`}</span>
    </div>
  );
}

export function AnswerForm(p: { direction: VocabCardDirection; romajiEnabled: boolean; input: string; result: GradeResult | null; expectedText: string; onChangeInput: (val: string) => void; onSubmit: (e: FormEvent) => void; onFlip: () => void }) {
  const placeholder = p.direction === 'ja-to-vi' ? 'Nhập nghĩa tiếng Việt...' : 'Nhập Kana, Kanji hoặc Romaji...';
  const ime = p.direction === 'vi-to-ja' && p.romajiEnabled && p.input.trim() ? romajiToHiragana(p.input) : '';
  return (
    <form onSubmit={p.onSubmit} className="space-y-2.5">
      <input type="text" value={p.input} onChange={(e) => p.onChangeInput(e.target.value)} placeholder={placeholder} className="min-h-12 w-full rounded-xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] px-3.5 text-base outline-none focus:border-[var(--ux-accent)]" />
      {ime && <p className="font-jp text-xs text-[var(--ux-ink-2)]">Chuyển Kana: <strong className="text-[var(--ux-accent)]">{ime}</strong></p>}
      {p.result && <AnswerFeedback result={p.result} expectedText={p.expectedText} />}
      <button type="submit" className="min-h-12 w-full rounded-2xl bg-[var(--ux-accent)] text-sm font-extrabold text-[var(--ux-accent-ink)]">{p.result?.isCorrect ? 'Thẻ tiếp theo' : 'Kiểm tra đáp án'}</button>
      <button type="button" onClick={p.onFlip} className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] text-xs font-bold text-[var(--ux-ink-2)]"><RotateCw className="h-3.5 w-3.5" /> Lật thẻ</button>
    </form>
  );
}

export function BackPanel({ card, showHanViet, onFlipBack, onRemember }: { card: VocabItem; showHanViet: boolean; hanVietParts: readonly HanVietPart[]; onFlipBack: () => void; onRemember: (known: boolean) => void }) {
  const hv = showHanViet ? getVocabHanVietBreakdown(card.kanji) : null;
  const ctx = findVocabContextExample(card);
  return (
    <div className="space-y-3 py-1">
      <div className="space-y-1.5 rounded-2xl bg-[var(--ux-surface-2)] p-4 text-center">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--ux-ink-3)]">Mặt sau • Hiragana / Katakana</p>
        <p className="font-jp text-3xl font-extrabold">{card.kana}</p>
        {(card.kanji || hv) && (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {card.kanji && <span className="font-jp text-sm font-bold text-[var(--ux-accent)]">{card.kanji}</span>}
            {hv && <span className="rounded-full bg-[var(--ux-accent-soft)] px-2.5 py-0.5 text-[10px] font-extrabold text-[var(--ux-accent)]">{hv.full}</span>}
          </div>
        )}
        <p className="pt-1 text-sm font-extrabold">{card.meaningVi}</p>
        {hv && <p className="text-[11px] text-[var(--ux-ink-2)]">{hv.chars.map((c) => `${c.char} (${c.hanViet}: ${c.meaningVi})`).join(' · ')}</p>}
      </div>
      {ctx && (
        <div className="rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-accent-soft)]/35 p-3">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="text-[10px] font-extrabold uppercase text-[var(--ux-accent)]">{ctx.sourceLabel}</span>
            <AudioButton text={ctx.kana ?? ctx.ja} size="sm" label="" />
          </div>
          <p className="font-jp text-xs font-bold">{ctx.ja}</p>
          {ctx.kana && <p className="font-jp text-[11px] text-[var(--ux-ink-3)]">{ctx.kana}</p>}
          <p className="mt-0.5 text-xs text-[var(--ux-ink-2)]">{ctx.vi}</p>
        </div>
      )}
      <div className="grid grid-cols-[auto_1fr_1.35fr] gap-2">
        <button type="button" onClick={onFlipBack} aria-label="Mặt trước" className="flex min-h-11 items-center justify-center rounded-xl border border-[var(--ux-line)] px-3 text-xs font-bold text-[var(--ux-ink-2)]"><RotateCcw className="h-4 w-4" /></button>
        <button type="button" onClick={() => onRemember(false)} className="min-h-11 rounded-xl border border-[var(--ux-amber)]/30 bg-[var(--ux-amber-soft)] px-2 text-xs font-extrabold text-[var(--ux-amber)]">Chưa chắc</button>
        <button type="button" onClick={() => onRemember(true)} className="flex min-h-11 items-center justify-center gap-1 rounded-xl bg-[var(--ux-mint)] px-3 text-xs font-extrabold text-white">Nhớ rõ · Tiếp <ArrowRight className="h-3.5 w-3.5" /></button>
      </div>
    </div>
  );
}
