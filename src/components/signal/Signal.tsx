import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './signal.css';

const STEPS = [
  ['01', 'OBSERVE', 'Find the small human truth hiding inside the brief.'],
  ['02', 'TRANSLATE', 'Turn that truth into a visual rule the whole world can follow.'],
  ['03', 'DIRECT', 'Use every tool as a collaborator, then edit with a human eye.'],
] as const;

/** SCN 03 — SIGNAL. A generated, non-project-specific visual bridge into the method. */
export function Signal() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.signal-image',
        { scale: 1.18, clipPath: 'inset(12% 10% 12% 10%)' },
        {
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top 90%', end: 'bottom 25%', scrub: 0.7 },
        },
      );
      gsap.from('.signal-step', {
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.signal-steps', start: 'top 82%' },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={rootRef}
      id="signal"
      className="signal scene"
      data-scene-id="signal"
      aria-labelledby="signal-title"
    >
      <header className="signal-header">
        <p className="mono-label">SCN 03 — THE SIGNAL</p>
        <p className="mono-label">BEFORE THE PROMPT, THERE IS A POINT OF VIEW</p>
      </header>

      <div className="signal-visual">
        <img
          className="signal-image"
          src={`${import.meta.env.BASE_URL}generated/signal-film.png`}
          alt="Abstract monochrome glass and archival film forms"
        />
        <div className="signal-stamp mono-label" aria-hidden>
          GENERATED MATERIAL / HUMAN DIRECTION
        </div>
        <h2 id="signal-title" className="signal-title display">
          THE MACHINE<br />MAKES OPTIONS.<br /><span>I MAKE CHOICES.</span>
        </h2>
      </div>

      <ol className="signal-steps">
        {STEPS.map(([index, title, copy]) => (
          <li key={index} className="signal-step">
            <span className="signal-step-index mono-label">{index}</span>
            <h3 className="display">{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
