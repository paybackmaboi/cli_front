'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/constants';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const isSubPage = pathname === '/portal' || pathname === '/appointment' || pathname === '/doctor';

  useEffect(() => {
    if (isSubPage) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isSubPage]);

  useEffect(() => {
    if (isSubPage) return;
    const sections = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isSubPage]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isSubPage) return;
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen, isSubPage]);

  if (pathname === '/portal' || pathname === '/doctor') return null;

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed top-0 left-0 w-full z-50 transition-all duration-700',
          scrolled
            ? 'glass shadow-[0_1px_0_rgba(0,0,0,0.04),0_4px_16px_rgba(0,0,0,0.06)] py-3'
            : 'bg-transparent py-5'
        )}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo — real image when glass nav, text mark when transparent over hero */}
          <a
            href="#home"
            aria-label="Portland Neurosurgery - Return to homepage"
            className="flex items-center focus-visible:outline-none"
          >
            {scrolled ? (
              /* Scrolled: glass nav has light bg — show the actual PNG logo */
              <Image
                src="/port.png"
                alt="Portland Neurosurgery — Jeffrey P. Johnson, M.D."
                width={180}
                height={48}
                className="h-10 w-auto object-contain"
                priority
              />
            ) : (
              /* Hero: dark bg — white text mark so it reads cleanly */
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full border-2 border-white/30 flex items-center justify-center">
                  <span className="text-white font-black text-lg leading-none">P</span>
                </div>
                <div className="leading-none">
                  <span className="block text-[15px] font-black tracking-tight text-white">PORTLAND</span>
                  <span className="block text-[10px] font-bold tracking-[0.18em] text-white/55">NEUROSURGERY</span>
                </div>
              </div>
            )}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative px-4 py-2 text-[13px] font-semibold rounded-lg transition-all duration-300 focus-visible:outline-none',
                    scrolled
                      ? isActive
                        ? 'text-teal-700 bg-teal-50/80'
                        : 'text-slate-500 hover:text-navy-900 hover:bg-slate-50'
                      : isActive
                      ? 'text-white bg-white/[0.08]'
                      : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className={cn(
                        'absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full',
                        scrolled ? 'bg-teal-600' : 'bg-teal-400'
                      )}
                      transition={{ type: 'spring' as const, stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/portal"
              className={cn(
                'flex items-center gap-1.5 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline-none px-3 py-2 rounded-lg',
                scrolled
                  ? 'text-slate-500 hover:text-teal-600 hover:bg-teal-50/50'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
              )}
            >
              <ShieldCheck className="w-4 h-4" />
              Patient Portal
            </a>
            <a
              href="/doctor"
              className={cn(
                'flex items-center gap-1.5 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline-none px-3 py-2 rounded-lg',
                scrolled
                  ? 'text-slate-500 hover:text-teal-600 hover:bg-teal-50/50'
                  : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
              )}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
              </svg>
              Doctor Portal
            </a>
            <a href="/appointment" className="btn-primary !py-2.5 !px-6 !text-[13px] !rounded-xl">
              Book Now
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn(
              'lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 focus-visible:outline-none',
              scrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/[0.06]'
            )}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
              onClick={() => setMobileOpen(false)}
            />
            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 h-full w-80 max-w-[85vw] glass-dark flex flex-col p-8 pt-24"
            >
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold text-[15px] transition-colors',
                      activeSection === link.href.slice(1)
                        ? 'text-teal-400 bg-teal-500/10'
                        : 'text-white/70 hover:text-white hover:bg-white/[0.05]'
                    )}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-8 border-t border-white/[0.06]">
                <a
                  href="/portal"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 text-sm font-semibold text-white/50 hover:text-teal-400 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Secure Patient Portal
                </a>
                <a
                  href="/doctor"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 text-sm font-semibold text-white/50 hover:text-teal-400 transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                  </svg>
                  Doctor Portal
                </a>
                <a
                  href="/appointment"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Request Appointment
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
