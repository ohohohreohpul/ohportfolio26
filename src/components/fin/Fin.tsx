import { useEffect, useRef } from 'react';
import { gsap, SplitText } from '../../lib/gsapSetup';
import { MagneticButton } from './MagneticButton';
import './fin.css';

export function Fin() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const ctx = gsap.context(() => {
      const split = SplitText.create('.fin-cta-text', { type: 'chars', mask: 'chars' });
      gsap.from(split.chars, {
        yPercent: 108,
        stagger: 0.04,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: root, start: 'top 65%' },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={rootRef} id="fin" className="fin scene" aria-label="Contact">
      <MagneticButton
        href="mailto:toni.tool@clueone.de"
        className="fin-cta-button"
        cursorLabel="OPEN"
      >
        <span className="fin-cta-text display">SAY OH.</span>
      </MagneticButton>
      <a className="fin-email mono-label" href="mailto:toni.tool@clueone.de">
        TONI.TOOL@CLUEONE.DE
      </a>
    </footer>
  );
}
