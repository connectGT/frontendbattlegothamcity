'use client';

import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CameraScrollLink() {
  const { camera } = useThree();

  useEffect(() => {
    // Initial Camera Position
    camera.position.set(0, 0, 10);
    
    // Create ScrollTrigger tied to the page's vertical limit
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1, // Smooth interpolation
      onUpdate: (self) => {
        // Map the scroll progress (0 to 1) into a journey along the Z-axis
        // At 0 (top), Z is 10. At 1 (bottom), Z drops drastically to reach the Batmobile at -50
        // -10 for Batmobile is Y-axis, Z-axis is -40, so we travel down to Z: -40, Y: -10
        const progress = self.progress;

        // Camera flies forward
        camera.position.z = 10 - (progress * 50);
        // Camera flies slightly down to get closer to Batmobile
        camera.position.y = -(progress * 10);
        // Tilt camera slightly up as we go lower
        camera.rotation.x = progress * 0.1;
      }
    });

    return () => {
      st.kill();
    };
  }, [camera]);

  return null; // Logic-only component
}
