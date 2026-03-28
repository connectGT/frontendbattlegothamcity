'use client';

import { InstancedRigidBodies, RapierRigidBody } from '@react-three/rapier';
import { useFrame } from '@react-three/fiber';
import React, { useRef, useState, useEffect } from 'react';

const COUNT = 100;

interface MeshData {
  pos2D: [number, number, number][];
  rot2D: [number, number, number][];
}

export default function FallingObjects() {
  const [meshData, setMeshData] = useState<MeshData | null>(null);
  const rigidBodies = useRef<RapierRigidBody[]>(null);

  useEffect(() => {
    // Generate random data ONCE on the client to avoid hydration mismatch and purity errors
    const p: [number, number, number][] = [];
    const r: [number, number, number][] = [];

    for (let i = 0; i < COUNT; i++) {
        p.push([
            (Math.random() - 0.5) * 10,
            Math.random() * 50 + 20,
            (Math.random() - 0.5) * 10 - 5
        ]);
        r.push([
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        ]);
    }
    setMeshData({ pos2D: p, rot2D: r });
  }, []);

  useFrame(() => {
    if (!rigidBodies.current || !meshData) return;
    
    rigidBodies.current.forEach((api) => {
      if (!api) return;
      const position = api.translation();
      if (position.y < -30) {
        api.setTranslation({
          x: (Math.random() - 0.5) * 10,
          y: Math.random() * 20 + 20,
          z: (Math.random() - 0.5) * 10 - 5
        }, true);
        api.setLinvel({ x: 0, y: 0, z: 0 }, true);
        api.setAngvel({ x: 0, y: 0, z: 0 }, true);
      }
    });
  });

  if (!meshData) return null;

  return (
    <InstancedRigidBodies
      ref={rigidBodies}
      // @ts-expect-error - Rapier types for positions/rotations
      positions={meshData.pos2D}
      rotations={meshData.rot2D}
      colliders="cuboid"
    >
      <instancedMesh args={[undefined, undefined, COUNT]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.2, 0.4]} />
        <meshStandardMaterial color="#00e3fd" transparent opacity={0.4} />
      </instancedMesh>
    </InstancedRigidBodies>
  );
}
