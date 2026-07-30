import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
  strength?: number;
}

const SPRING = { stiffness: 190, damping: 16, mass: 0.9 };

/** Anchor that leans toward the cursor and snaps back on release. */
export function MagneticButton({
  href,
  children,
  className,
  cursorLabel = 'SEND',
  strength = 0.35,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING);
  const springY = useSpring(y, SPRING);

  const onPointerMove = (event: React.PointerEvent): void => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - rect.left - rect.width / 2) * strength);
    y.set((event.clientY - rect.top - rect.height / 2) * strength);
  };

  const onPointerLeave = (): void => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      style={{ x: springX, y: springY }}
      data-cursor={cursorLabel}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}
