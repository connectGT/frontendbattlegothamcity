import React from 'react';

export default function StatusIndicators() {
  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4 pointer-events-auto">
      <div className="flex items-center gap-3 bg-surface-container-high p-2 pr-4 rounded-full glow-boundary border border-white/5 shadow-2xl">
        <div className="w-4 h-4 rounded-full bg-secondary shadow-[0_0_10px_#ffd709]"></div>
        <span className="text-[10px] font-black text-on-surface uppercase tracking-tighter">System Nominal</span>
      </div>
      <div className="flex items-center gap-3 bg-surface-container-high p-2 pr-4 rounded-full glow-boundary border border-white/5 shadow-2xl">
        <div className="w-4 h-4 rounded-full bg-tertiary shadow-[0_0_10px_#c280ff]"></div>
        <span className="text-[10px] font-black text-on-surface uppercase tracking-tighter">Chaos Filter Active</span>
      </div>
    </div>
  );
}
