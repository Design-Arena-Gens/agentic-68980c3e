'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { Group, Vector3 } from 'three';
import Earbuds from './models/Earbuds';

const cameraPosition = new Vector3(2.4, 1.4, 3.1);

function AnimatedRig() {
  const rig = useRef<Group>(null);

  useFrame((state) => {
    if (!rig.current) return;
    const t = state.clock.getElapsedTime();
    rig.current.rotation.y = Math.sin(t * 0.32) * 0.32;
    rig.current.rotation.x = Math.sin(t * 0.18) * 0.08;
    rig.current.position.y = Math.sin(t * 0.6) * 0.12;
  });

  return (
    <group ref={rig}>
      <Earbuds />
    </group>
  );
}

export default function SceneCanvas() {
  return (
    <Canvas
      camera={{ position: cameraPosition, fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, preserveDrawingBuffer: true, alpha: true }}
      shadows
    >
      <ambientLight intensity={0.65} />
      <directionalLight
        position={[8, 10, 5]}
        intensity={1.1}
        color="#94a3ff"
        castShadow
      />
      <directionalLight
        position={[-6, 5, -4]}
        intensity={0.75}
        color="#2dd4bf"
      />
      <pointLight position={[0, 3.2, 3]} intensity={0.6} color="#818cf8" />
      <pointLight position={[0, 2.4, -4]} intensity={0.5} color="#22d3ee" />

      <Suspense fallback={null}>
        <AnimatedRig />
        <ContactShadows
          position={[0, -1.2, 0]}
          opacity={0.55}
          blur={2.6}
          far={4.5}
          scale={10}
          color="#0f172a"
        />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.55}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}
