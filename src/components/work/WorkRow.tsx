import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsapSetup';
import { ParallaxStills } from './ParallaxStills';
import type { Reel } from './reels';

interface WorkRowProps {
  reel: Reel;
  isExpanded: boolean;
  onToggle: () => void;
  onHover: (reel: Reel | null) => void;
  onScreen: (reel: Reel) => void;
}

/** One reel row: inverts on hover, expands into a case slate with real stills. */
export function WorkRow({ reel, isExpanded, onToggle, onHover, onScreen }: WorkRowProps) {
  const rowRef = useRef<HTMLLIElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);
  const hasFilms = reel.films.length > 0;

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return undefined;
    const tween = gsap.from(row, {
      opacity: 0,
      y: 48,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: row, start: 'top 92%' },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (isFirstRender.current) {
      isFirstRender.current = false;
      gsap.set(panel, { height: 0, opacity: 0 });
      return;
    }
    gsap.to(panel, {
      height: isExpanded ? 'auto' : 0,
      opacity: isExpanded ? 1 : 0,
      duration: 0.7,
      ease: 'expo.inOut',
      onComplete: () => ScrollTrigger.refresh(),
    });
  }, [isExpanded]);

  return (
    <li ref={rowRef} className="work-row-wrap">
      <button
        type="button"
        className={`work-row${isExpanded ? ' is-open' : ''}`}
        data-cursor={isExpanded ? 'CUT' : 'ACTION'}
        aria-expanded={isExpanded}
        onClick={onToggle}
        onPointerEnter={() => onHover(reel)}
        onPointerLeave={() => onHover(null)}
      >
        <span className="work-row-index mono-label">{reel.index}</span>
        <span className="work-row-title display">{reel.title}</span>
        <span className="work-row-meta mono-label">{reel.client} · {reel.year}</span>
        <span className="work-row-toggle" aria-hidden>
          +
        </span>
      </button>

      <div ref={panelRef} className="work-panel">
        <div className="work-panel-inner">
          <div className="work-panel-lead">
            <p className="work-panel-logline">{reel.logline}</p>
            {reel.quoteDe && (
              <blockquote className="work-panel-quote">
                <p className="work-panel-quote-de">“{reel.quoteDe}”</p>
                {reel.quoteEn && <p className="work-panel-quote-en mono-label">{reel.quoteEn}</p>}
              </blockquote>
            )}
            <dl className="work-panel-stats">
              <div>
                <dt className="mono-label">ROLE</dt>
                <dd>{reel.role}</dd>
              </div>
              {reel.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="mono-label">{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
            {hasFilms && (
              <button
                type="button"
                className="work-panel-screen mono-label"
                data-cursor="ROLL"
                onClick={() => onScreen(reel)}
              >
                ▶ SCREEN {reel.films.length} {reel.films.length === 1 ? 'FILM' : 'FILMS'}
              </button>
            )}
          </div>

          <ParallaxStills stills={reel.stills} />
        </div>
      </div>
    </li>
  );
}
