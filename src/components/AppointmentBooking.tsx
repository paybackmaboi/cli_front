'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, ArrowRight, CheckCircle2,
  AlertCircle, Loader2, ShieldCheck, MapPin, Clock,
  Video, User, Calendar, Printer,
} from 'lucide-react';
import { SITE_CONFIG, INSURANCE_PROVIDERS, APPOINTMENT_STEPS, BASE_TIME_SLOTS, SLOT_BLACKOUTS, PROVIDER } from '@/constants';
import type { AppointmentFormData, AppointmentTicket } from '@/types';

// ── Helpers ──────────────────────────────────────────────────────────────────

function getWeekDates(offset: number): Date[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // Start from Monday of the current week + offset weeks
  const day = today.getDay(); // 0=Sun
  const diffToMon = day === 0 ? -6 : 1 - day;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diffToMon + offset * 5);
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function toDateKey(d: Date): string {
  return d.toISOString().split('T')[0];
}

const DAY_LABELS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDisplayDate(d: Date) {
  return `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
}

function formatLongDate(dateKey: string): string {
  const [y, m, day] = dateKey.split('-').map(Number);
  const d = new Date(y, m - 1, day);
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

// Seed availability per date — uses day-of-week blackouts
function buildAvailability(dates: Date[]): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  dates.forEach((d) => {
    const dow = d.getDay(); // 1=Mon … 5=Fri
    const idx = dow - 1;   // 0-based Mon–Fri
    const blackout = SLOT_BLACKOUTS[idx] ?? [];
    map[toDateKey(d)] = BASE_TIME_SLOTS.filter((t) => !blackout.includes(t));
  });
  return map;
}

// ── Shared styles ─────────────────────────────────────────────────────────────
const inputCls =
  'w-full bg-slate-50 border border-slate-200 text-slate-800 font-semibold text-sm rounded-xl py-3.5 px-4 focus:bg-white focus:border-teal-500 focus:outline-none transition-all duration-300 placeholder:text-slate-400';
const labelCls = 'block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2';

// ── Empty form ────────────────────────────────────────────────────────────────
const emptyForm: AppointmentFormData = {
  patientType: 'new',
  visitType: 'in-person',
  provider: PROVIDER.name,
  selectedDate: '',
  selectedTime: '',
  location: '',
  name: '',
  email: '',
  phone: '',
  referral: 'no',
  referralSource: '',
  insuranceProvider: '',
  memberId: '',
  groupNumber: '',
  policyHolder: '',
};

// ── Step 1: Appointment Details ───────────────────────────────────────────────
function StepAppointmentDetails({
  form,
  update,
  availability,
  setAvailability,
  onNext,
}: {
  form: AppointmentFormData;
  update: (k: keyof AppointmentFormData, v: string) => void;
  availability: Record<string, string[]>;
  setAvailability: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
  onNext: () => void;
}) {
  const [weekOffset, setWeekOffset] = useState(0);
  const [expandedDay, setExpandedDay] = useState<string | null>(null);
  const VISIBLE_SLOTS = 3;

  const weekDates = useMemo(() => getWeekDates(weekOffset), [weekOffset]);

  // When week changes, seed new dates that don't exist yet
  const ensureWeekAvailability = useCallback(
    (dates: Date[]) => {
      setAvailability((prev) => {
        const next = { ...prev };
        dates.forEach((d) => {
          const key = toDateKey(d);
          if (!next[key]) {
            const dow = d.getDay();
            const idx = dow - 1;
            const blackout = SLOT_BLACKOUTS[idx] ?? [];
            next[key] = BASE_TIME_SLOTS.filter((t) => !blackout.includes(t));
          }
        });
        return next;
      });
    },
    [setAvailability],
  );

  const handlePrev = () => {
    if (weekOffset <= 0) return;
    const newOffset = weekOffset - 1;
    setWeekOffset(newOffset);
    ensureWeekAvailability(getWeekDates(newOffset));
  };

  const handleNext = () => {
    const newOffset = weekOffset + 1;
    setWeekOffset(newOffset);
    ensureWeekAvailability(getWeekDates(newOffset));
  };

  const selectSlot = (dateKey: string, time: string) => {
    update('selectedDate', dateKey);
    update('selectedTime', time);
  };

  const canProceed = form.selectedDate && form.selectedTime && form.location;

  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8"
    >
      {/* Visit type toggle */}
      <div>
        <p className={labelCls}>Visit Type</p>
        <div className="flex rounded-xl border border-slate-200 overflow-hidden bg-slate-50 p-1 gap-1">
          {(['in-person', 'virtual'] as const).map((vt) => (
            <button
              key={vt}
              type="button"
              onClick={() => update('visitType', vt)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                form.visitType === vt
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {vt === 'in-person' ? <User className="w-4 h-4" /> : <Video className="w-4 h-4" />}
              {vt === 'in-person' ? 'In-person' : 'Virtual visit'}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div>
        <label htmlFor="appt-location" className={labelCls}>Clinic Location *</label>
        <select
          id="appt-location"
          value={form.location}
          onChange={(e) => update('location', e.target.value)}
          className={inputCls}
        >
          <option value="">— Select a location —</option>
          {SITE_CONFIG.locations.map((l) => (
            <option key={l.value} value={l.value}>{l.name}</option>
          ))}
        </select>
      </div>

      {/* Provider card */}
      <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500/20 to-cyan-500/20 border border-teal-200 flex items-center justify-center shrink-0">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-teal-600">
            <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
          </svg>
        </div>
        <div>
          <p className="font-black text-navy-900 text-sm">{PROVIDER.name}</p>
          <p className="text-xs text-teal-600 font-semibold">{PROVIDER.title}</p>
          <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3" /> {PROVIDER.note}
          </p>
        </div>
      </div>

      {/* Calendar grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className={labelCls + ' mb-0'}>Select Date &amp; Time *</p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              disabled={weekOffset <= 0}
              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              aria-label="Previous week"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-300 transition-all"
              aria-label="Next week"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Day columns */}
        <div className="grid grid-cols-5 gap-2">
          {weekDates.map((date, i) => {
            const key = toDateKey(date);
            const slots = availability[key] ?? [];
            const isExpanded = expandedDay === key;
            const visibleSlots = isExpanded ? slots : slots.slice(0, VISIBLE_SLOTS);
            const hasMore = slots.length > VISIBLE_SLOTS;
            const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));

            return (
              <div key={key} className="flex flex-col gap-1.5">
                {/* Day header */}
                <div className="text-center pb-2 border-b border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{DAY_LABELS[i]}</p>
                  <p className="text-xs font-bold text-slate-600 mt-0.5">{formatDisplayDate(date)}</p>
                </div>

                {isPast ? (
                  <p className="text-center text-[10px] text-slate-300 font-semibold pt-2">—</p>
                ) : slots.length === 0 ? (
                  <p className="text-center text-[10px] text-slate-300 font-semibold pt-2">Full</p>
                ) : (
                  <>
                    {visibleSlots.map((time) => {
                      const isSelected = form.selectedDate === key && form.selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => selectSlot(key, time)}
                          className={`w-full text-center text-[11px] font-bold py-2 rounded-lg border transition-all duration-200 ${
                            isSelected
                              ? 'bg-teal-600 text-white border-teal-600 shadow-md shadow-teal-500/25'
                              : 'bg-white text-teal-700 border-teal-200 hover:bg-teal-50 hover:border-teal-400'
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                    {hasMore && (
                      <button
                        type="button"
                        onClick={() => setExpandedDay(isExpanded ? null : key)}
                        className="w-full text-center text-[10px] font-bold py-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-teal-600 hover:border-teal-300 transition-all"
                      >
                        {isExpanded ? 'less' : `+${slots.length - VISIBLE_SLOTS} more`}
                      </button>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected slot summary */}
        <AnimatePresence>
          {form.selectedDate && form.selectedTime && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-4 flex items-center gap-3 p-3.5 bg-teal-50 rounded-xl border border-teal-200"
            >
              <Calendar className="w-4 h-4 text-teal-600 shrink-0" />
              <p className="text-xs font-bold text-teal-800">
                {formatLongDate(form.selectedDate)} at {form.selectedTime}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        disabled={!canProceed}
        onClick={onNext}
        className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
      >
        Continue <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

// ── Step 2: Contact Info ──────────────────────────────────────────────────────
function StepContactInfo({
  form,
  update,
  onBack,
  onNext,
}: {
  form: AppointmentFormData;
  update: (k: keyof AppointmentFormData, v: string) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const canProceed = form.name && form.email && form.phone;

  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="ci-name" className={labelCls}>Full Name *</label>
          <input
            id="ci-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Jane Smith"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="ci-email" className={labelCls}>Email *</label>
          <input
            id="ci-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="patient@email.com"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="ci-phone" className={labelCls}>Phone *</label>
          <input
            id="ci-phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="(503) 555-0100"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <p className={labelCls}>Do you have a referral?</p>
        <div className="flex gap-3">
          {(['yes', 'no'] as const).map((val) => (
            <label
              key={val}
              className="flex items-center gap-2.5 cursor-pointer p-3.5 rounded-xl border border-slate-200 flex-1 hover:border-teal-400 transition-colors has-[:checked]:border-teal-500 has-[:checked]:bg-teal-50"
            >
              <input
                type="radio"
                name="referral"
                value={val}
                checked={form.referral === val}
                onChange={() => update('referral', val)}
                className="accent-teal-600"
              />
              <span className="text-xs font-semibold text-slate-700 capitalize">{val === 'yes' ? 'Yes, I have a referral' : 'No referral (self-refer)'}</span>
            </label>
          ))}
        </div>
      </div>

      {form.referral === 'yes' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <label htmlFor="ci-referral-source" className={labelCls}>Referring Physician / Practice</label>
          <input
            id="ci-referral-source"
            type="text"
            value={form.referralSource}
            onChange={(e) => update('referralSource', e.target.value)}
            placeholder="Dr. Name / Practice Name"
            className={inputCls}
          />
        </motion.div>
      )}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onBack} className="btn-outline flex-1 justify-center">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          type="button"
          disabled={!canProceed}
          onClick={onNext}
          className="btn-primary flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        >
          Continue <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

// ── Step 3: Insurance Info ────────────────────────────────────────────────────
function StepInsuranceInfo({
  form,
  update,
  onBack,
  onSubmit,
  loading,
  error,
}: {
  form: AppointmentFormData;
  update: (k: keyof AppointmentFormData, v: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  loading: boolean;
  error: string;
}) {
  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-5"
    >
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700 text-xs font-semibold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          {error}
        </div>
      )}

      <div>
        <label htmlFor="ins-provider" className={labelCls}>Insurance Provider</label>
        <select
          id="ins-provider"
          value={form.insuranceProvider}
          onChange={(e) => update('insuranceProvider', e.target.value)}
          className={inputCls}
        >
          <option value="">— Select insurance (optional) —</option>
          {INSURANCE_PROVIDERS.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name} {p.status === 'in-network' ? '✓' : p.status === 'conditional' ? '~' : '(referral req.)'}
            </option>
          ))}
          <option value="other">Other / Not listed</option>
          <option value="self-pay">Self-pay</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ins-member" className={labelCls}>Member ID</label>
          <input
            id="ins-member"
            type="text"
            value={form.memberId}
            onChange={(e) => update('memberId', e.target.value)}
            placeholder="e.g. XYZ123456789"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="ins-group" className={labelCls}>Group Number</label>
          <input
            id="ins-group"
            type="text"
            value={form.groupNumber}
            onChange={(e) => update('groupNumber', e.target.value)}
            placeholder="e.g. GRP-00123"
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="ins-holder" className={labelCls}>Policy Holder Name</label>
          <input
            id="ins-holder"
            type="text"
            value={form.policyHolder}
            onChange={(e) => update('policyHolder', e.target.value)}
            placeholder="If different from patient"
            className={inputCls}
          />
        </div>
      </div>

      <div className="p-4 bg-teal-50/80 rounded-xl border border-teal-100 flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
        <p className="text-xs text-teal-800 font-semibold leading-relaxed">
          Insurance information is optional at this stage. Our billing team will verify your coverage before your appointment.
          All data is protected under HIPAA.
        </p>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onBack} className="btn-outline flex-1 justify-center">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={loading}
          className="btn-primary flex-1 justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Booking...</>
          ) : (
            <>Confirm Appointment <CheckCircle2 className="w-4 h-4" /></>
          )}
        </button>
      </div>
    </motion.div>
  );
}

