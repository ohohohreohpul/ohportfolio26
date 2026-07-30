import { useCallback, useRef } from 'react';
import { gsap } from '../lib/gsapSetup';
import { SCRAMBLE_POOL } from '../lib/glyphs';

/**
 * Scramble-decodes an element's own text on demand (typically hover).
 * Captures the original string on first play so repeat hovers stay stable.
 */
export function useScrambleHover<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const originalRef = useRef<string | null>(null);

  const play = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (originalRef.current === null) originalRef.current = el.textContent ?? '';
    gsap.to(el, {
      duration: 0.7,
      overwrite: 'auto',
      scrambleText: {
        text: originalRef.current,
        chars: SCRAMBLE_POOL,
        speed: 1.4,
      },
    });
  }, []);

  return { ref, play };
}
