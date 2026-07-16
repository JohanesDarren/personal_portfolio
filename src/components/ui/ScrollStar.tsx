'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree, type RootState } from '@react-three/fiber';
import * as THREE from 'three';

// Extend JSX.IntrinsicElements with R3F's Three.js element types
import type { ThreeElements } from '@react-three/fiber';
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

// =============================================
// Shared Scroll State (module-level, avoids re-renders)
// =============================================
const scrollState = {
  progress: 0,
  velocity: 0,
};

// =============================================
// Constants
// =============================================
const PARTICLE_COUNT = 60;
const LERP_SPEED = 0.035;

// =============================================
// Scroll Listener — Reads scroll into shared ref
// =============================================
function ScrollListener() {
  useEffect(() => {
    let prev = 0;

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      scrollState.velocity = p - prev;
      scrollState.progress = p;
      prev = p;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return null;
}

// =============================================
// Glowing 3D Star
// =============================================
function Star({ posRef }: { posRef: React.MutableRefObject<THREE.Vector3> }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Sprite>(null!);
  const { viewport } = useThree();

  const currentPos = useRef(new THREE.Vector3());
  const initialized = useRef(false);
  const time = useRef(0);

  // Procedural radial glow texture — brighter, wider
  const glowTexture = useMemo(() => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.15, 'rgba(255,255,255,0.6)');
    g.addColorStop(0.4, 'rgba(255,255,255,0.15)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.03)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((_state: RootState, delta: number) => {
    if (!meshRef.current) return;
    time.current += delta;

    const progress = scrollState.progress;
    const speed = Math.abs(scrollState.velocity);

    // --- Y: Map scroll progress to top-to-bottom ---
    const margin = 0.8;
    const targetY = THREE.MathUtils.lerp(
      viewport.height / 2 - margin,
      -(viewport.height / 2 - margin),
      progress
    );

    // --- X: Wander randomly side-to-side across the full viewport ---
    // Layer multiple sine waves at different frequencies for organic, non-repetitive motion
    const wanderX =
      Math.sin(time.current * 0.4) * (viewport.width * 0.25) +
      Math.sin(time.current * 0.7 + 1.3) * (viewport.width * 0.12) +
      Math.cos(time.current * 0.2 + 0.7) * (viewport.width * 0.08);
    const targetX = wanderX;

    // Snap to target on first frame (no lerp lag at load)
    if (!initialized.current) {
      currentPos.current.set(targetX, targetY, 0);
      initialized.current = true;
    }

    // --- Lerp interpolation for buttery-smooth tracking ---
    currentPos.current.x += (targetX - currentPos.current.x) * 0.02;
    currentPos.current.y += (targetY - currentPos.current.y) * LERP_SPEED;

    // Micro-float idle animation
    const fx = Math.sin(time.current * 1.5) * 0.15;
    const fy = Math.cos(time.current * 1.1) * 0.1;
    const fz = Math.sin(time.current * 0.6) * 0.05;

    meshRef.current.position.set(
      currentPos.current.x + fx,
      currentPos.current.y + fy,
      fz
    );

    // Share position with particle emitter
    posRef.current.copy(meshRef.current.position);

    // Rotation: idle spin + scroll-reactive boost
    meshRef.current.rotation.y += delta * (0.8 + speed * 20);
    meshRef.current.rotation.x += delta * 0.4;
    meshRef.current.rotation.z += delta * 0.3;

    // Subtle scale pulse when scrolling fast
    const targetScale = 1 + Math.min(speed * 5, 0.5);
    const s = THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.08);
    meshRef.current.scale.setScalar(s);

    // Glow sprite tracks the star
    if (glowRef.current) {
      glowRef.current.position.copy(meshRef.current.position);
      glowRef.current.scale.setScalar((1.0 + Math.min(speed * 6, 1.5)) * s);
    }
  });

  return (
    <>
      {/* The crystal-shaped star */}
      <mesh ref={meshRef}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>

      {/* Big, bright radial glow sprite */}
      <sprite ref={glowRef}>
        <spriteMaterial
          map={glowTexture}
          transparent
          opacity={0.6}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>
    </>
  );
}

