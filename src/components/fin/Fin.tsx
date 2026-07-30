import { useEffect, useRef } from 'react';
import { gsap, SplitText } from '../../lib/gsapSetup';
import { useScrambleHover } from '../../hooks/useScrambleHover';
import { MagneticButton } from './MagneticButton';
import svgUrl from '../../assets/katakanaoh.svg';
import './fin.css';

const CREDITS: Array<[string, string]> = [
  ['STORIES & PROMPTS', 'JIRANAN "OH" PANLANATIYARAK'],
  ['RENDER FARM', 'HIGGSFIELD · MAGNIFIC'],
  ['VOICE', 'ELEVENLABS'],
  ['THIS SITE', 'ALSO ME'],
];

function ContactLink({ label, href }: { label: string; href: string }) {
  const { ref, play } = useScrambleHover<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      href={href}
      className="fin-social mono-label"
      data-cursor="OPEN"
      target="_blank"
      rel="noreferrer"
      onPointerEnter={play}
    >
      {label}
    </a>
  );
}

/** SCN 05 — FIN. End credits, one enormous invitation, house lights up. */
export function Fin() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const ctx = gsap.context(() => {
      const split = SplitText.create('.fin-cta-text', { type: 'chars', mask: 'chars' });
      gsap.from(split.chars, {
        yPercent: 110,
        stagger: 0.045,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.fin-cta', start: 'top 78%' },
      });
      gsap.from('.fin-credit', {
        opacity: 0,
        y: 18,
        stagger: 0.09,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.fin-credits', start: 'top 85%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={rootRef} id="fin" className="fin scene" data-scene-id="fin" aria-label="Contact">
      <p className="mono-label fin-booking">
        SCN 07 — WHAT SHOULD EXIST NEXT?
      </p>

      <div className="fin-cta">
        <MagneticButton href="mailto:toni.tool@clueone.de" className="fin-cta-button" cursorLabel="ROLL">
          <span className="fin-cta-text display">SAY OH.</span>
        </MagneticButton>
        <p className="fin-cta-sub mono-label">BRING THE BRIEF. OR JUST THE QUESTION.</p>
      </div>

      <dl className="fin-credits">
        {CREDITS.map(([role, name]) => (
          <div key={role} className="fin-credit">
            <dt className="mono-label">{role}</dt>
            <dd className="mono-label">{name}</dd>
          </div>
        ))}
      </dl>

      <div className="fin-bottom">
        <span className="mono-label">© 2026 OH — NO PIXELS WERE HARMED</span>
        <img src={svgUrl} alt="OHOHPO mark" className="fin-mark" />
        <nav className="fin-socials" aria-label="Elsewhere">
          <ContactLink label="GITHUB" href="https://github.com" />
          <ContactLink label="ARE.NA" href="https://are.na" />
          <ContactLink label="INSTAGRAM" href="https://instagram.com" />
        </nav>
      </div>
    </footer>
  );
}
