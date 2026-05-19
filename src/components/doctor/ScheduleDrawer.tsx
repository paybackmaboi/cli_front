'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X, ArrowRight, ChevronLeft, CheckCircle2,
  Loader2, ShieldCheck, User, Video,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { SITE_CONFIG, INSURANCE_PROVIDERS } from '@/constants';
import type { DoctorAppointment, AppointmentType } from '@/types';

const inputCls =
  'w-full bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm rounded-xl py-3 px-4 focus:bg-white focus:border-teal-500 focus:outline-none transition-all duration-200 placeholder:text-slate-400';
const labelCls = 'block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5';

const TYPE_OPTIONS: { value: AppointmentType; label: string }[] = [
  { value: 'new-patient', label: 'New Patient'  },
  { value: 'returning',   label: 'Returning'    },
  { value: 'follow-up',   label: 'Follow-up'    },
  { value: 'virtual',     label: 'Virtual Visit' },
];

const DURATION_OPTIONS = [20, 40, 60];

const TIME_SLOTS = [
  '8:00 AM','8:30 AM','9:00 AM','9:20 AM','9:40 AM',
  '10:00 AM','10:20 AM','10:40 AM','11:00 AM','11:20 AM','11:40 AM',
  '12:00 PM','1:00 PM','1:20 PM','1:40 PM',
  '2:00 PM','2:20 PM','2:40 PM','3:00 PM','3:20 PM','3:40 PM',
  '4:00 PM','4:20 PM',
];

function addMinutes(time: string, mins: number): string {
  const [t, period] = time.split(' ');
  const [h, m] = t.split(':').map(Number);
  let totalMin = (period === 'PM' && h !== 12 ? h + 12 : period === 'AM' && h === 12 ? 0 : h) * 60 + m + mins;
  const endH = Math.floor(totalMin / 60) % 24;
  const endM = totalMin % 60;
  const p = endH >= 12 ? 'PM' : 'AM';
  const displayH = endH > 12 ? endH - 12 : endH === 0 ? 12 : endH;
  return `${displayH}:${String(endM).padStart(2, '0')} ${p}`;
}

interface FormState {
  patientName: string;
  patientAge: string;
  type: AppointmentType;
  visitType: 'in-person' | 'virtual';
  date: string;
  startTime: string;
  duration: number;
  location: string;
  condition: string;
  notes: string;
  insuranceProvider: string;
}

interface Props {
  open: boolean;
  prefillDate?: string;
  prefillTime?: string;
  onClose: () => void;
  onSave: (appt: DoctorAppointment) => void;
}

