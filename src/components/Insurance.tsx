'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, CheckCircle2, AlertTriangle, HelpCircle, RefreshCw, ArrowRight } from 'lucide-react';
import { INSURANCE_PROVIDERS, SITE_CONFIG } from '@/constants';
import { fadeUp, slideInLeft, slideInRight, blurIn, staggerContainer, viewportOnce } from '@/animations/variants';

const MARQUEE_NAMES = [
  'Aetna', 'Blue Cross Blue Shield', 'Medicare', 'Medicaid',
  'PacificSource', 'Providence', 'Cigna', 'UnitedHealthcare',
  'Moda Health', 'OHP', 'Kaiser', 'Humana', 'Regence',
];

function InsuranceMarquee() {
  const items = [...MARQUEE_NAMES, ...MARQUEE_NAMES];
  return (
    <div className="relative overflow-hidden py-8 mb-16" aria-label="Insurance providers">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />
      <div className="flex gap-4 animate-marquee" style={{ width: 'max-content' }}>
        {items.map((name, i) => (
          <div key={`${name}-${i}`} className="flex items-center gap-2.5 px-5 py-3 bg-white rounded-xl border border-slate-200/80 whitespace-nowrap hover:border-teal-300 hover:shadow-[0_4px_16px_rgba(13,148,136,0.08)] transition-all duration-400 cursor-default">
            <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
            <span className="text-sm font-bold text-slate-700">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Insurance() {
  const [selected, setSelected] = useState('');
  const [result, setResult] = useState<(typeof INSURANCE_PROVIDERS)[0] | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const found = INSURANCE_PROVIDERS.find((p) => p.id === selected);
    if (found) setResult(found);
  };

  const statusConfig = {
    'in-network': { icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', label: 'IN-NETWORK — FULLY COVERED' },
    conditional: { icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', label: 'CONDITIONAL — PRIOR AUTH REQUIRED' },
    'referral-required': { icon: HelpCircle, color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-200', label: 'REFERRAL REQUIRED FROM PCP' },
  };

  return (
    <section id="insurance" className="section-py bg-slate-50/70 relative overflow-hidden" aria-label="Insurance and coverage">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-100/15 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce} className="text-center mb-14">
          <motion.span variants={fadeUp} className="text-[11px] font-extrabold text-teal-600 tracking-[0.25em] uppercase block mb-4">Insurance & Coverage</motion.span>
          <motion.h2 variants={blurIn} className="text-3xl md:text-4xl lg:text-[3.25rem] font-black text-navy-900 leading-[1.1] max-w-2xl mx-auto">We Accept Most Major Insurance Plans</motion.h2>
          <motion.p variants={fadeUp} className="text-slate-500 mt-5 max-w-xl mx-auto text-base">Our team coordinates the entire authorization process on your behalf.</motion.p>
        </motion.div>

        <InsuranceMarquee />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={viewportOnce} className="space-y-7">
            <h3 className="text-2xl font-black text-navy-900">Making Advanced Care Accessible</h3>
            <p className="text-slate-600 leading-relaxed">Portland Neurosurgery is in-network with a broad range of commercial insurance, Medicare, and regional health plans. Our billing coordinator manages prior authorizations and referrals directly with your insurer.</p>
            <div className="grid grid-cols-2 gap-3">
              {INSURANCE_PROVIDERS.filter((p) => p.status === 'in-network').map((p) => (
                <div key={p.id} className="flex items-center gap-2.5 p-4 bg-white rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0" />
                  <span className="text-xs font-bold text-slate-700">{p.name}</span>
                </div>
              ))}
            </div>
            <a href={`tel:${SITE_CONFIG?.phone}`} className="btn-outline self-start">Speak with Billing Team <ArrowRight className="w-4 h-4" /></a>
          </motion.div>

          <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <div className="card-premium p-8">
              <div className="flex items-center gap-3.5 mb-8 pb-7 border-b border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center"><ShieldCheck className="w-6 h-6" /></div>
                <div>
                  <h3 className="font-black text-navy-900 text-lg">Coverage Checker</h3>
                  <p className="text-[11px] text-slate-400 font-bold tracking-[0.15em] uppercase mt-0.5">Verify Your Insurance</p>
                </div>
              </div>
              <AnimatePresence mode="wait">
                {!result ? (
                  <motion.form key="form" onSubmit={handleCheck} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                    <div>
                      <label htmlFor="carrier-select" className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">Select Your Insurance Carrier</label>
                      <select id="carrier-select" value={selected} onChange={(e) => setSelected(e.target.value)} required className="w-full bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl py-3.5 px-4 focus:bg-white focus:border-teal-500 focus:outline-none transition-all duration-300">
                        <option value="">— Choose a carrier —</option>
                        {INSURANCE_PROVIDERS.map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
                      </select>
                    </div>
                    <button type="submit" disabled={!selected} className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none">Check Coverage</button>
                  </motion.form>
                ) : (
                  <motion.div key="result" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                    {(() => {
                      const cfg = statusConfig[result.status as keyof typeof statusConfig];
                      const Icon = cfg.icon;
                      return (
                        <div className={`p-5 rounded-2xl border ${cfg.bg} ${cfg.border} flex items-start gap-4`}>
                          <Icon className={`w-6 h-6 ${cfg.color} shrink-0 mt-0.5`} />
                          <div>
                            <span className={`text-[10px] font-extrabold tracking-widest uppercase block mb-1 ${cfg.color}`}>{cfg.label}</span>
                            <p className="text-base font-black text-navy-900">{result.name}</p>
                          </div>
                        </div>
                      );
                    })()}
                    <div className="flex gap-3">
                      <button onClick={() => { setResult(null); setSelected(''); }} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors"><RefreshCw className="w-3.5 h-3.5" /> Check Another</button>
                      <a href="#contact" className="flex-1 btn-primary !py-3.5 !text-xs justify-center">Schedule Now</a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
