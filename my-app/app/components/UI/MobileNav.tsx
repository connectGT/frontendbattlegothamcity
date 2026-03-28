'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const mobileLinks = [
  { icon: 'home', label: 'Home', href: '/' },
  { icon: 'architecture', label: 'Tracks', href: '#tracks' },
  { icon: 'timeline', label: 'Timeline', href: '#timeline' },
  { icon: 'emoji_events', label: 'Prizes', href: '#prizes' },
  { icon: 'app_registration', label: 'Register', href: '#register' },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-2xl border-t border-cyan-900/30 pointer-events-auto">
      <div className="flex items-center justify-around px-2 py-2">
        {mobileLinks.map((link) => {
          const active = pathname === link.href;
          return (
            <a
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center gap-1 py-2 px-3 transition-colors duration-200 ${
                active ? 'text-yellow-400' : 'text-slate-500 hover:text-cyan-400'
              }`}
            >
              <span className="material-symbols-outlined text-xl">{link.icon}</span>
              <span className="text-[9px] font-bold tracking-widest uppercase">{link.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
