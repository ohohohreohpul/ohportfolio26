import { useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import type { Still } from './reels';

interface ParallaxStillsProps {
  stills: Still[];
}

/** per-image depth factors — deeper images drift further from the cursor */
const DEPTHS = [16, 34, 26, 42, 22, 36];
const TILT = [0.6, -1.1, 0.9, -0.7, 1.2, -0.9];

/**
 * Bento gallery where every still floats at its own depth: move the mouse
 * and the images drift apart like layered rostrum cards.
 */
export function ParallaxStills({ stills }: ParallaxStillsProps) {
  const listRef = useRef<HTMLUListElement | null>(null);

  const onPointerMove = (event: React.PointerEvent): void => {
    const list = listRef.current;
    if (!list) return;
    const rect = list.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    list.querySelectorAll<HTMLElement>('.work-still').forEach((el, i) => {
      gsap.to(el, {
        x: -nx * DEPTHS[i % DEPTHS.length],
        y: -ny * DEPTHS[i % DEPTHS.length],
        rotate: nx * TILT[i % TILT.length],
        duration: 0.7,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });
  };

  const onPointerLeave = (): void => {
    const list = listRef.current;
    if (!list) return;
    list.querySelectorAll<HTMLElement>('.work-still').forEach((el) => {
      gsap.to(el, { x: 0, y: 0, rotate: 0, duration: 0.9, ease: 'elastic.out(1, 0.6)' });
    });
  };

  return (
    <ul
      ref={listRef}
      className="work-panel-stills"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {stills.map((still, i) => (
        <li key={still.src} className={`work-still work-still--${i % 3}`}>
          <img className="work-still-img" src={still.src} alt={still.alt} loading="lazy" />
        </li>
      ))}
    </ul>
  );
}
