export interface ProjectImage {
  id: string;
  /** absolute path, http(s) URL, or data: URL from an upload */
  src: string;
  /** optional lighter version for grids; falls back to src */
  thumb?: string;
  alt: string;
  /** when set, the tile plays this silent loop and the still becomes its poster */
  loop?: string;
}

/** A line of campaign thinking, dropped into the image flow at `at`. */
export interface ProjectAside {
  id: string;
  /** index in `images` this aside is placed before */
  at: number;
  heading?: string;
  body: string;
}

/**
 * Which index a project belongs to. `pitch` covers rebuilds of NDA-bound work —
 * the concept as pitched, not the delivered campaign. `web` is sites and apps.
 */
export type ProjectKind = 'pitch' | 'client' | 'web';

/** The film that opens a case study. Has a voice-over, so it never autoplays. */
export interface ProjectFilm {
  src: string;
  poster: string;
}

export interface Project {
  id: string;
  /** which index it shows up in; absent means client work */
  kind?: ProjectKind;
  /** small label above the title, e.g. "01" */
  index: string;
  title: string;
  client: string;
  year: string;
  /** what Oh actually did on it */
  role?: string;
  /** live site, for web work */
  link?: string;
  /** the line revealed on hover — the creative concept in one breath */
  tagline: string;
  /** optional longer note shown under the tagline */
  note: string;
  /** optional hero film for the case study */
  film?: ProjectFilm;
  images: ProjectImage[];
  /** campaign thinking woven through the images */
  asides?: ProjectAside[];
}

export const projectKind = (project: Project): ProjectKind =>
  project.kind === 'pitch' || project.kind === 'web' ? project.kind : 'client';

export const createId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const emptyProject = (index: number): Project => ({
  id: createId(),
  index: String(index).padStart(2, '0'),
  title: 'NEW PROJECT',
  client: 'CLIENT',
  year: new Date().getFullYear().toString(),
  tagline: 'The one-line idea goes here.',
  note: '',
  images: [],
});
