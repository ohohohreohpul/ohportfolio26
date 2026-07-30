import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import './craft.css';

const PROCESS = [
  {
    index: '01',
    title: 'FIND THE TENSION',
    copy: 'The useful idea is rarely in the first sentence of a brief. I look for the contradiction, the feeling, or the tiny detail that gives the work a pulse.',
    tools: 'RESEARCH · CONCEPT · WRITING',
  },
  {
    index: '02',
    title: 'BUILD THE LANGUAGE',
    copy: 'Before generating volume, I define the rules: camera, texture, casting, light, movement and what must never happen.',
    tools: 'ART DIRECTION · STYLEFRAMES · PROMPT BIBLE',
  },
  {
    index: '03',
    title: 'DIRECT THE SYSTEM',
    copy: 'Models create possibility. Direction creates consistency. I iterate, combine and reject until every shot belongs to the same world.',
    tools: 'HIGGSFIELD · MAGNIFIC · SEEDANCE · KLING',
  },
  {
    index: '04',
    title: 'FINISH LIKE FILM',
    copy: 'The last ten percent is where generated material becomes authored work: edit, rhythm, sound, type, grade and the courage to cut.',
    tools: 'EDIT · SOUND · MOTION · DELIVERY',
  },
] as const;

export function Craft() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.craft-chapter', {
        opacity: 0,
        y: 38,
        stagger: 0.1,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.craft-list', start: 'top 84%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="craft"
      className="craft scene"
      data-scene-id="craft"
      aria-labelledby="craft-title"
    >
      <header className="craft-header">
        <p className="mono-label">SCN 06 — PROCESS</p>
        <p className="mono-label">ONE AUTHORSHIP · MANY INSTRUMENTS</p>
      </header>

      <h2 id="craft-title" className="craft-title display">
        HOW AN IDEA<br />BECOMES A WORLD.
      </h2>

      <ol className="craft-list">
        {PROCESS.map((step) => (
          <li key={step.index} className="craft-chapter">
            <span className="craft-index mono-label">{step.index}</span>
            <h3 className="craft-label display">{step.title}</h3>
            <p className="craft-copy">{step.copy}</p>
            <p className="craft-tools mono-label">{step.tools}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
