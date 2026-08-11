import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SHOWREEL, SHOWREEL_POSTER } from '../../content/creations';
import { scrollToSection } from '../../lib/smoother';
import './cut.css';

const MASK_START = 30; // vmax — small enough that the オ reads as a mark
const MASK_END = 460;
const UNMASK_AT = 0.86;

/** The title card: a poster that opens out of the オ as you begin scrolling. */
export function TheCut() {
  const rootRef = useRef<HTMLElement | null>(null);
  const maskRef = useRef<HTMLDivElement | null>(null);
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
    const mask = maskRef.current;
    if (!root || !mask || reducedMotion) return undefined;

    const proxy = { size: MASK_START, y: 50 };
    const applyMask = (): void => {
      const size = `${proxy.size}vmax`;
      const position = `50% ${proxy.y}%`;
      mask.style.maskSize = size;
      mask.style.webkitMaskSize = size;
      mask.style.maskPosition = position;
      mask.style.webkitMaskPosition = position;
    };

    const ctx = gsap.context(() => {
      applyMask();
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self) => {
              mask.classList.toggle('is-unmasked', self.progress >= UNMASK_AT);
            },
          },
        })
        // the prompt lifts away as the aperture opens
        .to('.cut-begin', { opacity: 0, y: 30, duration: 0.18, ease: 'power2.in' }, 0)
        .to(proxy, { size: MASK_END, y: 30, duration: 1, ease: 'power2.inOut', onUpdate: applyMask }, 0);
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
        <div ref={maskRef} className="cut-mask">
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
        </div>

        <div className="cut-begin">
          <button
            type="button"
            className="begin-btn"
            onClick={() => scrollToSection('#work')}
          >
            <span className="begin-btn-label mono-label">Begin</span>
            <span className="begin-btn-rule" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
