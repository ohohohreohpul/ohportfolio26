import { RAMP } from './glyphs';

export type PatternName = 'wave' | 'rings' | 'rain' | 'maze' | 'plasma';

type PatternFn = (col: number, row: number, t: number) => number;

const PATTERNS: Record<PatternName, PatternFn> = {
  wave: (col, row, t) =>
    0.5 + 0.5 * Math.sin(col * 0.28 + t * 2 + Math.sin(row * 0.22 + t) * 2),
  rings: (col, row, t) => {
    const dx = col - 23;
    const dy = (row - 13) * 1.8;
    return 0.5 + 0.5 * Math.sin(Math.sqrt(dx * dx + dy * dy) * 0.55 - t * 3);
  },
  rain: (col, row, t) => {
    const speed = 6 + ((col * 7919) % 5);
    const head = (t * speed + col * 13) % 34;
    const dist = (row - head + 34) % 34;
    return Math.max(0, 1 - dist * 0.18);
  },
  maze: (col, row, t) => {
    const gate = Math.sin(col * 12.9898 + row * 78.233 + Math.floor(t * 1.5)) * 43758.5453;
    return (gate - Math.floor(gate)) > 0.5 ? 0.85 : 0.08;
  },
  plasma: (col, row, t) =>
    0.5 +
    0.25 * Math.sin(col * 0.2 + t * 1.6) +
    0.25 * Math.sin(row * 0.35 - t * 1.1) *
      Math.cos((col + row) * 0.18 + t * 0.9),
};

const CELL = 13;

/**
 * Small looping ASCII pattern renderer — powers the reel preview panels.
 */
export class AsciiPattern {
  private readonly canvas: HTMLCanvasElement;

  private readonly ctx: CanvasRenderingContext2D;

  private readonly animate: boolean;

  private rafId = 0;

  private pattern: PatternFn;

  private readonly startedAt = performance.now();

  constructor(canvas: HTMLCanvasElement, name: PatternName, animate = true) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('AsciiPattern: 2D context unavailable');
    this.canvas = canvas;
    this.ctx = ctx;
    this.animate = animate;
    this.pattern = PATTERNS[name];
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.start();
  }

  setPattern(name: PatternName): void {
    this.pattern = PATTERNS[name];
    if (!this.animate) this.render((performance.now() - this.startedAt) / 1000);
  }

  destroy(): void {
    cancelAnimationFrame(this.rafId);
  }

  private start(): void {
    if (!this.animate) {
      this.render(0);
      return;
    }
    const loop = (now: number): void => {
      this.render((now - this.startedAt) / 1000);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  private render(t: number): void {
    const { ctx, canvas } = this;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const cellW = CELL * 0.6;
    const cols = Math.ceil(width / cellW);
    const rows = Math.ceil(height / CELL);
    ctx.clearRect(0, 0, width, height);
    ctx.font = `${Math.round(CELL * 0.85)}px "IBM Plex Mono", monospace`;
    ctx.textBaseline = 'top';
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const value = Math.max(0, Math.min(0.999, this.pattern(col, row, t)));
        if (value < 0.06) continue;
        ctx.fillStyle = `rgba(237, 237, 234, ${(0.25 + value * 0.75).toFixed(3)})`;
        ctx.fillText(RAMP[Math.floor(value * RAMP.length)], col * cellW, row * CELL);
      }
    }
  }
}
