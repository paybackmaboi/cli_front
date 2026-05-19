'use client';

import { Video, MapPin, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TYPE_CONFIG, STATUS_CONFIG } from '@/constants/doctor';
import type { DoctorAppointment } from '@/types';

interface Props {
  appt: DoctorAppointment;
  compact?: boolean;
  onClick?: (appt: DoctorAppointment) => void;
}

export default function AppointmentCard({ appt, compact = false, onClick }: Props) {
  const type   = TYPE_CONFIG[appt.type]   ?? TYPE_CONFIG['returning'];
  const status = STATUS_CONFIG[appt.status] ?? STATUS_CONFIG['confirmed'];

  if (compact) {
    return (
      <button
        onClick={() => onClick?.(appt)}
        className={cn(
          'w-full text-left px-2.5 py-2 rounded-lg border text-[11px] font-bold leading-snug transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98]',
          type.bg, type.border,
          appt.status === 'cancelled' && 'opacity-50 line-through',
        )}
      >
        <span className={cn('block truncate', type.text)}>{appt.patientName}</span>
        <span className="block text-slate-400 font-semibold text-[10px] mt-0.5">{appt.startTime}</span>
      </button>
    );
  }

  return (
    <button
      onClick={() => onClick?.(appt)}
      className={cn(
        'w-full text-left p-3 rounded-xl border transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] group',
        type.bg, type.border,
        appt.status === 'cancelled' && 'opacity-50',
      )}
    >
      {/* Type badge */}
      <div className="flex items-center justify-between mb-2">
        <span className={cn('inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full', type.text)}>
          <span className={cn('w-1.5 h-1.5 rounded-full', type.dot)} />
          {type.label}
        </span>
        {appt.type === 'virtual' && <Video className="w-3.5 h-3.5 text-violet-500" />}
      </div>

      {/* Patient name */}
      <p className={cn('font-black text-sm leading-tight truncate', type.text)}>
        {appt.patientName}
      </p>

      {/* Condition */}
      {appt.condition && (
        <p className="text-[11px] text-slate-500 font-semibold mt-0.5 truncate">{appt.condition}</p>
      )}

      {/* Time + location */}
      <div className="flex items-center gap-3 mt-2">
        <span className="flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
          <Clock className="w-3 h-3" />
          {appt.startTime}
        </span>
        <span className="flex items-center gap-1 text-[10px] text-slate-500 font-semibold">
          <MapPin className="w-3 h-3" />
          {appt.location === 'Virtual' ? 'Virtual' : appt.location}
        </span>
      </div>

      {/* Status */}
      <p className={cn('text-[10px] font-black uppercase tracking-wider mt-1.5', status.color)}>
        {status.label}
      </p>
    </button>
  );
}
