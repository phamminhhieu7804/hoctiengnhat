import { useCallback, useEffect, useRef, useState } from 'react';

function cleanForSpeech(japaneseText: string): string {
  return japaneseText
    .replace(/\[[^\]]*\]/g, '')
    .replace(/[〜~]/g, '')
    .trim();
}

function pickJapaneseVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const jaVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (jaVoices.length === 0) return null;
  return (
    jaVoices.find((v) => /google|kyoko|haruka|ayumi|otoya|nanami|keita|ichiro/i.test(v.name)) ??
    jaVoices.find((v) => v.lang.toLowerCase() === 'ja-jp') ??
    jaVoices[0]
  );
}

function createUtterance(text: string, rate: number): SpeechSynthesisUtterance {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = rate;
  const voice = pickJapaneseVoice(window.speechSynthesis.getVoices?.() ?? []);
  if (voice) u.voice = voice;
  return u;
}

function scheduleSpeak(
  synth: SpeechSynthesis,
  run: () => void,
  timerRef: { current: number | null }
): void {
  if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  synth.cancel();
  synth.resume?.();
  timerRef.current = window.setTimeout(() => {
    timerRef.current = null;
    run();
  }, 40);
}

function runSequence(
  texts: readonly string[],
  rate: number,
  setSpeaking: (v: boolean) => void
): void {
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
    const u = createUtterance(cleaned, rate);
    u.onstart = () => setSpeaking(true);
    u.onend = next;
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  };
  next();
}

function useJapaneseVoiceFlag(supported: boolean): boolean | null {
  const [hasJapaneseVoice, setHasJapaneseVoice] = useState<boolean | null>(null);
  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const refresh = () => {
      const list = synth.getVoices?.() ?? [];
      if (list.length > 0) setHasJapaneseVoice(Boolean(pickJapaneseVoice(list)));
    };
    refresh();
    synth.addEventListener?.('voiceschanged', refresh);
    return () => synth.removeEventListener?.('voiceschanged', refresh);
  }, [supported]);
  return hasJapaneseVoice;
}

/**
 * Provides Japanese Web Speech API playback with voice selection, Chrome cancel fix, and sequence support.
 */
export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const timerRef = useRef<number | null>(null);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const hasJapaneseVoice = useJapaneseVoiceFlag(supported);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    []
  );

  const speak = useCallback(
    (text: string, rate: number = 0.92) => {
      const cleaned = cleanForSpeech(text);
      if (!supported || !cleaned) return;
      const u = createUtterance(cleaned, rate);
      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      scheduleSpeak(window.speechSynthesis, () => window.speechSynthesis.speak(u), timerRef);
    },
    [supported]
  );

  const speakSequence = useCallback(
    (texts: readonly string[], rate: number = 0.92) => {
      if (!supported || texts.length === 0) return;
      scheduleSpeak(window.speechSynthesis, () => runSequence(texts, rate, setSpeaking), timerRef);
    },
    [supported]
  );

  const stop = useCallback(() => {
    if (!supported) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  return { speak, speakSequence, stop, speaking, supported, hasJapaneseVoice };
}
