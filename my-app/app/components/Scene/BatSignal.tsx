'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { SpotLight } from '@react-three/drei';
import * as THREE from 'three';

export default function BatSignal() {
  const signalRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (signalRef.current) {
      // Slow scanning rotation on Y axis
      signalRef.current.rotation.y = Math.sin(t * 0.3) * 0.4;
    }
    if (innerRef.current) {
      // Pulsing bat signal emissive
      const mat = innerRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.4 + Math.sin(t * 2) * 0.2;
    }
  });

  return (
    <group ref={signalRef} position={[0, -11, -20]}>

      {/* Volumetric spotlight shooting upward */}
      <SpotLight
        position={[0, 0, 0]}
        target-position={[0, 30, 0]}
        angle={0.18}
        penumbra={0.3}
        intensity={80}
        color="#ffd709"
        distance={60}
        attenuation={5}
        anglePower={6}
        castShadow={false}
      />

      {/* Secondary inner beam — tighter, brighter */}
      <SpotLight
        position={[0, 0.2, 0]}
        target-position={[0, 30, 0]}
        angle={0.06}
        penumbra={0.1}
        intensity={120}
        color="#fff7cc"
        distance={80}
        attenuation={3}
        anglePower={8}
        castShadow={false}
      />

      {/* Bat symbol disc on the ground */}
      <mesh ref={innerRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <circleGeometry args={[2.5, 64]} />
        <meshStandardMaterial
          color="#ffd709"
          emissive="#ffd709"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Outer glow ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[2.4, 3.5, 64]} />
        <meshStandardMaterial
          color="#ffd709"
          emissive="#ffd709"
          emissiveIntensity={0.2}
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