// =============================================
// Particle Trail — Custom shader for per-particle
// alpha and size with additive blending
// =============================================
function Particles({ posRef }: { posRef: React.MutableRefObject<THREE.Vector3> }) {
  const pointsRef = useRef<THREE.Points>(null!);

  // Stable typed arrays (persist across renders via useMemo)
  const positions = useMemo(() => new Float32Array(PARTICLE_COUNT * 3), []);
  const sizes = useMemo(() => new Float32Array(PARTICLE_COUNT), []);
  const opacities = useMemo(() => new Float32Array(PARTICLE_COUNT), []);
  const lifetimes = useMemo(() => new Float32Array(PARTICLE_COUNT), []);
  const velocities = useMemo(
    () => Array.from({ length: PARTICLE_COUNT }, () => new THREE.Vector3()),
    []
  );

  const nextIdx = useRef(0);
  const emitTimer = useRef(0);

  // Custom ShaderMaterial: round, soft-edged spark with per-particle opacity
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          attribute float aSize;
          attribute float aOpacity;
          varying float vOpacity;
          void main() {
            vOpacity = aOpacity;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * (150.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          varying float vOpacity;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float a = smoothstep(0.5, 0.0, d) * vOpacity;
            gl_FragColor = vec4(1.0, 1.0, 1.0, a);
          }
        `,
      }),
    []
  );

  // Attach buffer attributes imperatively (most reliable for R3F + TS)
  useEffect(() => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aOpacity', new THREE.BufferAttribute(opacities, 1));
  }, [positions, sizes, opacities]);

  useFrame((_state: RootState, delta: number) => {
    if (!pointsRef.current) return;

    emitTimer.current += delta;
    const speed = Math.abs(scrollState.velocity);

    // Emit faster when scrolling, slower when idle
    const rate = speed > 0.0005 ? 0.015 : 0.04;

    if (emitTimer.current >= rate) {
      emitTimer.current = 0;
      const i = nextIdx.current % PARTICLE_COUNT;
      nextIdx.current++;

      const sp = posRef.current;
      positions[i * 3] = sp.x + (Math.random() - 0.5) * 0.08;
      positions[i * 3 + 1] = sp.y + (Math.random() - 0.5) * 0.08;
      positions[i * 3 + 2] = sp.z + (Math.random() - 0.5) * 0.08;

      velocities[i].set(
        (Math.random() - 0.5) * 0.25,
        (Math.random() - 0.5) * 0.25,
        (Math.random() - 0.5) * 0.1
      );

      lifetimes[i] = 1.0;
      sizes[i] = 0.3 + Math.random() * 1.2;
    }

    // Update every particle each frame
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (lifetimes[i] <= 0) {
        opacities[i] = 0;
        continue;
      }
      lifetimes[i] -= delta * 0.7;

      positions[i * 3] += velocities[i].x * delta;
      positions[i * 3 + 1] += velocities[i].y * delta;
      positions[i * 3 + 2] += velocities[i].z * delta;

      velocities[i].multiplyScalar(0.97); // drag
      opacities[i] = Math.max(0, lifetimes[i] * 0.8);
      sizes[i] *= 0.997; // shrink
    }

    // Flag GPU re-upload (guard against race with useEffect)
    const geo = pointsRef.current.geometry;
    if (geo.attributes.position) geo.attributes.position.needsUpdate = true;
    if (geo.attributes.aSize) (geo.attributes.aSize as THREE.BufferAttribute).needsUpdate = true;
    if (geo.attributes.aOpacity) (geo.attributes.aOpacity as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <points ref={pointsRef} material={material}>
      <bufferGeometry />
    </points>
  );
}

// =============================================
// Main Canvas Overlay — Fixed, transparent, non-interactive
// =============================================
export default function ScrollStar() {
  const starPos = useRef(new THREE.Vector3(3, 3, 0));

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 30 }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 1.5]} // Cap DPR for performance on retina
        gl={{
          alpha: true, // Transparent background
          antialias: false,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <ScrollListener />
        <Star posRef={starPos} />
        <Particles posRef={starPos} />
      </Canvas>
    </div>
  );
}
