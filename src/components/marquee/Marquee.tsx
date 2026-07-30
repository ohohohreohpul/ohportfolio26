import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './marquee.css';

interface MarqueeProps {
  text: string;
  reverse?: boolean;
}

const COPIES = 4;
const BASE_DURATION = 22;
const MAX_TIMESCALE = 4.5;

/** Infinite film-strip marquee whose speed and skew react to scroll velocity. */
export function Marquee({ text, reverse = false }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reducedMotion) return undefined;

    // the strip only extends rightward, so both directions must stay
    // within [-50%, 0] — reverse simply plays the same lap backwards
    const tween = gsap.fromTo(
      track,
      { xPercent: reverse ? -50 : 0 },
      {
        xPercent: reverse ? 0 : -50,
        duration: BASE_DURATION,
        ease: 'none',
        repeat: -1,
      },
    );

    const trigger = ScrollTrigger.create({
      onUpdate: (self) => {
        const velocity = Math.abs(self.getVelocity());
        const boost = Math.min(MAX_TIMESCALE, 1 + velocity / 900);
        gsap.to(tween, { timeScale: boost, duration: 0.4, overwrite: true });
        gsap.to(track, {
          skewX: Math.max(-8, Math.min(8, self.getVelocity() / 400)),
          duration: 0.5,
          overwrite: 'auto',
        });
      },
    });

    return () => {
      tween.kill();
      trigger.kill();
    };
  }, [reverse, reducedMotion]);

  return (
    <div className="marquee" aria-hidden>
      <div ref={trackRef} className="marquee-track">
        {Array.from({ length: COPIES }, (_, i) => (
          <span key={i} className="marquee-item display">
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
