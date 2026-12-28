"use client";

import { PerformanceMonitor, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import {
  BAR_BASE,
  PANEL,
  PANEL_BARS,
  PARTICLE_COUNT,
  barX,
  createSceneGeometry,
  type SceneGeometry,
  type Vec3,
} from "./sceneGeometry";
import { getSceneState, smooth, type SceneState } from "./sceneTimeline";

const CYAN = "#00F0FF";
const VIOLET = "#7000FF";

interface HeroSceneProps {
  /** False while the hero is off screen, the tab is hidden or the visitor paused it. */
  running: boolean;
  onReady: () => void;
  onLost: () => void;
}

export default function HeroScene({ running, onReady, onLost }: HeroSceneProps) {
  const [pixelRatio, setPixelRatio] = useState(1.75);

  return (
    <Canvas
      aria-hidden="true"
      className="cursor-grab active:cursor-grabbing"
      flat
      dpr={[1, pixelRatio]}
      frameloop={running ? "always" : "never"}
      camera={{ position: [0, 0, 8.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      // Vertical swipes always scroll the page. Only sideways drags reach the scene.
      style={{ touchAction: "pan-y" }}
      onCreated={({ gl }) => {
        gl.domElement.style.touchAction = "pan-y";
        gl.domElement.addEventListener("webglcontextlost", onLost, { once: true });
      }}
    >
      <PerformanceMonitor onDecline={() => setPixelRatio(1)} />
      <Stage onReady={onReady} />
    </Canvas>
  );
}

function Stage({ onReady }: { onReady: () => void }) {
  const geometry = useMemo(() => createSceneGeometry(), []);
  const state = useRef<SceneState>({ gather: 0, assemble: 0, release: 0 });
  const elapsed = useRef(0);
  const frames = useRef(0);

  useFrame((_, delta) => {
    // Capped, so that the scene continues where it stopped after a pause.
    elapsed.current += Math.min(delta, 0.05);
    state.current = getSceneState(elapsed.current);
    frames.current += 1;
    if (frames.current === 2) onReady();
  }, -1);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.5} />
      <pointLight position={[-3.2, 1.8, 2.4]} intensity={60} color={VIOLET} />
      <pointLight position={[2.8, -2.2, 2.6]} intensity={14} color={CYAN} />
      <Glow state={state} />
      <Rig>
        <Particles geometry={geometry} state={state} elapsed={elapsed} />
        <Network geometry={geometry} state={state} />
        <Panel state={state} />
      </Rig>
    </>
  );
}

/** Cursor parallax and drag rotation. After a drag the scene turns back to the front by itself. */
function Rig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const canvas = useThree((three) => three.gl.domElement);
  const motion = useRef({ pointerX: 0, pointerY: 0, dragX: 0, dragY: 0, dragging: false, time: 0 });

  useEffect(() => {
    const current = motion.current;
    let lastX = 0;
    let lastY = 0;

    const onMove = (event: PointerEvent) => {
      if (current.dragging) {
        current.dragY = THREE.MathUtils.clamp(current.dragY + (event.clientX - lastX) * 0.008, -2.6, 2.6);
        if (event.pointerType === "mouse") {
          current.dragX = THREE.MathUtils.clamp(current.dragX + (event.clientY - lastY) * 0.006, -0.8, 0.8);
        }
        lastX = event.clientX;
        lastY = event.clientY;
      } else if (event.pointerType === "mouse") {
        current.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
        current.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
      }
    };
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      current.dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    };
    const onEnd = () => {
      current.dragging = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onEnd);
    canvas.addEventListener("pointercancel", onEnd);
    return () => {
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onEnd);
      canvas.removeEventListener("pointercancel", onEnd);
    };
  }, [canvas]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const current = motion.current;
    const step = Math.min(delta, 0.05);
    current.time += step;
    if (!current.dragging) {
      current.dragX = THREE.MathUtils.damp(current.dragX, 0, 0.9, step);
      current.dragY = THREE.MathUtils.damp(current.dragY, 0, 0.9, step);
    }
    const { rotation, position } = group.current;
    const sway = Math.sin(current.time * 0.35) * 0.16;
    rotation.y = THREE.MathUtils.damp(rotation.y, -0.3 + sway + current.pointerX * 0.28 + current.dragY, 6, step);
    rotation.x = THREE.MathUtils.damp(rotation.x, 0.1 + current.pointerY * 0.16 + current.dragX, 6, step);
    position.y = Math.sin(current.time * 0.8) * 0.06;
  });

  return <group ref={group}>{children}</group>;
}

