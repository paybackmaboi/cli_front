'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TYPE_CONFIG } from '@/constants/doctor';
import type { DoctorAppointment } from '@/types';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function toKey(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

interface Props {
  appointments: DoctorAppointment[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onSelectAppt: (appt: DoctorAppointment) => void;
}

export default function MonthView({ appointments, selectedDate, onSelectDate, onSelectAppt }: Props) {
  const today = new Date();
  const todayKey = toKey(today.getFullYear(), today.getMonth(), today.getDate());

  // Derive view month from selectedDate
  const [selY, selM] = selectedDate
    ? selectedDate.split('-').map(Number)
    : [today.getFullYear(), today.getMonth() + 1];

  const viewYear  = selY;
  const viewMonth = selM - 1; // 0-based

  const goBack = () => {
    const d = new Date(viewYear, viewMonth - 1, 1);
    onSelectDate(toKey(d.getFullYear(), d.getMonth(), 1));
  };
  const goForward = () => {
    const d = new Date(viewYear, viewMonth + 1, 1);
    onSelectDate(toKey(d.getFullYear(), d.getMonth(), 1));
  };

  const firstDay    = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const prevDays    = new Date(viewYear, viewMonth, 0).getDate();

  // Build 6-row grid
  const cells: { day: number; key: string; current: boolean }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = new Date(viewYear, viewMonth - 1, prevDays - i);
    cells.push({ day: prevDays - i, key: toKey(d.getFullYear(), d.getMonth(), prevDays - i), current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, key: toKey(viewYear, viewMonth, d), current: true });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    const nd = new Date(viewYear, viewMonth + 1, d);
    cells.push({ day: d, key: toKey(nd.getFullYear(), nd.getMonth(), d), current: false });
  }

  // Group appointments by date
  const apptMap: Record<string, DoctorAppointment[]> = {};
  appointments.forEach((a) => {
    if (!apptMap[a.date]) apptMap[a.date] = [];
    apptMap[a.date].push(a);
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <p className="text-lg font-black text-navy-900">{MONTHS[viewMonth]} {viewYear}</p>
        <div className="flex items-center gap-1">
          <button onClick={goBack} className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-300 transition-all">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={goForward} className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-300 transition-all">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 mb-1 shrink-0">
        {DAY_LABELS.map((d) => (
          <div key={d} className="text-center text-[10px] font-black text-slate-400 uppercase tracking-wider py-2">{d}</div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 flex-1 border-l border-t border-slate-100">
        {cells.map((cell, i) => {
          const isToday    = cell.key === todayKey;
          const isSelected = cell.key === selectedDate;
          const dayAppts   = apptMap[cell.key] ?? [];
          const MAX_SHOW   = 3;

          return (
            <div
              key={i}
              onClick={() => onSelectDate(cell.key)}
              className={cn(
                'border-r border-b border-slate-100 p-1.5 min-h-[90px] cursor-pointer transition-colors',
                !cell.current && 'bg-slate-50/50',
                isSelected && 'bg-teal-50/60',
                cell.current && !isSelected && 'hover:bg-slate-50',
              )}
            >
              {/* Day number */}
              <div className="flex justify-end mb-1">
                <span className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black',
                  isToday    ? 'bg-teal-600 text-white shadow-sm'
                    : isSelected ? 'bg-teal-100 text-teal-700'
                    : cell.current ? 'text-slate-700'
                    : 'text-slate-300',
                )}>
                  {cell.day}
                </span>
              </div>

              {/* Appointment pills */}
              <div className="space-y-0.5">
                {dayAppts.slice(0, MAX_SHOW).map((appt) => {
                  const type = TYPE_CONFIG[appt.type] ?? TYPE_CONFIG['returning'];
                  return (
                    <button
                      key={appt.id}
                      onClick={(e) => { e.stopPropagation(); onSelectAppt(appt); }}
                      className={cn(
                        'w-full text-left text-[9px] font-bold px-1.5 py-0.5 rounded truncate border transition-all hover:shadow-sm',
                        type.bg, type.text, type.border,
                        appt.status === 'cancelled' && 'opacity-40 line-through',
                      )}
                    >
                      {appt.startTime} {appt.patientName}
                    </button>
                  );
                })}
                {dayAppts.length > MAX_SHOW && (
                  <p className="text-[9px] text-slate-400 font-bold pl-1">
                    +{dayAppts.length - MAX_SHOW} more
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
