import { useEffect } from 'react';
import { ScrollSmoother, ScrollTrigger } from './lib/gsapSetup';
import { setSmoother } from './lib/smoother';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Grain } from './components/fx/Grain';
import { TheCut } from './components/cut/TheCut';
import { PathStory } from './components/path-story/PathStory';
import { Showreel } from './components/showreel/Showreel';
import { MotionCabinet } from './components/motion-cabinet/MotionCabinet';
import { Work } from './components/work/Work';
import { Fin } from './components/fin/Fin';

export default function App() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const smoother = reducedMotion
      ? null
      : ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1.25,
          effects: true,
          smoothTouch: 0.08,
        });

    setSmoother(smoother);
    void document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => {
      smoother?.kill();
      setSmoother(null);
    };
  }, [reducedMotion]);

  return (
    <>
      <Grain />
      <div className="vignette" aria-hidden />

      <div id="smooth-wrapper">
        <main id="smooth-content">
          <TheCut />
          <PathStory />
          <Showreel />
          <MotionCabinet />
          <Work />
          <Fin />
        </main>
      </div>
    </>
  );
}
