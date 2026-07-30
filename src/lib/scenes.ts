export interface SceneDef {
  id: string;
  index: string;
  name: string;
}

export const SCENES: SceneDef[] = [
  { id: 'overture', index: '01', name: 'ARRIVAL' },
  { id: 'cut', index: '02', name: 'PROOF' },
  { id: 'signal', index: '03', name: 'METHOD' },
  { id: 'reels', index: '04', name: 'WORK' },
  { id: 'manifesto', index: '05', name: 'ORIGIN' },
  { id: 'craft', index: '06', name: 'PROCESS' },
  { id: 'fin', index: '07', name: 'NEXT' },
];

export const SCENE_EVENT = 'ohohpo:scene';

export const announceScene = (scene: SceneDef): void => {
  window.dispatchEvent(new CustomEvent<SceneDef>(SCENE_EVENT, { detail: scene }));
};
