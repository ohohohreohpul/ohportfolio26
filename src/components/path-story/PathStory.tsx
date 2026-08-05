import { useEffect, useRef } from 'react';
import { gsap, SplitText } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import MarqueeAlongSvgPath from '../ui/marquee-along-svg-path';
import './path-story.css';

const BASE = import.meta.env.BASE_URL;
const PATH =
  'M20 300 C140 90 330 70 430 245 C535 430 705 455 795 260 C890 65 1050 95 1180 280';

const ORBIT_ITEMS = [
  { type: 'word', value: 'IDEA' },
  { type: 'image', value: `${BASE}generated/magnific/drawing-machine-poster.jpg` },
  { type: 'word', value: 'DIRECTION' },
  { type: 'image', value: `${BASE}generated/magnific/union-home-video-poster.jpg` },
  { type: 'word', value: 'FILM' },
  { type: 'image', value: `${BASE}generated/magnific/love-loud-poster.jpg` },
] as const;

export function PathStory() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const split = SplitText.create('.path-story-title', { type: 'lines', mask: 'lines' });
      gsap.from(split.lines, {
        yPercent: 105,
        duration: 1.1,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: root, start: 'top 62%' },
      });
      gsap.from('.path-story-body', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 55%' },
      });
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={rootRef} className="path-story" aria-labelledby="path-story-title">
      <div className="path-story-copy">
        <p className="path-story-kicker mono-label">FROM FIRST THOUGHT TO FINAL FRAME</p>
        <h2 id="path-story-title" className="path-story-title display">
          I FIND THE HUMAN THING.<br />
          THEN BUILD THE IMPOSSIBLE AROUND IT.
        </h2>
        <p className="path-story-body">
          I’m Jiranan “Oh” Panlanatiyarak, a creative technologist and AI film director
          in Hamburg. I turn early thoughts into visual systems, moving images and
          finished stories—without letting the tools become the idea.
        </p>
      </div>

      <MarqueeAlongSvgPath
        className="path-story-orbit"
        path={PATH}
        viewBox="0 0 1200 520"
        baseVelocity={reducedMotion ? 0 : 3.2}
        repeat={2}
        showPath
        draggable={!reducedMotion}
        scrollAwareDirection
        responsive
      >
        {ORBIT_ITEMS.map((item, index) =>
          item.type === 'image' ? (
            <figure key={`${item.value}-${index}`} className="path-story-thumb">
              <img src={item.value} alt="" draggable={false} />
            </figure>
          ) : (
            <span key={`${item.value}-${index}`} className="path-story-word display">
              {item.value}
            </span>
          ),
        )}
      </MarqueeAlongSvgPath>

      <p className="path-story-hint mono-label" aria-hidden>
        DRAG THE THOUGHT
      </p>
    </section>
  );
}
