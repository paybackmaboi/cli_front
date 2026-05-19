'use client';

import { usePathname } from 'next/navigation';
import { Phone, Mail, MapPin, ArrowUp, Globe, ExternalLink } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/constants';

export default function Footer() {
  const pathname = usePathname();
  if (pathname === '/portal' || pathname === '/doctor') return null;

  return (
    <footer 
      className="bg-navy-950 text-white relative overflow-hidden" 
      aria-label="Footer"
    >
      {/* ══════════════════════════════════════════════════════
          CINEMATIC BACKGROUND & GLOW EFFECTS
      ══════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Subtle noise texture */}
        <div className="bg-noise absolute inset-0 opacity-[0.06] mix-blend-overlay" />

        {/* Top elegant gradient line divider */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />

        {/* Ambient glowing blobs */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[140px] translate-x-1/3 translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* ══════════════════════════════════════════════════════
            MAIN FOOTER GRID
        ══════════════════════════════════════════════════════ */}
        <div className="pt-20 pb-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* ── Brand Info Column ── */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#home" aria-label="Portland Neurosurgery homepage" className="flex items-center gap-3.5 group w-fit focus-visible:outline-none">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-teal-500/10 to-cyan-500/10 border border-teal-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(20,184,166,0.1)] group-hover:border-teal-400 group-hover:shadow-[0_0_25px_rgba(20,184,166,0.2)] transition-all duration-300">
                <span className="text-teal-300 font-extrabold text-xl leading-none">P</span>
              </div>
              <div className="leading-none">
                <span className="block text-[15px] font-black tracking-tight text-white group-hover:text-teal-300 transition-colors duration-300">PORTLAND</span>
                <span className="block text-[10px] font-extrabold tracking-[0.22em] text-teal-400/60 mt-1">NEUROSURGERY</span>
              </div>
            </a>
            
            <p className="text-sm text-slate-300 leading-[1.8] max-w-sm">
              Led by board-certified neurosurgeon Dr. Jeffrey P. Johnson, MD — providing elite brain, spine, and peripheral nerve surgical care with a compassionate, patient-first philosophy.
            </p>
            
            <div className="space-y-3">
              <a 
                href={`tel:${SITE_CONFIG.phone}`} 
                className="flex items-center gap-3 text-sm text-slate-200 hover:text-teal-300 transition-colors group focus-visible:outline-none w-fit font-medium"
              >
                <Phone className="w-4 h-4 text-teal-400 group-hover:text-teal-300 transition-colors" />
                {SITE_CONFIG.phone}
              </a>
              <a 
                href={`mailto:${SITE_CONFIG.email}`} 
                className="flex items-center gap-3 text-sm text-slate-200 hover:text-teal-300 transition-colors group focus-visible:outline-none w-fit font-medium"
              >
                <Mail className="w-4 h-4 text-teal-400 group-hover:text-teal-300 transition-colors" />
                {SITE_CONFIG.email}
              </a>
            </div>

            {/* Branded Glass Social Icons */}
            <div className="flex gap-3 pt-2">
              <a 
                href={SITE_CONFIG.social.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 text-slate-300 hover:border-teal-500/30 hover:bg-teal-500/10 hover:text-teal-300 flex items-center justify-center transition-all duration-300 focus-visible:outline-none" 
                aria-label="LinkedIn"
              >
                <Globe className="w-4.5 h-4.5" />
              </a>
              <a 
                href={SITE_CONFIG.social.healthgrades} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 text-slate-300 hover:border-teal-500/30 hover:bg-teal-500/10 hover:text-teal-300 flex items-center justify-center transition-all duration-300 text-xs font-black focus-visible:outline-none" 
                aria-label="Healthgrades"
              >
                HG
              </a>
              <a 
                href={SITE_CONFIG.social.zocdoc} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 text-slate-300 hover:border-teal-500/30 hover:bg-teal-500/10 hover:text-teal-300 flex items-center justify-center transition-all duration-300 text-xs font-black focus-visible:outline-none" 
                aria-label="Zocdoc"
              >
                ZD
              </a>
            </div>
          </div>

          {/* ── Primary Links Navigation ── */}
          <div className="lg:col-span-3 space-y-6">
            {/* Header - Explicit style color override to bypass global dark h3 selectors */}
            <h3 
              className="text-[11px] font-extrabold uppercase tracking-[0.25em] flex items-center gap-2" 
              style={{ color: '#2dd4bf' }}
            >
              <span className="w-1 h-1 rounded-full bg-teal-400" />
              Navigation
            </h3>
            <ul className="space-y-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-teal-300 transition-all duration-300 font-medium hover:translate-x-1 focus-visible:outline-none"
                  >
                    <span className="w-1 h-1 rounded-full bg-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-white/5">
                <a 
                  href="/portal" 
                  className="inline-flex items-center gap-1.5 text-sm text-teal-300 hover:text-teal-200 transition-colors font-bold group focus-visible:outline-none"
                >
                  Patient Portal 
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
            </ul>
          </div>

          {/* ── Locations & Map Cards ── */}
          <div className="lg:col-span-4 space-y-6">
            {/* Header - Explicit style color override to bypass global dark h3 selectors */}
            <h3 
              className="text-[11px] font-extrabold uppercase tracking-[0.25em] flex items-center gap-2" 
              style={{ color: '#2dd4bf' }}
            >
              <span className="w-1 h-1 rounded-full bg-teal-400" />
              Clinical Locations
            </h3>
            <div className="space-y-4">
              {SITE_CONFIG.locations.map((loc) => (
                <a 
                  key={loc.value} 
                  href={loc.mapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group block p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] hover:border-teal-500/20 hover:shadow-lg transition-all duration-300 focus-visible:outline-none"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4.5 h-4.5 text-teal-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300" />
                    <div>
                      <p className="text-sm font-bold text-slate-200 group-hover:text-teal-300 transition-colors leading-snug">
                        {loc.name}
                      </p>
                      <p className="text-xs text-slate-300 mt-1 leading-normal group-hover:text-slate-200 transition-colors">
                        {loc.address}
                      </p>
                      <p className="text-xs text-slate-300 leading-normal group-hover:text-slate-200 transition-colors">
                        {loc.city}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
            
            {/* Hours panel */}
            <div className="pt-5 space-y-2.5 border-t border-white/5">
              {SITE_CONFIG.hours.map((h) => (
                <div key={h.days} className="flex justify-between text-xs">
                  <span className="text-slate-300 font-medium">{h.days}</span>
                  <span className="text-slate-200 font-semibold">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            BOTTOM BAR (LEGAL & DISCLAIMER)
        ══════════════════════════════════════════════════════ */}
        <div className="border-t border-white/5 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <p className="text-[10px] text-slate-300 leading-relaxed">
              <strong className="text-slate-200 font-semibold">Medical Disclaimer:</strong>{' '}
              Information on this website is for educational purposes only and does not serve as a substitute for professional medical advice, diagnosis, or treatment. If you are experiencing a medical emergency, please call 911 immediately.
            </p>
            <p className="text-[10px] text-slate-400">
              © {new Date().getFullYear()} Portland Neurosurgery — Jeffrey P. Johnson, MD. All rights reserved.{' '}
              <span className="mx-1">·</span>
              <a href="#privacy" className="hover:text-teal-300 transition-colors underline decoration-slate-600 hover:decoration-teal-400">Privacy Policy</a>
              <span className="mx-1.5">·</span>
              <a href="#hipaa" className="hover:text-teal-300 transition-colors underline decoration-slate-600 hover:decoration-teal-400">HIPAA Notice</a>
              <span className="mx-1.5">·</span>
              <a href="#terms" className="hover:text-teal-300 transition-colors underline decoration-slate-600 hover:decoration-teal-400">Terms of Use</a>
            </p>
          </div>
          
          {/* Scroll to top button */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="shrink-0 w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 text-slate-300 hover:text-teal-300 hover:bg-teal-500/10 hover:border-teal-500/30 flex items-center justify-center transition-all duration-300 active:scale-95 shadow-md shadow-black/20 focus-visible:outline-none" 
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
