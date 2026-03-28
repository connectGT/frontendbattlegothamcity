'use client';

import { useAnimations, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import React, { useEffect, useRef } from 'react';
import { Group } from 'three';

function BatmobileModel() {
  const batmobileRef = useRef<Group>(null);
  const batmobile = useGLTF('/models/batmobile.glb');
  const anims = useAnimations(batmobile.animations, batmobileRef);

  useEffect(() => {
    if (anims.actions && Object.keys(anims.actions).length > 0) {
      const fallback = Object.keys(anims.actions)[0];
      (anims.actions['Idle'] ?? anims.actions[fallback])?.play();
    }
  }, [anims]);

  useFrame((state) => {
    if (batmobileRef.current) {
      batmobileRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
      batmobileRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <primitive ref={batmobileRef} object={batmobile.scene} position={[0, 0, 0]} scale={2.5} rotation={[0, -Math.PI / 6, 0]} />
  );
}

// Placeholder when .glb is missing
function PlaceholderBatmobile() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
      ref.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });
  return (
    <group ref={ref}>
      {/* Body */}
      <mesh>
        <boxGeometry args={[4, 0.6, 1.8]} />
        <meshStandardMaterial color="#00e3fd" emissive="#00e3fd" emissiveIntensity={0.2} wireframe />
      </mesh>
      {/* Cockpit */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2, 0.5, 1.2]} />
        <meshStandardMaterial color="#81ecff" emissive="#81ecff" emissiveIntensity={0.4} wireframe />
      </mesh>
    </group>
  );
}

class ModelErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export default function BatmobileTimeline() {
  return (
    <group position={[0, -10, -50]}>
      <ModelErrorBoundary fallback={<PlaceholderBatmobile />}>
        <BatmobileModel />
      </ModelErrorBoundary>
    </group>
  );
}

if (typeof window !== 'undefined') {
  useGLTF.preload('/models/batmobile.glb');
}
