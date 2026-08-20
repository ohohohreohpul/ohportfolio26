import { useEffect, useRef } from 'react';
import { gsap, SplitText } from '../../lib/gsapSetup';
import './fin.css';

const LINKEDIN = 'https://www.linkedin.com/in/jiranan-oh-panlanatiyarak-7a48261a9/';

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
        scrollTrigger: { trigger: root, start: 'top 70%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={rootRef} id="contact" className="fin" aria-label="Get in touch">
      <div className="fin-body">
        <a
          href={LINKEDIN}
          className="fin-cta-button"
          target="_blank"
          rel="noreferrer"
        >
          <span className="fin-cta-text display">Get in touch</span>
        </a>
      </div>

      <div className="fin-foot mono-label">
        <span>Jiranan “Oh” Panlanatiyarak</span>
        <span>AI Creative Director</span>
        <span>© 2026</span>
      </div>
    </footer>
  );
}
