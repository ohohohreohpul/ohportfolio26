import {
  Children,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
} from 'react';
import {
  motion,
  type MotionValue,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import './marquee-along-svg-path.css';

const wrap = (min: number, max: number, value: number): number => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

interface PathItemProps {
  baseOffset: MotionValue<number>;
  child: ReactNode;
  index: number;
  path: string;
  total: number;
}

function PathItem({ baseOffset, child, index, path, total }: PathItemProps) {
  const offsetDistance = useTransform(baseOffset, (value) => {
    return `${wrap(0, 100, value + (index * 100) / total)}%`;
  });

  return (
    <motion.div
      className="path-marquee-item"
      style={{
        offsetPath: `path('${path}')`,
        offsetDistance,
        offsetRotate: '0deg',
        zIndex: index + 1,
      }}
    >
      {child}
    </motion.div>
  );
}

interface MarqueeAlongSvgPathProps {
  children: ReactNode;
  className?: string;
  path: string;
  viewBox?: string;
  baseVelocity?: number;
  direction?: 'normal' | 'reverse';
  repeat?: number;
  showPath?: boolean;
  slowdownOnHover?: boolean;
  draggable?: boolean;
  dragSensitivity?: number;
  scrollAwareDirection?: boolean;
  responsive?: boolean;
}

export default function MarqueeAlongSvgPath({
  children,
  className = '',
  path,
  viewBox = '0 0 1000 500',
  baseVelocity = 4,
  direction = 'normal',
  repeat = 2,
  showPath = false,
  slowdownOnHover = true,
  draggable = true,
  dragSensitivity = 0.08,
  scrollAwareDirection = true,
  responsive = true,
}: MarqueeAlongSvgPathProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const baseOffset = useMotionValue(0);
  const hoverFactor = useMotionValue(1);
  const smoothHoverFactor = useSpring(hoverFactor, { damping: 45, stiffness: 320 });
  const isDraggingRef = useRef(false);
  const dragVelocityRef = useRef(0);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const directionRef = useRef(direction === 'normal' ? 1 : -1);
  const pathId = `path-${useId().replace(/:/g, '')}`;

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothScrollVelocity = useSpring(scrollVelocity, { damping: 48, stiffness: 360 });

  const items = useMemo(() => {
    const source = Children.toArray(children);
    return Array.from({ length: repeat }, (_, repeatIndex) =>
      source.map((child, childIndex) => ({
        child,
        key: `${repeatIndex}-${childIndex}`,
      })),
    ).flat();
  }, [children, repeat]);

  useEffect(() => {
    if (!responsive) return undefined;

    const [minX, minY, width, height] = viewBox.split(/\s+/).map(Number);
    const stage = stageRef.current;
    const container = containerRef.current;
    if (!stage || !container || !width || !height) return undefined;

    const resize = (): void => {
      const scale = Math.min(container.clientWidth / width, container.clientHeight / height);
      const scaledWidth = width * scale;
      const scaledHeight = height * scale;
      stage.style.width = `${width}px`;
      stage.style.height = `${height}px`;
      stage.style.transform = `translate(${(container.clientWidth - scaledWidth) / 2 - minX * scale}px, ${(container.clientHeight - scaledHeight) / 2 - minY * scale}px) scale(${scale})`;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    return () => observer.disconnect();
  }, [responsive, viewBox]);

  useAnimationFrame((_, delta) => {
    if (isDraggingRef.current) {
      baseOffset.set(baseOffset.get() + dragVelocityRef.current);
      dragVelocityRef.current *= 0.88;
      return;
    }

    const velocity = smoothScrollVelocity.get();
    if (scrollAwareDirection && Math.abs(velocity) > 20) {
      directionRef.current = velocity < 0 ? -1 : 1;
    }

    const scrollBoost = Math.min(3.5, Math.abs(velocity) / 850);
    const move =
      directionRef.current *
      baseVelocity *
      (delta / 1000) *
      (1 + scrollBoost) *
      smoothHoverFactor.get();
    baseOffset.set(baseOffset.get() + move);
    dragVelocityRef.current *= 0.92;
  });

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (!draggable) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    isDraggingRef.current = true;
    dragVelocityRef.current = 0;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (!draggable || !isDraggingRef.current) return;
    const dx = event.clientX - lastPointerRef.current.x;
    const dy = event.clientY - lastPointerRef.current.y;
    const distance = Math.hypot(dx, dy);
    dragVelocityRef.current = (dx >= 0 ? distance : -distance) * dragSensitivity;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>): void => {
    if (!draggable) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      className={`path-marquee ${draggable ? 'is-draggable' : ''} ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerEnter={() => hoverFactor.set(slowdownOnHover ? 0.28 : 1)}
      onPointerLeave={() => {
        hoverFactor.set(1);
        isDraggingRef.current = false;
      }}
    >
      <div ref={stageRef} className="path-marquee-stage">
        <svg
          className="path-marquee-svg"
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <path
            id={pathId}
            d={path}
            fill="none"
            stroke={showPath ? 'currentColor' : 'none'}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {items.map(({ child, key }, index) => (
          <PathItem
            key={key}
            baseOffset={baseOffset}
            child={child}
            index={index}
            path={path}
            total={items.length}
          />
        ))}
      </div>
    </div>
  );
}
