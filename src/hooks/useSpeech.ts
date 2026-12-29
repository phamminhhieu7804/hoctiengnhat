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

function speakWithSynthFallback(
  text: string,
  rate: number,
  setSpeaking: (v: boolean) => void,
  onDone?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const synth = window.speechSynthesis;
  const voice = pickJapaneseVoice(synth.getVoices?.() ?? []);
  if (!voice) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = rate;
  u.voice = voice;
  u.onstart = () => setSpeaking(true);
  u.onend = () => {
    setSpeaking(false);
    onDone?.();
  };
  u.onerror = () => {
    setSpeaking(false);
    onDone?.();
  };
  synth.cancel();
  synth.resume?.();
  window.setTimeout(() => synth.speak(u), 30);
  return true;
}

function buildTtsUrl(text: string): string {
  return `/api/tts?q=${encodeURIComponent(text.slice(0, 180))}`;
}

function stopActiveMedia(audioRef: { current: HTMLAudioElement | null }): void {
  if (audioRef.current) {
    audioRef.current.onended = null;
    audioRef.current.onerror = null;
    audioRef.current.pause();
    audioRef.current = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function playSingleAudio(
  text: string,
  rate: number,
  audioRef: { current: HTMLAudioElement | null },
  setSpeaking: (v: boolean) => void,
  setAudioError: (msg: string | null) => void,
  onEnded?: () => void
): void {
  if (typeof Audio === 'undefined') {
    if (!speakWithSynthFallback(text, rate, setSpeaking, onEnded)) onEnded?.();
    return;
  }
  const audio = new Audio(buildTtsUrl(text));
  audio.playbackRate = rate;
  audioRef.current = audio;
  let fellBack = false;
  const handleFail = () => {
    if (fellBack) return;
    fellBack = true;
    setSpeaking(false);
    if (!speakWithSynthFallback(text, rate, setSpeaking, onEnded)) {
      setAudioError('Không phát được âm thanh — hãy kiểm tra mạng rồi bấm Nghe lại.');
      onEnded?.();
    }
  };
  audio.onplaying = () => {
    setAudioError(null);
    setSpeaking(true);
  };
  audio.onended = () => {
    setSpeaking(false);
    onEnded?.();
  };
  audio.onerror = handleFail;
  const p = audio.play();
  if (p && typeof p.catch === 'function') {
    p.catch((err: unknown) => {
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError') {
        setSpeaking(false);
        return;
      }
      handleFail();
    });
  }
}

function playSequenceOnSharedAudio(
  texts: readonly string[],
  rate: number,
  audioRef: { current: HTMLAudioElement | null },
  setSpeaking: (v: boolean) => void,
  setAudioError: (msg: string | null) => void
): void {
  if (typeof Audio === 'undefined') return;
  const audio = new Audio();
  audioRef.current = audio;
  let idx = 0;
  const next = () => {
    if (idx >= texts.length) {
      setSpeaking(false);
      return;
    }
    const text = texts[idx++];
    audio.src = buildTtsUrl(text);
    audio.playbackRate = rate;
    audio.onplaying = () => { setAudioError(null); setSpeaking(true); };
    audio.onended = next;
    audio.onerror = () => {
      if (!speakWithSynthFallback(text, rate, setSpeaking, next)) {
        setAudioError('Không phát được âm thanh — hãy kiểm tra mạng rồi thử lại.');
        setSpeaking(false);
      }
    };
    const p = audio.play();
    if (p && typeof p.catch === 'function') p.catch(() => setSpeaking(false));
  };
  next();
}

/**
 * Provides reliable Japanese audio via /api/tts MP3 proxy (cached offline by PWA) with Web Speech fallback.
 */
export function useSpeech() {
  const [speaking, setSpeaking] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const supported = typeof window !== 'undefined';

  useEffect(() => () => stopActiveMedia(audioRef), []);

  const speak = useCallback((text: string, rate: number = 0.92) => {
    const cleaned = cleanForSpeech(text);
    if (!cleaned || typeof window === 'undefined') return;
    stopActiveMedia(audioRef);
    setAudioError(null);
    playSingleAudio(cleaned, rate, audioRef, setSpeaking, setAudioError);
  }, []);

  const speakSequence = useCallback((texts: readonly string[], rate: number = 0.92) => {
    if (typeof window === 'undefined' || texts.length === 0) return;
    stopActiveMedia(audioRef);
    setAudioError(null);
    const cleanedList = texts.map(cleanForSpeech).filter(Boolean);
    if (cleanedList.length > 0) {
      playSequenceOnSharedAudio(cleanedList, rate, audioRef, setSpeaking, setAudioError);
    }
  }, []);

  const stop = useCallback(() => {
    stopActiveMedia(audioRef);
    setSpeaking(false);
    setAudioError(null);
  }, []);

  return { speak, speakSequence, stop, speaking, supported, audioError };
}
