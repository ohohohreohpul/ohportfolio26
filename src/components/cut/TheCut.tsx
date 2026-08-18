import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SHOWREEL, SHOWREEL_POSTER } from '../../content/creations';
import { scrollToSection } from '../../lib/smoother';
import './cut.css';

/** vmax — the colour window starts small enough that the オ reads as a mark. */
const WINDOW_START = 34;
/** Big enough to clear the frame; past this the grade has nothing left to cover. */
const WINDOW_END = 320;
/** Progress at which the grade layer stops compositing altogether. */
const CLEAR_AT = 0.9;

/**
 * The title card. The showreel runs full bleed in its own colour; everything
 * outside the オ is pushed through a grey, part-inverted, grainy grade, so the
 * glyph is the only place the film is true. Scrolling opens the window until
 * the whole frame comes into colour.
 */
export function TheCut() {
  const rootRef = useRef<HTMLElement | null>(null);
  const gradeRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    void video.play().catch(() => {
      const resume = (): void => {
        void video.play();
        window.removeEventListener('pointerdown', resume);
      };
      window.addEventListener('pointerdown', resume, { once: true });
    });
  }, [reducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    const grade = gradeRef.current;
    if (!root || !grade || reducedMotion) return undefined;

    const proxy = { size: WINDOW_START };
    const applyWindow = (): void => {
      grade.style.setProperty('--window', `${proxy.size}vmax`);
    };

    const ctx = gsap.context(() => {
      applyWindow();
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self) => {
              grade.classList.toggle('is-clear', self.progress >= CLEAR_AT);
            },
          },
        })
        .to('.cut-begin', { opacity: 0, y: 30, duration: 0.18, ease: 'power2.in' }, 0)
        .to(
          proxy,
          { size: WINDOW_END, duration: 1, ease: 'power2.inOut', onUpdate: applyWindow },
          0,
        );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      id="overture"
      className="cut"
      aria-label="Jiranan Oh — AI Creative Director"
    >
      <div className="cut-stage">
        <video
          ref={videoRef}
          className="cut-video"
          src={SHOWREEL}
          poster={SHOWREEL_POSTER}
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Showreel of 21 creative films"
        />

        <div ref={gradeRef} className="cut-grade" aria-hidden />

        {/* turbulent displacement for the graded surround; referenced from CSS */}
        <svg className="cut-filter" aria-hidden focusable="false">
          <filter id="cut-warp" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.0035 0.009"
              numOctaves={2}
              seed={7}
              result="churn"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="churn"
              scale={64}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>

        <div className="cut-begin">
          <button type="button" className="begin-btn" onClick={() => scrollToSection('#work')}>
            <span className="begin-btn-label mono-label">Begin</span>
            <span className="begin-btn-rule" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
