import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './fx.css';

const TILE = 160;
const FRAME_MS = 80; // ~12fps — real film grain flickers slowly

/** Animated 16mm-style grain, tiled from a small offscreen noise canvas. */
export function Grain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const tile = document.createElement('canvas');
    tile.width = TILE;
    tile.height = TILE;
    const tileCtx = tile.getContext('2d');
    if (!tileCtx) return undefined;

    let rafId = 0;
    let lastDraw = 0;

    const resize = (): void => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawNoise = (): void => {
      const image = tileCtx.createImageData(TILE, TILE);
      const { data } = image;
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = 22;
      }
      tileCtx.putImageData(image, 0, 0);
      const pattern = ctx.createPattern(tile, 'repeat');
      if (!pattern) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    drawNoise();
    if (!reducedMotion) {
      const loop = (now: number): void => {
        if (now - lastDraw > FRAME_MS) {
          drawNoise();
          lastDraw = now;
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="grain" aria-hidden />;
}
