import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chronicle | GuruDev.io',
  description: 'Timeline of missions, deployments, and creative milestones across the GuruDev.io universe.',
};

const events = [
  { year: '2024', month: 'DEC', title: 'GuruDev.io Launch', desc: 'Deployed the Gotham Night spatial web experience to production.', tag: 'Milestone', color: 'cyan' },
  { year: '2024', month: 'NOV', title: 'WebGL Architecture', desc: 'Integrated React Three Fiber and Rapier physics into the core stack.', tag: 'Engineering', color: 'yellow' },
  { year: '2024', month: 'OCT', title: 'Design System v1', desc: 'Published the Gotham design tokens — Cyan, Joker Purple, Bat-Signal Yellow.', tag: 'Design', color: 'purple' },
  { year: '2024', month: 'SEP', title: 'Bat-Signal Protocol', desc: 'Built the volumetric spotlight scanning system using SpotLight instancing.', tag: 'Engineering', color: 'cyan' },
  { year: '2024', month: 'AUG', title: 'Neural Routing Engine', desc: 'First full-stack engine shipped, 99.8% uptime since deployment.', tag: 'Milestone', color: 'yellow' },
  { year: '2024', month: 'JUL', title: 'Chaos Filter Alpha', desc: 'Machine learning pipeline brought online to filter incoming threat vectors.', tag: 'ML Ops', color: 'purple' },
];

const colorMap: Record<string, { line: string; dot: string; tag: string }> = {
  cyan:   { line: 'border-cyan-500/30',   dot: 'bg-cyan-400 shadow-[0_0_10px_#00e3fd]',   tag: 'bg-cyan-500/10 text-cyan-400' },
  yellow: { line: 'border-yellow-500/30', dot: 'bg-yellow-400 shadow-[0_0_10px_#ffd709]', tag: 'bg-yellow-500/10 text-yellow-400' },
  purple: { line: 'border-purple-500/30', dot: 'bg-purple-400 shadow-[0_0_10px_#c280ff]', tag: 'bg-purple-500/10 text-purple-400' },
};

export default function ChroniclePage() {
  return (
    <main className="lg:pl-64 pt-16 min-h-screen bg-[#080c12] text-white">
      <div className="max-w-4xl mx-auto px-8 py-16">
        {/* Header */}
        <div className="mb-20">
          <p className="text-[10px] font-bold tracking-[0.4em] text-yellow-400 uppercase mb-3">GOTHAM_PROT_03</p>
          <h1 className="text-6xl font-black font-headline uppercase tracking-tight mb-4">
            Chro<span className="text-yellow-400">nicle</span>
          </h1>
          <p className="text-slate-400 text-lg">Annotated mission log. Every deployment a battle. Every release a victory.</p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[72px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-cyan-500/40 via-yellow-500/20 to-purple-500/40"></div>

          <div className="space-y-16">
            {events.map((event, i) => {
              const c = colorMap[event.color];
              return (
                <div key={i} className="flex gap-8 group">
                  {/* Date block */}
                  <div className="flex-none w-[72px] text-right">
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{event.year}</p>
                    <p className="text-lg font-black text-on-surface uppercase">{event.month}</p>
                  </div>

                  {/* Dot */}
                  <div className={`relative flex-none w-3 h-3 rounded-full mt-1.5 ${c.dot} group-hover:scale-150 transition-transform duration-300 z-10`}></div>

                  {/* Content */}
                  <div className={`flex-1 pb-12 border-b ${c.line} group-last:border-0`}>
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-3 ${c.tag}`}>{event.tag}</span>
                    <h2 className="text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-white">{event.title}</h2>
                    <p className="text-slate-400 leading-relaxed">{event.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
