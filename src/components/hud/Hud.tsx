import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../../lib/gsapSetup';
import { SCRAMBLE_POOL } from '../../lib/glyphs';
import { SCENE_EVENT, SCENES, type SceneDef } from '../../lib/scenes';
import { scrollToSection } from '../../lib/smoother';
import { useScrambleHover } from '../../hooks/useScrambleHover';
import './hud.css';

const FPS = 24;

const formatTimecode = (frames: number): string => {
  const ff = frames % FPS;
  const totalSeconds = Math.floor(frames / FPS);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;
  const hh = Math.floor(totalSeconds / 3600);
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
};

function NavLink({ scene }: { scene: SceneDef }) {
  const { ref, play } = useScrambleHover<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      href={`#${scene.id}`}
      data-cursor="CUT TO"
      onPointerEnter={play}
      onClick={(event) => {
        event.preventDefault();
        scrollToSection(`#${scene.id}`);
      }}
    >
      {scene.name}
    </a>
  );
}

/** Persistent viewfinder chrome: brand, nav, timecode, scene slate, progress. */
export function Hud() {
  const timecodeRef = useRef<HTMLSpanElement | null>(null);
  const sceneRef = useRef<HTMLSpanElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [scene, setScene] = useState<SceneDef>(SCENES[0]);

  // running 24fps timecode — writes straight to the DOM, no re-renders
  useEffect(() => {
    let rafId = 0;
    const startedAt = performance.now();
    const tick = (now: number): void => {
      const frames = Math.floor(((now - startedAt) / 1000) * FPS);
      if (timecodeRef.current) timecodeRef.current.textContent = formatTimecode(frames);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // scene slate updates arrive from scroll triggers in App
  useEffect(() => {
    const onScene = (event: Event): void => {
      const next = (event as CustomEvent<SceneDef>).detail;
      setScene(next);
      if (sceneRef.current) {
        gsap.fromTo(
          sceneRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            scrambleText: { text: `SCN ${next.index} — ${next.name}`, chars: SCRAMBLE_POOL, speed: 2 },
          },
        );
      }
    };
    window.addEventListener(SCENE_EVENT, onScene);
    return () => window.removeEventListener(SCENE_EVENT, onScene);
  }, []);

  // page progress bar
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: () => ScrollTrigger.maxScroll(window),
      onUpdate: (self) => {
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${self.progress})`;
        }
      },
    });
    return () => trigger.kill();
  }, []);

  return (
    <header className="hud" aria-label="Site chrome">
      <div className="hud-corner hud-corner--tl">
        <button
          type="button"
          className="hud-brand mono-label"
          data-cursor="REWIND"
          onClick={() => scrollToSection('#overture')}
        >
          OH<sup>®</sup> — オ
        </button>
      </div>

      <nav className="hud-corner hud-corner--tc mono-label" aria-label="Scenes">
        {SCENES.slice(1).map((item) => (
          <NavLink key={item.id} scene={item} />
        ))}
      </nav>

      <div className="hud-corner hud-corner--tr mono-label">
        <span className="hud-rec" aria-hidden />
        REC <span ref={timecodeRef} className="hud-timecode">00:00:00:00</span>
      </div>

      <div className="hud-corner hud-corner--bl mono-label" aria-hidden>
        HAMBURG · 53.5°N 10.0°E · MOSTLY CLOUDY
      </div>

      <div className="hud-corner hud-corner--br mono-label" aria-live="polite">
        <span ref={sceneRef}>{`SCN ${scene.index} — ${scene.name}`}</span>
      </div>

      <div className="hud-progress" aria-hidden>
        <div ref={progressRef} className="hud-progress-bar" />
      </div>
    </header>
  );
}
