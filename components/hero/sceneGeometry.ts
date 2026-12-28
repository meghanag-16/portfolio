/** Pure geometry for the hero scene: where every particle sits in each of the three states. */

export type Vec3 = [number, number, number];

export const PARTICLE_COUNT = 3200;
export const NODE_COUNT = 34;
export const PANEL = { width: 3.7, height: 2.5, radius: 0.16 } as const;

/** Heights of the bars in the panel, from left to right. */
export const PANEL_BARS = [0.34, 0.52, 0.44, 0.7, 0.6, 0.86, 1.04] as const;
export const barX = (index: number) => -0.72 + index * 0.27;
export const BAR_BASE = -0.92;

export interface SceneGeometry {
  scatter: Float32Array;
  network: Float32Array;
  panel: Float32Array;
  /** x: random seed, y: start delay from 0 to 1, z: size. */
  traits: Float32Array;
  nodes: Vec3[];
  edgePositions: Float32Array;
}

/** Small seeded generator, so that the scene is the same on every visit. */
function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createNodes(random: () => number): Vec3[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: NODE_COUNT }, (_, index): Vec3 => {
    const y = 1 - (2 * (index + 0.5)) / NODE_COUNT;
    const ring = Math.sqrt(1 - y * y);
    const angle = index * golden;
    const radius = 1.45 + random() * 0.5;
    return [Math.cos(angle) * ring * radius * 1.12, y * radius, Math.sin(angle) * ring * radius * 0.95];
  });
}

function createEdges(nodes: Vec3[]): [Vec3, Vec3][] {
  const edges = new Map<string, [Vec3, Vec3]>();
  nodes.forEach((from, index) => {
    nodes
      .map((to, target) => ({ to, target, distance: Math.hypot(to[0] - from[0], to[1] - from[1], to[2] - from[2]) }))
      .filter(({ target }) => target !== index)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3)
      .forEach(({ to, target }) => {
        edges.set(`${Math.min(index, target)}-${Math.max(index, target)}`, [from, to]);
      });
  });
  return [...edges.values()];
}

function pick<T>(list: readonly T[], random: () => number): T {
  return list[Math.floor(random() * list.length)] as T;
}

function panelPoint(random: () => number): Vec3 {
  const { width, height } = PANEL;
  const kind = random();

  if (kind < 0.5) {
    // Outline of the panel
    const distance = random() * 2 * (width + height);
    const jitter = (random() - 0.5) * 0.03;
    if (distance < width) return [distance - width / 2, height / 2 + jitter, 0.05];
    if (distance < width + height) return [width / 2 + jitter, distance - width - height / 2, 0.05];
    if (distance < 2 * width + height) return [distance - width - height - width / 2, -height / 2 + jitter, 0.05];
    return [-width / 2 + jitter, distance - 2 * width - height - height / 2, 0.05];
  }
  if (kind < 0.62) {
    // Line under the title bar
    return [(random() - 0.5) * width, height / 2 - 0.36, 0.06];
  }
  if (kind < 0.86) {
    // Sparks above the bars
    const index = Math.floor(random() * PANEL_BARS.length);
    const top = BAR_BASE + (PANEL_BARS[index] ?? 0.5);
    return [barX(index) + (random() - 0.5) * 0.16, top + random() * random() * 0.3, 0.12 + random() * 0.12];
  }
  // Loose points that keep floating around the panel
  const angle = random() * Math.PI * 2;
  const spread = 1.05 + random() * 0.4;
  return [Math.cos(angle) * width * 0.56 * spread, Math.sin(angle) * height * 0.6 * spread, (random() - 0.5) * 1.6];
}

export function createSceneGeometry(): SceneGeometry {
  const random = createRandom(16);
  const nodes = createNodes(random);
  const edges = createEdges(nodes);

  const scatter = new Float32Array(PARTICLE_COUNT * 3);
  const network = new Float32Array(PARTICLE_COUNT * 3);
  const panel = new Float32Array(PARTICLE_COUNT * 3);
  const traits = new Float32Array(PARTICLE_COUNT * 3);

  for (let index = 0; index < PARTICLE_COUNT; index += 1) {
    const offset = index * 3;

    // Loose data: a wide band that is denser on the left, where the flow starts
    const x = -2.9 + random() * random() * 5.6;
    const band = 0.55 + (x + 2.9) * 0.22;
    scatter.set([x, (random() + random() + random() - 1.5) * 1.5 * band + Math.sin(x * 1.3) * 0.5, (random() - 0.5) * 2.4], offset);

    const haloNode = nodes[index];
    if (haloNode) {
      // The first particles become the halos of the nodes
      network.set(haloNode, offset);
    } else if (random() < 0.62) {
      const [from, to] = pick(edges, random);
      const t = random();
      network.set(
        [0, 1, 2].map((axis) => (from[axis] ?? 0) + ((to[axis] ?? 0) - (from[axis] ?? 0)) * t + (random() - 0.5) * 0.035),
        offset,
      );
    } else {
      const node = pick(nodes, random);
      const angle = random() * Math.PI * 2;
      const lift = random() * 2 - 1;
      const ring = Math.sqrt(1 - lift * lift);
      const radius = 0.09 + random() * random() * 0.22;
      network.set(
        [node[0] + Math.cos(angle) * ring * radius, node[1] + lift * radius, node[2] + Math.sin(angle) * ring * radius],
        offset,
      );
    }

    panel.set(panelPoint(random), offset);
    traits.set([random(), Math.min(1, Math.max(0, (x + 2.9) / 5.6)) * 0.7 + random() * 0.3, haloNode ? 15 : 0.5 + random() * random() * 1.5], offset);
  }

  return { scatter, network, panel, traits, nodes, edgePositions: new Float32Array(edges.flat(2)) };
}
