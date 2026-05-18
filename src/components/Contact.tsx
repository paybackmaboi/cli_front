'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Loader2, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { contactService } from '@/services/contact';
import { SITE_CONFIG } from '@/constants';
import type { ContactFormData } from '@/types';
import { fadeUp, slideInLeft, slideInRight, staggerContainer, blurIn, viewportOnce } from '@/animations/variants';

const STEPS = ['Your Details', 'Visit Info', 'Message'];
const emptyForm: ContactFormData = { name: '', email: '', phone: '', location: '', referral: 'no', preferredDate: '', message: '' };

export default function Contact() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<ContactFormData>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const update = (field: keyof ContactFormData, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try { await contactService.submitInquiry(form); setSuccess(true); }
    catch (err: unknown) { setError(err instanceof Error ? err.message : 'An error occurred.'); }
    finally { setLoading(false); }
  };

  const inputCls = 'w-full bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm rounded-xl py-3.5 px-4 focus:bg-white focus:border-teal-500 focus:outline-none transition-all duration-300 placeholder:text-slate-400';
  const labelCls = 'block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2.5';

  return (
    <section id="contact" className="section-py bg-white relative overflow-hidden" aria-label="Contact">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-50/30 rounded-full blur-[140px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={viewportOnce} className="text-center max-w-2xl mx-auto mb-20">
          <motion.span variants={fadeUp} className="text-[11px] font-extrabold text-teal-600 tracking-[0.25em] uppercase block mb-4">Book an Appointment</motion.span>
          <motion.h2 variants={blurIn} className="text-3xl md:text-4xl lg:text-[3.25rem] font-black text-navy-900 leading-[1.1]">Connect with Our Clinical Team</motion.h2>
          <motion.p variants={fadeUp} className="text-slate-500 mt-5 text-base leading-relaxed">New patients can self-refer. We&apos;ll review your information and follow up within 24 business hours.</motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
          {/* Left — Contact details */}
          <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-2 space-y-5">
            {[
              { icon: Phone, label: 'Phone', value: SITE_CONFIG.phone, href: `tel:${SITE_CONFIG.phone}`, sub: `Fax: ${SITE_CONFIG.fax}` },
              { icon: Mail, label: 'Email', value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}`, sub: 'Response within 24 hours' },
            ].map(({ icon: Icon, label, value, href, sub }) => (
              <a key={label} href={href} className="flex items-start gap-4 p-5 bg-slate-50/80 rounded-2xl border border-slate-100 hover:border-teal-200 hover:bg-teal-50/30 transition-all duration-400 group">
                <span className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-all duration-400"><Icon className="w-5 h-5" /></span>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
                  <p className="font-bold text-navy-900 text-sm">{value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
                </div>
              </a>
            ))}

            {SITE_CONFIG.locations.map((loc) => (
              <a key={loc.value} href={loc.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-5 bg-slate-50/80 rounded-2xl border border-slate-100 hover:border-teal-200 hover:bg-teal-50/30 transition-all duration-400 group">
                <span className="w-11 h-11 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-all duration-400"><MapPin className="w-5 h-5" /></span>
                <div>
                  <p className="font-bold text-navy-900 text-sm leading-snug">{loc.name}</p>
                  <p className="text-xs text-slate-500">{loc.address}</p>
                  <p className="text-xs text-slate-400">{loc.city}</p>
                </div>
              </a>
            ))}

            <div className="p-5 bg-slate-50/80 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3 mb-3"><Clock className="w-5 h-5 text-teal-600" /><p className="text-sm font-black text-navy-900">Office Hours</p></div>
              {SITE_CONFIG.hours.map((h) => (
                <div key={h.days} className="flex justify-between text-xs font-semibold py-2 border-b border-slate-100 last:border-0">
                  <span className="text-slate-500">{h.days}</span><span className="text-navy-900">{h.time}</span>
                </div>
              ))}
            </div>

            <a href="/portal" className="flex items-center justify-between p-5 bg-navy-900 rounded-2xl text-white group hover:bg-teal-700 transition-all duration-400">
              <div className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-teal-400" /><div><p className="font-bold text-sm">Secure Patient Portal</p><p className="text-xs text-white/40">Access records & test results</p></div></div>
              <ArrowRight className="w-4 h-4 text-white/30 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Right — Multi-step form */}
          <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-3">
            <div className="card-premium p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                    <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto mb-6"><CheckCircle2 className="w-10 h-10" /></div>
                    <h3 className="text-2xl font-black text-navy-900 mb-3">Request Received!</h3>
                    <p className="text-slate-500 max-w-sm mx-auto leading-relaxed mb-8">Our team will contact you within 24 business hours.</p>
                    <button onClick={() => { setSuccess(false); setForm(emptyForm); setStep(0); }} className="btn-outline">Submit Another Request</button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="mb-8">
                      <div className="flex justify-between mb-3">
                        {STEPS.map((s, i) => (<span key={s} className={`text-[11px] font-bold uppercase tracking-widest transition-colors ${i <= step ? 'text-teal-600' : 'text-slate-300'}`}>{s}</span>))}
                      </div>
                      <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-gradient-to-r from-teal-500 to-teal-400 rounded-full" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />
                      </div>
                    </div>
                    {error && (<div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 text-xs font-semibold"><AlertCircle className="w-5 h-5 shrink-0" />{error}</div>)}
                    <form onSubmit={handleSubmit} noValidate>
                      <AnimatePresence mode="wait">
                        {step === 0 && (
                          <motion.div key="s0" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div><label htmlFor="name" className={labelCls}>Full Name *</label><input id="name" type="text" required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Jane Smith" className={inputCls} /></div>
                              <div><label htmlFor="phone" className={labelCls}>Phone *</label><input id="phone" type="tel" required value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="(503) 555-0100" className={inputCls} /></div>
                            </div>
                            <div><label htmlFor="email" className={labelCls}>Email *</label><input id="email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="patient@email.com" className={inputCls} /></div>
                            <button type="button" disabled={!form.name || !form.phone || !form.email} onClick={() => setStep(1)} className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none mt-2">Continue <ArrowRight className="w-4 h-4" /></button>
                          </motion.div>
                        )}
                        {step === 1 && (
                          <motion.div key="s1" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div><label htmlFor="location" className={labelCls}>Location *</label><select id="location" required value={form.location} onChange={(e) => update('location', e.target.value)} className={inputCls}><option value="">— Select clinic —</option>{SITE_CONFIG.locations.map((l) => (<option key={l.value} value={l.value}>{l.name}</option>))}</select></div>
                              <div><label htmlFor="preferredDate" className={labelCls}>Preferred Date</label><input id="preferredDate" type="date" value={form.preferredDate} onChange={(e) => update('preferredDate', e.target.value)} className={inputCls} /></div>
                            </div>
                            <div><p className={labelCls}>Referral?</p><div className="flex gap-4">{[{ val: 'yes', label: 'Yes' }, { val: 'no', label: 'No' }].map(({ val, label }) => (<label key={val} className="flex items-center gap-2.5 cursor-pointer p-3.5 rounded-xl border border-slate-200 flex-1 hover:border-teal-400 transition-colors has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50"><input type="radio" name="referral" value={val} checked={form.referral === val} onChange={() => update('referral', val)} className="accent-teal-600" /><span className="text-xs font-semibold text-slate-700">{label}</span></label>))}</div></div>
                            <div className="flex gap-3 mt-2"><button type="button" onClick={() => setStep(0)} className="btn-outline flex-1 justify-center">← Back</button><button type="button" disabled={!form.location} onClick={() => setStep(2)} className="btn-primary flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none">Continue <ArrowRight className="w-4 h-4" /></button></div>
                          </motion.div>
                        )}
                        {step === 2 && (
                          <motion.div key="s2" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="space-y-5">
                            <div><label htmlFor="message" className={labelCls}>Describe Your Condition *</label><textarea id="message" rows={5} required value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="Describe your symptoms, duration, and any prior imaging..." className={inputCls} /></div>
                            <div className="p-4 bg-teal-50/80 rounded-xl border border-teal-100 flex items-start gap-2.5"><ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" /><p className="text-xs text-teal-800 font-semibold">Your information is protected under HIPAA.</p></div>
                            <div className="flex gap-3"><button type="button" onClick={() => setStep(1)} className="btn-outline flex-1 justify-center">← Back</button><button type="submit" disabled={loading || !form.message} className="btn-primary flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none">{loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : 'Submit Request'}</button></div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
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
