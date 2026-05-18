'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronRight, HelpCircle } from 'lucide-react';
import { CONDITIONS } from '@/constants';
import { fadeUp, scaleUp, staggerContainer, blurIn, viewportOnce } from '@/animations/variants';

const CATEGORIES = [
  { id: 'all', label: 'All Conditions' },
  { id: 'spine', label: 'Spine & Disc' },
  { id: 'brain', label: 'Brain & Cranial' },
  { id: 'nerve', label: 'Peripheral Nerve' },
];

export default function Conditions() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [selected, setSelected] = useState<(typeof CONDITIONS)[0] | null>(null);

  const filtered = CONDITIONS.filter((c) => {
    const matchQ = query === '' || c.name.toLowerCase().includes(query.toLowerCase()) || c.description.toLowerCase().includes(query.toLowerCase());
    const matchC = cat === 'all' || c.category === cat;
    return matchQ && matchC;
  });

  return (
    <section id="conditions" className="section-py bg-white relative overflow-hidden" aria-label="Conditions treated">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-navy-50/40 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mb-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div>
              <motion.span variants={fadeUp} className="text-[11px] font-extrabold text-teal-600 tracking-[0.25em] uppercase block mb-4">Patient Resource Library</motion.span>
              <motion.h2 variants={blurIn} className="text-3xl md:text-4xl lg:text-[3.25rem] font-black text-navy-900 leading-[1.1]">Conditions We Treat</motion.h2>
            </div>
            <motion.div variants={fadeUp} className="relative w-full lg:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search conditions..." className="w-full pl-11 pr-10 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 focus:bg-white focus:border-teal-500 focus:outline-none transition-all" aria-label="Search conditions" />
              {query && (<button onClick={() => setQuery('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors" aria-label="Clear"><X className="w-4 h-4" /></button>)}
            </motion.div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => setCat(c.id)} className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${cat === c.id ? 'bg-navy-900 text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-navy-900'}`}>{c.label}</button>
            ))}
          </div>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((cond) => (
              <motion.button key={cond.name} layout variants={scaleUp} initial="hidden" animate="visible" exit={{ opacity: 0, scale: 0.96 }} onClick={() => setSelected(cond)} className="card-premium p-6 text-left flex flex-col gap-4 group w-full focus-visible:outline-none">
                <div className="flex items-start justify-between">
                  <span className={`text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-full ${cond.category === 'spine' ? 'bg-blue-50 text-blue-600' : cond.category === 'brain' ? 'bg-purple-50 text-purple-600' : 'bg-emerald-50 text-emerald-600'}`}>{cond.category}</span>
                  <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-400 group-hover:bg-teal-600 group-hover:text-white flex items-center justify-center transition-all duration-500"><ChevronRight className="w-4 h-4" /></span>
                </div>
                <div>
                  <h3 className="font-black text-navy-900 text-base leading-snug mb-2.5 group-hover:text-teal-700 transition-colors duration-300">{cond.name}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{cond.description}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <HelpCircle className="w-12 h-12 text-slate-200 mx-auto mb-4" />
            <p className="font-bold text-navy-900">No matching conditions found</p>
            <p className="text-sm text-slate-400 mt-1">Try adjusting your search or category filter</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 bg-navy-950/60 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl" role="dialog" aria-modal="true">
              <div className="flex items-start justify-between mb-6">
                <span className={`text-[10px] font-extrabold tracking-widest uppercase px-2.5 py-1 rounded-full ${selected.category === 'spine' ? 'bg-blue-50 text-blue-600' : selected.category === 'brain' ? 'bg-purple-50 text-purple-600' : 'bg-emerald-50 text-emerald-600'}`}>{selected.category}</span>
                <button onClick={() => setSelected(null)} className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors" aria-label="Close"><X className="w-4 h-4" /></button>
              </div>
              <h3 className="text-2xl font-black text-navy-900 mb-4">{selected.name}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-7">{selected.description}</p>
              <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3">Common Symptoms</h4>
              <ul className="space-y-2.5 mb-8">
                {selected.symptoms.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" />{s}
                  </li>
                ))}
              </ul>
              <div className="flex gap-3">
                <button onClick={() => setSelected(null)} className="btn-outline flex-1 justify-center !py-3">Close</button>
                <a href="#contact" onClick={() => setSelected(null)} className="btn-primary flex-1 justify-center !py-3">Request Consultation</a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
