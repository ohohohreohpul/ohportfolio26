import type { PatternName } from '../../lib/asciiPatterns';

export interface Still {
  src: string;
  alt: string;
}

export interface Film {
  src: string;
  poster: string;
  label: string;
}

export interface Reel {
  id: string;
  index: string;
  title: string;
  client: string;
  role: string;
  year: string;
  /** procedural ASCII texture used as loading/backdrop chrome */
  pattern: PatternName;
  logline: string;
  /** original campaign voiceover / line, in German */
  quoteDe?: string;
  /** working English translation */
  quoteEn?: string;
  stills: Still[];
  films: Film[];
  stats: Array<{ label: string; value: string }>;
}

const BASE = `${import.meta.env.BASE_URL}reels`;

export const REELS: Reel[] = [
  {
    id: 'juniordepot-vorsprung',
    index: 'R–01',
    title: 'DER VORSPRUNG',
    client: 'JUNIORDEPOT · UNION INVESTMENT',
    role: 'DIRECTION · AI FILM · STILLS',
    year: '2026',
    pattern: 'rings',
    logline:
      "Union Investment wanted parents to think early about their kids' future. So: children on the start line, grown-ups beside them, one step ahead. Ball-cams, chalk dust, a gold medal engraved JUNIOR DEPOT. The client smiled; I exhaled.",
    quoteDe:
      'Im Sport entscheidet oft nur ein kleiner Vorsprung. Schenk deinem Kind einen Vorsprung — mit dem JuniorDepot.',
    quoteEn:
      'In sport, a small head start often decides everything. Give your child a head start — with the JuniorDepot.',
    stills: [
      { src: `${BASE}/sport/hero-hyrox.jpg`, alt: 'A child pushing a Hyrox sled ahead of adult competitors' },
      { src: `${BASE}/sport/medal-track.jpg`, alt: 'A fist raising a gold medal stamped JUNIOR DEPOT on a track at night' },
      { src: `${BASE}/sport/medal-gym.jpg`, alt: 'A child holding up the JUNIOR DEPOT medal in a gym' },
      { src: `${BASE}/sport/s-08.jpg`, alt: 'Sports campaign still' },
      { src: `${BASE}/sport/s-11.jpg`, alt: 'Sports campaign still' },
    ],
    films: [
      { src: `${BASE}/sport/film-hyrox.mp4`, poster: `${BASE}/sport/hero-hyrox.jpg`, label: 'HYROX — THE START' },
      { src: `${BASE}/sport/film-tennis.mp4`, poster: `${BASE}/sport/s-08.jpg`, label: 'BALL-CAM — MATCH POINT' },
    ],
    stats: [
      { label: 'TOOLS', value: 'HIGGSFIELD · MAGNIFIC' },
      { label: 'SHOTS', value: 'BALL-CAM POV · SLO-MO' },
      { label: 'FORMAT', value: '16:9 + 9:16 CUTDOWNS' },
    ],
  },
  {
    id: 'juniordepot-eigener-weg',
    index: 'R–02',
    title: 'EIGENER WEG',
    client: 'JUNIORDEPOT · UNION INVESTMENT',
    role: 'CONCEPT · ART DIRECTION · AI FILM',
    year: '2026',
    pattern: 'wave',
    logline:
      "Every kid is already somebody — a chef, an architect, a very serious rockstar. Shot like home video from the future: handheld, slightly out of breath. Fifty shots, one prompt bible I'm weirdly proud of, one very German voiceover.",
    quoteDe: 'Dein Kind wird seinen eigenen Weg gehen. Mit Fantasie. Mit Mut. Mit Neugier.',
    quoteEn: 'Your child will find their own way. With imagination. With courage. With curiosity.',
    stills: [
      { src: `${BASE}/weg/rockstar.jpg`, alt: 'A child as a rockstar lacing up boots' },
      { src: `${BASE}/weg/architekt.jpg`, alt: 'A child as an architect building a sugar-cube tower' },
      { src: `${BASE}/weg/scientist.jpg`, alt: 'A child as a scientist studying a ladybug' },
      { src: `${BASE}/weg/koch.jpg`, alt: 'A child as a chef on a supply run' },
      { src: `${BASE}/weg/kunstler.jpg`, alt: 'A child as an artist reaching across a table' },
      { src: `${BASE}/weg/designer.jpg`, alt: 'A child as a designer in oversized heels' },
    ],
    films: [],
    stats: [
      { label: 'SCOPE', value: '50+ SHOT CONCEPTS' },
      { label: 'LOOK', value: 'HANDHELD · EUPHORIC DOC' },
      { label: 'VOICE', value: 'ELEVENLABS v3 (DE)' },
    ],
  },
  {
    id: 'vorsorge-vier-routen',
    index: 'R–03',
    title: 'VIER ROUTEN',
    client: 'VORSORGE · UNION INVESTMENT',
    role: 'CONCEPT ROUTES · STILLS',
    year: '2026',
    pattern: 'maze',
    logline:
      'One pension brief, four ways to say it. Three died in the meeting room; I kept their boards anyway — the mess is the job, the polish is just the last day of it.',
    stills: [
      { src: `${BASE}/vorsorge/v-01.jpg`, alt: 'Vorsorge campaign route still' },
      { src: `${BASE}/vorsorge/v-02.jpg`, alt: 'Vorsorge campaign route still' },
      { src: `${BASE}/vorsorge/v-03.jpg`, alt: 'Vorsorge campaign route still' },
      { src: `${BASE}/vorsorge/v-04.jpg`, alt: 'Vorsorge campaign route still' },
    ],
    films: [],
    stats: [
      { label: 'ROUTES', value: '4 TONAL DIRECTIONS' },
      { label: 'TOOLS', value: 'MAGNIFIC BOARDS' },
      { label: 'STAGE', value: 'PITCH / EXPLORATION' },
    ],
  },
  {
    id: 'kleine-fragen',
    index: 'R–04',
    title: 'KLEINE FRAGEN',
    client: 'JUNIORDEPOT · UNION INVESTMENT',
    role: 'DIRECTION · AI FILM',
    year: '2026',
    pattern: 'plasma',
    logline:
      'Why are ants so strong? Do fish dream? Questions my target audience asks better than I ever will. Shot at knee height, where a cardboard box is still a skyscraper.',
    quoteDe: 'Warum sind Ameisen so stark? Träumen Fische auch?',
    quoteEn: 'Why are ants so strong? Do fish dream too?',
    stills: [
      { src: `${BASE}/wonder/cardboard.jpg`, alt: 'A boy beside a cardboard tower' },
      { src: `${BASE}/wonder/guitar.jpg`, alt: 'A boy with a guitar in a golden field' },
      { src: `${BASE}/wonder/bubble.jpg`, alt: 'A girl blowing a bubble in a science-filled room' },
    ],
    films: [
      { src: `${BASE}/wonder/film-cardboard.mp4`, poster: `${BASE}/wonder/cardboard.jpg`, label: 'CARDBOARD SKYSCRAPER' },
      { src: `${BASE}/wonder/film-guitar.mp4`, poster: `${BASE}/wonder/guitar.jpg`, label: 'GOLDEN FIELD' },
      { src: `${BASE}/wonder/film-bubble.mp4`, poster: `${BASE}/wonder/bubble.jpg`, label: 'THE BUBBLE' },
    ],
    stats: [
      { label: 'TOOLS', value: 'SEEDANCE · KLING' },
      { label: 'CRAFT', value: 'SCALE ILLUSION' },
      { label: 'TITLES', value: '3D TYPOGRAPHIC' },
    ],
  },
];
