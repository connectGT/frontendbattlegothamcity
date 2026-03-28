'use client';

import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Html, useProgress } from '@react-three/drei';
import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Environment from './Environment';
import HeroCharacters from './HeroCharacters';
import BatmobileTimeline from './BatmobileTimeline';
import FallingObjects from './FallingObjects';
import GothamSkyline from './GothamSkyline';
import BatSignal from './BatSignal';
import { useIsMobile, usePrefersReducedMotion } from '@/app/hooks/useDevice';

const CameraScrollLink = dynamic(() => import('./CameraScrollLink'), { ssr: false });

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
        <div style={{
          color: '#00e3fd',
          fontSize: '11px',
          fontFamily: 'monospace',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          padding: '8px 16px',
          border: '1px solid rgba(0,227,253,0.3)',
          borderRadius: '9999px',
          background: 'rgba(23,26,30,0.9)',
          whiteSpace: 'nowrap',
        }}>
          GOTHAM ARCHIVE {progress.toFixed(0)}%
        </div>
        <div style={{ width: '128px', height: '2px', background: '#1c2025', borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: '#00e3fd', transition: 'width 0.2s' }} />
        </div>
      </div>
    </Html>
  );
}

export default function CanvasBg() {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();

  // On mobile or reduced-motion: render a simple CSS background instead of heavy WebGL
  if (isMobile || reducedMotion) {
    return (
      <div
        className="fixed inset-0 w-full h-full -z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, #0a1628 0%, #080c12 60%)',
          backgroundImage: `
            radial-gradient(ellipse at 50% 100%, #0a1628 0%, #080c12 60%),
            radial-gradient(circle at 20% 50%, rgba(0,227,253,0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(194,128,255,0.04) 0%, transparent 40%)
          `
        }}
      />
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full -z-10 pointer-events-auto">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        style={{ background: '#080c12' }}
      >
        <Suspense fallback={<Loader />}>
          <GothamSkyline />
          <BatSignal />
          <Environment />
          <Physics gravity={[0, -2, 0]}>
            <FallingObjects />
            <HeroCharacters />
            <BatmobileTimeline />
          </Physics>
          <CameraScrollLink />
        </Suspense>
      </Canvas>
    </div>
  );
}
