import { useEffect, useState } from 'react';
import { gsap, ScrollSmoother, ScrollTrigger } from './lib/gsapSetup';
import { setSmoother } from './lib/smoother';
import { SCENES, announceScene } from './lib/scenes';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Preloader } from './components/preloader/Preloader';
import { Hud } from './components/hud/Hud';
import { Cursor } from './components/cursor/Cursor';
import { Grain } from './components/fx/Grain';
import { Letterbox } from './components/fx/Letterbox';
import { Hero } from './components/hero/Hero';
import { TheCut } from './components/cut/TheCut';
import { Signal } from './components/signal/Signal';
import { Marquee } from './components/marquee/Marquee';
import { Work } from './components/work/Work';
import { Manifesto } from './components/manifesto/Manifesto';
import { Craft } from './components/craft/Craft';
import { Fin } from './components/fin/Fin';
import svgUrl from './assets/katakanaoh.svg';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const reducedMotion = useReducedMotion();

  // the film always starts from frame zero
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  // custom cursor only where a fine pointer exists
  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    setHasFinePointer(isFine);
    document.body.classList.toggle('has-fine-pointer', isFine);
  }, []);

  // cinematic inertia scroll + scene slate tracking
  useEffect(() => {
    const smoother = reducedMotion
      ? null
      : ScrollSmoother.create({
          wrapper: '#smooth-wrapper',
          content: '#smooth-content',
          smooth: 1.4,
          effects: true,
          smoothTouch: 0.1,
        });
    setSmoother(smoother);

    const sceneTriggers = SCENES.map((scene) =>
      ScrollTrigger.create({
        trigger: `[data-scene-id="${scene.id}"]`,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => {
          if (self.isActive) announceScene(scene);
        },
      }),
    );

    return () => {
      sceneTriggers.forEach((trigger) => trigger.kill());
      smoother?.kill();
      setSmoother(null);
    };
  }, [reducedMotion]);

  // scroll is parked while the projector warms up
  useEffect(() => {
    document.body.style.overflow = isLoaded ? '' : 'hidden';
    if (isLoaded) ScrollTrigger.refresh();
  }, [isLoaded]);

  // let gsap know fonts arrived so SplitText masks measure correctly
  useEffect(() => {
    void document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return (
    <>
      {!isLoaded && (
        <Preloader
          svgUrl={svgUrl}
          onComplete={() => {
            setIsLoaded(true);
            gsap.set('#smooth-content', { clearProps: 'all' });
          }}
        />
      )}

      <Hud />
      {hasFinePointer && <Cursor />}
      <Grain />
      <Letterbox />
      <div className="vignette" aria-hidden />

      <div id="smooth-wrapper">
        <main id="smooth-content">
          <Hero isReady={isLoaded} />
          <TheCut />
          <Signal />
          <Marquee text="THE IDEA IS HUMAN — THE IMAGE CAN BE IMPOSSIBLE — " />
          <Work />
          <Manifesto />
          <Marquee text="TENSION — LANGUAGE — DIRECTION — FINISH — " reverse />
          <Craft />
          <Fin />
        </main>
      </div>
    </>
  );
}
