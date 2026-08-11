import { Fragment, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { Project, ProjectImage } from '../../content/types';
import './detail.css';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
  onNext: () => void;
  nextTitle: string;
}

/**
 * Column spans on a twelve-column grid. Rows deliberately fall short of twelve
 * so the flow keeps breaking, leaving asymmetric air instead of a tidy matrix.
 */
const RHYTHM = [7, 4, 5, 6, 11, 4, 6, 5, 8, 3, 6, 5];

const spanAt = (index: number): number => RHYTHM[index % RHYTHM.length];

export function ProjectDetail({ project, onClose, onNext, nextTitle }: ProjectDetailProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const images = project.images;
  const asides = project.asides ?? [];

  useEffect(() => setLightbox(null), [project.id]);

  // keyboard: escape closes, arrows walk the lightbox
  useEffect(() => {
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        if (lightbox !== null) setLightbox(null);
        else onClose();
      }
      if (lightbox === null) return;
      if (event.key === 'ArrowRight') setLightbox((i) => ((i ?? 0) + 1) % images.length);
      if (event.key === 'ArrowLeft')
        setLightbox((i) => ((i ?? 0) - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, images.length, onClose]);

  // hold the page still behind the case study
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const active = lightbox === null ? null : images[lightbox];

  return createPortal(
    <div className="detail" role="dialog" aria-modal="true" aria-label={project.title}>
      <header className="detail-bar">
        <span className="detail-index mono-label">{project.index}</span>
        <button type="button" className="detail-close mono-label" onClick={onClose}>
          Close ✕
        </button>
      </header>

      <div className="detail-scroll">
        <div className="detail-head">
          <h2 className="detail-title display">{project.title}</h2>
          <dl className="detail-facts mono-label">
            <div>
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>
            {project.role && (
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>
          {project.tagline && <p className="detail-tagline">{project.tagline}</p>}
          {project.link && (
            <a
              className="detail-link mono-label"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              {project.link.replace(/^https?:\/\//, '').replace(/\/$/, '')} ↗
            </a>
          )}
        </div>

        {project.film && (
          <video
            className="detail-film"
            src={project.film.src}
            poster={project.film.poster}
            controls
            playsInline
            preload="none"
          />
        )}

        <div className="story">
          {images.map((image, i) => (
            <Fragment key={image.id}>
              {asides
                .filter((aside) => aside.at === i)
                .map((aside) => (
                  <aside key={aside.id} className="story-aside">
                    {aside.heading && <h3 className="story-aside-head mono-label">{aside.heading}</h3>}
                    <p className="story-aside-body">{aside.body}</p>
                  </aside>
                ))}

              <button
                type="button"
                className="story-cell"
                style={{ gridColumn: `span ${spanAt(i)}` }}
                onClick={() => setLightbox(i)}
              >
                <Tile image={image} />
              </button>
            </Fragment>
          ))}

          {asides
            .filter((aside) => aside.at >= images.length)
            .map((aside) => (
              <aside key={aside.id} className="story-aside">
                {aside.heading && <h3 className="story-aside-head mono-label">{aside.heading}</h3>}
                <p className="story-aside-body">{aside.body}</p>
              </aside>
            ))}
        </div>

        <button type="button" className="detail-next" onClick={onNext}>
          <span className="mono-label">Next project</span>
          <span className="detail-next-title display">{nextTitle}</span>
        </button>
      </div>

      {active && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <Tile image={active} full />
          <div className="lightbox-bar mono-label" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightbox((i) => ((i ?? 0) - 1 + images.length) % images.length)}
            >
              ←
            </button>
            <span>{active.alt}</span>
            <button
              type="button"
              onClick={() => setLightbox((i) => ((i ?? 0) + 1) % images.length)}
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>,
    document.body,
  );
}

/** A still, or a silent loop when the asset moves. */
function Tile({ image, full = false }: { image: ProjectImage; full?: boolean }) {
  if (image.loop) {
    return (
      <video
        src={image.loop}
        poster={image.src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={image.alt}
      />
    );
  }
  return <img src={full ? image.src : (image.thumb ?? image.src)} alt={image.alt} loading="lazy" />;
}
