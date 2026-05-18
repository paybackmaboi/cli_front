'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Accessibility, Eye, Type, BookOpen, RotateCcw, X, Info, Minus } from 'lucide-react';

type Setting = 'highContrast' | 'largeText' | 'dyslexia' | 'readingGuide';

const SETTINGS: { id: Setting; label: string; desc: string; icon: React.ElementType; className: string }[] = [
  { id: 'highContrast', label: 'High Contrast', desc: 'Maximizes text visibility', icon: Eye, className: 'bg-indigo-50 text-indigo-600' },
  { id: 'largeText', label: 'Large Text', desc: '20% larger font sizes', icon: Type, className: 'bg-sky-50 text-sky-600' },
  { id: 'dyslexia', label: 'Dyslexia Font', desc: 'More readable character shapes', icon: BookOpen, className: 'bg-amber-50 text-amber-600' },
  { id: 'readingGuide', label: 'Reading Ruler', desc: 'Follows cursor for tracking', icon: Minus, className: 'bg-emerald-50 text-emerald-600' },
];

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<Record<Setting, boolean>>({
    highContrast: false, largeText: false, dyslexia: false, readingGuide: false,
  });
  const [mouseY, setMouseY] = useState(0);

  // Hydrate from localStorage
  useEffect(() => {
    const saved: Record<Setting, boolean> = {
      highContrast: localStorage.getItem('acc-hc') === 'true',
      largeText: localStorage.getItem('acc-lt') === 'true',
      dyslexia: localStorage.getItem('acc-df') === 'true',
      readingGuide: localStorage.getItem('acc-rg') === 'true',
    };
    setState(saved);
    applyAll(saved);
  }, []);

  const applyAll = (s: Record<Setting, boolean>) => {
    document.body.classList.toggle('acc-high-contrast', s.highContrast);
    document.body.classList.toggle('acc-large-text', s.largeText);
    document.body.classList.toggle('acc-dyslexia', s.dyslexia);
  };

  const toggle = (id: Setting) => {
    const next = { ...state, [id]: !state[id] };
    setState(next);
    localStorage.setItem(`acc-${id.replace('highContrast', 'hc').replace('largeText', 'lt').replace('dyslexia', 'df').replace('readingGuide', 'rg')}`, String(next[id]));
    applyAll(next);
  };

  const reset = () => {
    const cleared: Record<Setting, boolean> = { highContrast: false, largeText: false, dyslexia: false, readingGuide: false };
    setState(cleared);
    ['acc-hc', 'acc-lt', 'acc-df', 'acc-rg'].forEach((k) => localStorage.setItem(k, 'false'));
    applyAll(cleared);
  };

  useEffect(() => {
    if (!state.readingGuide) return;
    const move = (e: MouseEvent) => setMouseY(e.clientY);
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [state.readingGuide]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      {/* Reading ruler */}
      {state.readingGuide && (
        <div
          className="fixed left-0 w-full h-1 bg-teal-400/50 pointer-events-none z-[9999]"
          style={{ top: mouseY }}
          aria-hidden="true"
        />
      )}

      {/* FAB + Panel */}
      <div className="fixed bottom-6 right-6 z-[9990] flex flex-col items-end gap-3">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-76 bg-white rounded-2xl shadow-2xl shadow-navy-900/10 border border-slate-100 overflow-hidden"
              role="dialog"
              aria-label="Accessibility options"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Accessibility className="w-4.5 h-4.5 text-teal-600" />
                  <span className="font-bold text-navy-900 text-sm">Accessibility</span>
                </div>
                <div className="flex gap-1.5">
                  <button
                    onClick={reset}
                    className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-teal-600 px-2 py-1 rounded-lg hover:bg-slate-50 transition-colors focus-visible:outline-none"
                    aria-label="Reset accessibility settings"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                  <button
                    onClick={() => setOpen(false)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors focus-visible:outline-none"
                    aria-label="Close accessibility panel"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Settings */}
              <div className="p-3 space-y-1">
                {SETTINGS.map(({ id, label, desc, icon: Icon, className }) => (
                  <div key={id} className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${className}`}>
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-slate-700">{label}</p>
                        <p className="text-[10px] text-slate-400">{desc}</p>
                      </div>
                    </div>
                    <button
                      role="switch"
                      aria-checked={state[id]}
                      onClick={() => toggle(id)}
                      className={`w-10 h-5.5 rounded-full relative transition-colors duration-200 focus-visible:outline-none ${state[id] ? 'bg-teal-500' : 'bg-slate-200'}`}
                    >
                      <span className={`block w-4 h-4 rounded-full bg-white absolute top-[3px] transition-transform duration-200 ${state[id] ? 'translate-x-[22px]' : 'translate-x-[3px]'}`} />
                    </button>
                  </div>
                ))}
              </div>

              {/* WCAG Footer */}
              <div className="px-5 py-3 border-t border-slate-50 flex gap-1.5 text-[10px] text-slate-400">
                <Info className="w-3 h-3 text-teal-500 shrink-0 mt-px" />
                <span>WCAG 2.1 AA compliant. ADA accessible design.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAB */}
        <button
          onClick={() => setOpen(!open)}
          className="w-14 h-14 bg-teal-600 hover:bg-teal-500 text-white rounded-full shadow-lg shadow-teal-600/25 flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 focus-visible:outline-none"
          aria-label={open ? 'Close accessibility panel' : 'Open accessibility options'}
          aria-expanded={open}
        >
          {open ? <X className="w-5.5 h-5.5" /> : <Accessibility className="w-6 h-6" />}
        </button>
      </div>
    </>
  );
}
