import { Environment as DreiEnvironment, SpotLight } from '@react-three/drei';
import React from 'react';

export default function Environment() {
  return (
    <>
      <ambientLight intensity={0.2} color="#81ecff" />
      
      {/* Bat-Signal / Main Yellow Rim Lighting */}
      <SpotLight
        position={[0, 10, -5]}
        angle={0.6}
        attenuation={20}
        anglePower={5}
        intensity={2}
        color="#ffd709"
        penumbra={1}
        castShadow
      />
      
      {/* Toxic Purple/Green for Joker */}
      <SpotLight
        position={[5, 5, 0]}
        angle={0.5}
        attenuation={15}
        anglePower={4}
        intensity={3}
        color="#c280ff"
        penumbra={0.8}
        castShadow
      />

      {/* Cyan reflections for overall mood */}
      <SpotLight
        position={[-5, -5, -10]}
        angle={0.8}
        attenuation={20}
        anglePower={3}
        intensity={1.5}
        color="#00e3fd"
        penumbra={1}
      />

      {/* Optional: Drei Environment for deeper reflections */}
      <DreiEnvironment preset="night" blur={0.8} />
    </>
  );
}
