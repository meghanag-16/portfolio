/** The loop of the hero scene, in seconds. */
const TIMELINE = {
  gather: { start: 0.6, end: 4.2 },
  assemble: { start: 6.6, end: 10 },
  release: { start: 16, end: 19 },
  length: 19.4,
} as const;

export interface SceneState {
  /** Loose data to network, 0 to 1. */
  gather: number;
  /** Network to panel, 0 to 1. */
  assemble: number;
  /** Panel back to loose data, 0 to 1. */
  release: number;
}

function progress(time: number, { start, end }: { start: number; end: number }): number {
  return Math.min(1, Math.max(0, (time - start) / (end - start)));
}

export function getSceneState(elapsed: number): SceneState {
  const time = elapsed % TIMELINE.length;
  return {
    gather: progress(time, TIMELINE.gather),
    assemble: progress(time, TIMELINE.assemble),
    release: progress(time, TIMELINE.release),
  };
}

export function smooth(value: number, from = 0, to = 1): number {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}
