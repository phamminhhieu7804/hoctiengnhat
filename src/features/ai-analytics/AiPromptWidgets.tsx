import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { buildSmartPromptTemplate } from '../../core/ai/ai-tutor-service';
import type { AiConfig, PromptTemplateKind } from '../../types/ai';
import type { MistakeRecord } from '../../types/exam';

function PromptCardItem({
  kind,
  title,
  desc,
  copied,
  onCopy
}: {
  kind: PromptTemplateKind;
  title: string;
  desc: string;
  copied: boolean;
  onCopy: (k: PromptTemplateKind) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onCopy(kind)}
      className="flex flex-col justify-between rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3 text-left hover:border-[var(--ux-accent)]"
    >
      <div>
        <p className="text-xs font-extrabold">{title}</p>
        <p className="mt-0.5 text-[11px] text-[var(--ux-ink-2)]">{desc}</p>
      </div>
      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[var(--ux-accent)]">
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? 'Đã chép' : 'Sao chép'}
      </span>
    </button>
  );
}

export function PromptCopyGrid({
  lessonId,
  mistakes
}: {
  lessonId: number;
  mistakes: readonly MistakeRecord[];
}) {
  const [copiedKind, setCopiedKind] = useState<PromptTemplateKind | null>(null);
  const items: ReadonlyArray<{ kind: PromptTemplateKind; title: string; desc: string }> = [
    { kind: 'grammar-drill', title: 'Prompt 1: Bài tập khóa phạm vi', desc: `Bài 1–${lessonId}` },
    { kind: 'roleplay-chat', title: 'Prompt 2: Đóng vai Kaiwa', desc: 'Hội thoại theo bài' },
    { kind: 'exam-review', title: 'Prompt 3: Mổ xẻ lỗi sai', desc: 'Kèm câu sai' }
  ];
  const handleCopy = async (kind: PromptTemplateKind) => {
    await navigator.clipboard?.writeText(buildSmartPromptTemplate(kind, lessonId, mistakes));
    setCopiedKind(kind);
    window.setTimeout(() => setCopiedKind(null), 1800);
  };
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {items.map((p) => (
        <PromptCardItem
          key={p.kind}
          kind={p.kind}
          title={p.title}
          desc={p.desc}
          copied={copiedKind === p.kind}
          onCopy={(k) => void handleCopy(k)}
        />
      ))}
    </div>
  );
}

export function LocalAiSettingsBox({
  config,
  onUpdate
}: {
  config: AiConfig;
  onUpdate: (patch: Partial<AiConfig>) => void;
}) {
  return (
    <div className="grid gap-2 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3 sm:grid-cols-2">
      <div>
        <label className="text-[11px] font-bold text-[var(--ux-ink-2)]">
          URL Ollama / LM Studio
        </label>
        <input
          type="url"
          value={config.endpointUrl}
          onChange={(e) => onUpdate({ endpointUrl: e.target.value })}
          className="mt-1 w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-1.5 text-xs"
        />
      </div>
      <div>
        <label className="text-[11px] font-bold text-[var(--ux-ink-2)]">
          Model (VD: qwen2.5:7b)
        </label>
        <input
          type="text"
          value={config.modelName}
          onChange={(e) => onUpdate({ modelName: e.target.value })}
          className="mt-1 w-full rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-2.5 py-1.5 text-xs"
        />
      </div>
    </div>
  );
}
