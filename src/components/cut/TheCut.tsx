import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './cut.css';

const FILM_SRC = `${import.meta.env.BASE_URL}generated/magnific/union-home-video.mp4`;
const POSTER_SRC = `${import.meta.env.BASE_URL}generated/magnific/union-home-video-poster.jpg`;
const MASK_START = 48;
const MASK_END = 460;
const UNMASK_AT = 0.82;

/** A quiet film-first hero: autoplay inside the オ, then open to full frame on scroll. */
export function TheCut() {
  const rootRef = useRef<HTMLElement | null>(null);
  const maskRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    void video.play().catch(() => {
      // Muted autoplay can still be delayed by the browser; the first gesture resumes it.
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
            end: '+=220%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self) => {
              mask.classList.toggle('is-unmasked', self.progress >= UNMASK_AT);
            },
          },
        })
        .to(proxy, {
          size: MASK_END,
          y: 28,
          duration: 1,
          ease: 'power2.inOut',
          onUpdate: applyMask,
        });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      id="overture"
      className="cut"
      aria-label="Autoplaying featured film"
    >
      <div className="cut-stage">
        <div ref={maskRef} className="cut-mask">
          <video
            ref={videoRef}
            className="cut-video"
            src={FILM_SRC}
            poster={POSTER_SRC}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Sunlit family film generated for Union Investment"
          />
        </div>
        <p className="cut-identity cut-identity--left mono-label">
          JIRANAN “OH” PANLANATIYARAK
        </p>
        <p className="cut-identity cut-identity--right mono-label">
          CREATIVE TECHNOLOGIST · AI FILM DIRECTOR
        </p>
      </div>
    </section>
  );
}