export default function ScheduleDrawer({ open, prefillDate, prefillTime, onClose, onSave }: Props) {
  const today = new Date().toISOString().split('T')[0];

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<FormState>({
    patientName: '',
    patientAge: '',
    type: 'new-patient',
    visitType: 'in-person',
    date: prefillDate ?? today,
    startTime: prefillTime ?? '9:00 AM',
    duration: 40,
    location: 'Emanuel',
    condition: '',
    notes: '',
    insuranceProvider: '',
  });

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate API
    const endTime = addMinutes(form.startTime, form.duration);
    const newAppt: DoctorAppointment = {
      id: `new-${Date.now()}`,
      patientName: form.patientName.trim(),
      patientAge: form.patientAge ? Number(form.patientAge) : undefined,
      type: form.type,
      status: 'confirmed',
      date: form.date,
      startTime: form.startTime,
      endTime,
      duration: form.duration,
      location: form.location as DoctorAppointment['location'],
      condition: form.condition || undefined,
      notes: form.notes || undefined,
      referenceId: `APT-${Date.now().toString(36).toUpperCase()}`,
    };
    setLoading(false);
    setSaved(true);
    setTimeout(() => {
      onSave(newAppt);
      setSaved(false);
      setStep(0);
      setForm({
        patientName: '', patientAge: '', type: 'new-patient', visitType: 'in-person',
        date: today, startTime: '9:00 AM', duration: 40, location: 'Emanuel',
        condition: '', notes: '', insuranceProvider: '',
      });
    }, 1200);
  };

  const canStep1 = form.patientName.trim().length >= 2;
  const canStep2 = form.date && form.startTime && form.location;

  const STEPS = ['Patient', 'Schedule', 'Details'];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="sd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
          />
          <motion.aside
            key="sd-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-teal-600 to-teal-500 shrink-0">
              <div>
                <p className="text-teal-100 text-[10px] font-black uppercase tracking-widest">Doctor Portal</p>
                <h2 className="text-lg font-black text-white">Schedule Appointment</h2>
              </div>
              <button onClick={onClose} className="w-9 h-9 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step indicator */}
            <div className="px-6 py-4 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-0">
                {STEPS.map((s, i) => (
                  <div key={s} className="flex items-center flex-1 last:flex-none">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className={cn(
                        'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black transition-all',
                        i < step ? 'bg-teal-600 text-white'
                          : i === step ? 'bg-teal-600 text-white ring-4 ring-teal-100'
                          : 'bg-slate-100 text-slate-400',
                      )}>
                        {i < step ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                      </div>
                      <span className={cn('text-[10px] font-bold hidden sm:block', i <= step ? 'text-teal-700' : 'text-slate-300')}>
                        {s}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div className="flex-1 mx-2 h-px bg-slate-100 overflow-hidden rounded-full">
                        <motion.div
                          className="h-full bg-teal-500"
                          animate={{ width: i < step ? '100%' : '0%' }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <AnimatePresence mode="wait">

                {/* ── Step 0: Patient info ── */}
                {step === 0 && (
                  <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                    <div>
                      <label className={labelCls}>Patient Name *</label>
                      <input type="text" value={form.patientName} onChange={(e) => update('patientName', e.target.value)} placeholder="Full name" className={inputCls} />
                    </div>
                    <div>
                      <label className={labelCls}>Age</label>
                      <input type="number" value={form.patientAge} onChange={(e) => update('patientAge', e.target.value)} placeholder="e.g. 52" className={inputCls} min={1} max={120} />
                    </div>
                    <div>
                      <label className={labelCls}>Appointment Type</label>
                      <div className="grid grid-cols-2 gap-2">
                        {TYPE_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => update('type', opt.value)}
                            className={cn(
                              'py-2.5 px-3 rounded-xl border text-xs font-bold transition-all',
                              form.type === opt.value
                                ? 'bg-teal-600 text-white border-teal-600 shadow-md shadow-teal-500/20'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-300',
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Visit Mode</label>
                      <div className="flex gap-2">
                        {(['in-person', 'virtual'] as const).map((vt) => (
                          <button
                            key={vt}
                            type="button"
                            onClick={() => update('visitType', vt)}
                            className={cn(
                              'flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-xs font-bold transition-all',
                              form.visitType === vt
                                ? 'bg-teal-600 text-white border-teal-600'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-300',
                            )}
                          >
                            {vt === 'in-person' ? <User className="w-3.5 h-3.5" /> : <Video className="w-3.5 h-3.5" />}
                            {vt === 'in-person' ? 'In-person' : 'Virtual'}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Insurance (optional)</label>
                      <select value={form.insuranceProvider} onChange={(e) => update('insuranceProvider', e.target.value)} className={inputCls}>
                        <option value="">— Select insurance —</option>
                        {INSURANCE_PROVIDERS.map((p) => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                        <option value="self-pay">Self-pay</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {/* ── Step 1: Schedule ── */}
                {step === 1 && (
                  <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                    <div>
                      <label className={labelCls}>Date *</label>
                      <input type="date" value={form.date} onChange={(e) => update('date', e.target.value)} className={inputCls} min={today} />
                    </div>
                    <div>
                      <label className={labelCls}>Start Time *</label>
                      <div className="grid grid-cols-3 gap-1.5 max-h-48 overflow-y-auto pr-1">
                        {TIME_SLOTS.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => update('startTime', t)}
                            className={cn(
                              'py-2 rounded-lg border text-[11px] font-bold transition-all',
                              form.startTime === t
                                ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                                : 'bg-white text-teal-700 border-teal-200 hover:bg-teal-50',
                            )}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Duration</label>
                      <div className="flex gap-2">
                        {DURATION_OPTIONS.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => update('duration', d)}
                            className={cn(
                              'flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all',
                              form.duration === d
                                ? 'bg-teal-600 text-white border-teal-600'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-teal-300',
                            )}
                          >
                            {d} min
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Location *</label>
                      <select value={form.location} onChange={(e) => update('location', e.target.value)} className={inputCls}>
                        {SITE_CONFIG.locations.map((l) => (
                          <option key={l.value} value={l.value}>{l.name}</option>
                        ))}
                        <option value="Virtual">Virtual</option>
                      </select>
                    </div>
                    {/* Preview */}
                    {form.date && form.startTime && (
                      <div className="p-3 bg-teal-50 rounded-xl border border-teal-100 text-xs font-semibold text-teal-800">
                        📅 {form.date} · {form.startTime} – {addMinutes(form.startTime, form.duration)} ({form.duration} min)
                      </div>
                    )}
                  </motion.div>
                )}

                {/* ── Step 2: Clinical details ── */}
                {step === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                    <div>
                      <label className={labelCls}>Condition / Reason for Visit</label>
                      <input type="text" value={form.condition} onChange={(e) => update('condition', e.target.value)} placeholder="e.g. Lumbar Disc Herniation" className={inputCls} />
                    </div>
                    <div>
                      <label className={labelCls}>Clinical Notes</label>
                      <textarea rows={4} value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder="Pre-visit notes, imaging required, referral details..." className={inputCls} />
                    </div>
                    {/* Summary card */}
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
                      <p className="font-black text-navy-900 text-sm">{form.patientName}</p>
                      <p className="text-slate-500 font-semibold">{form.date} · {form.startTime} ({form.duration} min)</p>
                      <p className="text-slate-500 font-semibold">{form.location} · {TYPE_OPTIONS.find(t => t.value === form.type)?.label}</p>
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-teal-50 rounded-xl border border-teal-100">
                      <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-teal-800 font-semibold">All patient data is stored securely and HIPAA-compliant.</p>
                    </div>
                  </motion.div>
                )}

                {/* ── Saved state ── */}
                {saved && (
                  <motion.div key="saved" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-16 gap-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                    </div>
                    <p className="text-lg font-black text-navy-900">Appointment Saved!</p>
                    <p className="text-sm text-slate-500 font-semibold">Added to the calendar.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {!saved && (
              <div className="px-6 py-4 border-t border-slate-100 flex gap-2 bg-white shrink-0">
                {step > 0 && (
                  <button onClick={() => setStep(s => s - 1)} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-bold hover:bg-slate-50 transition-all">
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                )}
                {step < 2 ? (
                  <button
                    onClick={() => setStep(s => s + 1)}
                    disabled={step === 0 ? !canStep1 : !canStep2}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold transition-all disabled:opacity-60"
                  >
                    {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : <><CheckCircle2 className="w-4 h-4" /> Confirm Appointment</>}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
