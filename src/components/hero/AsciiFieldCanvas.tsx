import { useEffect, useRef } from 'react';
import { AsciiField } from '../../lib/asciiEngine';
import type { FitOptions } from '../../lib/sampleSvg';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface AsciiFieldCanvasProps {
  svgUrl: string;
  cellSize?: number;
  className?: string;
  fit?: FitOptions;
  ambient?: number;
  /** exposes the engine so parents can trigger pulses */
  onReady?: (field: AsciiField) => void;
}

/** Thin React mount for the framework-agnostic ASCII engine. */
export function AsciiFieldCanvas({
  svgUrl,
  cellSize = 17,
  className,
  fit,
  ambient,
  onReady,
}: AsciiFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const field = new AsciiField(canvas, { svgUrl, cellSize, reducedMotion, fit, ambient });
    onReady?.(field);
    return () => field.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [svgUrl, cellSize, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      data-cursor="DISTURB"
      aria-label="Interactive ASCII rendering of the OHOHPO katakana mark"
      role="img"
    />
  );
}
