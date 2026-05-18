'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/constants';
import { fadeUp, viewportOnce } from '@/animations/variants';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => setCurrent((c) => (c + 1) % TESTIMONIALS.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), []);

  useEffect(() => {
    if (!paused) intervalRef.current = setInterval(next, 7000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [paused, next]);

  const t = TESTIMONIALS[current];

  return (
    <section 
      id="testimonials" 
      className="section-py bg-navy-950 relative overflow-hidden" 
      aria-label="Patient testimonials"
    >
      {/* ══════════════════════════════════════════════════════
          CINEMATIC BACKGROUND & GLOW EFFECTS
      ══════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Subtle noise texture */}
        <div className="bg-noise absolute inset-0 opacity-[0.06] mix-blend-overlay" />

        {/* Dynamic ambient glowing orbs */}
        <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] rounded-full bg-teal-500/10 blur-[130px] mix-blend-screen" />
        <div className="absolute bottom-1/4 -right-20 w-[550px] h-[550px] rounded-full bg-cyan-500/10 blur-[150px] mix-blend-screen" />

        {/* Structural geometric dot grid */}
        <div 
          className="absolute inset-0 opacity-[0.025]" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
            backgroundSize: '48px 48px' 
          }} 
        />
        
        {/* Top/bottom edge gradient smooth blends */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-navy-950 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* ══════════════════════════════════════════════════════
            HEADER SECTION (HIGH VISIBILITY OVERRIDES)
        ══════════════════════════════════════════════════════ */}
        <motion.div 
          variants={fadeUp} 
          initial="hidden" 
          whileInView="visible" 
          viewport={viewportOnce} 
          className="text-center mb-16 flex flex-col items-center"
        >
          {/* Floating badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-teal-400 text-xs font-semibold tracking-widest uppercase mb-6 backdrop-blur-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            Patient Stories
          </div>

          {/* Headline - Explicit Color Override for Spot-On contrast */}
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight max-w-4xl mx-auto" 
            style={{ color: '#ffffff' }}
          >
            Trusted by Thousands of{' '}
            <span className="bg-gradient-to-r from-teal-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
              Pacific Northwest
            </span>{' '}
            Patients
          </h2>
        </motion.div>

        {/* ══════════════════════════════════════════════════════
            TESTIMONIAL CAROUSEL CARD
        ══════════════════════════════════════════════════════ */}
        <div 
          className="relative" 
          onMouseEnter={() => setPaused(true)} 
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2.5rem] p-10 md:p-14 max-w-4xl mx-auto text-center border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:border-teal-500/20 hover:shadow-[0_20px_60px_rgba(20,184,166,0.1)] transition-all duration-700 relative overflow-hidden group"
            >
              {/* Top border shine accent */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

              {/* Glowing Quote squircle container */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-500/20 to-cyan-500/20 border border-teal-400/30 text-teal-300 flex items-center justify-center mx-auto mb-8 shadow-[0_0_35px_rgba(20,184,166,0.15)] group-hover:scale-105 transition-transform duration-500">
                <Quote className="w-7 h-7 fill-teal-400/10" />
              </div>

              {/* Glowing star ratings */}
              <div className="flex justify-center gap-1.5 mb-8">
                {[...Array(t.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.55)]" 
                  />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote 
                className="text-slate-100 text-xl md:text-2xl font-light italic leading-relaxed mb-10 max-w-3xl mx-auto"
                style={{ color: '#f1f5f9' }}
              >
                &ldquo;{t.text}&rdquo;
              </blockquote>

              {/* Author details */}
              <div className="flex flex-col items-center gap-2">
                <p className="font-bold text-white text-lg tracking-tight">{t.name}</p>
                <p className="text-teal-300 text-xs font-bold tracking-widest uppercase">{t.condition}</p>
                <div className="w-8 h-[1px] bg-white/10 my-1" />
                <p className="text-slate-400 text-xs font-semibold">{t.location}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* ── Carousel Navigation Controls ── */}
          <div className="flex items-center justify-center gap-5 mt-10">
            <button 
              onClick={prev} 
              className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-300 hover:text-teal-300 hover:bg-teal-500/10 hover:border-teal-500/30 transition-all duration-300 active:scale-95 focus-visible:outline-none" 
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex gap-2.5" role="tablist" aria-label="Testimonial navigation">
              {TESTIMONIALS.map((_, i) => (
                <button 
                  key={i} 
                  role="tab" 
                  aria-selected={i === current} 
                  onClick={() => setCurrent(i)} 
                  className={`h-1.5 rounded-full transition-all duration-500 focus-visible:outline-none ${
                    i === current 
                      ? 'w-8 bg-gradient-to-r from-teal-400 to-cyan-400 shadow-[0_0_12px_rgba(45,212,191,0.5)]' 
                      : 'w-2 bg-white/15 hover:bg-white/30'
                  }`} 
                  aria-label={`Go to testimonial ${i + 1}`} 
                />
              ))}
            </div>

            <button 
              onClick={next} 
              className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-300 hover:text-teal-300 hover:bg-teal-500/10 hover:border-teal-500/30 transition-all duration-300 active:scale-95 focus-visible:outline-none" 
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            STATISTICS GRID DECK (HIGH LEGIBILITY)
        ══════════════════════════════════════════════════════ */}
        <motion.div 
          variants={fadeUp} 
          initial="hidden" 
          whileInView="visible" 
          viewport={viewportOnce} 
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { n: '5.0', label: 'Average Rating', sub: 'Healthgrades & Zocdoc' },
            { n: '500+', label: 'Verified Reviews', sub: 'Across all platforms' },
            { n: '98%', label: 'Recommend Rate', sub: 'Post-surgery surveys' },
            { n: '20+', label: 'Years Experience', sub: 'Clinical excellence' },
          ].map((item) => (
            <div 
              key={item.label} 
              className="group text-center p-8 rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-white/[0.01] backdrop-blur-xl shadow-lg hover:-translate-y-2 hover:border-teal-500/25 hover:shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition-all duration-500"
            >
              {/* Neon Gradient Statistic Number */}
              <p className="text-4xl font-extrabold bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent tracking-tight mb-2">
                {item.n}
              </p>
              
              {/* High-legibility Slate White label */}
              <p className="text-slate-100 font-bold text-sm tracking-tight group-hover:text-teal-300 transition-colors">
                {item.label}
              </p>
              
              {/* Clear description */}
              <p className="text-slate-400 text-xs font-semibold mt-1">
                {item.sub}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
