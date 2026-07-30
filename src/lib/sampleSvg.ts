export interface LuminanceGrid {
  cols: number;
  rows: number;
  /** coverage per cell, 0 (empty) → 1 (solid glyph) */
  values: Float32Array;
}

const imageCache = new Map<string, Promise<HTMLImageElement>>();

const loadImage = (url: string): Promise<HTMLImageElement> => {
  const cached = imageCache.get(url);
  if (cached) return cached;
  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load SVG: ${url}`));
    img.src = url;
  });
  imageCache.set(url, promise);
  return promise;
};

export interface FitOptions {
  /** artwork size relative to the contain-fit, 0–1 */
  scale?: number;
  /** horizontal placement of the artwork, 0 = left, 1 = right */
  anchorX?: number;
  /** vertical placement of the artwork, 0 = top, 1 = bottom */
  anchorY?: number;
}

/**
 * Rasterizes an SVG into a cols×rows coverage grid by supersampling
 * its alpha channel. Cell aspect compensates for monospace glyphs
 * being taller than wide.
 */
export async function sampleSvg(
  url: string,
  cols: number,
  rows: number,
  cellAspect = 0.55,
  fitOptions: FitOptions = {},
): Promise<LuminanceGrid> {
  if (cols <= 0 || rows <= 0) {
    return { cols: 0, rows: 0, values: new Float32Array(0) };
  }
  const { scale: fitScale = 1, anchorX = 0.5, anchorY = 0.5 } = fitOptions;
  const img = await loadImage(url);
  const scale = 4; // supersample for smooth coverage edges
  const width = cols * scale;
  const height = rows * scale;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('2D context unavailable');

  // fit the artwork inside the grid, accounting for glyph cell aspect
  const gridW = cols * cellAspect;
  const gridH = rows;
  const fit = Math.min(gridW / img.width, gridH / img.height) * fitScale;
  const drawW = ((img.width * fit) / gridW) * width;
  const drawH = ((img.height * fit) / gridH) * height;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, (width - drawW) * anchorX, (height - drawH) * anchorY, drawW, drawH);

  const { data } = ctx.getImageData(0, 0, width, height);
  const values = new Float32Array(cols * rows);
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      let sum = 0;
      for (let sy = 0; sy < scale; sy += 1) {
        const y = row * scale + sy;
        for (let sx = 0; sx < scale; sx += 1) {
          const x = col * scale + sx;
          sum += data[(y * width + x) * 4 + 3];
        }
      }
      values[row * cols + col] = sum / (scale * scale * 255);
    }
  }
  return { cols, rows, values };
}

/** Renders a luminance grid to plain text — used by the preloader. */
export function gridToText(
  grid: LuminanceGrid,
  ramp: string,
  threshold = 0.08,
): string[] {
  const lines: string[] = [];
  for (let row = 0; row < grid.rows; row += 1) {
    let line = '';
    for (let col = 0; col < grid.cols; col += 1) {
      const v = grid.values[row * grid.cols + col];
      line +=
        v < threshold ? ' ' : ramp[Math.min(ramp.length - 1, Math.floor(v * ramp.length))];
    }
    lines.push(line);
  }
  return lines;
}
