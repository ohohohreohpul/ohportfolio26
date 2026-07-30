import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import { RAMP, RANDOM_SCRAMBLE } from '../../lib/glyphs';
import { gridToText, sampleSvg } from '../../lib/sampleSvg';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './preloader.css';

interface PreloaderProps {
  svgUrl: string;
  onComplete: () => void;
}

const GRID_COLS = 66;
const GRID_ROWS = 36;
const RESOLVE_MS = 1450;
const BAR_CELLS = 26;

/**
 * Film-leader boot screen: the オ mark decodes out of character noise
 * while a counter runs 0→100, then the whole plate wipes upward.
 */
export function Preloader({ svgUrl, onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const artRef = useRef<HTMLPreElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const reducedMotion = useReducedMotion();
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let rafId = 0;
    let cancelled = false;

    const finish = (): void => {
      const root = rootRef.current;
      if (!root) {
        onCompleteRef.current();
        return;
      }
      gsap
        .timeline({ onComplete: () => onCompleteRef.current() })
        .to('.preloader-meta', { opacity: 0, duration: 0.35, ease: 'power2.out' })
        .to(root, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 1.05,
          ease: 'expo.inOut',
        });
    };

    const run = async (): Promise<void> => {
      let finalLines: string[];
      try {
        const grid = await sampleSvg(svgUrl, GRID_COLS, GRID_ROWS, 0.55);
        finalLines = gridToText(grid, RAMP);
      } catch (error) {
        console.error('Preloader: could not rasterize mark', error);
        onCompleteRef.current();
        return;
      }
      if (cancelled) return;

      if (reducedMotion) {
        if (artRef.current) artRef.current.textContent = finalLines.join('\n');
        if (counterRef.current) counterRef.current.textContent = '100';
        window.setTimeout(finish, 350);
        return;
      }

      const startedAt = performance.now();
      const tick = (now: number): void => {
        const progress = Math.min(1, (now - startedAt) / RESOLVE_MS);
        const resolved = progress ** 1.4;

        if (artRef.current) {
          const frame = finalLines
            .map((line, row) =>
              line
                .split('')
                .map((char, col) => {
                  if (char === ' ') return ' ';
                  // deterministic per-cell threshold so cells lock in one by one
                  const gate = ((row * 31 + col * 17) % 100) / 100;
                  return gate < resolved ? char : RANDOM_SCRAMBLE();
                })
                .join(''),
            )
            .join('\n');
          artRef.current.textContent = frame;
        }
        if (counterRef.current) {
          counterRef.current.textContent = String(Math.floor(progress * 100));
        }
        if (barRef.current) {
          const filled = Math.round(progress * BAR_CELLS);
          barRef.current.textContent = `[${'█'.repeat(filled)}${'░'.repeat(BAR_CELLS - filled)}]`;
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          finish();
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    void run();
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [svgUrl, reducedMotion]);

  return (
    <div ref={rootRef} className="preloader" role="status" aria-label="Loading">
      <pre ref={artRef} className="preloader-art" aria-hidden />
      <div className="preloader-meta mono-label">
        <span>JIRANAN "OH" PANLANATIYARAK — PORTFOLIO 2026</span>
        <span ref={barRef} className="preloader-bar" aria-hidden>
          [{'░'.repeat(BAR_CELLS)}]
        </span>
        <span>
          LOADING <span ref={counterRef}>0</span>%
        </span>
      </div>
    </div>
  );
}
