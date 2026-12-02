import { getLessonGuide } from '../../data/guides';
import type { AiChatMessage, AiConfig, PromptTemplateKind } from '../../types/ai';
import type { MistakeRecord } from '../../types/exam';

/**
 * Generates copy-ready Part I Prompts 1, 2, or 3 prefilled with Lesson 1..X scope and user errors.
 */
export function buildSmartPromptTemplate(
  kind: PromptTemplateKind,
  lessonId: number,
  recentMistakes: readonly MistakeRecord[]
): string {
  const guide = getLessonGuide(lessonId);
  const scope = Math.max(1, Math.min(25, lessonId));
  const grammarList = guide?.grammarPoints.map((g) => g.pattern).join(', ') ?? '';
  const errorLines = recentMistakes
    .filter((m) => !m.resolved)
    .slice(0, 5)
    .map((m) => `- Câu "${m.prompt}" -> Đã làm: "${m.userAnswer}" (Đáp án: ${m.correctAnswer})`)
    .join('\n');

  if (kind === 'grammar-drill') {
    return [
      `Tôi đang tự học tiếng Nhật Minna no Nihongo N5 đến hết Bài ${scope}.`,
      grammarList ? `Ngữ pháp trọng tâm vừa học: ${grammarList}.` : '',
      'Hãy đóng vai giáo viên Nhật khắt khe:',
      `1) Kiểm tra nhanh giúp tôi cách dùng trợ từ và chia động từ phạm vi CHỈ TỪ Bài 1 đến Bài ${scope}.`,
      `2) Ra 5 câu dịch Việt → Nhật chỉ dùng từ vựng/ngữ pháp từ Bài 1–${scope}.`,
      '3) Chấm từng câu tôi trả lời và chỉ ra lỗi sai bẫy trợ từ hoặc chia thể.'
    ]
      .filter(Boolean)
      .join('\n');
  }

  if (kind === 'roleplay-chat') {
    const context = guide?.dialogue.titleVi ?? `Tình huống giao tiếp Bài ${scope}`;
    return [
      `Hãy đóng vai người Nhật nói chuyện với tôi bằng thể lịch sự (です・ます), giới hạn từ vựng và ngữ pháp CHỈ TRONG Bài 1 đến Bài ${scope}.`,
      `Chủ đề tình huống: ${context}.`,
      'Hãy hỏi từng câu ngắn một (1–2 câu mỗi lượt), đợi tôi trả lời rồi sửa lỗi tự nhiên trước khi hỏi tiếp.'
    ].join('\n');
  }

  return [
    `Đây là các câu tôi vừa làm sai ở Bài ${scope}:`,
    errorLines || '(Tôi muốn rà soát lại các lỗi bẫy ngữ pháp hay gặp ở bài này)',
    '',
    'Hãy phân tích ngắn gọn:',
    '1) Tại sao đáp án đúng lại như vậy (chỉ dùng kiến thức N5)?',
    '2) Mẹo nhớ 1 câu để lần sau không mắc bẫy này nữa.',
    '3) Cho tôi 3 câu luyện tập tương tự để kiểm tra lại.'
  ].join('\n');
}

