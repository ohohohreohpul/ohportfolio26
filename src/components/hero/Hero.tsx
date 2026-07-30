import { useEffect, useRef } from 'react';
import { gsap, SplitText } from '../../lib/gsapSetup';
import type { AsciiField } from '../../lib/asciiEngine';
import { AsciiFieldCanvas } from './AsciiFieldCanvas';
import svgUrl from '../../assets/katakanaoh.svg';
import './hero.css';

interface HeroProps {
  isReady: boolean;
}

/** SCN 01 — OVERTURE. Full-bleed interactive ASCII オ behind the title card. */
export function Hero({ isReady }: HeroProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const fieldRef = useRef<AsciiField | null>(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (!isReady || hasPlayedRef.current || !rootRef.current) return undefined;
    hasPlayedRef.current = true;

    const ctx = gsap.context(() => {
      const split = SplitText.create('.hero-title-line', { type: 'chars', mask: 'chars' });
      gsap
        .timeline({ delay: 0.15 })
        .fromTo('.hero-canvas', { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.inOut' }, 0)
        .from(
          split.chars,
          { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: 0.022 },
          0.25,
        )
        .from(
          '.hero-sub, .hero-scrollcue',
          { opacity: 0, y: 14, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
          0.8,
        )
        .call(() => fieldRef.current?.pulse(0.72, 0.45), [], 1.1);
    }, rootRef);

    return () => ctx.revert();
  }, [isReady]);

  return (
    <section
      ref={rootRef}
      id="overture"
      className="hero"
      data-scene-id="overture"
      aria-label="Overture"
    >
      <AsciiFieldCanvas
        svgUrl={svgUrl}
        className="hero-canvas"
        fit={{ scale: 0.82, anchorX: 0.88, anchorY: 0.3 }}
        ambient={0.4}
        onReady={(field) => {
          fieldRef.current = field;
        }}
      />

      <div className="hero-kicker mono-label" data-speed="0.95">
        <span>STORY 01 / 07</span>
        <span>CREATIVE TECHNOLOGIST · HAMBURG</span>
      </div>

      <h1 className="hero-title display" data-speed="0.96">
        <span className="hero-title-row"><span className="hero-title-line">JIRANAN</span></span>
        <span className="hero-title-row"><span className="hero-title-line">OH.</span></span>
      </h1>

      <div className="hero-intro" data-speed="0.94">
        <p className="hero-sub">
          I turn human observations into images that could not exist yesterday.
        </p>
        <p className="hero-intro-note mono-label">
          BANGKOK-BORN · HAMBURG-BASED<br />
          CONCEPT → DIRECTION → FILM
        </p>
      </div>

      <p className="hero-scrollcue mono-label" aria-hidden>
        SCROLL ▼
      </p>
    </section>
  );
}
