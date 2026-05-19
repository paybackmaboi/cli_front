'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, ChevronDown, Plus, Calendar, LayoutGrid,
  List, LogOut, CheckCircle2, Clock, AlertCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { MOCK_APPOINTMENTS } from '@/constants/doctor';
import type { DoctorAppointment } from '@/types';
import CalendarSidebar   from './CalendarSidebar';
import WeekView          from './WeekView';
import DayView           from './DayView';
import MonthView         from './MonthView';
import AppointmentDrawer from './AppointmentDrawer';
import ScheduleDrawer    from './ScheduleDrawer';

type ViewMode = 'month' | 'week' | 'day';

function todayKey() {
  return new Date().toISOString().split('T')[0];
}

export default function DoctorPortal() {
  const [view,         setView]         = useState<ViewMode>('week');
  const [selectedDate, setSelectedDate] = useState(todayKey());
  const [appointments, setAppointments] = useState<DoctorAppointment[]>(MOCK_APPOINTMENTS);
  const [activeAppt,   setActiveAppt]   = useState<DoctorAppointment | null>(null);
  const [notifOpen,    setNotifOpen]    = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [prefillTime,  setPrefillTime]  = useState<string | undefined>();

  // Stats
  const today = todayKey();
  const stats = useMemo(() => {
    const todayAppts = appointments.filter((a) => a.date === today);
    return {
      todayTotal:  todayAppts.length,
      confirmed:   todayAppts.filter((a) => a.status === 'confirmed').length,
      pending:     appointments.filter((a) => a.status === 'pending').length,
      upcoming:    appointments.filter((a) => a.date > today && a.status !== 'cancelled').length,
    };
  }, [appointments, today]);

  // Pending notifications
  const pendingAppts = useMemo(
    () => appointments.filter((a) => a.status === 'pending').slice(0, 5),
    [appointments],
  );

  const handleStatusChange = (id: string, status: DoctorAppointment['status']) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a)),
    );
    setActiveAppt((prev) => (prev?.id === id ? { ...prev, status } : prev));
  };

  const handleNewAppt = (time?: string) => {
    setPrefillTime(time);
    setScheduleOpen(true);
  };

  const handleSaveAppt = (appt: DoctorAppointment) => {
    setAppointments((prev) => [...prev, appt]);
    setScheduleOpen(false);
    setSelectedDate(appt.date);
  };

  const VIEW_TABS: { key: ViewMode; label: string; icon: React.ReactNode }[] = [
    { key: 'month', label: 'Month', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
    { key: 'week',  label: 'Week',  icon: <Calendar   className="w-3.5 h-3.5" /> },
    { key: 'day',   label: 'Day',   icon: <List        className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* ── Top Bar ─────────────────────────────────────────── */}
      <header className="h-14 bg-navy-900 flex items-center justify-between px-6 shrink-0 z-30 shadow-lg">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-teal-500/20 border border-teal-400/30 flex items-center justify-center">
            <span className="text-teal-300 font-black text-sm">P</span>
          </div>
          <div className="leading-none">
            <span className="block text-[13px] font-black text-white tracking-tight">PORTLAND</span>
            <span className="block text-[9px] font-bold text-teal-400/60 tracking-[0.2em]">NEUROSURGERY</span>
          </div>
        </Link>

        {/* View tabs */}
        <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1">
          {VIEW_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setView(tab.key)}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200',
                view === tab.key
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-900/40'
                  : 'text-white/50 hover:text-white hover:bg-white/5',
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right: stats + notif + avatar */}
        <div className="flex items-center gap-4">
          {/* Quick stats */}
          <div className="hidden md:flex items-center gap-4">
            <StatPill icon={<Calendar className="w-3 h-3" />} value={stats.todayTotal} label="Today" color="text-teal-400" />
            <StatPill icon={<CheckCircle2 className="w-3 h-3" />} value={stats.confirmed} label="Confirmed" color="text-emerald-400" />
            <StatPill icon={<AlertCircle className="w-3 h-3" />} value={stats.pending} label="Pending" color="text-amber-400" />
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all"
            >
              <Bell className="w-4 h-4" />
              {pendingAppts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-white text-[9px] font-black flex items-center justify-center">
                  {pendingAppts.length}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-11 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50"
                >
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <p className="text-xs font-black text-navy-900">Pending Approvals</p>
                    <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">{pendingAppts.length}</span>
                  </div>
                  {pendingAppts.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-6 font-semibold">All caught up!</p>
                  ) : (
                    <div className="divide-y divide-slate-50">
                      {pendingAppts.map((a) => (
                        <button
                          key={a.id}
                          onClick={() => { setActiveAppt(a); setNotifOpen(false); }}
                          className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors"
                        >
                          <p className="text-xs font-black text-navy-900">{a.patientName}</p>
                          <p className="text-[10px] text-slate-400 font-semibold">{a.date} · {a.startTime}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Doctor avatar */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500/30 to-cyan-500/30 border border-teal-400/30 flex items-center justify-center">
              <span className="text-teal-300 font-black text-sm">J</span>
            </div>
            <div className="hidden md:block leading-none">
              <p className="text-[11px] font-black text-white">Dr. Johnson</p>
              <p className="text-[9px] text-white/40 font-semibold">Neurosurgeon</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-white/30 hidden md:block" />
          </div>

          {/* Back to site */}
          <Link
            href="/"
            className="hidden lg:flex items-center gap-1.5 text-[11px] font-bold text-white/40 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10"
          >
            <LogOut className="w-3.5 h-3.5" /> Exit
          </Link>
        </div>
      </header>

      {/* ── Stats bar ───────────────────────────────────────── */}
      <div className="px-4 pb-0 pt-0 shrink-0">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Today's Appointments", value: stats.todayTotal,  color: 'border-teal-200   bg-teal-50',   text: 'text-teal-700',   sub: 'text-teal-500'   },
            { label: 'Confirmed',             value: stats.confirmed,   color: 'border-emerald-200 bg-emerald-50', text: 'text-emerald-700', sub: 'text-emerald-500' },
            { label: 'Pending Approval',      value: stats.pending,     color: 'border-amber-200  bg-amber-50',   text: 'text-amber-700',  sub: 'text-amber-500'  },
            { label: 'Upcoming (7 days)',      value: stats.upcoming,    color: 'border-blue-200   bg-blue-50',    text: 'text-blue-700',   sub: 'text-blue-500'   },
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl border px-4 py-3 flex items-center gap-3 ${s.color}`}>
              <p className={`text-2xl font-black ${s.text}`}>{s.value}</p>
              <p className={`text-[11px] font-bold leading-tight ${s.sub}`}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Body ────────────────────────────────────────────── */}
      <div className="flex flex-1 gap-4 p-4 min-h-0 overflow-hidden">

        {/* Sidebar */}
        <CalendarSidebar
          appointments={appointments}
          selectedDate={selectedDate}
          onSelectDate={(d) => { setSelectedDate(d); if (view === 'month') return; setView('day'); }}
        />

        {/* Main calendar panel */}
        <main className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col min-h-0 overflow-hidden">

          {/* Panel header */}
          <div className="flex items-center justify-between mb-5 shrink-0">
            <div className="flex items-center gap-3">
              {/* Mobile stats */}
              <div className="flex items-center gap-3 md:hidden">
                <StatPill icon={<Clock className="w-3 h-3" />} value={stats.todayTotal} label="Today" color="text-teal-600" dark />
                <StatPill icon={<AlertCircle className="w-3 h-3" />} value={stats.pending} label="Pending" color="text-amber-600" dark />
              </div>
            </div>

            {/* New appointment button */}
            <button
              onClick={() => handleNewAppt()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition-all shadow-md shadow-teal-500/20 hover:shadow-teal-500/30 hover:-translate-y-0.5"
            >
              <Plus className="w-3.5 h-3.5" /> New Appointment
            </button>
          </div>

          {/* Calendar view */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <AnimatePresence mode="wait">
              {view === 'week' && (
                <motion.div key="week" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="h-full">
                  <WeekView
                    appointments={appointments}
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    onSelectAppt={setActiveAppt}
                  />
                </motion.div>
              )}
              {view === 'day' && (
                <motion.div key="day" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="h-full">
                  <DayView
                    appointments={appointments}
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    onSelectAppt={setActiveAppt}
                    onNewAppt={handleNewAppt}
                  />
                </motion.div>
              )}
              {view === 'month' && (
                <motion.div key="month" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="h-full">
                  <MonthView
                    appointments={appointments}
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    onSelectAppt={setActiveAppt}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Appointment detail drawer */}
      <AppointmentDrawer
        appt={activeAppt}
        onClose={() => setActiveAppt(null)}
        onStatusChange={handleStatusChange}
      />

      {/* Schedule new appointment drawer */}
      <ScheduleDrawer
        open={scheduleOpen}
        prefillDate={selectedDate}
        prefillTime={prefillTime}
        onClose={() => setScheduleOpen(false)}
        onSave={handleSaveAppt}
      />
    </div>
  );
}

function StatPill({
  icon, value, label, color, dark = false,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  color: string;
  dark?: boolean;
}) {
  return (
    <div className={cn('flex items-center gap-1.5', dark ? '' : '')}>
      <span className={color}>{icon}</span>
      <span className={cn('text-xs font-black', dark ? 'text-navy-900' : 'text-white')}>
        {value}
      </span>
      <span className={cn('text-[10px] font-semibold', dark ? 'text-slate-400' : 'text-white/40')}>
        {label}
      </span>
    </div>
  );
}