const particleVertexShader = /* glsl */ `
  attribute vec3 aNetwork;
  attribute vec3 aPanel;
  attribute vec3 aTraits;
  uniform float uGather;
  uniform float uAssemble;
  uniform float uRelease;
  uniform float uTime;
  uniform float uScale;
  varying float vAlpha;
  varying float vTint;

  // Each particle starts a little later than the one before it, which makes the change flow.
  float staged(float progress, float delay) {
    float t = clamp(progress * 1.7 - delay * 0.7, 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  void main() {
    float seed = aTraits.x;
    float gather = staged(uGather, aTraits.y);
    float assemble = staged(uAssemble, aTraits.y);
    float release = staged(uRelease, aTraits.y);

    vec3 loose = position;
    loose.x += sin(uTime * 0.25 + seed * 40.0) * 0.18;
    loose.y += sin(uTime * 0.6 + position.x * 1.4 + seed * 6.0) * 0.14;
    loose.z += cos(uTime * 0.4 + seed * 30.0) * 0.14;

    vec3 place = mix(loose, aNetwork, gather);
    place = mix(place, aPanel, assemble);
    place = mix(place, loose, release);

    // Curve the path while a particle travels
    float travel = gather * (1.0 - gather) + assemble * (1.0 - assemble) + release * (1.0 - release);
    float angle = seed * 6.2831 + uTime * 0.6;
    place += vec3(cos(angle), sin(angle * 1.3), sin(angle)) * travel * 1.5;

    vec4 view = modelViewMatrix * vec4(place, 1.0);
    gl_Position = projectionMatrix * view;

    float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + seed * 60.0);
    float settled = assemble * (1.0 - release);
    gl_PointSize = aTraits.z * uScale * mix(1.0, 0.72, settled) * (1.0 + travel * 1.6) / -view.z;
    vAlpha = twinkle * mix(0.62, 0.85, max(gather, settled) * (1.0 - release)) + travel * 0.6;
    // Large particles are the soft halos around the nodes
    vAlpha *= aTraits.z > 4.0 ? 0.3 * max(gather * (1.0 - assemble), 0.12) : 1.0;
    // Fade out before the edge of the picture
    vec2 edge = abs(gl_Position.xy / gl_Position.w);
    vAlpha *= smoothstep(1.0, 0.72, edge.x) * smoothstep(1.0, 0.72, edge.y);
    vTint = clamp(gather * (0.35 + seed * 0.65) + travel, 0.0, 1.0) * (1.0 - release * 0.6);
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform vec3 uCool;
  uniform vec3 uBright;
  varying float vAlpha;
  varying float vTint;

  void main() {
    float distanceToCentre = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.05, distanceToCentre);
    disc *= disc;
    if (disc < 0.01) discard;
    gl_FragColor = vec4(mix(uCool, uBright, vTint), disc * vAlpha);
    #include <colorspace_fragment>
  }
`;

interface AnimatedProps {
  state: RefObject<SceneState>;
}

