import { useCallback, useState } from 'react';

function cleanForSpeech(japaneseText: string): string {
  return japaneseText
    .replace(/\[[^\]]*\]/g, '')
    .replace(/[〜~]/g, '')
    .trim();
}

/**
 * Provides Japanese Web Speech API text-to-speech playback with graceful fallback.
 */
export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speak = useCallback(
    (text: string) => {
      if (!supported) return;
      const cleaned = cleanForSpeech(text);
      if (!cleaned) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.92;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
    },
    [supported]
  );

  return { speak, speaking, supported };
}
