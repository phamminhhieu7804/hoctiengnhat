import { useCallback, useState } from 'react';

function cleanForSpeech(japaneseText: string): string {
  return japaneseText
    .replace(/\[[^\]]*\]/g, '')
    .replace(/[〜~]/g, '')
    .trim();
}

function playSequence(
  texts: readonly string[],
  rate: number,
  setSpeaking: (v: boolean) => void
): void {
  window.speechSynthesis.cancel();
  let idx = 0;
  const next = () => {
    if (idx >= texts.length) {
      setSpeaking(false);
      return;
    }
    const cleaned = cleanForSpeech(texts[idx++]);
    if (!cleaned) {
      next();
      return;
    }
    const u = new SpeechSynthesisUtterance(cleaned);
    u.lang = 'ja-JP';
    u.rate = rate;
    u.onstart = () => setSpeaking(true);
    u.onend = next;
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  };
  next();
}

/**
 * Provides Japanese Web Speech API playback with configurable rate and sequential dialogue support.
 */
export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speak = useCallback(
    (text: string, rate: number = 0.92) => {
      if (!supported) return;
      const cleaned = cleanForSpeech(text);
      if (!cleaned) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = 'ja-JP';
      utterance.rate = rate;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
    },
    [supported]
  );

  const speakSequence = useCallback(
    (texts: readonly string[], rate: number = 0.92) => {
      if (!supported || texts.length === 0) return;
      playSequence(texts, rate, setSpeaking);
    },
    [supported]
  );

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  return { speak, speakSequence, stop, speaking, supported };
}