function Particles({ geometry, state, elapsed }: AnimatedProps & { geometry: SceneGeometry; elapsed: RefObject<number> }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uGather: { value: 0 },
      uAssemble: { value: 0 },
      uRelease: { value: 0 },
      uTime: { value: 0 },
      uScale: { value: 1 },
      uCool: { value: new THREE.Color("#B9C6E8") },
      uBright: { value: new THREE.Color(CYAN) },
    }),
    [],
  );

  useFrame(({ gl, size }) => {
    const values = material.current?.uniforms;
    if (!values?.uGather || !values.uAssemble || !values.uRelease || !values.uTime || !values.uScale) return;
    values.uGather.value = state.current.gather;
    values.uAssemble.value = state.current.assemble;
    values.uRelease.value = state.current.release;
    values.uTime.value = elapsed.current;
    values.uScale.value = (size.height / 640) * gl.getPixelRatio() * 42;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[geometry.scatter, 3]} count={PARTICLE_COUNT} />
        <bufferAttribute attach="attributes-aNetwork" args={[geometry.network, 3]} />
        <bufferAttribute attach="attributes-aPanel" args={[geometry.panel, 3]} />
        <bufferAttribute attach="attributes-aTraits" args={[geometry.traits, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Network({ geometry, state }: AnimatedProps & { geometry: SceneGeometry }) {
  const nodes = useRef<THREE.InstancedMesh>(null);
  const lines = useRef<THREE.LineBasicMaterial>(null);
  const helper = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!nodes.current || !lines.current) return;
    const { gather, assemble } = state.current;
    const mesh = nodes.current;
    geometry.nodes.forEach(([x, y, z], index) => {
      const delay = (index / geometry.nodes.length) * 0.25;
      const size = smooth(gather, 0.5 + delay, 0.8 + delay) * (1 - smooth(assemble, 0.1 + delay, 0.45 + delay));
      helper.position.set(x, y, z);
      helper.scale.setScalar(size * (0.07 + (index % 5) * 0.012) + 0.0001);
      helper.updateMatrix();
      mesh.setMatrixAt(index, helper.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    lines.current.opacity = smooth(gather, 0.65, 1) * (1 - smooth(assemble, 0, 0.35)) * 0.4;
  });

  return (
    <>
      <instancedMesh ref={nodes} args={[undefined, undefined, geometry.nodes.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 20, 14]} />
        <meshStandardMaterial color="#8FE9F2" emissive={CYAN} emissiveIntensity={0.45} roughness={0.35} />
      </instancedMesh>
      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[geometry.edgePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={lines} color={CYAN} transparent opacity={0} depthWrite={false} />
      </lineSegments>
    </>
  );
}

interface PanelPart {
  position: Vec3;
  size: Vec3;
  color: string;
  glow?: number;
}

/** The fixed parts of the floating interface: title bar, side menu, rows and cards. */
const PANEL_PARTS: PanelPart[] = [
  { position: [-1.62, 1.07, 0.07], size: [0.08, 0.08, 0.03], color: CYAN, glow: 0.8 },
  { position: [-1.48, 1.07, 0.07], size: [0.08, 0.08, 0.03], color: "#59607A" },
  { position: [-1.34, 1.07, 0.07], size: [0.08, 0.08, 0.03], color: "#59607A" },
  { position: [1.28, 1.07, 0.07], size: [0.72, 0.1, 0.03], color: "#3A4058" },
  { position: [-1.4, 0.62, 0.07], size: [0.5, 0.1, 0.03], color: CYAN, glow: 0.5 },
  { position: [-1.46, 0.38, 0.07], size: [0.38, 0.07, 0.03], color: "#59607A" },
  { position: [-1.42, 0.18, 0.07], size: [0.46, 0.07, 0.03], color: "#59607A" },
  { position: [-1.49, -0.02, 0.07], size: [0.32, 0.07, 0.03], color: "#59607A" },
  { position: [-1.44, -0.22, 0.07], size: [0.42, 0.07, 0.03], color: "#59607A" },
  { position: [-0.44, 0.52, 0.12], size: [0.72, 0.4, 0.05], color: "#2A2F45" },
  { position: [0.4, 0.52, 0.12], size: [0.72, 0.4, 0.05], color: "#2A2F45" },
  { position: [1.24, 0.52, 0.2], size: [0.72, 0.4, 0.05], color: "#2A2F45" },
  { position: [-0.57, 0.56, 0.16], size: [0.34, 0.09, 0.03], color: "#F2F3F7", glow: 0.3 },
  { position: [0.27, 0.56, 0.16], size: [0.34, 0.09, 0.03], color: "#F2F3F7", glow: 0.3 },
  { position: [1.11, 0.56, 0.24], size: [0.34, 0.09, 0.03], color: CYAN, glow: 0.8 },
  { position: [1.44, -0.3, 0.07], size: [0.4, 0.07, 0.03], color: "#59607A" },
  { position: [1.4, -0.5, 0.07], size: [0.32, 0.07, 0.03], color: "#59607A" },
  { position: [1.44, -0.7, 0.07], size: [0.4, 0.07, 0.03], color: "#59607A" },
];

function Panel({ state }: AnimatedProps) {
  const group = useRef<THREE.Group>(null);
  const parts = useRef<THREE.Group>(null);
  const bars = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!group.current || !parts.current || !bars.current) return;
    const { assemble, release } = state.current;
    const visible = smooth(assemble, 0.5, 0.88) * (1 - smooth(release, 0, 0.3));
    group.current.visible = visible > 0.002;
    if (!group.current.visible) return;

    group.current.scale.setScalar(0.94 + visible * 0.06);
    group.current.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
        const limit = child.name === "glass" ? 0.86 : 1;
        child.material.opacity = visible * limit;
      }
    });
    parts.current.children.forEach((part, index) => {
      const pop = smooth(assemble, 0.6 + index * 0.012, 0.8 + index * 0.012);
      part.scale.setScalar(Math.max(0.001, pop));
    });
    bars.current.children.forEach((bar, index) => {
      const grow = Math.max(0.001, smooth(assemble, 0.68 + index * 0.025, 0.84 + index * 0.025));
      const height = (PANEL_BARS[index] ?? 0.5) * grow;
      bar.scale.y = height;
      bar.position.y = BAR_BASE + height / 2;
    });
  });

  return (
    <group ref={group} visible={false}>
      <RoundedBox name="glass" args={[PANEL.width, PANEL.height, 0.08]} radius={0.04} smoothness={3}>
        <meshStandardMaterial color="#151624" metalness={0.35} roughness={0.32} transparent opacity={0} />
      </RoundedBox>
      <group ref={parts}>
        {PANEL_PARTS.map(({ position, size, color, glow = 0 }) => (
          <RoundedBox
            key={position.join()}
            args={size}
            radius={Math.min(size[1], size[2]) * 0.45}
            smoothness={2}
            position={position}
          >
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glow} roughness={0.5} transparent opacity={0} />
          </RoundedBox>
        ))}
      </group>
      <group ref={bars}>
        {PANEL_BARS.map((height, index) => (
          <mesh key={height} position={[barX(index), BAR_BASE, 0.14]}>
            <boxGeometry args={[0.16, 1, 0.12]} />
            <meshStandardMaterial
              color={CYAN}
              emissive={CYAN}
              emissiveIntensity={0.18 + index * 0.07}
              roughness={0.35}
              transparent
              opacity={0}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const glowVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const glowFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec2 vUv;
  void main() {
    float falloff = smoothstep(0.5, 0.0, length(vUv - 0.5));
    gl_FragColor = vec4(uColor, falloff * falloff * uStrength);
    #include <colorspace_fragment>
  }
`;

/** Soft violet light behind the scene, strongest while the network or the panel is formed. */
function Glow({ state }: AnimatedProps) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uColor: { value: new THREE.Color(VIOLET) }, uStrength: { value: 0.3 } }), []);

  useFrame(() => {
    const strength = material.current?.uniforms.uStrength;
    if (!strength) return;
    const { gather, release } = state.current;
    strength.value = 0.3 + smooth(gather) * (1 - smooth(release)) * 0.32;
  });

  return (
    <mesh position={[-0.2, 0, -2.6]}>
      <planeGeometry args={[7.4, 7.4]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={glowVertexShader}
        fragmentShader={glowFragmentShader}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
