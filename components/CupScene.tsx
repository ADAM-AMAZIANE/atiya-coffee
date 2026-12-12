"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function Cup() {
  const steam = useRef<THREE.Group>(null);
  const drops = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        x: (Math.random() - 0.5) * 0.24,
        speed: 0.24 + Math.random() * 0.22,
        phase: (i / 6) * Math.PI * 2,
        size: 0.05 + Math.random() * 0.06,
      })),
    []
  );

  useFrame(({ clock }) => {
    const g = steam.current;
    if (!g) return;
    const t = clock.elapsedTime;
    g.children.forEach((child, i) => {
      const d = drops[i];
      const cycle = (t * d.speed + d.phase / (Math.PI * 2)) % 1;
      child.position.set(
        d.x + Math.sin(t * 1.4 + d.phase) * 0.08,
        0.5 + cycle * 1.5,
        0
      );
      const s = d.size * (1 - cycle * 0.7);
      child.scale.setScalar(Math.max(s, 0.001));
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = 0.35 * (1 - cycle);
    });
  });

  return (
    <group>
      {/* saucer */}
      <mesh position={[0, -0.52, 0]}>
        <cylinderGeometry args={[0.95, 0.72, 0.07, 48]} />
        <meshStandardMaterial color="#f7f1e6" roughness={0.35} />
      </mesh>
      {/* cup body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.42, 0.85, 48]} />
        <meshStandardMaterial color="#fbf7ee" roughness={0.3} />
      </mesh>
      {/* latte surface */}
      <mesh position={[0, 0.43, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.575, 48]} />
        <meshStandardMaterial color="#c08a55" roughness={0.5} />
      </mesh>
      {/* latte-art heart */}
      <mesh position={[0, 0.435, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.16, 32]} />
        <meshStandardMaterial color="#f4e3cf" roughness={0.6} />
      </mesh>
      {/* rim */}
      <mesh position={[0, 0.43, 0]}>
        <torusGeometry args={[0.6, 0.028, 16, 64]} />
        <meshStandardMaterial color="#e9ddc8" roughness={0.4} />
      </mesh>
      {/* handle */}
      <mesh position={[0.66, 0.05, 0]} rotation={[0, 0, -0.25]}>
        <torusGeometry args={[0.22, 0.05, 16, 40, Math.PI * 1.35]} />
        <meshStandardMaterial color="#fbf7ee" roughness={0.3} />
      </mesh>
      {/* steam */}
      <group ref={steam}>
        {drops.map((d, i) => (
          <mesh key={i} position={[0, 0.6, 0]}>
            <sphereGeometry args={[1, 10, 10]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.3} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function PetalOrbit() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.35;
      ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.5) * 0.12;
    }
  });
  const petals = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        angle: (i / 7) * Math.PI * 2,
        r: 1.35,
        y: Math.sin((i / 7) * Math.PI * 2) * 0.5,
      })),
    []
  );
  return (
    <group ref={ref}>
      {petals.map((p, i) => (
        <mesh
          key={i}
          position={[Math.cos(p.angle) * p.r, p.y, Math.sin(p.angle) * p.r]}
          rotation={[Math.random(), p.angle, 0.4]}
          scale={0.4}
        >
          <circleGeometry args={[0.3, 3]} />
          <meshStandardMaterial
            color={i % 2 ? "#f2c4c5" : "#e7b0b6"}
            side={THREE.DoubleSide}
            roughness={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function CupScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.1, 4.4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#ffe3bd" />
      <directionalLight position={[-4, 2, -3]} intensity={0.5} color="#f2c4c5" />
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.9}>
        <Cup />
      </Float>
      <PetalOrbit />
    </Canvas>
  );
}
