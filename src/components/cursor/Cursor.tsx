import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import './cursor.css';

const SPRING = { stiffness: 850, damping: 55, mass: 0.4 };
const RING_SPRING = { stiffness: 320, damping: 28, mass: 0.7 };

/**
 * Film-viewfinder cursor: a hard crosshair that tracks 1:1-ish and a lazy
 * ring that swells + prints an action label over [data-cursor] targets.
 */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, SPRING);
  const dotY = useSpring(y, SPRING);
  const ringX = useSpring(x, RING_SPRING);
  const ringY = useSpring(y, RING_SPRING);
  const [label, setLabel] = useState('');
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const onMove = (event: PointerEvent): void => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const onOver = (event: PointerEvent): void => {
      const target = (event.target as HTMLElement | null)?.closest?.('[data-cursor]');
      setLabel(target?.getAttribute('data-cursor') ?? '');
    };
    const onDown = (): void => setIsPressed(true);
    const onUp = (): void => setIsPressed(false);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [x, y]);

  const isEngaged = label !== '';

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY }}
        animate={{ rotate: isEngaged ? 45 : 0, scale: isPressed ? 0.6 : 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        aria-hidden
      >
        +
      </motion.div>
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isPressed ? 0.8 : isEngaged ? 1.8 : 1,
          opacity: isEngaged ? 1 : 0.55,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        aria-hidden
      >
        <span className="cursor-tick cursor-tick--tl" />
        <span className="cursor-tick cursor-tick--tr" />
        <span className="cursor-tick cursor-tick--bl" />
        <span className="cursor-tick cursor-tick--br" />
      </motion.div>
      <motion.div
        className="cursor-label mono-label"
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: isEngaged ? 1 : 0 }}
        aria-hidden
      >
        {label}
      </motion.div>
    </>
  );
}
