import { useRef, useState } from 'react';
import { useMotionValue, useSpring } from 'motion/react';
import { REELS, type Reel } from './reels';
import { WorkRow } from './WorkRow';
import { PreviewPanel } from './PreviewPanel';
import { Lightbox } from './Lightbox';
import './work.css';

const PREVIEW_SPRING = { stiffness: 240, damping: 26, mass: 0.8 };

/** SCN 02 — SELECTED REELS. Hover a row to project its stills; click to screen. */
export function Work() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hovered, setHovered] = useState<Reel | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [screening, setScreening] = useState<Reel | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const panelX = useSpring(pointerX, PREVIEW_SPRING);
  const panelY = useSpring(pointerY, PREVIEW_SPRING);

  const onPointerMove = (event: React.PointerEvent): void => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  };

  const previewReel = hovered && hovered.id !== expandedId ? hovered : null;

  return (
    <section
      ref={sectionRef}
      id="reels"
      className="work scene"
      data-scene-id="reels"
      aria-label="Selected work"
      onPointerMove={onPointerMove}
    >
      <header className="work-header">
        <p className="mono-label">SCN 04 — SELECTED STORIES</p>
        <p className="mono-label work-header-meta">OPEN A TITLE TO SEE HOW THE IDEA BECAME AN IMAGE</p>
      </header>

      <ul className="work-list">
        {REELS.map((reel) => (
          <WorkRow
            key={reel.id}
            reel={reel}
            isExpanded={expandedId === reel.id}
            onToggle={() => setExpandedId((current) => (current === reel.id ? null : reel.id))}
            onHover={setHovered}
            onScreen={setScreening}
          />
        ))}
      </ul>

      <PreviewPanel reel={previewReel} x={panelX} y={panelY} />

      {screening && (
        <Lightbox
          films={screening.films}
          title={`${screening.index} — ${screening.title}`}
          onClose={() => setScreening(null)}
        />
      )}
    </section>
  );
}
