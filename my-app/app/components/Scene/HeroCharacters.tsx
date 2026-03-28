'use client';

import { useAnimations, useGLTF } from '@react-three/drei';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import React, { useEffect, useRef, useState } from 'react';
import { Group, Mesh } from 'three';
import * as THREE from 'three';

// Expanding shockwave ring
function Shockwave({ color }: { color: string }) {
  const meshRef = useRef<Mesh>(null);
  const [scale, setScale] = useState(0.1);
  const [opacity, setOpacity] = useState(0.8);
  const [dead, setDead] = useState(false);

  useFrame(() => {
    if (dead || !meshRef.current) return;
    setScale(s => {
      const next = s + 0.15;
      if (next > 5) { setDead(true); }
      return next;
    });
    setOpacity(o => Math.max(0, o - 0.04));
  });

  if (dead) return null;

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} scale={[scale, scale, scale]}>
      <ringGeometry args={[0.8, 1.0, 32]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} />
    </mesh>
  );
}

function BatmanModel() {
  const batmanRef = useRef<Group>(null);
  const [waves, setWaves] = useState<number[]>([]);
  const batman = useGLTF('/models/batman.glb');
  const batAnim = useAnimations(batman.animations, batmanRef);

  useEffect(() => {
    if (batAnim.actions && Object.keys(batAnim.actions).length > 0) {
      batAnim.actions[Object.keys(batAnim.actions)[0]]?.play();
    }
  }, [batAnim]);

  useFrame((state) => {
    if (batmanRef.current) {
      batmanRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setWaves(w => [...w, Date.now()]);
    setTimeout(() => setWaves(w => w.slice(1)), 2000);
  };

  return (
    <group onClick={handleClick}>
      <primitive ref={batmanRef} object={batman.scene} position={[-3, -1, 0]} rotation={[0, Math.PI / 4, 0]} scale={1.5} />
      {waves.map(id => <Shockwave key={id} color="#ffd709" />)}
    </group>
  );
}

function JokerModel() {
  const jokerRef = useRef<Group>(null);
  const [waves, setWaves] = useState<number[]>([]);
  const joker = useGLTF('/models/joker.glb');
  const jokerAnim = useAnimations(joker.animations, jokerRef);

  useEffect(() => {
    if (jokerAnim.actions && Object.keys(jokerAnim.actions).length > 0) {
      jokerAnim.actions[Object.keys(jokerAnim.actions)[0]]?.play();
    }
  }, [jokerAnim]);

  useFrame((state) => {
    if (jokerRef.current) {
      jokerRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5 + Math.PI) * 0.2;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setWaves(w => [...w, Date.now()]);
    setTimeout(() => setWaves(w => w.slice(1)), 2000);
  };

  return (
    <group onClick={handleClick}>
      <primitive ref={jokerRef} object={joker.scene} position={[3, -1, 0]} rotation={[0, -Math.PI / 4, 0]} scale={1.5} />
      {waves.map(id => <Shockwave key={id} color="#c280ff" />)}
    </group>
  );
}

function PlaceholderCharacter({ position, color, onClickColor }: { position: [number, number, number]; color: string; onClickColor: string }) {
  const ref = useRef<Group>(null);
  const [waves, setWaves] = useState<number[]>([]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.6) * 0.2;
      ref.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setWaves(w => [...w, Date.now()]);
    setTimeout(() => setWaves(w => w.slice(1)), 2000);
  };

  return (
    <group ref={ref} position={position} onClick={handleClick}>
      <mesh>
        <capsuleGeometry args={[0.4, 1.2, 8, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} wireframe />
      </mesh>
      {waves.map(id => <Shockwave key={id} color={onClickColor} />)}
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

export default function HeroCharacters() {
  return (
    <group position={[0, -1, 0]}>
      <ModelErrorBoundary fallback={<PlaceholderCharacter position={[-3, -1, 0]} color="#ffd709" onClickColor="#ffd709" />}>
        <BatmanModel />
      </ModelErrorBoundary>
      <ModelErrorBoundary fallback={<PlaceholderCharacter position={[3, -1, 0]} color="#c280ff" onClickColor="#c280ff" />}>
        <JokerModel />
      </ModelErrorBoundary>
    </group>
  );
}

if (typeof window !== 'undefined') {
  useGLTF.preload('/models/batman.glb');
  useGLTF.preload('/models/joker.glb');
}
