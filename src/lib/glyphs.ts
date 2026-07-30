/** Character ramps for the ASCII engine — ordered dark → bright. */
export const RAMP = ' .`\'^:;i!|/(*+=x%$#@';

/** Katakana accents sprinkled into hot zones for brand flavor. */
export const ACCENTS = 'オノハホロコエナニウ';

/** Pool used for scramble/decode effects. */
export const SCRAMBLE_POOL = '!<>-_\\/[]{}—=+*^?#________オノハ';

export const GLYPH_FOR = (intensity: number): string => {
  const clamped = Math.max(0, Math.min(0.999, intensity));
  return RAMP[Math.floor(clamped * RAMP.length)];
};

export const RANDOM_ACCENT = (): string =>
  ACCENTS[Math.floor(Math.random() * ACCENTS.length)];

export const RANDOM_SCRAMBLE = (): string =>
  SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)];
