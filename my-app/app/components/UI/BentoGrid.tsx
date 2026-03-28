'use client';

import React, { forwardRef, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Tilt-on-hover effect for bento cards
function useTilt(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, { rotateX: -y * 8, rotateY: x * 8, duration: 0.3, ease: 'power2.out', transformPerspective: 800 });
    };
    const handleLeave = () => {
      gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    };
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', handleLeave);
    return () => { el.removeEventListener('mousemove', handleMove); el.removeEventListener('mouseleave', handleLeave); };
  }, [ref]);
}

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);
  return (
    <div ref={ref} className={`${className ?? ''}`} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
}

const BentoGrid = forwardRef<HTMLElement>((props, ref) => {
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(card,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.7,
          delay: i * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });
  }, []);

  const addRef = (el: HTMLDivElement | null, i: number) => {
    if (el) cardRefs.current[i] = el;
  };

  return (
    <section ref={ref} className="container mx-auto px-8 py-24 relative z-20 pointer-events-auto">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-1 h-8 bg-secondary"></div>
        <h2 className="text-3xl font-black font-headline uppercase tracking-tight text-on-surface">System Architecture</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[800px]">

        {/* Hero bento - col 2 + row 2 */}
        <div ref={el => addRef(el, 0)} className="md:col-span-2 md:row-span-2 bg-surface-container-low rounded-2xl overflow-hidden relative group glow-boundary">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
            alt="Cyberpunk lab"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuxaCb7YF18rFaGveM4UP1sDLc72wxHVFpntaAhZmgxS30lSMHJCAcMp0UcpxRJYsidlcI5rFi6q6EFLGL5oE0scUwNC64FyTDB5D0VvQyFs3pSuCFkIcRnSne-Ik89lM5nckpBudIhlroxSDFRi4njq1d4mLdOdC7c-HbjRI9ZZ2pNzM4c_HSToa6IRJ2vBy6iQnoNFsMLYCTGbHaUCUnJlPOdKmItnZo1-N__wvTFtJWRe7oKBYVoZK7S2toc1uJ_0oUHa859ioC"
          />
          <div className="absolute bottom-0 left-0 p-10 z-20">
            <span className="bg-secondary text-on-secondary px-3 py-1 rounded-sm text-[10px] font-black uppercase mb-4 inline-block tracking-tighter">Priority-01</span>
            <h3 className="text-4xl font-black font-headline text-white mb-4 leading-none uppercase">Neural Construction Engine</h3>
            <p className="text-on-surface-variant max-w-sm mb-6">Advanced physics engine simulating millions of modular interactions per second.</p>
            <button className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs hover:gap-4 transition-all duration-300">
              View Blueprint <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Efficiency card */}
        <TiltCard className="md:col-span-2">
          <div ref={el => addRef(el, 1)} className="bg-surface-container-high rounded-2xl p-8 flex flex-col justify-between h-full glow-boundary min-h-[200px]">
            <div className="flex justify-between items-start">
              <div className="p-4 bg-tertiary/10 rounded-xl border border-tertiary/20 group-hover:border-tertiary/40 transition-colors">
                <span className="material-symbols-outlined text-tertiary text-3xl">psychology</span>
              </div>
              <div className="text-right">
                <span className="block text-2xl font-black text-white">99.8%</span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Efficiency Rating</span>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white uppercase mb-2">Cognitive Core</h4>
              <p className="text-sm text-on-surface-variant">Self-healing code patterns designed to withstand Joker-level system chaos.</p>
            </div>
          </div>
        </TiltCard>

        {/* Data vault card */}
        <TiltCard>
          <div ref={el => addRef(el, 2)} className="bg-surface-container-low rounded-2xl p-6 glow-boundary border border-white/5 flex flex-col items-center justify-center text-center min-h-[200px]">
            <span className="material-symbols-outlined text-primary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
            <h4 className="text-sm font-bold text-white uppercase tracking-tighter">Data Vault</h4>
            <p className="text-[10px] text-slate-500 uppercase mt-2">128-Bit Encryption</p>
          </div>
        </TiltCard>

        {/* Circuit board card */}
        <TiltCard>
          <div ref={el => addRef(el, 3)} className="bg-surface-container-low rounded-2xl overflow-hidden relative glow-boundary group min-h-[200px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
              alt="Circuit board"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAo8ECIuUScy8yI_9vU1Aiu1VtCo9p5gU2U8-QgX2pmshSmWVOOw5c5NpWTSEpmwSJSvfcq0F9ZikTVyP1-Bws68AlSztv0qKQSdkn08UoSlOGdL5TA1j26vyKN8-N4PrSp7xekJ6BnPYDSunRwBjHapuLSkZUhJodRxVpUQ2XJbTSruy2bFFHzC1y3s_zalJZNdPgkVuuYJedgOlCQlTW1QMwV83wcxZIIQiAAN_i9NgsJvg-LX4pwwCuJT-ZZFRMkJ4TNE25wjrLx"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-white">play_arrow</span>
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
});

BentoGrid.displayName = 'BentoGrid';
export default BentoGrid;
