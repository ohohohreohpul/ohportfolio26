import { useEffect, useRef } from 'react';
import { ScrollTrigger } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { HeroCarousel, NARROW } from '../ui/hero-carousel';
import { CAROUSEL } from '../../content/carousel';
import './strip.css';

/**
 * The gallery: a filmstrip of the work.
 *
 * Its arrival is choreographed by the scene above, inside that scene's scrubbed
 * timeline — the frame folding into the focused card, the headline and the other
 * cards coming in around it. Nothing here animates itself: two timelines would
 * land at two moments and the join between the sections would show.
 */
export function Strip() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;

    /* The overlap that makes the morph possible (`margin-top: -100svh`)
         cancels this section's own height, so on its own it costs no scroll at
       all and a firm flick throws you straight past it. Pinning gives it real
       distance to dwell on — and holds the focused card still while the scene
       above fades onto it, which is also what keeps the handover exact. */
    const pin = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      // shorter dwell on a phone, where every screen of scroll costs more
      end: window.innerWidth < NARROW ? '+=70%' : '+=140%',
      pin: true,
    });

    return () => pin.kill();
  }, [reducedMotion]);

  return (
    <section ref={rootRef} id="gallery" className="strip" aria-label="Work">
      <HeroCarousel items={CAROUSEL} defaultIndex={0} />
    </section>
  );
}
