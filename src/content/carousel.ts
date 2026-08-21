import type { HeroCarouselItem } from '../components/ui/hero-carousel';

const B = import.meta.env.BASE_URL;

/**
 * The gallery strip. Titles are the campaign claims; `credit` and `meta` are
 * deliberately unset — dates, cities and run-times are the kind of chrome this
 * site does not print.
 */
export const CAROUSEL: HeroCarouselItem[] = [
  /* Card 0 is the frame the scene above folds into — it has to stay the wink,
     or the morph has nothing to land on. Everything after it deliberately is
     not a child: six children in a row made the whole site read as one client. */
  { id: 'r4-wink', title: 'Schenk ihnen\neinen Vorsprung', image: `${B}work/r4/wink-last.jpg` },
  { id: 'fb-64', title: "Colour\nDoesn't Travel", image: `${B}work/fb/64n-lowsun.jpg` },
  { id: 'dob', title: 'Designer Outlet\nBerlin', image: `${B}work/dob/full/Artboard 1-09.jpg` },
  { id: 'zenno', title: 'Zenno', image: `${B}work/web/zenno/hero.jpg` },
  { id: 'fb-14', title: 'Hague Blue\nat 14°N', image: `${B}work/fb/14n-highsun.jpg` },
  { id: 'lpc', title: 'Love\nPet Care', image: `${B}work/web/lpc/hero.jpg` },
  { id: 'pj', title: 'ProfJohns', image: `${B}work/web/profjohns/hero.jpg` },
];
