import { RAMP, RANDOM_ACCENT } from './glyphs';
import { sampleSvg, type FitOptions, type LuminanceGrid } from './sampleSvg';

export interface AsciiFieldOptions {
  svgUrl: string;
  /** glyph cell height in CSS px */
  cellSize?: number;
  reducedMotion?: boolean;
  /** artwork placement inside the field */
  fit?: FitOptions;
  /** resting brightness of the artwork, 0–1 */
  ambient?: number;
}

interface Ripple {
  x: number;
  y: number;
  bornAt: number;
}

const POINTER_RADIUS = 150;
const RIPPLE_SPEED = 420; // px per second
const RIPPLE_LIFE = 1.6; // seconds
const MAX_RIPPLES = 6;
const MAX_DPR = 1.5;
const MIN_VISIBLE = 0.045;

/** cheap deterministic hash noise, stable per cell */
const cellNoise = (col: number, row: number, t: number): number => {
  const n = Math.sin(col * 12.9898 + row * 78.233 + t * 0.7) * 43758.5453;
  return n - Math.floor(n);
};

/**
 * Canvas-based ASCII field. Rasterizes an SVG into a glyph grid and
 * re-renders it every frame with pointer spotlight, click ripples and
 * a slow film shimmer. Framework-agnostic; React mounts it via ref.
 */
export class AsciiField {
  private readonly canvas: HTMLCanvasElement;

  private readonly ctx: CanvasRenderingContext2D;

  private readonly options: Required<AsciiFieldOptions>;

  private grid: LuminanceGrid = { cols: 0, rows: 0, values: new Float32Array(0) };

  private cellW = 10;

  private cellH = 16;

  private dpr = 1;

  private pointer = { x: -9999, y: -9999, active: false };

  private ripples: Ripple[] = [];

  private rafId = 0;

  private startedAt = performance.now();

  private resizeObserver: ResizeObserver;

  private destroyed = false;

  constructor(canvas: HTMLCanvasElement, options: AsciiFieldOptions) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('AsciiField: 2D context unavailable');
    this.canvas = canvas;
    this.ctx = ctx;
    this.options = {
      cellSize: 17,
      reducedMotion: false,
      fit: {},
      ambient: 0.42,
      ...options,
    };
    this.resizeObserver = new ResizeObserver(() => void this.rebuild());
    this.resizeObserver.observe(canvas);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerleave', this.onPointerLeave);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    void this.rebuild();
  }

  destroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    this.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.canvas.removeEventListener('pointerleave', this.onPointerLeave);
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
  }

  /** external ping — lets other components drop a ripple (e.g. intro) */
  pulse(xRatio = 0.5, yRatio = 0.5): void {
    const { width, height } = this.canvas.getBoundingClientRect();
    this.addRipple(width * xRatio, height * yRatio);
  }

  private onPointerMove = (event: PointerEvent): void => {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    };
  };

  private onPointerLeave = (): void => {
    this.pointer = { ...this.pointer, active: false };
  };

  private onPointerDown = (event: PointerEvent): void => {
    const rect = this.canvas.getBoundingClientRect();
    this.addRipple(event.clientX - rect.left, event.clientY - rect.top);
  };

  private addRipple(x: number, y: number): void {
    const next = [...this.ripples, { x, y, bornAt: performance.now() }];
    this.ripples = next.slice(-MAX_RIPPLES);
  }

  private async rebuild(): Promise<void> {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    this.canvas.width = Math.round(rect.width * this.dpr);
    this.canvas.height = Math.round(rect.height * this.dpr);
    this.cellH = this.options.cellSize;
    this.cellW = Math.round(this.options.cellSize * 0.6);
    const cols = Math.ceil(rect.width / this.cellW);
    const rows = Math.ceil(rect.height / this.cellH);
    try {
      this.grid = await sampleSvg(
        this.options.svgUrl,
        cols,
        rows,
        this.cellW / this.cellH,
        this.options.fit,
      );
    } catch (error) {
      console.error('AsciiField: sampling failed', error);
      return;
    }
    if (this.destroyed) return;
    cancelAnimationFrame(this.rafId);
    if (this.options.reducedMotion) {
      this.renderFrame(0);
    } else {
      const loop = (now: number): void => {
        this.renderFrame((now - this.startedAt) / 1000);
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }
  }

  private renderFrame(t: number): void {
    const { ctx, grid, cellW, cellH, dpr, pointer } = this;
    const { cols, rows, values } = grid;
    if (cols === 0) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.canvas.width / dpr, this.canvas.height / dpr);
    ctx.font = `${Math.round(cellH * 0.82)}px "IBM Plex Mono", monospace`;
    ctx.textBaseline = 'top';

    const now = performance.now();
    const liveRipples = this.ripples.filter(
      (ripple) => (now - ripple.bornAt) / 1000 < RIPPLE_LIFE,
    );
    this.ripples = liveRipples;

    for (let row = 0; row < rows; row += 1) {
      const y = row * cellH;
      const cy = y + cellH / 2;
      for (let col = 0; col < cols; col += 1) {
        const x = col * cellW;
        const cx = x + cellW / 2;
        const base = values[row * cols + col];

        const ambient = this.options.ambient;
        let intensity =
          base > 0.03 ? base * ambient * (0.8 + 0.2 * cellNoise(col, row, t)) : 0;

        if (pointer.active) {
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < POINTER_RADIUS) {
            const falloff = 1 - dist / POINTER_RADIUS;
            // spotlight: brightens glyphs, reveals faint field on empty cells
            intensity += falloff * falloff * (base > 0.03 ? 0.95 : 0.28);
          }
        }

        for (const ripple of liveRipples) {
          const age = (now - ripple.bornAt) / 1000;
          const radius = age * RIPPLE_SPEED;
          const dx = cx - ripple.x;
          const dy = cy - ripple.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const band = Math.exp(-((dist - radius) ** 2) / 900);
          intensity += band * (1 - age / RIPPLE_LIFE) * 0.85;
        }

        if (intensity < MIN_VISIBLE) continue;

        const isHot = intensity > 0.92 && cellNoise(col, row, Math.floor(t * 9)) > 0.78;
        const glyph = isHot
          ? RANDOM_ACCENT()
          : RAMP[Math.min(RAMP.length - 1, Math.floor(Math.min(intensity, 0.999) * RAMP.length))];

        ctx.fillStyle = `rgba(237, 237, 234, ${Math.min(intensity, 1).toFixed(3)})`;
        ctx.fillText(glyph, x, y);
      }
    }
  }
}
