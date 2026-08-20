import { useEffect } from 'react';
import { ScrollSmoother, ScrollTrigger } from './lib/gsapSetup';
import { setSmoother } from './lib/smoother';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Grain } from './components/fx/Grain';
import { Nav } from './components/nav/Nav';
import { Overture } from './components/overture/Overture';
import { Strip } from './components/strip/Strip';
import { WorkIndex } from './components/work/WorkIndex';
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
      <Nav />

      <div id="smooth-wrapper">
        <main id="smooth-content">
          <Overture />
          <Strip />
          <WorkIndex
            id="pitch"
            title="Pitch Work"
            kind="pitch"
            blurb="Creative Concepts that were pitched to real clients."
            emptyLine="Being rebuilt. Back shortly."
          />
          <WorkIndex
            id="web"
            title="Web Work"
            kind="web"
            emptyLine="Being rebuilt. Back shortly."
          />
          <Fin />
        </main>
      </div>
    </>
  );
}
