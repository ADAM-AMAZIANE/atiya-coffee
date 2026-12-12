"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** A petal silhouette built from bezier curves, as flat geometry. */
function makePetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.16, 0.1, 0.2, 0.4, 0, 0.58);
  shape.bezierCurveTo(-0.2, 0.4, -0.16, 0.1, 0, 0);
  return new THREE.ShapeGeometry(shape, 10);
}

const PETAL_COLORS = ["#f2c4c5", "#e7b0b6", "#f6d9d5", "#e6c8a8", "#dcc0e2"];
const BEAN_COLOR = "#4a2f1c";

type Drift = {
  x: number; y: number; z: number;
  speed: number; sway: number; phase: number;
  rotX: number; rotY: number; scale: number;
};

function Petals({ count = 64 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geo = useMemo(() => makePetalGeometry(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const petals = useMemo<Drift[]>(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 16,
        y: (Math.random() - 0.5) * 10,
        z: -2 + Math.random() * 5,
        speed: 0.25 + Math.random() * 0.5,
        sway: 0.4 + Math.random() * 1.2,
        phase: Math.random() * Math.PI * 2,
        rotX: Math.random() * Math.PI,
        rotY: Math.random() * Math.PI,
        scale: 0.5 + Math.random() * 1.1,
      })),
    [count]
  );

  useMemo(() => {
    // assign per-instance colors once mounted
    const color = new THREE.Color();
    requestAnimationFrame(() => {
      const mesh = ref.current;
      if (!mesh) return;
      petals.forEach((_, i) => {
        color.set(PETAL_COLORS[i % PETAL_COLORS.length]);
        mesh.setColorAt(i, color);
      });
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });
  }, [petals]);

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    petals.forEach((p, i) => {
      const fall = ((p.y - t * p.speed * 0.6 + 5) % 10) - 5;
      dummy.position.set(
        p.x + Math.sin(t * 0.6 + p.phase) * p.sway,
        fall,
        p.z + Math.cos(t * 0.4 + p.phase) * 0.4
      );
      dummy.rotation.set(p.rotX + t * 0.35 + p.phase, p.rotY + t * 0.25, p.rotX * 0.4);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, count]}>
      <meshBasicMaterial
        side={THREE.DoubleSide}
        transparent
        opacity={0.85}
        toneMapped={false}
      />
    </instancedMesh>
  );
}

function Beans({ count = 10 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const beans = useMemo<Drift[]>(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 9,
        z: -1 + Math.random() * 3.5,
        speed: 0.12 + Math.random() * 0.2,
        sway: 0.3 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rotX: Math.random() * Math.PI,
        rotY: Math.random() * Math.PI,
        scale: 0.16 + Math.random() * 0.14,
      })),
    [count]
  );

  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    beans.forEach((b, i) => {
      const fall = ((b.y - t * b.speed * 0.6 + 4.5) % 9) - 4.5;
      dummy.position.set(b.x + Math.sin(t * 0.5 + b.phase) * b.sway, fall, b.z);
      dummy.rotation.set(b.rotX + t * 0.2, b.rotY + t * 0.15, 0);
      dummy.scale.set(b.scale, b.scale * 0.62, b.scale * 0.75);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 14, 12]} />
      <meshStandardMaterial color={BEAN_COLOR} roughness={0.55} metalness={0.08} />
    </instancedMesh>
  );
}

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.45 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function PetalsCanvas() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 6]} intensity={1.2} color="#ffe8c9" />
      <Petals />
      <Beans />
      <Rig />
    </Canvas>
  );
}
