import type { HeroCarouselItem } from '../components/ui/hero-carousel';

const B = import.meta.env.BASE_URL;

/**
 * The gallery strip. Titles are the campaign claims; `credit` and `meta` are
 * deliberately unset — dates, cities and run-times are the kind of chrome this
 * site does not print.
 */
export const CAROUSEL: HeroCarouselItem[] = [
  // the frame the scene above folds into — same image, so the morph is continuous
  { id: 'r4-wink', title: 'Schenk ihnen\neinen Vorsprung', image: `${B}work/r4/wink-last.jpg` },
  { id: 'r1-hero', title: 'Bist du\nbereit?', image: `${B}work/r1/hero.jpg` },
  { id: 'r2-stage', title: 'Größer als\nes aussieht', image: `${B}work/r2/stage.jpg` },
  { id: 'r3-kitchen', title: 'Wann das\nletzte Mal?', image: `${B}work/r3/kitchen.jpg` },
  { id: 'r6-portrait', title: 'my kid\naccidentally found out', image: `${B}work/r6/portrait.jpg` },
  { id: 'r4-billboard', title: 'Früh starten\nfrüh gewinnen', image: `${B}work/r4/billboard.jpg` },
];
