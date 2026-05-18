'use client';

import { Plus, ArrowRight, Shield, Globe, FileText, Eye, Sparkles, Lock, CreditCard } from 'lucide-react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/constants';

export default function PatientPortalLogin() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-navy-950 to-slate-900 flex flex-col relative overflow-hidden">
      
      {/* ══════════════════════════════════════════════════════
          CINEMATIC BACKGROUND & GLOW EFFECTS
      ══════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Subtle noise texture */}
        <div className="bg-noise absolute inset-0 opacity-[0.06] mix-blend-overlay" />

        {/* Dynamic ambient glowing orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-teal-500/10 rounded-full blur-[130px] animate-pulse" />
        <div className="absolute bottom-20 right-10 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[150px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-500/5 rounded-full blur-[180px]" />
      </div>

      {/* ══════════════════════════════════════════════════════
          HEADER
      ══════════════════════════════════════════════════════ */}
      <header className="bg-white/[0.02] backdrop-blur-2xl border-b border-white/5 py-4 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" aria-label="Portland Neurosurgery homepage" className="flex items-center gap-3.5 group focus-visible:outline-none">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-500/15 to-cyan-500/15 border border-teal-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.1)] group-hover:border-teal-400 group-hover:shadow-[0_0_25px_rgba(20,184,166,0.2)] transition-all duration-300">
              <span className="text-teal-300 font-extrabold text-xl leading-none">P</span>
            </div>
            <div className="leading-none text-left">
              <span className="block text-[15px] font-black tracking-tight text-white group-hover:text-teal-300 transition-colors duration-300">PORTLAND</span>
              <span className="block text-[10px] font-extrabold tracking-[0.22em] text-teal-400/60 mt-1">NEUROSURGERY</span>
            </div>
          </Link>

          <Link 
            href="/"
            className="inline-flex items-center gap-1.5 text-xs md:text-sm font-bold text-slate-300 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-400/50 rounded-xl px-4 py-2.5 border border-white/10 hover:border-teal-500/30 bg-white/[0.03] hover:bg-teal-500/10 hover:-translate-x-0.5 shadow-md active:scale-95"
          >
            <span>←</span> Back to Website
          </Link>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════════════════════ */}
      <main className="flex-1 flex items-center justify-center px-4 py-12 relative z-10">
        <div className="w-full max-w-lg">
          
          {/* Double-Glass Login Card */}
          <div 
            className="bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl rounded-[2.5rem] shadow-[0_30px_70px_rgba(0,0,0,0.5)] border border-white/10 relative overflow-hidden"
            role="region"
            aria-label="Patient Portal Login"
          >
            {/* Top border shine accent */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-500/30 to-transparent z-20" />
            
            {/* 1. Flush Emergency Banner - Styled to sit flush at the very top of the card container */}
            <div 
              className="w-full py-4 px-6 bg-gradient-to-r from-red-600/15 via-red-500/15 to-red-600/15 border-b border-red-500/20 text-red-200 flex items-center justify-center gap-3 text-xs md:text-sm font-bold shadow-md backdrop-blur-xl relative z-10"
              role="alert"
            >
              <div className="flex items-center justify-center w-5.5 h-5.5 bg-red-600 rounded-full flex-shrink-0 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                <Plus className="w-3 h-3 text-white" strokeWidth={3.5} />
              </div>
              <span className="tracking-wide">
                Emergency? Call <a href="tel:911" className="underline hover:text-white transition-all underline-offset-2 decoration-red-400/50 hover:decoration-white font-black">911</a> immediately
              </span>
            </div>

            {/* 2. Content Container - Standard Card Padding */}
            <div className="p-8 md:p-12 pt-10 relative z-10">
              
              {/* Card Header */}
              <div className="text-center mb-10 flex flex-col items-center">
                {/* Secure Clinical Portal Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-teal-400 text-xs font-semibold tracking-widest uppercase mb-6 backdrop-blur-xl">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                  Secure Clinical Portal
                </div>
                
                <h2 className="text-3.5xl md:text-4xl font-black text-white mb-3 tracking-tight">
                  Patient Portal
                </h2>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-sm">
                  Securely review laboratory results, download clinical records, manage appointments, and coordinate care.
                </p>
              </div>

              {/* Primary Login CTAs */}
              <div className="space-y-4 mb-8">
                
                {/* Log in with athenahealth */}
                <button
                  type="button"
                  className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white font-bold py-4.5 px-6 rounded-2xl transition-all duration-300 shadow-[0_12px_30px_rgba(20,184,166,0.25)] hover:shadow-[0_15px_40px_rgba(20,184,166,0.35)] hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-teal-400/50 active:scale-[0.98] relative overflow-hidden text-base"
                  aria-label="Log in with athenahealth patient portal"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <Lock className="w-5 h-5 text-white/95" aria-hidden="true" />
                  <span>Log in with athenahealth</span>
                </button>

                {/* Create Account */}
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-3 bg-white/[0.03] hover:bg-white/[0.08] backdrop-blur-xl text-white font-bold py-4.5 px-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-white/10 active:scale-[0.98] text-base"
                  aria-label="Create a new patient portal account"
                >
                  <Plus className="w-5 h-5 text-teal-300" aria-hidden="true" />
                  <span>Create an Account</span>
                </button>

                {/* Forgot Password Link */}
                <div className="text-center pt-3">
                  <a
                    href="#forgot-password"
                    className="text-xs md:text-sm text-slate-400 hover:text-teal-300 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400/50 rounded px-2 py-1 font-semibold"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-white/5"></div>
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-navy-950/80 backdrop-blur-xl px-5 py-1 rounded-full text-xs text-slate-400 font-semibold border border-white/5">or</span>
                </div>
              </div>

              {/* Pay as Guest */}
              <div className="space-y-4">
                <button
                  type="button"
                  className="group w-full flex items-center justify-center gap-2.5 bg-white/[0.01] hover:bg-white/[0.04] backdrop-blur-xl text-slate-300 hover:text-white font-bold py-4.5 px-6 rounded-2xl border border-white/5 hover:border-teal-500/20 transition-all duration-300 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-white/5 active:scale-[0.98] text-base"
                  aria-label="Pay your bill as a guest without logging in"
                >
                  <CreditCard className="w-5 h-5 text-teal-400 group-hover:scale-105 transition-transform" aria-hidden="true" />
                  <span>Pay your bill as a guest</span>
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
                </button>
              </div>

              {/* Trust Statement */}
              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-start gap-3 text-sm text-slate-400 bg-white/[0.01] border border-white/5 p-4 rounded-2xl">
                  <Shield className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-left">
                    <p className="font-bold text-white text-xs tracking-wide uppercase mb-1">
                      HIPAA Compliant & Secured
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      We use certified <span className="font-semibold text-slate-200">athenahealth</span> systems featuring 256-bit bank-grade encryption to protect your clinical information and maintain absolute compliance.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Help Desk Link */}
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-400">
              Need immediate billing or portal help? Call us at{' '}
              <a 
                href={`tel:${SITE_CONFIG.phone}`} 
                className="text-teal-400 hover:text-teal-300 font-bold underline decoration-teal-400/20 hover:decoration-teal-400 transition-colors px-1 rounded focus:outline-none"
              >
                {SITE_CONFIG.phone}
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* ══════════════════════════════════════════════════════
          MODERNIZED PORTAL FOOTER (SPLIT LAYOUT)
      ══════════════════════════════════════════════════════ */}
      <footer className="bg-navy-950/60 backdrop-blur-3xl border-t border-white/5 py-10 px-6 relative z-10">
        
        {/* Glow Line Accent & Background Light */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/25 to-transparent z-0" />
        <div className="absolute inset-0 bg-teal-500/[0.01] rounded-full blur-[80px] pointer-events-none z-0" />
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-8 md:gap-12 relative z-10">
          
          {/* Left Column: Brand Integration & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-4">
            
            {/* ══════════════════════════════════════════════════════
                POWERED BY ATHENAHEALTH WORDMARK
            ══════════════════════════════════════════════════════ */}
            <div className="flex flex-col items-center md:items-start gap-1.5">
              <span className="text-[9px] uppercase tracking-[0.25em] text-slate-500 font-extrabold">powered by</span>
              <div className="flex items-center gap-2.5 bg-white/[0.02] border border-white/5 px-4.5 py-2.5 rounded-2xl shadow-inner hover:bg-white/[0.05] hover:border-teal-500/10 transition-all duration-300">
                <svg className="w-5.5 h-5.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  {/* Left Leaf */}
                  <path d="M12 12C12 12 7.5 13.5 6.5 16.5C5.5 19.5 8 20.5 9.5 20.5C11 20.5 12 18.5 12 15.5C12 13.5 12 12 12 12Z" fill="#a7f3d0" />
                  {/* Center Leaf */}
                  <path d="M12 5C12 5 9.5 8.5 9.5 12C9.5 15 10.5 16.5 12 16.5C13.5 16.5 14.5 15 14.5 12C14.5 8.5 12 5 12 5Z" fill="#34d399" />
                  {/* Right Leaf */}
                  <path d="M12 12C12 12 16.5 13.5 17.5 16.5C18.5 19.5 16 20.5 14.5 20.5C13 20.5 12 18.5 12 15.5C12 13.5 12 12 12 12Z" fill="#059669" />
                  {/* Accent little leaf dot */}
                  <circle cx="12" cy="19.5" r="1" fill="#34d399" />
                </svg>
                <span className="text-base tracking-tight text-white font-medium select-none">
                  athena<span className="font-extrabold text-emerald-400">health</span>
                </span>
              </div>
            </div>
            
            {/* Copyright */}
            <p className="text-xs text-slate-500 font-medium">
              © {new Date().getFullYear()} Portland Neurosurgery. All rights reserved.
            </p>
          </div>

          {/* Right Column: Navigation Links & Secure Badges */}
          <div className="flex flex-col items-center md:items-end gap-5 w-full md:w-auto">
            
            {/* Elegant, Clean Navigation Links */}
            <nav 
              className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2.5 text-xs md:text-sm font-semibold text-slate-300"
              aria-label="Portal footer navigation"
            >
              <a 
                href="#espanol" 
                className="hover:text-teal-300 transition-colors flex items-center gap-1.5 focus-visible:outline-none"
              >
                <Globe className="w-4 h-4 text-teal-400" aria-hidden="true" />
                <span>Español</span>
              </a>
              <span className="text-slate-800 hidden sm:inline">|</span>
              <a 
                href="#privacy" 
                className="hover:text-teal-300 transition-colors flex items-center gap-1.5 focus-visible:outline-none"
              >
                <FileText className="w-4 h-4 text-teal-400" aria-hidden="true" />
                <span>Website Privacy Policy</span>
              </a>
              <span className="text-slate-800 hidden sm:inline">|</span>
              <a 
                href="#accessibility" 
                className="hover:text-teal-300 transition-colors flex items-center gap-1.5 focus-visible:outline-none"
              >
                <Eye className="w-4 h-4 text-teal-400" aria-hidden="true" />
                <span>Accessibility Statement</span>
              </a>
            </nav>

            {/* Micro-Secure Technical Certified Tags (Clean & Symmetrical) */}
            <div 
              className="flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2 text-[9px] md:text-[10px] uppercase tracking-[0.18em] text-slate-400/80 font-bold pt-3 border-t border-white/5 w-full md:w-auto"
              aria-label="Security and Compliance Status"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                SSL Secured (256-Bit)
              </span>
              <span className="text-slate-800 hidden sm:inline">·</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                HIPAA Compliant
              </span>
              <span className="text-slate-800 hidden sm:inline">·</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                WCAG 2.1 Accessible
              </span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