// ── Confirmation Ticket ───────────────────────────────────────────────────────
function ConfirmationTicket({
  ticket,
  form,
  onReset,
}: {
  ticket: AppointmentTicket;
  form: AppointmentFormData;
  onReset: () => void;
}) {
  const locationObj = SITE_CONFIG.locations.find((l) => l.value === ticket.location);

  return (
    <motion.div
      key="ticket"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="text-center"
    >
      {/* Success icon */}
      <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="w-10 h-10 text-emerald-500" />
      </div>

      <h3 className="text-2xl font-black text-navy-900 mb-2">Appointment Confirmed!</h3>
      <p className="text-slate-500 text-sm mb-8 max-w-sm mx-auto leading-relaxed">
        Your appointment has been booked. Our team will call to confirm within 24 business hours.
      </p>

      {/* Ticket card */}
      <div className="text-left bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl overflow-hidden mb-6 shadow-sm">
        {/* Ticket header */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-500 px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-teal-100 text-[10px] font-black uppercase tracking-widest">Appointment Reference</p>
            <p className="text-white font-black text-xl tracking-wider mt-0.5">{ticket.referenceId}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* Ticket body */}
        <div className="px-6 py-5 space-y-4">
          <TicketRow icon={<User className="w-4 h-4 text-teal-600" />} label="Patient" value={ticket.patientName} />
          <TicketRow
            icon={<Calendar className="w-4 h-4 text-teal-600" />}
            label="Date & Time"
            value={`${formatLongDate(ticket.date)} at ${ticket.time}`}
          />
          <TicketRow
            icon={<MapPin className="w-4 h-4 text-teal-600" />}
            label="Location"
            value={locationObj ? `${locationObj.name} — ${locationObj.address}, ${locationObj.city}` : ticket.location}
          />
          <TicketRow
            icon={form.visitType === 'virtual' ? <Video className="w-4 h-4 text-teal-600" /> : <User className="w-4 h-4 text-teal-600" />}
            label="Visit Type"
            value={form.visitType === 'virtual' ? 'Virtual Visit' : 'In-Person Visit'}
          />
          <TicketRow
            icon={<svg className="w-4 h-4 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>}
            label="Provider"
            value={ticket.provider}
          />
          {form.insuranceProvider && (
            <TicketRow
              icon={<ShieldCheck className="w-4 h-4 text-teal-600" />}
              label="Insurance"
              value={form.insuranceProvider}
            />
          )}
        </div>

        {/* Ticket footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-[10px] text-slate-400 font-semibold">
            Submitted {new Date(ticket.submittedAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
          </p>
          <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
            Pending Confirmation
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-outline flex-1 justify-center gap-2"
        >
          <Printer className="w-4 h-4" /> Print / Save
        </button>
        <button
          type="button"
          onClick={onReset}
          className="btn-primary flex-1 justify-center"
        >
          Book Another Appointment
        </button>
      </div>

      <p className="text-xs text-slate-400 mt-6 leading-relaxed">
        Questions? Call us at{' '}
        <a href={`tel:${SITE_CONFIG.phone}`} className="text-teal-600 font-bold hover:underline">
          {SITE_CONFIG.phone}
        </a>
      </p>
    </motion.div>
  );
}

function TicketRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-7 h-7 rounded-lg bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
        <p className="text-sm font-bold text-navy-900 leading-snug mt-0.5">{value}</p>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function AppointmentBooking() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<AppointmentFormData>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ticket, setTicket] = useState<AppointmentTicket | null>(null);

  // Availability state — shared so booked slots can be removed
  const initialWeekDates = useMemo(() => getWeekDates(0), []);
  const [availability, setAvailability] = useState<Record<string, string[]>>(
    () => buildAvailability(initialWeekDates),
  );

  const update = useCallback((k: keyof AppointmentFormData, v: string) => {
    setForm((prev) => ({ ...prev, [k]: v }));
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Booking failed.');

      // Remove the booked slot from availability so the UI updates
      setAvailability((prev) => {
        const next = { ...prev };
        const daySlots = next[form.selectedDate];
        if (daySlots) {
          next[form.selectedDate] = daySlots.filter((t) => t !== form.selectedTime);
        }
        return next;
      });

      setTicket(data.ticket);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setTicket(null);
    setForm(emptyForm);
    setStep(0);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* Page header */}
        <div className="mb-10">
          <span className="text-[11px] font-extrabold text-teal-600 tracking-[0.25em] uppercase block mb-3">
            Portland Neurosurgery
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-navy-900 leading-tight">
            Book an Appointment
          </h1>
          <p className="text-slate-500 mt-2 text-sm leading-relaxed max-w-lg">
            Select an available time slot with Dr. Jeffrey P. Johnson. New patients can self-refer — no referral required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* ── Left: Stepper + Form ── */}
          <div className="lg:col-span-2">
            <div className="card-premium p-8">
              <AnimatePresence mode="wait">
                {ticket ? (
                  <ConfirmationTicket key="ticket" ticket={ticket} form={form} onReset={handleReset} />
                ) : (
                  <motion.div key="form-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {/* Patient type toggle */}
                    <div className="flex rounded-xl border border-slate-200 overflow-hidden bg-slate-50 p-1 gap-1 mb-8">
                      {(['new', 'returning'] as const).map((pt) => (
                        <button
                          key={pt}
                          type="button"
                          onClick={() => update('patientType', pt)}
                          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 ${
                            form.patientType === pt
                              ? 'bg-white text-navy-900 shadow-sm border border-slate-200'
                              : 'text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          {pt === 'new' ? 'New patient' : 'Returning patient'}
                        </button>
                      ))}
                    </div>

                    {/* Step progress */}
                    {!ticket && (
                      <div className="mb-8">
                        <div className="flex items-center gap-0">
                          {APPOINTMENT_STEPS.map((s, i) => (
                            <div key={s} className="flex items-center flex-1 last:flex-none">
                              <div className="flex items-center gap-2 shrink-0">
                                <div
                                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all duration-300 ${
                                    i < step
                                      ? 'bg-teal-600 text-white'
                                      : i === step
                                      ? 'bg-teal-600 text-white ring-4 ring-teal-100'
                                      : 'bg-slate-100 text-slate-400'
                                  }`}
                                >
                                  {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                                </div>
                                <span
                                  className={`text-[11px] font-bold hidden sm:block transition-colors ${
                                    i <= step ? 'text-teal-700' : 'text-slate-300'
                                  }`}
                                >
                                  {s}
                                </span>
                              </div>
                              {i < APPOINTMENT_STEPS.length - 1 && (
                                <div className="flex-1 mx-3 h-0.5 rounded-full overflow-hidden bg-slate-100">
                                  <motion.div
                                    className="h-full bg-teal-500 rounded-full"
                                    animate={{ width: i < step ? '100%' : '0%' }}
                                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step content */}
                    <AnimatePresence mode="wait">
                      {step === 0 && (
                        <StepAppointmentDetails
                          form={form}
                          update={update}
                          availability={availability}
                          setAvailability={setAvailability}
                          onNext={() => setStep(1)}
                        />
                      )}
                      {step === 1 && (
                        <StepContactInfo
                          form={form}
                          update={update}
                          onBack={() => setStep(0)}
                          onNext={() => setStep(2)}
                        />
                      )}
                      {step === 2 && (
                        <StepInsuranceInfo
                          form={form}
                          update={update}
                          onBack={() => setStep(1)}
                          onSubmit={handleSubmit}
                          loading={loading}
                          error={error}
                        />
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ── Right: Info sidebar ── */}
          {!ticket && (
            <div className="space-y-4">
              {/* Office hours */}
              <div className="card-premium p-5">
                <div className="flex items-center gap-2.5 mb-4">
                  <Clock className="w-4 h-4 text-teal-600" />
                  <p className="text-sm font-black text-navy-900">Office Hours</p>
                </div>
                {SITE_CONFIG.hours.map((h) => (
                  <div key={h.days} className="flex justify-between text-xs font-semibold py-2 border-b border-slate-100 last:border-0">
                    <span className="text-slate-500">{h.days}</span>
                    <span className="text-navy-900">{h.time}</span>
                  </div>
                ))}
              </div>

              {/* Locations */}
              {SITE_CONFIG.locations.map((loc) => (
                <a
                  key={loc.value}
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-premium p-5 flex items-start gap-3 group block"
                >
                  <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:border-teal-600 transition-all duration-300">
                    <MapPin className="w-4 h-4 text-teal-600 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-navy-900 leading-snug">{loc.name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{loc.address}</p>
                    <p className="text-[11px] text-slate-400">{loc.city}</p>
                  </div>
                </a>
              ))}

              {/* Call CTA */}
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="card-premium p-5 flex items-center gap-3 group block bg-navy-900 border-navy-900 hover:bg-teal-700 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-teal-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/40 uppercase tracking-widest">Prefer to call?</p>
                  <p className="text-sm font-black text-white">{SITE_CONFIG.phone}</p>
                </div>
              </a>

              {/* HIPAA badge */}
              <div className="flex items-center gap-2.5 p-4 bg-teal-50 rounded-2xl border border-teal-100">
                <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
                <p className="text-xs text-teal-800 font-semibold leading-relaxed">
                  Your information is encrypted and protected under HIPAA.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
