'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';
import TopNav from './components/UI/TopNav';
import MobileNav from './components/UI/MobileNav';

gsap.registerPlugin(ScrollTrigger);

const CanvasBg = dynamic(() => import('./components/Scene/CanvasBg'), { ssr: false });

// ─── Countdown Timer ─────────────────────────────────────────────────────────
function Countdown() {
  const targetDate = new Date('2025-05-15T09:00:00');
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');
  const units = [['DAYS', time.d], ['HRS', time.h], ['MIN', time.m], ['SEC', time.s]] as const;

  return (
    <div className="flex items-center gap-4 md:gap-6">
      {units.map(([label, val], i) => (
        <div key={label} className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-4xl md:text-6xl font-black font-mono text-yellow-400 leading-none tabular-nums drop-shadow-[0_0_15px_rgba(255,215,9,0.5)]">
              {pad(Number(val))}
            </div>
            <div className="text-[9px] font-bold tracking-[0.3em] text-slate-500 uppercase mt-1">{label}</div>
          </div>
          {i < 3 && <span className="text-yellow-400/40 text-3xl font-thin mb-4">:</span>}
        </div>
      ))}
    </div>
  );
}

// ─── FAQ Item ─────────────────────────────────────────────────────────────────
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`border rounded-xl overflow-hidden transition-colors duration-300 ${open ? 'border-yellow-400/30 bg-yellow-400/5' : 'border-white/5 bg-white/[0.02]'}`}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <span className="font-bold text-white text-sm md:text-base">{q}</span>
        <span className={`material-symbols-outlined text-yellow-400 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>add</span>
      </button>
      {open && (
        <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed">{a}</div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Page() {
  // Timeline frame refs
  const timelineRef = useRef<HTMLDivElement>(null);
  const framesRef = useRef<HTMLDivElement[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);

  // Section fade refs
  const aboutRef = useRef<HTMLElement>(null);
  const tracksRef = useRef<HTMLElement>(null);
  const prizesRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const registerRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Hero entrance
      gsap.fromTo(heroRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.3 }
      );

      // ── Fade-in sections as they scroll into view
      [aboutRef, tracksRef, prizesRef, faqRef, registerRef].forEach((ref) => {
        if (!ref.current) return;
        gsap.fromTo(ref.current,
          { opacity: 0, y: 80 },
          {
            opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: ref.current, start: 'top 80%', toggleActions: 'play none none reverse' }
          }
        );
        // Stagger children
        gsap.fromTo(ref.current.querySelectorAll('.gsap-child'),
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.12,
            scrollTrigger: { trigger: ref.current, start: 'top 75%', toggleActions: 'play none none reverse' }
          }
        );
      });

      // ── Track cards stagger
      gsap.fromTo('.track-card',
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.4)', stagger: 0.15,
          scrollTrigger: { trigger: tracksRef.current, start: 'top 70%' }
        }
      );

      // ── Prize cards stagger
      gsap.fromTo('.prize-card',
        { opacity: 0, rotateY: -20, y: 30 },
        {
          opacity: 1, rotateY: 0, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.2,
          scrollTrigger: { trigger: prizesRef.current, start: 'top 70%' }
        }
      );

      // ── TIMELINE: GSAP ScrollTrigger pin + frame animation
      if (timelineRef.current && framesRef.current.length > 0) {
        const frames = framesRef.current;
        const totalFrames = frames.length;

        // Initially hide all frames except the first
        frames.forEach((f, i) => {
          gsap.set(f, { opacity: i === 0 ? 1 : 0, xPercent: i === 0 ? 0 : 100 });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: timelineRef.current,
            pin: true,
            start: 'top top',
            end: `+=${totalFrames * 120}%`,
            scrub: 1,
            onUpdate: (self) => {
              // Update progress bar
              if (progressRef.current) {
                progressRef.current.style.width = `${self.progress * 100}%`;
              }
            }
          }
        });

        // Animate each frame in and then out
        frames.forEach((frame, i) => {
          if (i < totalFrames - 1) {
            tl
              .to(frame, { opacity: 0, xPercent: -100, duration: 1, ease: 'power2.inOut' })
              .fromTo(frames[i + 1],
                { opacity: 0, xPercent: 100 },
                { opacity: 1, xPercent: 0, duration: 1, ease: 'power2.inOut' },
                '<'
              );
          }
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const timelineEvents = [
    {
      day: 'Day 0', date: 'May 15', title: 'Opening Ceremony', time: '9:00 AM',
      desc: 'Welcome to Gotham. Commissioner Gordon opens the war room. Teams receive their challenge briefs and the bat signal goes live.',
      icon: 'celebration', color: 'cyan', tasks: ['Team Check-in', 'Keynote Address', 'Problem Brief Distribution', 'Networking Hour']
    },
    {
      day: 'Day 1', date: 'May 16', title: 'The Dark Knight Begins', time: '12:01 AM',
      desc: 'The 48-hour timer starts. Hacking commences in the depths of the Batcave. Mentors are deployed across all tracks.',
      icon: 'code', color: 'yellow', tasks: ['Hacking Starts', 'Morning Mentor Sessions', 'Workshop: Advanced APIs', 'Midnight Snack & Checkpoint']
    },
    {
      day: 'Day 2', date: 'May 17', title: 'The Joker\'s Gambit', time: '12:00 PM',
      desc: 'Final submissions due. No exceptions. Teams prepare their live demos. The Joker\'s chaos will be met with order.',
      icon: 'upload_file', color: 'purple', tasks: ['Final Submissions Close', 'Prep for Demos', 'Judging Panel Arrives', 'Demo Slots Assigned']
    },
    {
      day: 'Day 3', date: 'May 18', title: 'Demo Day & Awards', time: '10:00 AM',
      desc: 'Projects take the stage. Judges deliberate. The Bat-Signal crowns Gotham\'s finest developers. Prizes awarded.',
      icon: 'emoji_events', color: 'yellow', tasks: ['Live Demo Presentations', 'Judges\' Deliberation', 'Award Ceremony', 'Closing & Networking']
    }
  ];

  const colorMap: Record<string, string> = {
    cyan: 'border-cyan-500/40 text-cyan-400 bg-cyan-400/10',
    yellow: 'border-yellow-400/40 text-yellow-400 bg-yellow-400/10',
    purple: 'border-purple-500/40 text-purple-400 bg-purple-400/10',
  };

  const faqs = [
    { q: 'Who can participate?', a: 'Open to all developers, designers, and innovators aged 18+. Individual participation or teams of up to 4 are welcome. All skill levels encouraged.' },
    { q: 'Is it free to enter?', a: 'Yes. GothamHack is completely free to participate in. No registration fee, no hidden costs. We provide meals, merch, and infrastructure.' },
    { q: 'What should I bring?', a: 'Your laptop, chargers, and your best ideas. We provide workspaces, Wi-Fi, food, and all the caffeine you will need for 48 hours.' },
    { q: 'Will there be mentors?', a: 'Yes — industry professionals from top tech companies will be on the floor throughout the event to guide teams on product, tech, and design.' },
    { q: 'How are projects judged?', a: 'Projects are evaluated on: Innovation (25%), Technical Complexity (25%), Design & UX (20%), Impact (15%), and Presentation (15%).' },
    { q: 'Can I start coding before the event?', a: 'No pre-written code is allowed. You may plan, wireframe, and research before, but all code must be written during the 48-hour window.' },
  ];

  return (
    <div className="relative bg-[#080c12] text-white overflow-x-hidden">
      <CanvasBg />
      <TopNav />
      <MobileNav />

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 lg:pl-0">
        <div ref={heroRef} className="text-center px-6 max-w-5xl mx-auto">
          <p className="text-[11px] font-bold tracking-[0.5em] text-yellow-400 uppercase mb-6 animate-pulse">
            May 15–18, 2025 · Gotham Convention Center · $50,000 in Prizes
          </p>
          <h1 className="text-5xl sm:text-7xl md:text-9xl font-black font-headline tracking-tighter leading-none mb-6 uppercase">
            Gotham<br />
            <span className="text-yellow-400 drop-shadow-[0_0_30px_rgba(255,215,9,0.4)]">Night</span>{' '}
            <span className="text-cyan-400 drop-shadow-[0_0_30px_rgba(0,227,253,0.4)]">Hack</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            48 hours. One city. Infinite possibilities. Join Gotham's most elite hackathon and build solutions that fight chaos — one commit at a time.
          </p>

          <Countdown />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
            <a
              href="#register"
              className="px-10 py-4 bg-yellow-400 text-black rounded-full font-black text-sm tracking-widest uppercase hover:bg-yellow-300 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,215,9,0.4)] flex items-center gap-2"
            >
              <span className="material-symbols-outlined">bolt</span>
              Register Your Team
            </a>
            <a
              href="#tracks"
              className="px-10 py-4 border border-white/10 text-white rounded-full font-bold text-sm tracking-widest uppercase hover:border-cyan-400/40 hover:text-cyan-400 transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined">explore</span>
              Explore Tracks
            </a>
          </div>

          {/* Scroll cue */}
          <div className="mt-20 flex flex-col items-center gap-2 opacity-50">
            <span className="text-[10px] tracking-widest uppercase text-slate-500">Scroll to Explore</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-yellow-400 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" ref={aboutRef} className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="gsap-child flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-cyan-400"></div>
            <p className="text-[10px] font-bold tracking-[0.4em] text-cyan-400 uppercase">About The Event</p>
          </div>
          <h2 className="gsap-child text-4xl md:text-6xl font-black font-headline uppercase tracking-tight mb-8">
            What is <span className="text-cyan-400">GothamHack?</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="gsap-child text-slate-300 text-lg leading-relaxed mb-6">
                GothamHack is a 48-hour hackathon bringing together the world's most creative developers, designers, and problem-solvers. Inspired by Gotham City and the relentless pursuit of justice, we challenge teams to build technology that makes a real difference.
              </p>
              <p className="gsap-child text-slate-400 leading-relaxed mb-10">
                Whether you're fighting crime with AI, designing systems that scale, or crafting immersive interfaces — Gotham needs your brilliance. Every submission is a weapon against mediocrity.
              </p>
              <div className="gsap-child grid grid-cols-3 gap-6">
                {[['48', 'Hours'], ['500+', 'Hackers'], ['$50K', 'Prizes']].map(([num, label]) => (
                  <div key={label} className="text-center p-4 bg-white/[0.03] border border-white/5 rounded-2xl">
                    <div className="text-3xl font-black text-yellow-400">{num}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="gsap-child grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: 'groups', title: 'Team Based', desc: 'Form teams of 2–4 and tackle problems together. Solo participation also welcome.' },
                { icon: 'workspace_premium', title: 'Mentorship', desc: 'Industry leaders coach teams during the event. Real-time feedback from experts.' },
                { icon: 'videogame_asset', title: 'Themed Tracks', desc: '4 problem domains inspired by the Batman universe. Choose your battleground.' },
                { icon: 'celebration', title: 'Live Demo Day', desc: 'Winners present on the main stage before Gotham\'s top tech investors and CEOs.' },
              ].map((card) => (
                <div key={card.title} className="p-5 bg-white/[0.03] border border-white/5 rounded-2xl hover:border-cyan-500/20 transition-colors">
                  <span className="material-symbols-outlined text-cyan-400 text-2xl mb-3 block">{card.icon}</span>
                  <h3 className="font-bold text-white text-sm mb-2">{card.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRACKS ── */}
      <section id="tracks" ref={tracksRef} className="relative py-32 px-6 bg-gradient-to-b from-transparent to-black/30">
        <div className="max-w-6xl mx-auto">
          <div className="gsap-child text-center mb-16">
            <p className="text-[10px] font-bold tracking-[0.4em] text-yellow-400 uppercase mb-3">Challenge Tracks</p>
            <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tight">
              Choose Your <span className="text-yellow-400">Battleground</span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">Four themed tracks. Each inspired by a villain of Gotham. Pick your nemesis and build the solution.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                villain: 'The Dark Knight', track: 'AI & Machine Learning', icon: 'psychology',
                color: 'yellow', prize: '$15,000',
                desc: 'Build intelligent systems that anticipate, adapt, and protect. From predictive analytics to autonomous agents — deploy your neural arsenal.',
                tags: ['NLP', 'Computer Vision', 'Reinforcement Learning', 'LLMs']
              },
              {
                villain: 'The Joker\'s Casino', track: 'Full-Stack Web', icon: 'code',
                color: 'purple', prize: '$12,000',
                desc: 'Build the web application that Gotham deserves. End-to-end, scalable, performant — no chaos tolerated in your architecture.',
                tags: ['Next.js', 'APIs', 'Databases', 'Authentication']
              },
              {
                villain: 'The Riddler\'s Cube', track: 'Open Innovation', icon: 'lightbulb',
                color: 'cyan', prize: '$12,000',
                desc: 'Solve the riddle. Build anything that creates tangible impact in education, health, environment, or civic tech. No constraints.',
                tags: ['Social Impact', 'EdTech', 'HealthTech', 'GovTech']
              },
              {
                villain: 'Catwoman\'s Heist', track: 'WebGL & Creative Tech', icon: 'view_in_ar',
                color: 'cyan', prize: '$11,000',
                desc: 'Steal the show. Craft immersive experiences using WebGL, Three.js, WebXR, or generative art. Beauty is the weapon.',
                tags: ['Three.js', 'WebXR', 'Shaders', 'Generative Art']
              }
            ].map((track) => {
              const colMap: Record<string, string> = {
                yellow: 'border-yellow-400/30 hover:border-yellow-400/60 hover:shadow-[0_0_40px_rgba(255,215,9,0.05)]',
                purple: 'border-purple-500/30 hover:border-purple-500/60 hover:shadow-[0_0_40px_rgba(194,128,255,0.05)]',
                cyan: 'border-cyan-500/30 hover:border-cyan-500/60 hover:shadow-[0_0_40px_rgba(0,227,253,0.05)]',
              };
              const textMap: Record<string, string> = {
                yellow: 'text-yellow-400', purple: 'text-purple-400', cyan: 'text-cyan-400'
              };
              const bgMap: Record<string, string> = {
                yellow: 'bg-yellow-400/10', purple: 'bg-purple-400/10', cyan: 'bg-cyan-400/10'
              };
              return (
                <div key={track.track} className={`track-card group bg-[#0c0e12] border rounded-2xl p-8 transition-all duration-500 cursor-pointer ${colMap[track.color]}`}>
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 rounded-xl ${bgMap[track.color]}`}>
                      <span className={`material-symbols-outlined text-3xl ${textMap[track.color]}`}>{track.icon}</span>
                    </div>
                    <span className={`text-2xl font-black ${textMap[track.color]}`}>{track.prize}</span>
                  </div>
                  <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-2">{track.villain}</p>
                  <h3 className="text-xl font-black uppercase tracking-tight text-white mb-4">{track.track}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{track.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {track.tags.map(t => (
                      <span key={t} className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-slate-400 uppercase tracking-wider">{t}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TIMELINE (GSAP PINNED FRAMES) ── */}
      <section id="timeline" className="relative">
        {/* Pin container */}
        <div ref={timelineRef} className="h-screen overflow-hidden bg-[#070a0f] relative">
          {/* Header HUD */}
          <div className="absolute top-0 left-0 right-0 z-20 px-6 md:px-16 pt-8 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold tracking-[0.5em] text-yellow-400 uppercase">Event Timeline</p>
              <h2 className="text-2xl md:text-4xl font-black font-headline uppercase">
                The Mission <span className="text-yellow-400">Map</span>
              </h2>
            </div>
            {/* Progress bar */}
            <div className="hidden md:block w-64 h-1 bg-white/10 rounded-full overflow-hidden">
              <div ref={progressRef} className="h-full bg-yellow-400 transition-none rounded-full" style={{ width: '0%' }} />
            </div>
          </div>

          {/* Frames */}
          <div className="absolute inset-0 pt-28 pb-6 flex items-center">
            {timelineEvents.map((ev, i) => {
              const c = colorMap[ev.color] ?? colorMap['yellow'];
              return (
                <div
                  key={ev.day}
                  ref={el => { if (el) framesRef.current[i] = el; }}
                  className="absolute inset-0 flex items-center justify-center px-6 md:px-24"
                >
                  <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Left: big day marker */}
                    <div>
                      <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full border ${c} text-sm font-bold uppercase tracking-widest mb-6`}>
                        <span className="material-symbols-outlined text-sm">{ev.icon}</span>
                        {ev.day} · {ev.date}
                      </div>
                      <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight text-white mb-4">
                        {ev.title}
                      </h3>
                      <p className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase mb-4">Starts at {ev.time}</p>
                      <p className="text-slate-400 leading-relaxed text-sm md:text-base">{ev.desc}</p>
                    </div>

                    {/* Right: task list */}
                    <div className="space-y-3">
                      {ev.tasks.map((task, ti) => (
                        <div
                          key={task}
                          className={`flex items-center gap-4 p-4 rounded-xl border ${c} bg-white/[0.02]`}
                        >
                          <span className="text-[10px] font-black text-slate-600 w-5 text-center">{ti + 1}</span>
                          <span className="font-bold text-sm text-white">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Frame counter dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
            {timelineEvents.map((ev, i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-white/20" />
            ))}
          </div>
        </div>
      </section>

      {/* ── PRIZES ── */}
      <section id="prizes" ref={prizesRef} className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="gsap-child text-center mb-16">
            <p className="text-[10px] font-bold tracking-[0.4em] text-purple-400 uppercase mb-3">Prizes & Rewards</p>
            <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tight">
              Villain-Tier <span className="text-purple-400">Rewards</span>
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">Every track crowns a winner. The mightiest team earns the Bat-Trophy and the Grand Prize.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {
                place: '1st', title: 'Grand Prize', amount: '$15,000', extra: '+ Internship Opportunities',
                icon: 'emoji_events', color: 'yellow', label: 'The Dark Knight',
                perks: ['$15,000 Cash', 'Silicon Valley Internships', 'Investor Introductions', 'Full-year Mentorship', 'Exclusive Merch Kit']
              },
              {
                place: '2nd', title: 'Silver Shield', amount: '$8,000', extra: '+ Cloud Credits',
                icon: 'military_tech', color: 'cyan', label: 'Robin\'s Regiment',
                perks: ['$8,000 Cash', '$10K AWS/GCP Credits', 'FastTrack Interviews', '6-month Mentorship', 'Gotham Merch Kit']
              },
              {
                place: '3rd', title: 'Bronze Batarang', amount: '$5,000', extra: '+ Swag Packs',
                icon: 'star', color: 'purple', label: 'Commissioner\'s Choice',
                perks: ['$5,000 Cash', 'Premium Swag Packs', 'LinkedIn Features', '3-month Mentorship', 'Certificate of Excellence']
              }
            ].map((prize) => {
              const cMap: Record<string, { border: string; text: string; glow: string; bg: string }> = {
                yellow: { border: 'border-yellow-400/50', text: 'text-yellow-400', glow: 'shadow-[0_0_60px_rgba(255,215,9,0.15)]', bg: 'bg-yellow-400/5' },
                cyan:   { border: 'border-cyan-500/50',  text: 'text-cyan-400',   glow: 'shadow-[0_0_60px_rgba(0,227,253,0.1)]',  bg: 'bg-cyan-400/5' },
                purple: { border: 'border-purple-500/50', text: 'text-purple-400', glow: 'shadow-[0_0_60px_rgba(194,128,255,0.1)]', bg: 'bg-purple-400/5' },
              };
              const c = cMap[prize.color];
              return (
                <div key={prize.place} className={`prize-card rounded-2xl border p-8 flex flex-col ${c.border} ${c.glow} ${c.bg}`}>
                  <div className="flex items-center justify-between mb-8">
                    <div className={`p-3 rounded-full border ${c.border}`}>
                      <span className={`material-symbols-outlined text-2xl ${c.text}`} style={{ fontVariationSettings: "'FILL' 1" }}>{prize.icon}</span>
                    </div>
                    <span className={`text-4xl font-black ${c.text}`}>{prize.amount}</span>
                  </div>
                  <p className="text-[9px] font-bold tracking-widest text-slate-500 uppercase mb-1">{prize.label}</p>
                  <h3 className="text-xl font-black uppercase mb-6 text-white">{prize.title}</h3>
                  <ul className="space-y-3 flex-1">
                    {prize.perks.map(p => (
                      <li key={p} className="flex items-center gap-3 text-sm text-slate-300">
                        <span className={`material-symbols-outlined text-sm ${c.text}`} style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <p className="text-center text-slate-500 text-sm">+ Track-specific prizes for each challenge category. Total prize pool exceeds <span className="text-yellow-400 font-bold">$50,000</span>.</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" ref={faqRef} className="relative py-32 px-6 bg-gradient-to-b from-transparent to-black/40">
        <div className="max-w-3xl mx-auto">
          <div className="gsap-child text-center mb-16">
            <p className="text-[10px] font-bold tracking-[0.4em] text-cyan-400 uppercase mb-3">Frequently Asked Questions</p>
            <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tight">
              Got <span className="text-cyan-400">Questions?</span>
            </h2>
            <p className="text-slate-400 mt-4">Even the Riddler has answers — here are ours.</p>
          </div>
          <div className="gsap-child space-y-3">
            {faqs.map((faq) => <FaqItem key={faq.q} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </section>

      {/* ── REGISTER / CONTACT ── */}
      <section id="register" ref={registerRef} className="relative py-32 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="gsap-child text-center mb-12">
            <p className="text-[10px] font-bold tracking-[0.4em] text-yellow-400 uppercase mb-3">Registration is Open</p>
            <h2 className="text-4xl md:text-6xl font-black font-headline uppercase tracking-tight">
              Join the <span className="text-yellow-400">Dark Knight</span>
            </h2>
            <p className="text-slate-400 mt-4 leading-relaxed">Gotham is under attack. We need coders, designers, and dreamers. Register your team now — spots are limited.</p>
          </div>

          <RegisterForm />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 bg-black py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <span className="text-xl font-black tracking-widest text-white uppercase">
                Gotham<span className="text-yellow-400">Hack</span><span className="text-cyan-400">.io</span>
              </span>
              <p className="text-slate-500 text-sm mt-3 leading-relaxed max-w-xs">
                The world's most immersive hackathon. 48 hours in Gotham to change the world.
              </p>
              <div className="flex gap-4 mt-6">
                {['terminal', 'hub', 'mail', 'chat'].map(icon => (
                  <button key={icon} className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:text-yellow-400 hover:border-yellow-400/40 transition-all">
                    <span className="material-symbols-outlined text-sm">{icon}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest text-yellow-400 uppercase mb-4">Navigate</p>
              <ul className="space-y-2 text-sm text-slate-500">
                {[['#about', 'About'], ['#tracks', 'Tracks'], ['#timeline', 'Timeline'], ['#prizes', 'Prizes'], ['#faq', 'FAQ']].map(([href, label]) => (
                  <li key={href}><a href={href} className="hover:text-white transition-colors">{label}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest text-cyan-400 uppercase mb-4">Contact</p>
              <ul className="space-y-2 text-sm text-slate-500">
                <li>hack@gurudev.io</li>
                <li>+1 (555) GOTHAM-1</li>
                <li>Gotham Convention Center</li>
                <li>1 Dark Knight Blvd, NY</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-slate-600">© 2025 GothamHack. Constructed in Gotham. All rights reserved.</p>
            <p className="text-[11px] text-slate-600">Built with Next.js · Three.js · GSAP · Rapier Physics</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ── Registration Form Component ────────────────────────────────────────────────
function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [vals, setVals] = useState({ team: '', email: '', count: '2', track: '', github: '' });

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 rounded-full bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_40px_rgba(255,215,9,0.2)]">
          <span className="material-symbols-outlined text-yellow-400 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
        </div>
        <h3 className="text-3xl font-black uppercase mb-3">You're In, Caped Coder!</h3>
        <p className="text-slate-400 leading-relaxed">Confirmation sent to <span className="text-yellow-400">{vals.email}</span>. The Bat-Signal is lit for your team.</p>
      </div>
    );
  }

  const inputClass = "w-full bg-[#080c12] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 font-mono focus:outline-none focus:border-yellow-400/50 focus:shadow-[0_0_15px_rgba(255,215,9,0.05)] transition-all";

  return (
    <form
      onSubmit={e => { e.preventDefault(); setSubmitted(true); }}
      className="bg-[#0c0e12] border border-yellow-400/10 rounded-2xl p-8 space-y-5 shadow-[0_0_60px_rgba(255,215,9,0.03)]"
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-3 h-3 rounded-full bg-red-500/60" />
        <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
        <div className="w-3 h-3 rounded-full bg-green-500/60" />
        <span className="ml-3 text-[10px] font-mono text-slate-600 tracking-widest">GOTHAM_REGISTRATION_PORTAL</span>
      </div>

      {[
        { id: 'team', label: 'Team Name', placeholder: 'e.g., The Dark Devs', type: 'text', icon: 'groups' },
        { id: 'email', label: 'Team Lead Email', placeholder: 'captain@gotham.io', type: 'email', icon: 'email' },
        { id: 'github', label: 'GitHub Username', placeholder: 'dark_knight_dev', type: 'text', icon: 'terminal' },
      ].map(f => (
        <div key={f.id}>
          <label className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">
            <span className="material-symbols-outlined text-yellow-400 text-sm">{f.icon}</span>
            {f.label}
          </label>
          <input
            id={f.id}
            type={f.type}
            required
            placeholder={f.placeholder}
            value={vals[f.id as keyof typeof vals]}
            onChange={e => setVals(v => ({ ...v, [f.id]: e.target.value }))}
            className={inputClass}
          />
        </div>
      ))}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">
            <span className="material-symbols-outlined text-yellow-400 text-sm">person</span>
            Team Size
          </label>
          <select
            required
            value={vals.count}
            onChange={e => setVals(v => ({ ...v, count: e.target.value }))}
            className={`${inputClass} appearance-none`}
          >
            {['1 (Solo)', '2', '3', '4'].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div>
          <label className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">
            <span className="material-symbols-outlined text-yellow-400 text-sm">category</span>
            Track
          </label>
          <select
            required
            value={vals.track}
            onChange={e => setVals(v => ({ ...v, track: e.target.value }))}
            className={`${inputClass} appearance-none`}
          >
            <option value="">Select track...</option>
            <option value="ai">AI & Machine Learning</option>
            <option value="fullstack">Full-Stack Web</option>
            <option value="open">Open Innovation</option>
            <option value="webgl">WebGL & Creative Tech</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 bg-yellow-400 text-black rounded-xl font-black text-sm tracking-widest uppercase hover:bg-yellow-300 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,215,9,0.2)] flex items-center justify-center gap-3 mt-2"
      >
        <span className="material-symbols-outlined">bolt</span>
        Deploy My Team to Gotham
      </button>
    </form>
  );
}
