import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import type { Film } from './reels';
import './lightbox.css';

interface LightboxProps {
  films: Film[];
  title: string;
  onClose: () => void;
}

/** Fullscreen projector: screens a reel's films, always in color. */
export function Lightbox({ films, title, onClose }: LightboxProps) {
  const [active, setActive] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') setActive((i) => (i + 1) % films.length);
      if (event.key === 'ArrowLeft') setActive((i) => (i - 1 + films.length) % films.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [films.length, onClose]);

  const film = films[active];

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="lightbox"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} — screening`}
      >
        <div className="lightbox-bars" aria-hidden />
        <motion.div
          className="lightbox-stage"
          initial={{ scale: 0.94, y: 12 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="lightbox-slate mono-label">
            <span>{title}</span>
            <span>
              {String(active + 1).padStart(2, '0')} / {String(films.length).padStart(2, '0')}
            </span>
          </div>

          <video
            ref={videoRef}
            key={film.src}
            className="lightbox-video"
            src={film.src}
            poster={film.poster}
            autoPlay
            controls
            loop
            playsInline
          />

          <div className="lightbox-foot mono-label">
            <span className="lightbox-title">{film.label}</span>
            <button type="button" className="lightbox-close" data-cursor="CLOSE" onClick={onClose}>
              CLOSE ✕
            </button>
          </div>

          {films.length > 1 && (
            <div className="lightbox-strip">
              {films.map((f, i) => (
                <button
                  type="button"
                  key={f.src}
                  className={`lightbox-chip${i === active ? ' is-active' : ''}`}
                  data-cursor="CUE"
                  onClick={() => setActive(i)}
                >
                  <img src={f.poster} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}
