'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 3000;

export default function GothamSkyline() {
  const farPointsRef = useRef<THREE.Points>(null);
  const nearPointsRef = useRef<THREE.Points>(null);

  // Pre-compute positions on module load (not in render) to avoid purity errors
  const { farPositions, nearPositions, farColors, nearColors } = useMemo(() => {
    const far = new Float32Array(PARTICLE_COUNT * 3);
    const near = new Float32Array((PARTICLE_COUNT / 3) * 3);
    const fc = new Float32Array(PARTICLE_COUNT * 3);
    const nc = new Float32Array((PARTICLE_COUNT / 3) * 3);

    // Far layer — dim blue city backdrop spread wide
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      far[i3]     = (Math.random() - 0.5) * 120;
      far[i3 + 1] = Math.random() * 30 - 20;
      far[i3 + 2] = Math.random() * -80 - 10;
      // Color: deep blue-cyan gradient
      fc[i3]     = 0.05 + Math.random() * 0.1;
      fc[i3 + 1] = 0.15 + Math.random() * 0.3;
      fc[i3 + 2] = 0.4 + Math.random() * 0.6;
    }

    // Near layer — brighter cyan particles closer
    const nearCount = PARTICLE_COUNT / 3;
    for (let i = 0; i < nearCount; i++) {
      const i3 = i * 3;
      near[i3]     = (Math.random() - 0.5) * 40;
      near[i3 + 1] = Math.random() * 20 - 10;
      near[i3 + 2] = Math.random() * -30 - 5;
      nc[i3]     = 0.0;
      nc[i3 + 1] = 0.6 + Math.random() * 0.4;
      nc[i3 + 2] = 0.8 + Math.random() * 0.2;
    }

    return { farPositions: far, nearPositions: near, farColors: fc, nearColors: nc };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Slow drift — parallax feel
    if (farPointsRef.current) {
      farPointsRef.current.rotation.y = t * 0.005;
      farPointsRef.current.position.y = Math.sin(t * 0.1) * 0.3;
    }
    if (nearPointsRef.current) {
      nearPointsRef.current.rotation.y = t * 0.012;
    }
  });

  const farGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(farPositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(farColors, 3));
    return geo;
  }, [farPositions, farColors]);

  const nearGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(nearPositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(nearColors, 3));
    return geo;
  }, [nearPositions, nearColors]);

  return (
    <group>
      {/* Far city — small dim particles */}
      <points ref={farPointsRef} geometry={farGeo}>
        <pointsMaterial
          size={0.08}
          vertexColors
          transparent
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Near layer — larger brighter cyan dots */}
      <points ref={nearPointsRef} geometry={nearGeo}>
        <pointsMaterial
          size={0.18}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Ground plane acting as Gotham floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -12, -25]}>
        <planeGeometry args={[200, 200, 1, 1]} />
        <meshStandardMaterial color="#080c12" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}
