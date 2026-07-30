import { motion, AnimatePresence, type MotionValue } from 'motion/react';
import type { Reel } from './reels';

interface PreviewPanelProps {
  reel: Reel | null;
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/** Cursor-chasing "dailies" monitor showing the reel's hero still. */
export function PreviewPanel({ reel, x, y }: PreviewPanelProps) {
  const still = reel?.stills[0];

  return (
    <AnimatePresence>
      {reel && still && (
        <motion.div
          className="work-preview"
          style={{ x, y }}
          initial={{ opacity: 0, scale: 0.82, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.9, rotate: 2 }}
          transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          aria-hidden
        >
          <div className="work-preview-bar mono-label">
            <span>{reel.index}</span>
            <span>{reel.films.length > 0 ? 'DAILIES' : 'STILLS'}</span>
            <span>{reel.year}</span>
          </div>
          <div className="work-preview-frame">
            <img className="work-preview-img" src={still.src} alt="" loading="lazy" />
            <span className="work-preview-scan" aria-hidden />
          </div>
          <div className="work-preview-bar mono-label">
            <span>{reel.films.length > 0 ? '▶ CLICK TO SCREEN' : 'CLICK TO OPEN'}</span>
            <span>{reel.pattern.toUpperCase()}.SEQ</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
