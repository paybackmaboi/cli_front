'use client';

import Image from 'next/image';
import { ArrowRight, ShieldCheck, Star, Award, MapPin, Sparkles } from 'lucide-react';
import { STATS } from '@/constants';

// ── Highly Professionalized Hero Content ────────────────────────────────────
const HERO_DATA = {
  image: '/hero-1.jpg',
  tag: 'Board-Certified & Fellowship-Trained',
  headline: 'Restore Your Movement.',
  highlight: 'Reclaim Your Life.',
  sub: 'Expert Neurosurgical Care by Dr. Jeffrey P. Johnson',
  desc: 'Portland\'s premier neurosurgical specialist, Dr. Jeffrey P. Johnson delivers advanced, minimally invasive spine, brain, and peripheral nerve surgery. We combine state-of-the-art surgical navigation with a compassionate, patient-first philosophy to restore your health and accelerate your recovery.',
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950"
      aria-label="Welcome — Portland Neurosurgery"
    >
      {/* ══════════════════════════════════════════════════════
          PHOTO BACKGROUND (BRIGHT & CLEAR)
      ══════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 -z-20 bg-slate-950">
        <Image
          src={HERO_DATA.image}
          alt={HERO_DATA.tag}
          fill
          className="object-cover object-center opacity-75"
          priority
          sizes="100vw"
        />
      </div>

      {/* Elegant, soft gradient overlays for readable text without solid boxes */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/75 via-slate-950/45 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />

      {/* ══════════════════════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════════════════════ */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-32 lg:pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* ── Left Column: Clean, Boxless Text Column (Span 7) ── */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Medical Credentials Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-400/20 text-teal-300 text-xs font-bold tracking-wider uppercase backdrop-blur-xl w-fit shadow-md shadow-teal-950/10">
              <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
              {HERO_DATA.tag}
            </div>

            {/* Structured Headline Block */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7.5xl font-black text-white leading-[1.08] tracking-tight">
                {HERO_DATA.headline}
                <br />
                <span className="bg-gradient-to-r from-teal-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
                  {HERO_DATA.highlight}
                </span>
              </h1>
              <h2 className="text-xl md:text-2xl lg:text-3xl text-slate-100 font-extrabold tracking-wide max-w-xl leading-relaxed pt-2">
                {HERO_DATA.sub}
              </h2>
            </div>

            {/* Description */}
            <p className="text-base md:text-lg text-slate-200/95 leading-relaxed max-w-xl font-medium">
              {HERO_DATA.desc}
            </p>

            {/* Premium CTA Panel */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href="/appointment" 
                className="group inline-flex items-center justify-center gap-2 px-8 py-4.5 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-teal-500/25 hover:shadow-xl hover:shadow-teal-500/40 hover:-translate-y-1 active:scale-98 text-base"
              >
                Request Appointment
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" strokeWidth={2.5} />
              </a>
              <a 
                href="/portal"
                className="inline-flex items-center justify-center gap-2 px-8 py-4.5 bg-white/[0.04] hover:bg-white/[0.08] backdrop-blur-xl border border-white/10 hover:border-white/20 text-white font-bold rounded-2xl transition-all duration-300 hover:-translate-y-1 active:scale-98 text-base"
              >
                <ShieldCheck className="w-5 h-5 text-teal-400" strokeWidth={2.2} />
                Patient Portal
              </a>
            </div>

            {/* Verification & Trust Indicators */}
            <div className="flex flex-wrap items-center gap-y-4 gap-x-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
                  <MapPin className="w-4.5 h-4.5 text-teal-400" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold">Location</span>
                  <span className="block text-sm text-slate-200 font-bold">Portland, OR</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
                  <Star className="w-4.5 h-4.5 text-teal-400 fill-teal-400" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold">Patient Rating</span>
                  <span className="block text-sm text-slate-200 font-bold flex items-center gap-1">5.0 Star <span className="text-xs text-slate-400 font-medium">(Zocdoc)</span></span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
                  <Award className="w-4.5 h-4.5 text-teal-400" />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold">Expertise</span>
                  <span className="block text-sm text-slate-200 font-bold">20+ Years Clinical</span>
                </div>
              </div>
            </div>

          </div>

          {/* ── Right Column: Physician Credentials & Performance Card (Span 5) ── */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="relative p-8 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-3xl border border-white/10 shadow-[0_30px_70px_rgba(0,0,0,0.5)]">
              
              {/* Radial gradient background accent */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-teal-500/15 to-cyan-500/15 rounded-full blur-3xl -z-10" />

              {/* Primary Doctor Profile Header */}
              <div className="flex items-center gap-4 pb-6 mb-6 border-b border-white/10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-500/20 to-cyan-500/20 border border-teal-400/30 flex items-center justify-center shadow-inner">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-teal-300">
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-white font-black text-xl tracking-tight">Jeffrey P. Johnson, MD</p>
                  <p className="text-teal-400 font-bold text-xs mt-0.5 uppercase tracking-wider">Fellowship-Trained Neurosurgeon</p>
                </div>
              </div>

              {/* Organized Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {STATS.map((stat) => (
                  <div key={stat.label} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-teal-500/20 transition-all duration-300 shadow-inner group">
                    <p className="text-3xl font-black text-teal-400 mb-1 group-hover:scale-105 transition-transform duration-300 tracking-tight">{stat.value}</p>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider leading-relaxed">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Official Credentials Certification Badge */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border border-teal-400/20 flex items-center gap-3.5 mb-4 shadow-sm">
                <ShieldCheck className="w-6 h-6 text-teal-400 shrink-0" strokeWidth={2.2} />
                <div className="text-left">
                  <p className="text-[10px] text-white font-bold uppercase tracking-wider mb-0.5">American Board of Neurological Surgery</p>
                  <p className="text-xs text-teal-300/80 leading-relaxed font-semibold">
                    Active Board-Certified Diplomate
                  </p>
                </div>
              </div>

              {/* Dynamic Clinic Availability Status */}
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-400/20 shadow-sm">
                <div className="relative flex w-3 h-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full w-3 h-3 bg-emerald-400" />
                </div>
                <span className="text-emerald-300 text-xs font-bold tracking-wide uppercase">Accepting New Patients</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom Wave Curtain Edge ── */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20 pointer-events-none" aria-hidden="true">
        {/* Layer 1: Translucent Teal background wave */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-[60px] md:h-[100px] fill-teal-500 opacity-20">
          <path d="M0,80 C360,40 720,120 1080,60 C1260,30 1380,50 1440,70 L1440,120 L0,120 Z"></path>
        </svg>
        {/* Layer 2: Solid White main wave */}
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[100px] lg:h-[120px] fill-white">
          <path d="M0,90 C360,120 720,40 1080,90 C1260,115 1380,110 1440,90 L1440,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
}
