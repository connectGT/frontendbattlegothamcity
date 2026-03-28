import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blueprints | GuruDev.io',
  description: 'Project case studies and technical blueprints from the Gotham Construction Engine.',
};

export default function BlueprintsPage() {
  const projects = [
    { id: '01', title: 'Neural Routing Engine', tag: 'Full-Stack', tech: ['Next.js', 'Rapier', 'Tailwind'], status: 'Deployed', color: 'cyan' },
    { id: '02', title: 'Chaos Filter System', tag: 'ML Ops', tech: ['Python', 'TensorFlow', 'FastAPI'], status: 'In Progress', color: 'purple' },
    { id: '03', title: 'Gotham Data Vault', tag: 'Backend', tech: ['Go', 'PostgreSQL', 'Redis'], status: 'Deployed', color: 'yellow' },
    { id: '04', title: 'Bat-Signal Protocol', tag: 'WebGL', tech: ['Three.js', 'GLSL', 'WebSockets'], status: 'Deployed', color: 'cyan' },
    { id: '05', title: 'Arkham UI Framework', tag: 'Design System', tech: ['Tailwind', 'Storybook', 'Figma'], status: 'Planning', color: 'purple' },
    { id: '06', title: 'Z-Axis Navigation', tag: 'Frontend', tech: ['GSAP', 'R3F', 'TypeScript'], status: 'Deployed', color: 'yellow' },
  ];

  const colorMap: Record<string, string> = {
    cyan: 'border-cyan-500/40 text-cyan-400 shadow-[0_0_20px_rgba(0,227,253,0.1)]',
    purple: 'border-purple-500/40 text-purple-400 shadow-[0_0_20px_rgba(194,128,255,0.1)]',
    yellow: 'border-yellow-500/40 text-yellow-400 shadow-[0_0_20px_rgba(255,215,9,0.1)]',
  };

  const statusColor: Record<string, string> = {
    Deployed: 'bg-cyan-500/20 text-cyan-400',
    'In Progress': 'bg-yellow-500/20 text-yellow-400',
    Planning: 'bg-purple-500/20 text-purple-400',
  };

  return (
    <main className="lg:pl-64 pt-16 min-h-screen bg-[#080c12] text-white">
      <div className="max-w-6xl mx-auto px-8 py-16">
        {/* Header */}
        <div className="mb-16">
          <p className="text-[10px] font-bold tracking-[0.4em] text-cyan-400 uppercase mb-3">GOTHAM_PROT_02</p>
          <h1 className="text-6xl font-black font-headline uppercase tracking-tight mb-4">
            Blue<span className="text-cyan-400">prints</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-xl">Classified project dossiers. Each file represents a deployed system built in the heart of Gotham.</p>
        </div>

        {/* Filter bar */}
        <div className="flex gap-3 mb-12 flex-wrap">
          {['All', 'Full-Stack', 'Frontend', 'Backend', 'WebGL', 'ML Ops', 'Design System'].map(tag => (
            <button
              key={tag}
              className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest border border-white/10 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-400 transition-all duration-200"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className={`group bg-[#0c0e12] border rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 cursor-pointer ${colorMap[p.color]}`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase">{p.id}</span>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColor[p.status]}`}>{p.status}</span>
              </div>

              <h2 className="text-xl font-black uppercase tracking-tight mb-4 group-hover:text-white transition-colors">{p.title}</h2>

              <div className="mb-6">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{p.tag}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {p.tech.map(t => (
                  <span key={t} className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-slate-400 uppercase tracking-wider">{t}</span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all duration-300">
                <span>Open Dossier</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
