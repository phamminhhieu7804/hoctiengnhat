import { useState } from 'react';
import { Bot, Cpu, Send, Sparkles } from 'lucide-react';
import { askAiTutor } from '../../core/ai/ai-tutor-service';
import type { AiChatMessage, AiConfig, AiMode } from '../../types/ai';
import type { MistakeRecord } from '../../types/exam';
import { LocalAiSettingsBox, PromptCopyGrid } from './AiPromptWidgets';

interface AiCompanionPanelProps {
  readonly config: AiConfig;
  readonly defaultLessonId?: number;
  readonly mistakes: readonly MistakeRecord[];
  readonly onUpdateConfig: (patch: Partial<AiConfig>) => void;
}

const AI_MODES: ReadonlyArray<{ readonly id: AiMode; readonly label: string }> = [
  { id: 'offline-tutor', label: 'Trợ lý Offline' },
  { id: 'open-source-local', label: 'Local Open-Source (Ollama)' },
  { id: 'prompt-copy', label: 'Chép 3 Prompt' }
];
const QUICK_CHIPS = ['Tóm tắt bẫy bài này', 'Luyện đặt câu Kaiwa', 'Xem lỗi sai gần đây'] as const;

function ChatFeed({ messages }: { messages: readonly AiChatMessage[] }) {
  return (
    <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
      {messages.length === 0 && (
        <p className="text-xs text-[var(--ux-ink-2)]">Thử gõ "bẫy", "lỗi sai", hoặc "luyện câu".</p>
      )}
      {messages.map((m) => (
        <div
          key={m.id}
          className={`rounded-xl px-3 py-2 text-xs whitespace-pre-wrap ${m.role === 'user' ? 'ml-8 bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'mr-4 bg-[var(--ux-surface)]'}`}
        >
          {m.content}
        </div>
      ))}
    </div>
  );
}

function AiChatBox({
  messages,
  input,
  loading,
  onChangeInput,
  onSend
}: {
  messages: readonly AiChatMessage[];
  input: string;
  loading: boolean;
  onChangeInput: (v: string) => void;
  onSend: (c?: string) => void;
}) {
  return (
    <div className="space-y-2.5 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] p-3">
      <ChatFeed messages={messages} />
      <div className="flex flex-wrap gap-1.5">
        {QUICK_CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onSend(c)}
            className="rounded-lg bg-[var(--ux-surface)] px-2.5 py-1 text-[11px] font-semibold hover:text-[var(--ux-accent)]"
          >
            {c}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => onChangeInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSend()}
          placeholder="Hỏi ngữ pháp hoặc luyện phản xạ..."
          className="flex-1 rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface)] px-3 py-2 text-xs"
        />
        <button
          type="button"
          disabled={loading}
          onClick={() => onSend()}
          className="inline-flex items-center gap-1 rounded-xl bg-[var(--ux-accent)] px-3.5 py-2 text-xs font-bold text-[var(--ux-accent-ink)] disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" /> {loading ? '...' : 'Gửi'}
        </button>
      </div>
    </div>
  );
}

interface AiHeaderProps {
  mode: AiMode;
  lessonScope: number;
  onMode: (m: AiMode) => void;
  onLesson: (id: number) => void;
}

function AiHeaderAndModes({ mode, lessonScope, onMode, onLesson }: AiHeaderProps) {
  const title = lessonScope === 1 ? 'Gia sư AI • Bài 1' : `Gia sư AI • Bài 1–${lessonScope}`;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-[var(--ux-accent)]" />
          <h3 className="text-sm font-extrabold">{title}</h3>
        </div>
        <select
          value={lessonScope}
          onChange={(e) => onLesson(Number(e.target.value))}
          className="rounded-xl border border-[var(--ux-line)] bg-[var(--ux-surface-2)] px-2.5 py-1 text-xs font-bold"
        >
          {Array.from({ length: 25 }, (_, i) => i + 1).map((id) => (
            <option key={id} value={id}>
              Đến Bài {id}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {AI_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => onMode(m.id)}
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold ${mode === m.id ? 'bg-[var(--ux-accent)] text-[var(--ux-accent-ink)]' : 'border border-[var(--ux-line)] bg-[var(--ux-surface-2)]'}`}
          >
            {m.id === 'open-source-local' ? (
              <Cpu className="h-3.5 w-3.5" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {m.label}
          </button>
        ))}
      </div>
    </>
  );
}

function useAiChatState(
  config: AiConfig,
  defaultLessonId: number,
  mistakes: readonly MistakeRecord[]
) {
  const [lessonScope, setLessonScope] = useState(defaultLessonId);
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async (customText?: string) => {
    const q = (customText ?? input).trim();
    if (!q || loading) return;
    const nextHistory = [
      ...messages,
      { id: `u-${Date.now()}`, role: 'user' as const, content: q, createdAt: Date.now() }
    ];
    setMessages(nextHistory);
    if (!customText) setInput('');
    setLoading(true);
    try {
      const res = await askAiTutor(config, lessonScope, nextHistory, q, mistakes);
      setMessages((p) => [
        ...p,
        { id: `a-${Date.now()}`, role: 'assistant', content: res.reply, createdAt: Date.now() }
      ]);
    } finally {
      setLoading(false);
    }
  };
  return { lessonScope, setLessonScope, messages, input, setInput, loading, send };
}

export function AiCompanionPanel({
  config,
  defaultLessonId = 14,
  mistakes,
  onUpdateConfig
}: AiCompanionPanelProps) {
  const chat = useAiChatState(config, defaultLessonId, mistakes);
  return (
    <div className="space-y-4 rounded-2xl border border-[var(--ux-line)] bg-[var(--ux-surface)] p-4">
      <AiHeaderAndModes
        mode={config.mode}
        lessonScope={chat.lessonScope}
        onMode={(m) => onUpdateConfig({ mode: m })}
        onLesson={chat.setLessonScope}
      />
      {config.mode === 'open-source-local' && (
        <LocalAiSettingsBox config={config} onUpdate={onUpdateConfig} />
      )}
      <PromptCopyGrid lessonId={chat.lessonScope} mistakes={mistakes} />
      {config.mode !== 'prompt-copy' && (
        <AiChatBox
          messages={chat.messages}
          input={chat.input}
          loading={chat.loading}
          onChangeInput={chat.setInput}
          onSend={(txt) => void chat.send(txt)}
        />
      )}
    </div>
  );
}
