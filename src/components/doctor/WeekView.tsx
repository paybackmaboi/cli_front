'use client';

import { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import AppointmentCard from './AppointmentCard';
import type { DoctorAppointment } from '@/types';

const DAY_LABELS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function getWeekDates(offset: number): Date[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dow = today.getDay();
  const diffToMon = dow === 0 ? -6 : 1 - dow;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diffToMon + offset * 5);
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function toKey(d: Date) {
  return d.toISOString().split('T')[0];
}

// Returns 0-100 percentage of how far through the work day (8am-6pm) we are
function todayProgress(): number | null {
  const now = new Date();
  const startMin = 8 * 60;
  const endMin   = 18 * 60;
  const nowMin   = now.getHours() * 60 + now.getMinutes();
  if (nowMin < startMin || nowMin > endMin) return null;
  return ((nowMin - startMin) / (endMin - startMin)) * 100;
}

interface Props {
  appointments: DoctorAppointment[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onSelectAppt: (appt: DoctorAppointment) => void;
}

export default function WeekView({ appointments, selectedDate, onSelectDate, onSelectAppt }: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayKey = toKey(today);

  // Derive week offset from selectedDate
  const selDate = selectedDate ? new Date(selectedDate + 'T00:00:00') : today;
  const selDow = selDate.getDay();
  const diffToMon = selDow === 0 ? -6 : 1 - selDow;
  const selMonday = new Date(selDate);
  selMonday.setDate(selDate.getDate() + diffToMon);
  const todayMonday = new Date(today);
  const todayDow = today.getDay();
  const diffTodayMon = todayDow === 0 ? -6 : 1 - todayDow;
  todayMonday.setDate(today.getDate() + diffTodayMon);
  const weekOffset = Math.round((selMonday.getTime() - todayMonday.getTime()) / (1000 * 60 * 60 * 24 * 5));

  const weekDates = getWeekDates(weekOffset);
  const progress  = useMemo(() => todayProgress(), []);

  const goBack = () => {
    const newMonday = new Date(weekDates[0]);
    newMonday.setDate(newMonday.getDate() - 5);
    onSelectDate(toKey(newMonday));
  };
  const goForward = () => {
    const newMonday = new Date(weekDates[0]);
    newMonday.setDate(newMonday.getDate() + 5);
    onSelectDate(toKey(newMonday));
  };

  // Month label for header
  const firstDate = weekDates[0];
  const monthLabel = `${MONTHS[firstDate.getMonth()]} ${firstDate.getFullYear()}`;

  // Map appointments by date
  const apptsByDate: Record<string, DoctorAppointment[]> = {};
  weekDates.forEach((d) => { apptsByDate[toKey(d)] = []; });
  appointments.forEach((a) => {
    if (apptsByDate[a.date]) apptsByDate[a.date].push(a);
  });

  return (
    <div className="flex flex-col h-full">
      {/* Week nav header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <p className="text-lg font-black text-navy-900">{monthLabel}</p>
        <div className="flex items-center gap-1">
          <button
            onClick={goBack}
            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-300 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={goForward}
            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-300 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Day columns */}
      <div className="grid grid-cols-5 gap-3 flex-1 min-h-0">
        {weekDates.map((date, i) => {
          const key      = toKey(date);
          const isToday  = key === todayKey;
          const isSel    = key === selectedDate;
          const dayAppts = apptsByDate[key] ?? [];
          dayAppts.sort((a, b) => a.startTime.localeCompare(b.startTime));

          return (
            <div key={key} className="flex flex-col gap-2 min-h-0">
              {/* Day header */}
              <button
                onClick={() => onSelectDate(key)}
                className={cn(
                  'flex flex-col items-center py-2.5 rounded-xl border transition-all duration-200',
                  isSel
                    ? 'bg-teal-600 border-teal-600 shadow-md shadow-teal-500/20'
                    : isToday
                    ? 'bg-teal-50 border-teal-200'
                    : 'bg-white border-slate-200 hover:border-teal-200 hover:bg-teal-50/50',
                )}
              >
                <span className={cn('text-[9px] font-black uppercase tracking-widest', isSel ? 'text-teal-100' : 'text-slate-400')}>
                  {DAY_LABELS[i]}
                </span>
                <span className={cn('text-lg font-black leading-tight', isSel ? 'text-white' : isToday ? 'text-teal-700' : 'text-navy-900')}>
                  {date.getDate()}
                </span>
                <span className={cn('text-[9px] font-semibold', isSel ? 'text-teal-200' : 'text-slate-400')}>
                  {MONTHS[date.getMonth()]}
                </span>
              </button>

              {/* Provider label */}
              <div className="px-2 py-1 bg-slate-50 rounded-lg border border-slate-100">
                <p className="text-[9px] font-bold text-slate-400 truncate">Dr. Jeffrey P. Johnson</p>
              </div>

              {/* Appointment cards */}
              <div className="flex flex-col gap-1.5 overflow-y-auto flex-1 pr-0.5 relative">
                {/* Current time line — only on today's column */}
                {isToday && progress !== null && (
                  <div
                    className="absolute left-0 right-0 flex items-center z-10 pointer-events-none"
                    style={{ top: `${progress}%` }}
                  >
                    <span className="w-2 h-2 rounded-full bg-red-500 shrink-0 shadow-sm shadow-red-500/50" />
                    <div className="flex-1 h-px bg-red-400" />
                  </div>
                )}
                {dayAppts.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center">
                    <span className="text-[10px] text-slate-200 font-semibold">—</span>
                  </div>
                ) : (
                  dayAppts.map((appt) => (
                    <AppointmentCard
                      key={appt.id}
                      appt={appt}
                      compact
                      onClick={onSelectAppt}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
