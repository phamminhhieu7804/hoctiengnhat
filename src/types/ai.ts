export type AiMode = 'offline-tutor' | 'open-source-local' | 'prompt-copy';

export type PromptTemplateKind = 'grammar-drill' | 'roleplay-chat' | 'exam-review';

export interface AiConfig {
  readonly mode: AiMode;
  readonly endpointUrl: string; // VD: http://localhost:11434/v1/chat/completions (Ollama / LM Studio)
  readonly modelName: string; // VD: qwen2.5:7b, llama3.2, gemma2:9b
  readonly customApiKey?: string; // Tùy chọn cho server self-hosted có auth
}

export interface AiChatMessage {
  readonly id: string;
  readonly role: 'user' | 'assistant' | 'system';
  readonly content: string;
  readonly createdAt: number;
}
