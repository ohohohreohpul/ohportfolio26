import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from '../../lib/gsapSetup';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { DEFAULT_PROJECTS } from '../../content/defaultProjects';
import { projectKind, type ProjectKind } from '../../content/types';
import { ProjectDetail } from './ProjectDetail';
import './work.css';

interface WorkIndexProps {
  /** anchor id, e.g. 'work' */
  id: string;
  title: string;
  /** one quiet line under the title; omit for none */
  blurb?: string;
  kind: ProjectKind;
  /** shown in place of the rows while the section is still empty */
  emptyLine?: string;
}

/** How many thumbnails preview a project in an index row. */
const STRIP_LENGTH = 6;

/** One editorial row per project, each opening into a full case study. */
export function WorkIndex({ id, title, blurb, kind, emptyLine }: WorkIndexProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  const projects = useMemo(
    () => DEFAULT_PROJECTS.filter((project) => projectKind(project) === kind),
    [kind],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.work-row').forEach((row) => {
        gsap.from(row, {
          opacity: 0,
          y: 60,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: row, start: 'top 88%' },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [reducedMotion, projects.length]);

  const openIndex = projects.findIndex((project) => project.id === openId);
  const open = openIndex >= 0 ? projects[openIndex] : null;
  const next = projects[(openIndex + 1) % projects.length];

  return (
    <section ref={rootRef} id={id} className="work" aria-labelledby={`${id}-title`}>
      <header className="work-head">
        <div>
          <h2 id={`${id}-title`} className="work-title display">
            {title}
          </h2>
          {blurb && <p className="work-blurb mono-label">{blurb}</p>}
        </div>
      </header>

      {projects.length === 0 ? (
        <p className="work-empty mono-label">{emptyLine ?? 'Nothing published here yet.'}</p>
      ) : (
        <ol className="work-list">
          {projects.map((project) => (
            <li key={project.id} className="work-row">
              <button
                type="button"
                className="work-open"
                onClick={() => setOpenId(project.id)}
                aria-label={`Open ${project.title}`}
              >
                <span className="work-name display">{project.title}</span>

                <span className="work-strip" aria-hidden>
                  {project.images.slice(0, STRIP_LENGTH).map((image) => (
                    <img key={image.id} src={image.thumb ?? image.src} alt="" loading="lazy" />
                  ))}
                </span>

                <span className="work-cue mono-label">{project.images.length} →</span>
              </button>
            </li>
          ))}
        </ol>
      )}

      {open && next && (
        <ProjectDetail
          project={open}
          nextTitle={next.title}
          onClose={() => setOpenId(null)}
          onNext={() => setOpenId(next.id)}
        />
      )}
    </section>
  );
}
