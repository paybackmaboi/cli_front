'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TYPE_CONFIG } from '@/constants/doctor';
import type { DoctorAppointment } from '@/types';

const DAYS   = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

interface Props {
  appointments: DoctorAppointment[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

function toKey(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export default function CalendarSidebar({ appointments, selectedDate, onSelectDate }: Props) {
  const today = new Date();
  const [viewYear,  setViewYear]  = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const todayKey = toKey(today.getFullYear(), today.getMonth(), today.getDate());

  // Build calendar grid
  const firstDay  = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // Appointment counts per day for dots
  const apptMap: Record<string, number> = {};
  appointments.forEach((a) => {
    apptMap[a.date] = (apptMap[a.date] ?? 0) + 1;
  });

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  // Upcoming appointments (today + future, sorted, max 4)
  const upcoming = appointments
    .filter((a) => a.date >= todayKey && a.status !== 'cancelled')
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
    .slice(0, 4);

  return (
    <aside className="w-64 shrink-0 flex flex-col gap-5 overflow-y-auto">

      {/* ── Mini Calendar ── */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <button onClick={prevMonth} className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="text-center">
            <p className="text-xs font-black text-navy-900">{MONTHS[viewMonth]}</p>
            <p className="text-[10px] text-slate-400 font-semibold">{viewYear}</p>
          </div>
          <button onClick={nextMonth} className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 mb-1">
          {DAYS.map((d, i) => (
            <div key={i} className="text-center text-[9px] font-black text-slate-300 uppercase py-1">{d}</div>
          ))}
        </div>

        {/* Date cells */}
        <div className="grid grid-cols-7 gap-y-0.5">
          {cells.map((day, i) => {
            if (!day) return <div key={i} />;
            const key = toKey(viewYear, viewMonth, day);
            const isToday    = key === todayKey;
            const isSelected = key === selectedDate;
            const count      = apptMap[key] ?? 0;

            return (
              <button
                key={i}
                onClick={() => onSelectDate(key)}
                className={cn(
                  'relative flex flex-col items-center justify-center w-7 h-7 mx-auto rounded-lg text-[11px] font-bold transition-all duration-150',
                  isSelected ? 'bg-teal-600 text-white shadow-md shadow-teal-500/30'
                    : isToday ? 'bg-teal-50 text-teal-700 ring-1 ring-teal-300'
                    : 'text-slate-600 hover:bg-slate-100',
                )}
              >
                {day}
                {count > 0 && !isSelected && (
                  <span className={cn(
                    'absolute bottom-0.5 w-1 h-1 rounded-full',
                    isToday ? 'bg-teal-500' : 'bg-slate-400',
                  )} />
                )}
              </button>
            );
          })}
        </div>

        {/* Today button */}
        <button
          onClick={() => {
            setViewYear(today.getFullYear());
            setViewMonth(today.getMonth());
            onSelectDate(todayKey);
          }}
          className="mt-3 w-full text-[11px] font-bold text-teal-600 hover:text-teal-700 py-1.5 rounded-lg hover:bg-teal-50 transition-colors"
        >
          Today
        </button>
      </div>

      {/* ── Upcoming Appointments ── */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex-1">
        <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3">Upcoming</p>
        {upcoming.length === 0 ? (
          <p className="text-xs text-slate-300 font-semibold text-center py-4">No upcoming appointments</p>
        ) : (
          <div className="space-y-2.5">
            {upcoming.map((a) => {
              const type = TYPE_CONFIG[a.type] ?? TYPE_CONFIG['returning'];
              const [, m, d] = a.date.split('-').map(Number);
              const label = `${MONTHS[m - 1].slice(0, 3)} ${d}`;
              return (
                <button
                  key={a.id}
                  onClick={() => onSelectDate(a.date)}
                  className="w-full text-left flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                >
                  <div className={cn('w-1.5 shrink-0 rounded-full mt-1.5 self-stretch', type.dot)} />
                  <div className="min-w-0">
                    <p className="text-xs font-black text-navy-900 truncate">{a.patientName}</p>
                    <p className="text-[10px] text-slate-400 font-semibold truncate">{a.condition}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="flex items-center gap-0.5 text-[10px] text-slate-400">
                        <Clock className="w-2.5 h-2.5" />{a.startTime}
                      </span>
                      <span className="flex items-center gap-0.5 text-[10px] text-slate-400">
                        <MapPin className="w-2.5 h-2.5" />{label}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </aside>
  );
}
