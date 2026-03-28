import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-12 px-8 border-t-2 border-purple-500/30 bg-slate-950 glow-boundary shadow-[0_-4px_20px_rgba(194,128,255,0.15)] relative z-50 pointer-events-auto">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-8">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-purple-500 font-bold text-xl font-headline tracking-widest">GuruDev.io</span>
          <p className="text-slate-600 font-headline text-[10px] tracking-widest mt-2">© 2024 GURUDEV.IO - CONSTRUCTED IN GOTHAM</p>
        </div>
        
        <div className="flex gap-8">
          <a className="text-slate-600 hover:text-purple-400 font-headline text-[10px] tracking-widest uppercase transition-all" href="#">System Status</a>
          <a className="text-slate-600 hover:text-purple-400 font-headline text-[10px] tracking-widest uppercase transition-all" href="#">Encrypted Logs</a>
          <a className="text-slate-600 hover:text-purple-400 font-headline text-[10px] tracking-widest uppercase transition-all" href="#">Neural Link</a>
        </div>
        
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full border border-purple-500/30 flex items-center justify-center text-slate-500 hover:text-purple-400 hover:border-purple-400 transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">terminal</span>
          </div>
          <div className="w-8 h-8 rounded-full border border-purple-500/30 flex items-center justify-center text-slate-500 hover:text-purple-400 hover:border-purple-400 transition-all cursor-pointer">
            <span className="material-symbols-outlined text-sm">hub</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
