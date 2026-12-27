import type { KeyboardEvent } from 'react';

/**
 * Returns true only when Enter is pressed outside active Japanese/Romaji IME composition.
 */
export function isImeSafeEnter(e: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>): boolean {
  return e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229;
}
