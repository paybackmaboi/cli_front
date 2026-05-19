'use client';

import { AnimatePresence, motion } from 'framer-motion';
import {
  X, Clock, MapPin, User, Video, FileText,
  CheckCircle2, XCircle, AlertCircle, Phone, Mail,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { TYPE_CONFIG, STATUS_CONFIG } from '@/constants/doctor';
import { SITE_CONFIG } from '@/constants';
import type { DoctorAppointment } from '@/types';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function formatDate(dateKey: string) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

interface Props {
  appt: DoctorAppointment | null;
  onClose: () => void;
  onStatusChange?: (id: string, status: DoctorAppointment['status']) => void;
}

export default function AppointmentDrawer({ appt, onClose, onStatusChange }: Props) {
  const type   = appt ? (TYPE_CONFIG[appt.type]     ?? TYPE_CONFIG['returning'])   : null;
  const status = appt ? (STATUS_CONFIG[appt.status] ?? STATUS_CONFIG['confirmed']) : null;
  const loc    = appt ? SITE_CONFIG.locations.find((l) => l.value === appt.location) : null;

  return (
    <AnimatePresence>
      {appt && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className={cn('px-6 py-5 border-b border-slate-100 flex items-start justify-between', type?.bg)}>
              <div>
                <div className={cn('inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full mb-2', type?.bg, type?.text, 'border', type?.border)}>
                  <span className={cn('w-1.5 h-1.5 rounded-full', type?.dot)} />
                  {type?.label}
                </div>
                <h2 className="text-xl font-black text-navy-900">{appt.patientName}</h2>
                {appt.patientAge && (
                  <p className="text-sm text-slate-500 font-semibold">Age {appt.patientAge}</p>
                )}
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-white/60 hover:bg-white flex items-center justify-center text-slate-400 hover:text-slate-700 transition-all shrink-0 mt-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

              {/* Reference */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reference</span>
                <span className="text-sm font-black text-navy-900 font-mono">{appt.referenceId}</span>
              </div>

              {/* Status badge */}
              <div className="flex items-center gap-2">
                {appt.status === 'confirmed'  && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                {appt.status === 'pending'    && <AlertCircle  className="w-4 h-4 text-amber-500"   />}
                {appt.status === 'cancelled'  && <XCircle      className="w-4 h-4 text-red-500"     />}
                {appt.status === 'completed'  && <CheckCircle2 className="w-4 h-4 text-slate-400"   />}
                <span className={cn('text-sm font-black', status?.color)}>{status?.label}</span>
              </div>

              {/* Details grid */}
              <div className="space-y-3">
                <DrawerRow icon={<Clock className="w-4 h-4 text-teal-600" />} label="Date & Time">
                  <p className="text-sm font-bold text-navy-900">{formatDate(appt.date)}</p>
                  <p className="text-xs text-slate-500 font-semibold">{appt.startTime} – {appt.endTime} ({appt.duration} min)</p>
                </DrawerRow>

                <DrawerRow icon={<MapPin className="w-4 h-4 text-teal-600" />} label="Location">
                  {appt.location === 'Virtual' ? (
                    <div className="flex items-center gap-1.5">
                      <Video className="w-3.5 h-3.5 text-violet-500" />
                      <p className="text-sm font-bold text-navy-900">Virtual Visit</p>
                    </div>
                  ) : loc ? (
                    <>
                      <p className="text-sm font-bold text-navy-900">{loc.name}</p>
                      <p className="text-xs text-slate-500 font-semibold">{loc.address}, {loc.city}</p>
                    </>
                  ) : (
                    <p className="text-sm font-bold text-navy-900">{appt.location}</p>
                  )}
                </DrawerRow>

                <DrawerRow icon={<User className="w-4 h-4 text-teal-600" />} label="Provider">
                  <p className="text-sm font-bold text-navy-900">Dr. Jeffrey P. Johnson, MD</p>
                  <p className="text-xs text-slate-500 font-semibold">Fellowship-Trained Neurosurgeon</p>
                </DrawerRow>

                {appt.condition && (
                  <DrawerRow icon={<FileText className="w-4 h-4 text-teal-600" />} label="Condition">
                    <p className="text-sm font-bold text-navy-900">{appt.condition}</p>
                  </DrawerRow>
                )}

                {appt.notes && (
                  <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-100">
                    <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1">Notes</p>
                    <p className="text-xs text-amber-900 font-semibold leading-relaxed">{appt.notes}</p>
                  </div>
                )}
              </div>

              {/* Contact placeholders */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Patient Contact</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>(503) 555-0100</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>patient@email.com</span>
                </div>
              </div>
            </div>

            {/* Footer actions */}
            {appt.status !== 'completed' && appt.status !== 'cancelled' && (
              <div className="px-6 py-4 border-t border-slate-100 flex gap-2 bg-white">
                {appt.status === 'pending' && (
                  <button
                    onClick={() => onStatusChange?.(appt.id, 'confirmed')}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Confirm
                  </button>
                )}
                {appt.status === 'confirmed' && (
                  <button
                    onClick={() => onStatusChange?.(appt.id, 'completed')}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-bold transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Mark Complete
                  </button>
                )}
                <button
                  onClick={() => onStatusChange?.(appt.id, 'cancelled')}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-sm font-bold transition-all"
                >
                  <XCircle className="w-4 h-4" /> Cancel
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function DrawerRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
        {children}
      </div>
    </div>
  );
}
