import { useEffect, useRef, type PointerEvent } from 'react';
import { ScrollTrigger, gsap } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { scrollToSection } from '../../lib/smoother';
import './nav.css';

const LINKS = [
  { label: 'Gallery', target: '#gallery' },
  { label: 'Pitch', target: '#pitch' },
  { label: 'Web', target: '#web' },
  { label: 'Contact', target: '#contact' },
] as const;

/** Fraction of the hero scroll over which the two credits converge. */
const CONVERGE_OVER = 0.55;
/** The pill, divider, and links only arrive once the credits have nearly met. */
const CHROME_FROM = 0.78;
/** How much larger the credits read while they still own the hero corners. */
const NAME_SCALE = 1.9;
const ROLE_SCALE = 1.2;

/**
 * The identity bar. It opens as two hero credits pinned to opposite corners,
 * then walks inward and settles into one small floating header.
 */
export function Nav() {
  const rootRef = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    const bar = barRef.current;
    if (!root || !bar) return undefined;

    /** Distance each credit must travel to sit in the page gutter. */
    let spread = 0;
    const measure = (): void => {
      const gutter = parseFloat(getComputedStyle(root).paddingLeft) || 0;
      spread = Math.max(0, (window.innerWidth - bar.offsetWidth) / 2 - gutter);
    };

    /** progress 0 = hero corners, 1 = condensed header */
    const render = (progress: number): void => {
      root.style.setProperty('--spread', `${(1 - progress) * spread}px`);
      root.style.setProperty('--name-scale', `${1 + (1 - progress) * (NAME_SCALE - 1)}`);
      root.style.setProperty('--role-scale', `${1 + (1 - progress) * (ROLE_SCALE - 1)}`);
      const chrome = Math.max(0, (progress - CHROME_FROM) / (1 - CHROME_FROM));
      root.style.setProperty('--chrome', `${chrome}`);
      root.classList.toggle('is-condensed', chrome > 0.5);
    };

    measure();
    window.addEventListener('resize', measure);

    if (reducedMotion) {
      // No scrubbing — snap between the two states and let CSS ease it.
      const onScroll = (): void => {
        measure();
        render(window.scrollY > window.innerHeight * 0.5 ? 1 : 0);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', measure);
      };
    }

    root.classList.add('is-scrubbed');
    render(0);

    const trigger = ScrollTrigger.create({
      trigger: '#overture',
      start: 'top top',
      // converge over the hero's pinned break
      end: '+=110%',
      scrub: 0.5,
      onRefresh: measure,
      onUpdate: (self) =>
        render(gsap.utils.clamp(0, 1, self.progress / CONVERGE_OVER)),
    });

    return () => {
      trigger.kill();
      window.removeEventListener('resize', measure);
      root.classList.remove('is-scrubbed');
    };
  }, [reducedMotion]);

  /** Feeds the plate's radial highlight so it tracks the cursor. */
  const trackGlow = (event: PointerEvent<HTMLElement>): void => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`);
  };

  return (
    <nav ref={rootRef} className="nav" aria-label="Jiranan Oh — sections">
      <div ref={barRef} className="nav-bar" onPointerMove={trackGlow}>
        <button
          type="button"
          className="nav-name display"
          onClick={() => scrollToSection('#overture')}
        >
          Jiranan Oh
        </button>
        <span className="nav-dot" aria-hidden>
          ·
        </span>
        <span className="nav-role mono-label">AI Creative Director</span>
      </div>

      <ul className="nav-links" onPointerMove={trackGlow}>
        {LINKS.map((link) => (
          <li key={link.target}>
            <button
              type="button"
              className="nav-link mono-label"
              onClick={() => scrollToSection(link.target)}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
