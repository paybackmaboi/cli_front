'use client';

import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import AppointmentCard from './AppointmentCard';
import type { DoctorAppointment } from '@/types';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const HOURS = [
  '8:00 AM','8:30 AM','9:00 AM','9:30 AM','10:00 AM','10:30 AM',
  '11:00 AM','11:30 AM','12:00 PM','12:30 PM','1:00 PM','1:30 PM',
  '2:00 PM','2:30 PM','3:00 PM','3:30 PM','4:00 PM','4:30 PM','5:00 PM',
];

function parseTime(t: string): number {
  const [time, period] = t.split(' ');
  const [h, m] = time.split(':').map(Number);
  let hours = h;
  if (period === 'PM' && h !== 12) hours += 12;
  if (period === 'AM' && h === 12) hours = 0;
  return hours * 60 + m;
}

function addDays(dateKey: string, n: number): string {
  const d = new Date(dateKey + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return d.toISOString().split('T')[0];
}

function formatHeader(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

interface Props {
  appointments: DoctorAppointment[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onSelectAppt: (appt: DoctorAppointment) => void;
  onNewAppt?: (time: string) => void;
}

const SLOT_H = 56; // px per 30-min slot
const DAY_START_MIN = parseTime('8:00 AM');

export default function DayView({ appointments, selectedDate, onSelectDate, onSelectAppt, onNewAppt }: Props) {
  const todayKey = new Date().toISOString().split('T')[0];
  const isToday  = selectedDate === todayKey;

  const dayAppts = appointments
    .filter((a) => a.date === selectedDate)
    .sort((a, b) => parseTime(a.startTime) - parseTime(b.startTime));

  // Current time indicator
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const nowTop = isToday ? ((nowMin - DAY_START_MIN) / 30) * SLOT_H : null;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div>
          <p className="text-lg font-black text-navy-900">{formatHeader(selectedDate)}</p>
          {isToday && (
            <span className="text-[11px] font-bold text-teal-600 flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
              Today
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => onSelectDate(addDays(selectedDate, -1))} className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-300 transition-all">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button onClick={() => onSelectDate(addDays(selectedDate, 1))} className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-teal-600 hover:border-teal-300 transition-all">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Timeline */}
      <div className="flex-1 overflow-y-auto">
        <div className="relative" style={{ height: `${HOURS.length * SLOT_H}px` }}>

          {/* Hour rows */}
          {HOURS.map((hour, i) => (
            <div
              key={hour}
              className="absolute left-0 right-0 flex items-start group"
              style={{ top: `${i * SLOT_H}px`, height: `${SLOT_H}px` }}
            >
              {/* Time label */}
              <div className="w-16 shrink-0 pr-3 pt-1">
                <span className="text-[10px] font-bold text-slate-400">{hour}</span>
              </div>
              {/* Slot line + hover */}
              <div
                className="flex-1 border-t border-slate-100 relative cursor-pointer hover:bg-teal-50/30 transition-colors rounded-r-lg"
                onClick={() => onNewAppt?.(hour)}
              >
                <button className="absolute right-2 top-1 opacity-0 group-hover:opacity-100 transition-opacity w-5 h-5 rounded-md bg-teal-100 text-teal-600 flex items-center justify-center hover:bg-teal-200">
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}

          {/* Current time line */}
          {nowTop !== null && nowTop >= 0 && (
            <div
              className="absolute left-16 right-0 flex items-center z-20 pointer-events-none"
              style={{ top: `${nowTop}px` }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 -ml-1.5 shrink-0 shadow-md shadow-red-500/40" />
              <div className="flex-1 h-px bg-red-400" />
            </div>
          )}

          {/* Appointment blocks */}
          {dayAppts.map((appt) => {
            const startMin = parseTime(appt.startTime);
            const top      = ((startMin - DAY_START_MIN) / 30) * SLOT_H;
            const height   = Math.max((appt.duration / 30) * SLOT_H - 4, 40);

            return (
              <div
                key={appt.id}
                className="absolute left-16 right-2 z-10"
                style={{ top: `${top + 2}px`, height: `${height}px` }}
              >
                <AppointmentCard appt={appt} onClick={onSelectAppt} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
