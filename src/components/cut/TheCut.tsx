import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './cut.css';

const SCRUB_SRC = `${import.meta.env.BASE_URL}reels/sport/scrub-hyrox.mp4`;
const POSTER_SRC = `${import.meta.env.BASE_URL}reels/sport/hero-hyrox.jpg`;

const MASK_START = 42; // vmax — the オ reads as a logo
const MASK_END = 460; // vmax — viewport falls inside a solid stroke
const UNMASK_AT = 0.78; // progress where the mask is guaranteed off-screen
const PIN_LENGTH = '+=340%';

const formatFilmTime = (seconds: number): string => {
  const ss = Math.floor(seconds) % 60;
  const ff = Math.floor((seconds % 1) * 24);
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `00:00:${pad(ss)}:${pad(ff)}`;
};

/**
 * SCN 02 — DER SCHNITT. The film plays through the オ mark; scroll is the
 * playhead. The mask zooms until the frame goes full-bleed mid-stroke.
 */
export function TheCut() {
  const rootRef = useRef<HTMLElement | null>(null);
  const maskRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const tcRef = useRef<HTMLSpanElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const mask = maskRef.current;
    const video = videoRef.current;
    if (!root || !mask || !video || reducedMotion) return undefined;

    let lastSeek = -1;
    const maskProxy = { size: MASK_START, posY: 50 };

    const applyMask = (): void => {
      const size = `${maskProxy.size}vmax`;
      const position = `50% ${maskProxy.posY}%`;
      mask.style.maskSize = size;
      mask.style.webkitMaskSize = size;
      mask.style.maskPosition = position;
      mask.style.webkitMaskPosition = position;
    };
    applyMask();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: PIN_LENGTH,
          pin: true,
          scrub: 0.5,
          onToggle: (self) => {
            document.body.dataset.cinema = self.isActive ? '1' : '0';
          },
          onUpdate: (self) => {
            // scroll IS the playhead
            if (Number.isFinite(video.duration) && video.duration > 0) {
              const target = self.progress * (video.duration - 0.08);
              if (Math.abs(target - lastSeek) > 1 / 30) {
                video.currentTime = target;
                lastSeek = target;
              }
              if (tcRef.current) tcRef.current.textContent = formatFilmTime(target);
            }
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`;
            }
            mask.classList.toggle('is-unmasked', self.progress > UNMASK_AT);
          },
        },
      });

      // the オ swells until the film swallows the frame
      tl.to(
        maskProxy,
        {
          size: MASK_END,
          posY: 20,
          ease: 'power2.in',
          duration: 0.8,
          onUpdate: applyMask,
        },
        0,
      );

      // the slate fades once the film takes over
      tl.fromTo('.cut-caption--1', { opacity: 1 }, { opacity: 0, duration: 0.12 }, 0.18);
    }, root);

    return () => {
      ctx.revert();
      document.body.dataset.cinema = '0';
    };
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      id="cut"
      className="cut"
      data-scene-id="cut"
      aria-label="Der Schnitt — scroll-driven film"
    >
      <div className="cut-stage">
        <div ref={maskRef} className="cut-mask">
          <video
            ref={videoRef}
            className="cut-video"
            src={SCRUB_SRC}
            poster={POSTER_SRC}
            muted
            playsInline
            preload="auto"
            aria-label="JuniorDepot Hyrox film, scrubbed by scroll"
          />
        </div>

        <div className="cut-caption cut-caption--1">
          <p className="mono-label">JUNIORDEPOT — UNION INVESTMENT</p>
          <p className="mono-label cut-hint">SCROLL TO PLAY</p>
        </div>

        <div className="cut-hud mono-label" aria-hidden>
          <span>DER VORSPRUNG — HYROX</span>
          <div className="cut-timeline">
            <div ref={barRef} className="cut-timeline-bar" />
          </div>
          <span>
            <span ref={tcRef}>00:00:00:00</span> / 00:00:15:00
          </span>
        </div>
      </div>
    </section>
  );
}
