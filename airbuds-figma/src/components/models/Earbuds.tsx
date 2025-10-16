'use client';

import { GroupProps } from '@react-three/fiber';
import { Color } from 'three';
import { useMemo } from 'react';

const pearl = new Color('#f4f6ff');
const graphite = new Color('#1f2937');
const accent = new Color('#6366f1');

type EarbudProps = GroupProps & {
  mirrored?: boolean;
};

function Earbud({ mirrored = false, ...props }: EarbudProps) {
  const mirror = mirrored ? -1 : 1;
  const tilt = mirrored ? -0.32 : 0.32;

  const highlight = useMemo(
    () => new Color('#9ba7ff').multiplyScalar(1),
    []
  );

  return (
    <group {...props} scale={1.04} rotation={[0.3, tilt, mirror * -0.25]}>
      <mesh castShadow receiveShadow position={[0, -0.25, 0]} rotation={[Math.PI / 1.8, 0, 0]}>
        <capsuleGeometry args={[0.22, 0.72, 24, 48]} />
        <meshStandardMaterial
          color={pearl}
          roughness={0.28}
          metalness={0.35}
          envMapIntensity={1.2}
        />
      </mesh>

      <mesh
        castShadow
        receiveShadow
        position={[0.07 * mirror, 0.28, -0.08]}
        rotation={[Math.PI / 1.6, 0.12 * mirror, 0]}
      >
        <sphereGeometry args={[0.28, 48, 48]} />
        <meshStandardMaterial
          color={pearl.clone().lerp(highlight, 0.4)}
          metalness={0.6}
          roughness={0.2}
          envMapIntensity={1.4}
        />
      </mesh>

      <mesh
        castShadow
        receiveShadow
        position={[0.11 * mirror, 0.43, -0.14]}
        rotation={[Math.PI / 1.6, 0.12 * mirror, 0]}
      >
        <cylinderGeometry args={[0.16, 0.18, 0.14, 48]} />
        <meshStandardMaterial
          color={graphite}
          metalness={0.7}
          roughness={0.25}
          envMapIntensity={1.1}
        />
      </mesh>

      <mesh position={[0.095 * mirror, 0.52, -0.16]} rotation={[Math.PI / 1.4, 0.12 * mirror, 0]}>
        <cylinderGeometry args={[0.09, 0.1, 0.22, 48]} />
        <meshPhysicalMaterial
          color={accent.clone().lerp(pearl, 0.6)}
          roughness={0.08}
          metalness={0.1}
          transmission={0.92}
          thickness={0.45}
          ior={1.45}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
        />
      </mesh>

      <mesh
        position={[0, 0.12, 0.23]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        receiveShadow
      >
        <torusGeometry args={[0.12, 0.01, 24, 120]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
      </mesh>

      <mesh
        position={[0, -0.58, 0.11]}
        rotation={[Math.PI / 1.2, 0, 0]}
        castShadow
        receiveShadow
      >
        <capsuleGeometry args={[0.12, 0.38, 24, 48]} />
        <meshStandardMaterial
          color={pearl.clone().lerp(new Color('#e2e8ff'), 0.3)}
          roughness={0.35}
          metalness={0.25}
          envMapIntensity={1.2}
        />
      </mesh>

      <mesh position={[0, -0.82, -0.01]} rotation={[Math.PI / 2.4, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.14, 32]} />
        <meshStandardMaterial
          color={pearl.clone().lerp(new Color('#cbd5f5'), 0.35)}
          roughness={0.22}
          metalness={0.4}
        />
      </mesh>
    </group>
  );
}

export default function Earbuds(props: GroupProps) {
  return (
    <group {...props} position={[0, 0.4, 0]}>
      <Earbud position={[-0.38, 0, 0.12]} />
      <Earbud mirrored position={[0.44, -0.04, -0.08]} />

      <mesh position={[0.03, -0.95, 0]} rotation={[Math.PI / 2, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[0.95, 0.95, 0.18, 90]} />
        <meshStandardMaterial
          color={new Color('#0f172a')}
          roughness={0.45}
          metalness={0.25}
          envMapIntensity={0.8}
        />
      </mesh>

      <mesh position={[0.03, -0.87, 0]} rotation={[Math.PI / 2, 0.08, 0]}>
        <ringGeometry args={[0.94, 0.96, 64]} />
        <meshStandardMaterial color="#1d4ed8" emissive="#3b82f6" emissiveIntensity={0.3} />
      </mesh>

      <mesh position={[0.22, -0.78, 0.42]} rotation={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.12, 0.42]} />
        <meshStandardMaterial
          color={accent.clone().lerp(pearl, 0.5)}
          roughness={0.28}
          metalness={0.5}
        />
      </mesh>
    </group>
  );
}
