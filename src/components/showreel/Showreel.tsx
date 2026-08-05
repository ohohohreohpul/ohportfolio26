import { useEffect, useRef } from 'react';
import { gsap } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './showreel.css';

const BASE = import.meta.env.BASE_URL;
const FILM_SRC = `${BASE}generated/magnific/hero-flight.mp4`;
const POSTER_SRC = `${BASE}generated/magnific/hero-flight-poster.jpg`;
const STILLS = [
  `${BASE}generated/magnific/union-home-video-poster.jpg`,
  `${BASE}generated/magnific/dob-fashion-poster.jpg`,
  `${BASE}generated/magnific/love-loud-poster.jpg`,
  `${BASE}generated/magnific/drawing-machine-poster.jpg`,
  `${BASE}generated/magnific/hero-flight-poster.jpg`,
] as const;

const FRAME_STYLES = ['film', 'paper', 'raw'] as const;
const ASPECTS = ['portrait', 'landscape', 'square'] as const;
const SWAP_DISTANCE = 145;

export function Showreel() {
  const rootRef = useRef<HTMLElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const currentIndexRef = useRef(-1);
  const frameCountRef = useRef(0);
  const lastSwapPointRef = useRef({ x: 0, y: 0 });
  const lastPointerPointRef = useRef({ x: 0, y: 0 });
  const localPointRef = useRef({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const chooseNextStill = (): string => {
    let next = currentIndexRef.current;
    while (next === currentIndexRef.current) {
      next = Math.floor(Math.random() * STILLS.length);
    }
    currentIndexRef.current = next;
    return STILLS[next];
  };

  const placeFrame = (): number => {
    const root = rootRef.current;
    const frame = frameRef.current;
    if (!root || !frame) return 0;

    const { x, y } = localPointRef.current;
    const onRight = x > root.clientWidth * 0.58;
    const onBottom = y > root.clientHeight * 0.58;
    const rotation = -5 + Math.random() * 10;
    const offsetX = onRight ? -300 - Math.random() * 32 : 34 + Math.random() * 28;
    const offsetY = onBottom ? -330 - Math.random() * 30 : 32 + Math.random() * 24;

    frame.dataset.frame = FRAME_STYLES[Math.floor(Math.random() * FRAME_STYLES.length)];
    frame.dataset.aspect = ASPECTS[Math.floor(Math.random() * ASPECTS.length)];
    gsap.set(frame, { x: offsetX, y: offsetY });
    return rotation;
  };

  const swapStill = (): void => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;

    gsap.killTweensOf([frame, image]);
    gsap.to(frame, {
      opacity: 0,
      scale: 0.94,
      duration: 0.1,
      ease: 'power2.in',
      onComplete: () => {
        const rotation = placeFrame();
        image.src = chooseNextStill();
        frameCountRef.current += 1;
        if (counterRef.current) {
          counterRef.current.textContent = `FRAME ${String(frameCountRef.current).padStart(2, '0')}`;
        }

        gsap.fromTo(
          frame,
          {
            opacity: 0,
            scale: 0.86,
            rotation: rotation + (rotation < 0 ? -5 : 5),
            clipPath: 'inset(46% 0% 46% 0%)',
          },
          {
            opacity: 1,
            scale: 1,
            rotation,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.38,
            ease: 'expo.out',
            overwrite: true,
          },
        );
        gsap.fromTo(
          image,
          { scale: 1.12 },
          { scale: 1, duration: 0.65, ease: 'power3.out', overwrite: true },
        );
      },
    });
  };

  const moveCursor = (event: React.PointerEvent<HTMLElement>): void => {
    const root = rootRef.current;
    const cursor = cursorRef.current;
    const frame = frameRef.current;
    if (!root || !cursor) return;

    const rect = root.getBoundingClientRect();
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    const dx = event.clientX - lastPointerPointRef.current.x;

    localPointRef.current = { x: localX, y: localY };
    lastPointerPointRef.current = { x: event.clientX, y: event.clientY };

    // Cursor location is direct manipulation: no lag, no competing position tween.
    gsap.set(cursor, { x: localX, y: localY });
    if (frame) {
      gsap.to(frame, {
        rotation: gsap.utils.clamp(-8, 8, dx * 0.28),
        duration: 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (video && !reducedMotion) {
      void video.play().catch(() => undefined);
    }
  }, [reducedMotion]);

  const onPointerEnter = (event: React.PointerEvent<HTMLElement>): void => {
    if (event.pointerType === 'touch' || reducedMotion) return;
    moveCursor(event);
    lastSwapPointRef.current = { x: event.clientX, y: event.clientY };
    gsap.set(cursorRef.current, { opacity: 1 });
    swapStill();
  };

  const onPointerMove = (event: React.PointerEvent<HTMLElement>): void => {
    if (event.pointerType === 'touch' || reducedMotion) return;
    moveCursor(event);

    const dx = event.clientX - lastSwapPointRef.current.x;
    const dy = event.clientY - lastSwapPointRef.current.y;
    if (Math.hypot(dx, dy) >= SWAP_DISTANCE) {
      lastSwapPointRef.current = { x: event.clientX, y: event.clientY };
      swapStill();
    }
  };

  const onPointerLeave = (): void => {
    gsap.to(cursorRef.current, {
      opacity: 0,
      duration: 0.18,
      ease: 'power2.out',
      overwrite: true,
    });
  };

  return (
    <section
      ref={rootRef}
      className="showreel"
      aria-label="Showreel"
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <video
        ref={videoRef}
        className="showreel-video"
        src={FILM_SRC}
        poster={POSTER_SRC}
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Looping handmade city flight film"
      />

      <div ref={cursorRef} className="showreel-cursor" aria-hidden>
        <span className="showreel-crosshair">+</span>
        <div ref={frameRef} className="showreel-frame" data-frame="film" data-aspect="portrait">
          <div className="showreel-frame-top mono-label">
            <span ref={counterRef}>FRAME 01</span>
            <span>OH®</span>
          </div>
          <div className="showreel-preview">
            <img ref={imageRef} alt="" />
          </div>
          <div className="showreel-frame-bottom mono-label">
            <span>WORK IN MOTION</span>
            <span>2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
