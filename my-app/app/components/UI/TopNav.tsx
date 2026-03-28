'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#tracks', label: 'Tracks' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#prizes', label: 'Prizes' },
  { href: '#faq', label: 'FAQ' },
];

export default function TopNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-yellow-400/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex justify-between items-center px-6 md:px-10 h-16 pointer-events-auto">
      <Link href="/" className="flex items-center gap-2 group">
        <span className="text-xl font-black tracking-wider text-white font-headline uppercase">
          Gotham<span className="text-yellow-400">Hack</span>
          <span className="text-cyan-400">.io</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="font-headline tracking-wider uppercase text-xs text-slate-400 hover:text-yellow-400 transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <a
          href="#register"
          className="hidden md:flex items-center gap-2 px-5 py-2 bg-yellow-400 text-black rounded-full font-black text-xs tracking-widest uppercase hover:bg-yellow-300 transition-all shadow-[0_0_20px_rgba(255,215,9,0.3)] active:scale-95"
        >
          Register Now
        </a>
      </div>
    </nav>
  );
}
