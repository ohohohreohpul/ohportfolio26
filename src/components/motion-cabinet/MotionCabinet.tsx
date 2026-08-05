import { useEffect, useRef } from 'react';
import { gsap, SplitText } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './motion-cabinet.css';

const BASE = import.meta.env.BASE_URL;

const FILMS = [
  {
    className: 'motion-cabinet-film--fashion',
    src: `${BASE}generated/magnific/dob-fashion.mp4`,
    poster: `${BASE}generated/magnific/dob-fashion-poster.jpg`,
    title: 'GET READY WITH ME',
    meta: 'DOB · FASHION FILM',
  },
  {
    className: 'motion-cabinet-film--character',
    src: `${BASE}generated/magnific/love-loud.mp4`,
    poster: `${BASE}generated/magnific/love-loud-poster.jpg`,
    title: 'LOVE LOUD',
    meta: 'PERSONAL · MOTION STUDY',
  },
  {
    className: 'motion-cabinet-film--craft',
    src: `${BASE}generated/magnific/drawing-machine.mp4`,
    poster: `${BASE}generated/magnific/drawing-machine-poster.jpg`,
    title: 'DRAWING THE SYSTEM',
    meta: 'PERSONAL · PROCESS FILM',
  },
] as const;

export function MotionCabinet() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const split = SplitText.create('.motion-cabinet-title', { type: 'lines', mask: 'lines' });

      gsap.from(split.lines, {
        yPercent: 106,
        duration: 1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: root, start: 'top 68%' },
      });

      gsap.from('.motion-cabinet-film', {
        y: 90,
        opacity: 0,
        clipPath: 'inset(18% 0% 18% 0%)',
        duration: 1.15,
        stagger: 0.13,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.motion-cabinet-board', start: 'top 78%' },
      });

      gsap.utils.toArray<HTMLElement>('.motion-cabinet-media').forEach((media, index) => {
        gsap.fromTo(
          media,
          { yPercent: index % 2 === 0 ? -4 : 4, scale: 1.08 },
          {
            yPercent: index % 2 === 0 ? 4 : -4,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: media.closest('.motion-cabinet-film'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.55,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={rootRef} className="motion-cabinet" aria-labelledby="motion-cabinet-title">
      <header className="motion-cabinet-header">
        <p className="motion-cabinet-kicker mono-label">SELECTED MOTION STUDIES · GENERATED &amp; DIRECTED</p>
        <h2 id="motion-cabinet-title" className="motion-cabinet-title display">
          FILMS THAT REFUSE<br />TO SIT STILL.
        </h2>
      </header>

      <div className="motion-cabinet-board">
        {FILMS.map((film, index) => (
          <figure key={film.src} className={`motion-cabinet-film ${film.className}`}>
            <div className="motion-cabinet-window">
              <video
                className="motion-cabinet-media"
                src={film.src}
                poster={film.poster}
                autoPlay={!reducedMotion}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={film.title}
              />
              <span className="motion-cabinet-index mono-label" aria-hidden>
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <figcaption className="motion-cabinet-caption mono-label">
              <span>{film.title}</span>
              <span>{film.meta}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
