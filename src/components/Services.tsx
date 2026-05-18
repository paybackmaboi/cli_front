'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, CheckCircle2, Sparkles, ArrowRight, Plus, Minus } from 'lucide-react';
import { SERVICES } from '@/constants';
import { fadeUp, staggerContainer, scaleUp, blurIn, viewportOnce } from '@/animations/variants';

const ServiceIcon = ({ type }: { type: string }) => {
  const paths: Record<string, string> = {
    spine: 'M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83',
    nerve: 'M8.56 2.9A7 7 0 0 1 19 9v1h2M3 9h2M12 2v2M9.5 15.5 12 13l2.5 2.5 1.5-5.5-5.5 1.5Z',
    precision: 'M12 12m-10 0a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 12m-6 0a6 6 0 1 0 12 0 6 6 0 1 0-12 0M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    consult: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
    rehab: 'M16 2v5h5M21 6.5l-5-5M9 9m-7 0a7 7 0 1 0 14 0 7 7 0 1 0-14 0M9 9v3l2 2',
  };
  const brain = type === 'brain';
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {brain ? (
        <>
          <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
          <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
        </>
      ) : (
        <path d={paths[type] || paths.consult} />
      )}
    </svg>
  );
};

export default function Services() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="services" className="section-py bg-slate-50/70 relative overflow-hidden" aria-label="Neurosurgical services">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-100/20 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy-50/30 rounded-full blur-[100px] translate-y-1/3" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce} className="text-center max-w-3xl mx-auto mb-16">
          <motion.span variants={fadeUp} className="text-[11px] font-extrabold text-teal-600 tracking-[0.25em] uppercase block mb-4">Expert Procedures</motion.span>
          <motion.h2 variants={blurIn} className="text-3xl md:text-4xl lg:text-[3.25rem] font-black text-navy-900 leading-[1.1] mb-6">Surgical Services & Specialties</motion.h2>
          <motion.p variants={fadeUp} className="text-slate-500 text-base leading-relaxed">Comprehensive neurosurgical services — from minimally invasive spine procedures to complex cranial microsurgery.</motion.p>
        </motion.div>
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => {
            const isOpen = activeId === service.id;
            return (
              <motion.div key={service.id} variants={scaleUp} className="card-premium overflow-hidden flex flex-col">
                <button onClick={() => setActiveId(isOpen ? null : service.id)} className="w-full text-left p-7 flex flex-col gap-5 focus-visible:outline-none group" aria-expanded={isOpen}>
                  <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 border border-teal-100/80 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-all duration-500 group-hover:shadow-[0_4px_16px_rgba(13,148,136,0.3)]">
                    <ServiceIcon type={service.icon} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[17px] font-black text-navy-900 mb-2 leading-snug group-hover:text-teal-700 transition-colors duration-300">{service.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{service.shortDesc}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100/80">
                    <span className="text-xs font-bold text-teal-600">{isOpen ? 'Show less' : 'View procedures'}</span>
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <div className="px-7 pb-7 space-y-5 border-t border-slate-100 pt-5">
                        <div className="flex items-start gap-2.5 p-4 bg-teal-50/60 rounded-xl border border-teal-100/80">
                          <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <p className="text-xs font-semibold text-teal-800 leading-relaxed">{service.description}</p>
                        </div>
                        <div className="space-y-3">
                          {service.procedures.map((proc) => (
                            <div key={proc} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                              <span className="text-xs font-semibold text-slate-700">{proc}</span>
                            </div>
                          ))}
                        </div>
                        <a href="#contact" className="flex items-center gap-1.5 text-xs font-bold text-teal-600 hover:text-teal-700 transition-colors group/link">
                          Request a consultation <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="text-center mt-16">
          <p className="text-slate-500 mb-5 text-sm">Not sure which service you need?</p>
          <a href="#contact" className="btn-primary">Request a Consultation <ArrowRight className="w-4 h-4" /></a>
        </motion.div>
      </div>
    </section>
  );
}
