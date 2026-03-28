'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sideLinks = [
  { icon: 'home', label: 'Home', href: '/' },
  { icon: 'architecture', label: 'Tracks', href: '/blueprints' },
  { icon: 'timeline', label: 'Timeline', href: '/chronicle' },
  { icon: 'app_registration', label: 'Register', href: '/registry' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col pt-20 pb-8 h-screen w-64 fixed left-0 top-0 z-40 bg-black/80 backdrop-blur-2xl border-r border-cyan-900/30 shadow-[20px_0_50px_rgba(0,0,0,0.5)] pointer-events-auto">
      <div className="px-6 mb-10">
        <h2 className="text-cyan-400 font-black text-xl font-headline uppercase">Hackathon</h2>
        <p className="text-[10px] text-slate-500 tracking-[0.2em] font-bold">GOTHAM_NIGHT_2025</p>
      </div>

      <nav className="flex-1 space-y-1">
        {sideLinks.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-4 p-4 w-full font-headline text-xs font-bold uppercase transition-all duration-200 hover:translate-x-1 ${
                active
                  ? 'bg-yellow-400/10 text-yellow-400 border-l-4 border-yellow-400'
                  : 'text-slate-500 hover:bg-white/5 hover:text-cyan-300'
              }`}
            >
              <span className="material-symbols-outlined">{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Register CTA */}
      <div className="px-6 mt-auto space-y-3">
        <Link
          href="/registry"
          className="block w-full py-3 text-center bg-yellow-400 text-black rounded-xl font-black text-xs tracking-widest uppercase hover:bg-yellow-300 transition-all shadow-[0_0_20px_rgba(255,215,9,0.2)] active:scale-95"
        >
          Register Team
        </Link>
        <p className="text-[10px] text-center text-slate-500 font-bold tracking-widest">48 HRS · MAY 2025</p>
      </div>
    </aside>
  );
}