function buildOfflineTutorReply(
  lessonId: number,
  userMessage: string,
  mistakes: readonly MistakeRecord[]
): string {
  const guide = getLessonGuide(lessonId);
  const q = userMessage.toLowerCase();

  if (q.includes('bẫy') || q.includes('sai') || q.includes('lỗi')) {
    const traps =
      guide?.trapNotes.map((t) => `• ${t.title}: ${t.detailVi}`).join('\n') ??
      'Xem mục Bẫy vàng trong bài.';
    const unresolved = mistakes.filter((m) => m.lessonId === lessonId && !m.resolved).slice(0, 3);
    const errText =
      unresolved.length > 0
        ? `\n\nLỗi gần đây của bạn ở Bài ${lessonId}:\n` +
          unresolved.map((m) => `- ${m.prompt} => Đáp án chuẩn: ${m.correctAnswer}`).join('\n')
        : '';
    return `Tổng hợp Bẫy vàng Bài ${lessonId}:\n${traps}${errText}`;
  }

  if (q.includes('luyện') || q.includes('dịch') || q.includes('câu') || q.includes('kaiwa')) {
    const line = guide?.dialogue.lines[0];
    const ex = guide?.grammarPoints[0]?.examples[0];
    return [
      `Thử thách nhanh Bài ${lessonId} (Phạm vi Bài 1–${lessonId}):`,
      ex ? `1) Hãy đọc hiểu và đổi chủ ngữ câu mẫu: 「${ex.ja}」 (${ex.vi})` : '',
      line
        ? `2) Phản xạ Kaiwa: ${line.speaker} nói "${line.ja ?? line.vi}". Bạn sẽ đáp lại thế nào bằng tiếng Nhật?`
        : '',
      'Mẹo: Gõ câu trả lời tiếng Nhật hoặc chuyển sang tab Ôn Thể / Luyện Dịch để hệ thống chấm tự động!'
    ]
      .filter(Boolean)
      .join('\n');
  }

  const pts = guide?.grammarPoints
    .map((g, i) => `${i + 1}. ${g.pattern} (${g.meaningVi}): ${g.explanationVi}`)
    .join('\n');
  return pts
    ? `Tóm tắt trọng tâm Bài ${lessonId} (${guide?.title}):\n${pts}\n\nBạn có thể gõ: "lỗi sai", "bẫy", hoặc "luyện câu" để luyện nhanh!`
    : `Tôi là Trợ lý Offline Minna N5. Hãy chọn Bài 1–25 hoặc gõ "bẫy", "luyện câu" để ôn tập ngay không cần mạng.`;
}

async function queryOpenSourceLocalAi(
  config: AiConfig,
  lessonId: number,
  history: readonly AiChatMessage[],
  userInput: string
): Promise<string> {
  const systemPrompt = `Bạn là gia sư tiếng Nhật JLPT N5. Chỉ giải thích bằng tiếng Việt ngắn gọn, rõ ràng và chỉ dùng từ vựng/ngữ pháp Minna no Nihongo từ Bài 1 đến Bài ${lessonId}.`;
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-6).map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: userInput }
  ];

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (config.customApiKey?.trim()) {
    headers.Authorization = `Bearer ${config.customApiKey.trim()}`;
  }

  const res = await fetch(config.endpointUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: config.modelName || 'qwen2.5:7b',
      messages,
      temperature: 0.4
    })
  });

  if (!res.ok) {
    throw new Error(
      `HTTP ${res.status}: Không thể kết nối endpoint AI cục bộ (${config.endpointUrl}).`
    );
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
    message?: { content?: string };
  };
  const content = data.choices?.[0]?.message?.content ?? data.message?.content;
  if (!content) {
    throw new Error('Endpoint AI trả về dữ liệu trống.');
  }
  return content.trim();
}

/**
 * Dispatches an AI Tutor turn either to the local open-source endpoint (Ollama/LM Studio) or built-in offline tutor.
 */
export async function askAiTutor(
  config: AiConfig,
  lessonId: number,
  history: readonly AiChatMessage[],
  userInput: string,
  mistakes: readonly MistakeRecord[]
): Promise<{ reply: string; fallbackUsed: boolean; errorNotice?: string }> {
  if (config.mode !== 'open-source-local') {
    return {
      reply: buildOfflineTutorReply(lessonId, userInput, mistakes),
      fallbackUsed: false
    };
  }
  try {
    const reply = await queryOpenSourceLocalAi(config, lessonId, history, userInput);
    return { reply, fallbackUsed: false };
  } catch (err) {
    const notice = err instanceof Error ? err.message : 'Lỗi kết nối Local AI';
    return {
      reply: `${buildOfflineTutorReply(lessonId, userInput, mistakes)}\n\n(Chú ý: Đã tự chuyển về Trợ lý Offline vì không kết nối được Local AI: ${notice})`,
      fallbackUsed: true,
      errorNotice: notice
    };
  }
}
