import { useEffect, useRef } from 'react';
import { gsap, SplitText } from '../../lib/gsapSetup';
import svgUrl from '../../assets/katakanaoh.svg';
import './manifesto.css';

const LINES = [
  'BORN IN BANGKOK.',
  'BECAME OH IN HAMBURG.',
  'STAYED CURIOUS EVERYWHERE.',
];

/**
 * SCN 03 — MANIFESTO. Pinned reading room: letterbox bars close in,
 * words develop like prints in a darkroom while the mark slowly orbits.
 */
export function Manifesto() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      const split = SplitText.create('.manifesto-line', { type: 'words' });

      gsap.set(split.words, { opacity: 0.12 });
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: '+=280%',
            pin: true,
            scrub: 0.6,
            onToggle: (self) => {
              document.body.dataset.cinema = self.isActive ? '1' : '0';
            },
          },
        })
        .to(split.words, { opacity: 1, stagger: 0.35, ease: 'none' }, 0)
        .fromTo(
          '.manifesto-mark',
          { rotate: -14, scale: 0.85, opacity: 0.05 },
          { rotate: 10, scale: 1.12, opacity: 0.14, ease: 'none' },
          0,
        );

    }, root);

    return () => {
      ctx.revert();
      document.body.dataset.cinema = '0';
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="manifesto"
      className="manifesto"
      data-scene-id="manifesto"
      aria-label="Manifesto"
    >
      <img src={svgUrl} alt="" className="manifesto-mark" aria-hidden />
      <div className="manifesto-body">
        <p className="mono-label manifesto-slate">SCN 05 — ORIGIN</p>
        {LINES.map((line) => (
          <p key={line} className="manifesto-line display">
            {line}
          </p>
        ))}
        <p className="manifesto-note">
          My practice sits between story, design and technology. The tools change every week.
          The job stays the same: find the feeling, build the world around it, and make every
          frame earn its place.
        </p>
      </div>
    </section>
  );
}
