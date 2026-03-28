'use client';

import { useState } from 'react';
import type { Metadata } from 'next';

const fields = [
  { id: 'handle', label: 'Operative Handle', placeholder: 'e.g., dark_knight_42', type: 'text', icon: 'person' },
  { id: 'signal', label: 'Signal Frequency (Email)', placeholder: 'your@gotham.io', type: 'email', icon: 'wifi_tethering' },
  { id: 'mission', label: 'Mission Classification', placeholder: 'Select type...', type: 'select', icon: 'category',
    options: ['Strategic Partnership', 'Technical Collaboration', 'Recruitment', 'Consulting', 'Other'] },
  { id: 'transmission', label: 'Transmission', placeholder: 'Encode your message here...', type: 'textarea', icon: 'terminal' },
];

export default function RegistryPage() {
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="lg:pl-64 pt-16 min-h-screen bg-[#080c12] text-white flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto px-8">
          <div className="w-20 h-20 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(0,227,253,0.2)]">
            <span className="material-symbols-outlined text-cyan-400 text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
          <p className="text-[10px] font-bold tracking-[0.4em] text-cyan-400 uppercase mb-3">TRANSMISSION_CONFIRMED</p>
          <h2 className="text-4xl font-black uppercase mb-4">Signal Received</h2>
          <p className="text-slate-400 leading-relaxed">Your transmission has been routed through the Gotham secure channel. Expect a response within 24 hours.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="lg:pl-64 pt-16 min-h-screen bg-[#080c12] text-white">
      <div className="max-w-3xl mx-auto px-8 py-16">
        {/* Header */}
        <div className="mb-16">
          <p className="text-[10px] font-bold tracking-[0.4em] text-purple-400 uppercase mb-3">GOTHAM_PROT_04</p>
          <h1 className="text-6xl font-black font-headline uppercase tracking-tight mb-4">
            Reg<span className="text-purple-400">istry</span>
          </h1>
          <p className="text-slate-400 text-lg">Secure transmission terminal. All messages encrypted via Gotham protocol.</p>
        </div>

        {/* Terminal UI */}
        <div className="bg-[#0c0e12] border border-purple-500/20 rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(194,128,255,0.05)]">
          {/* Terminal header bar */}
          <div className="flex items-center gap-2 px-6 py-4 border-b border-white/5 bg-black/30">
            <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
            <span className="ml-4 text-[10px] font-mono text-slate-500 tracking-widest">GOTHAM_SECURE_TERMINAL_v2.0</span>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {fields.map((f) => (
              <div key={f.id}>
                <label className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">
                  <span className="material-symbols-outlined text-purple-400 text-sm">{f.icon}</span>
                  {f.label}
                </label>

                {f.type === 'textarea' ? (
                  <textarea
                    id={f.id}
                    value={values[f.id] ?? ''}
                    onChange={e => setValues(v => ({ ...v, [f.id]: e.target.value }))}
                    placeholder={f.placeholder}
                    rows={4}
                    className="w-full bg-[#080c12] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 font-mono focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(194,128,255,0.1)] transition-all resize-none"
                  />
                ) : f.type === 'select' ? (
                  <select
                    id={f.id}
                    value={values[f.id] ?? ''}
                    onChange={e => setValues(v => ({ ...v, [f.id]: e.target.value }))}
                    className="w-full bg-[#080c12] border border-white/10 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(194,128,255,0.1)] transition-all appearance-none"
                  >
                    <option value="" className="text-slate-600">{f.placeholder}</option>
                    {f.options?.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input
                    id={f.id}
                    type={f.type}
                    value={values[f.id] ?? ''}
                    onChange={e => setValues(v => ({ ...v, [f.id]: e.target.value }))}
                    placeholder={f.placeholder}
                    className="w-full bg-[#080c12] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 font-mono focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(194,128,255,0.1)] transition-all"
                  />
                )}
              </div>
            ))}

            <button
              type="submit"
              className="w-full py-4 bg-purple-500 text-white rounded-xl font-bold text-sm tracking-widest uppercase hover:bg-purple-400 active:scale-95 transition-all shadow-[0_0_30px_rgba(194,128,255,0.3)] flex items-center justify-center gap-3 mt-4"
            >
              <span className="material-symbols-outlined">send</span>
              Transmit Signal
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
