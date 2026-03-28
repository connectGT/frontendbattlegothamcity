'use client';

import React, { forwardRef, useState, useCallback } from 'react';

interface Ripple { id: number; x: number; y: number; }

const HeroContent = forwardRef<HTMLDivElement>((props, ref) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const createRipple = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - btn.left;
    const y = e.clientY - btn.top;
    const id = Date.now();
    setRipples(prev => [...prev, { id, x, y }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 700);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center pointer-events-none z-20">
      <div
        ref={ref}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-4 pointer-events-auto"
      >
        <h1 className="text-7xl md:text-9xl font-black font-headline tracking-tighter text-on-surface text-glow-cyan mb-8 uppercase">
          GuruDev<span className="text-secondary">.</span>io
        </h1>

        <div className="max-w-xl mx-auto bg-surface-bright/30 backdrop-blur-2xl p-8 rounded-2xl glow-boundary border border-white/5 shadow-2xl">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-3 h-3 rounded-full bg-secondary shadow-[0_0_8px_#ffd709] animate-pulse"></span>
            <span className="text-xs font-bold tracking-[0.3em] text-on-surface-variant uppercase">Threat Level: High Critical</span>
          </div>

          <p className="text-on-surface-variant mb-10 text-lg leading-relaxed font-light">
            Constructing digital solutions in the heart of Gotham. Protocol{' '}
            <span className="text-primary font-mono">0x1-ARCH</span> ready for deployment.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* Primary CTA with ripple */}
            <button
              onClick={createRipple}
              className="relative overflow-hidden w-full md:w-auto px-10 py-4 bg-primary text-on-primary rounded-full font-bold text-sm tracking-widest uppercase hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(129,236,255,0.4)] flex items-center justify-center gap-2"
            >
              {ripples.map(r => (
                <span
                  key={r.id}
                  className="absolute rounded-full bg-white/30 animate-ping pointer-events-none"
                  style={{
                    left: r.x - 50,
                    top: r.y - 50,
                    width: 100,
                    height: 100,
                    animationDuration: '0.7s',
                    animationIterationCount: 1,
                  }}
                />
              ))}
              <span>Initialize Protocol</span>
              <span className="material-symbols-outlined text-lg">bolt</span>
            </button>

            <button className="relative overflow-hidden w-full md:w-auto px-10 py-4 bg-surface-container-high text-on-surface rounded-full font-bold text-sm tracking-widest uppercase hover:bg-surface-bright transition-all border border-white/10 flex items-center justify-center gap-2 group">
              <span>Decrypt Files</span>
              <span className="material-symbols-outlined text-lg group-hover:rotate-12 transition-transform duration-300">lock_open</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-auto">
        <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">Scroll to Inspect</span>
        <div className="w-[2px] h-12 bg-gradient-to-b from-primary to-transparent animate-pulse"></div>
      </div>
    </section>
  );
});

HeroContent.displayName = 'HeroContent';
export default HeroContent;
