import { useState } from 'react';
import { Shuffle, Zap } from 'lucide-react';

function TestModeGrid({ lessonId, canCum, activeMode, onPick }: { lessonId: number; canCum: boolean; activeMode: 'single' | 'cumulative'; onPick: (m: 'single' | 'cumulative') => void }) {
  const cardCls = (on: boolean) =>
    `rounded-xl border p-2.5 text-left transition ${on ? 'border-[var(--ux-accent)] bg-[var(--ux-surface)] ring-1 ring-[var(--ux-accent)]/20' : 'border-[var(--ux-line)] bg-[var(--ux-surface)]'}`;
  return (
    <div className={`grid gap-2 ${canCum ? 'grid-cols-2' : 'grid-cols-1'}`}>
      <button type="button" onClick={() => onPick('single')} className={cardCls(activeMode === 'single')}>
        <p className="text-xs font-extrabold text-[var(--ux-accent)]">Test Bài {lessonId}</p>
        <p className="mt-0.5 text-[10px] text-[var(--ux-ink-2)]">Đủ Từ vựng, Kanji, Ngữ pháp & Đọc</p>
      </button>
      {canCum && (
        <button type="button" onClick={() => onPick('cumulative')} className={cardCls(activeMode === 'cumulative')}>
          <p className="text-xs font-extrabold">Tổng hợp 1–{lessonId - 1}</p>
          <p className="mt-0.5 text-[10px] text-[var(--ux-ink-2)]">Đạt ≥ 85% ghi nhận nền tảng</p>
        </button>
      )}
    </div>
  );
}

function VariantRow({ variant, onChange }: { variant: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <select aria-label="Chọn mã đề test trình độ" value={variant} onChange={(e) => onChange(Number(e.target.value))} className="min-h-10 flex-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold">
        {[0, 1, 2, 3, 4].map((v) => <option key={v} value={v}>Mã đề #{v + 1}</option>)}
      </select>
      <button type="button" onClick={() => onChange((variant + 1) % 5)} className="inline-flex min-h-10 items-center gap-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 text-xs font-bold">
        <Shuffle className="h-3.5 w-3.5" aria-hidden="true" /> Xáo đề
      </button>
    </div>
  );
}

/**
 * Secondary level-test selector card inside the 2-choice Lesson Action Sheet.
 */
export function LessonTestOptionCard({ lessonId, onStartSelf, onStartCumulative }: { lessonId: number; onStartSelf: (v: number) => void; onStartCumulative?: (v: number) => void }) {
  const canCum = lessonId >= 2 && Boolean(onStartCumulative);
  const [mode, setMode] = useState<'single' | 'cumulative'>('single');
  const [variant, setVariant] = useState(0);
  const activeMode = canCum ? mode : 'single';
  const startLabel = activeMode === 'cumulative' ? `Bắt đầu Test tổng hợp 1–${lessonId - 1}` : `Bắt đầu Test Bài ${lessonId}`;
  const launch = () => (activeMode === 'cumulative' && onStartCumulative ? onStartCumulative(variant) : onStartSelf(variant));
  return (
    <div className="space-y-2.5 rounded-2xl border border-[var(--ux-line-2)] bg-[var(--ux-surface-2)] p-3">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--ux-amber-soft)] text-[var(--ux-amber)]"><Zap className="h-4 w-4" aria-hidden="true" /></span>
        <div><p className="text-sm font-extrabold">2. Test trình độ</p><p className="text-[11px] text-[var(--ux-ink-2)]">Tự kiểm tra năng lực trước hoặc sau khi học</p></div>
      </div>
      <TestModeGrid lessonId={lessonId} canCum={canCum} activeMode={activeMode} onPick={setMode} />
      <VariantRow variant={variant} onChange={setVariant} />
      <button type="button" onClick={launch} className="flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--ux-ink)] text-xs font-extrabold text-[var(--ux-page)] transition active:scale-[0.99]">{startLabel}</button>
    </div>
  );
}
