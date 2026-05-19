export interface Service {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  description: string;
  procedures: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  age: number;
  condition: string;
  rating: number;
  text: string;
  location: string;
}

export interface InsuranceProvider {
  name: string;
  status: 'in-network' | 'conditional' | 'referral-required';
  id: string;
}

export interface Condition {
  name: string;
  category: 'spine' | 'brain' | 'nerve';
  description: string;
  symptoms: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  location: string;
  referral: 'yes' | 'no';
  preferredDate: string;
  message: string;
}

// ── Appointment Booking ──────────────────────────────────────

export interface TimeSlot {
  time: string;       // e.g. "9:00 AM"
  available: boolean;
}

export interface DaySchedule {
  dateKey: string;    // "YYYY-MM-DD"
  slots: string[];    // available time strings
}

export interface AppointmentFormData {
  // Step 1 — Appointment details
  patientType: 'new' | 'returning';
  visitType: 'in-person' | 'virtual';
  provider: string;
  selectedDate: string;   // "YYYY-MM-DD"
  selectedTime: string;   // "9:00 AM"
  location: string;

  // Step 2 — Contact info
  name: string;
  email: string;
  phone: string;
  referral: 'yes' | 'no';
  referralSource: string;

  // Step 3 — Insurance info
  insuranceProvider: string;
  memberId: string;
  groupNumber: string;
  policyHolder: string;
}

export interface AppointmentTicket {
  referenceId: string;
  patientName: string;
  provider: string;
  location: string;
  date: string;
  time: string;
  visitType: 'in-person' | 'virtual';
  submittedAt: string;
}

// ── Doctor Portal ────────────────────────────────────────────

export type AppointmentStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'blocked';
export type AppointmentType   = 'new-patient' | 'returning' | 'follow-up' | 'virtual' | 'blocked';

export interface DoctorAppointment {
  id: string;
  patientName: string;
  patientAge?: number;
  type: AppointmentType;
  status: AppointmentStatus;
  date: string;        // "YYYY-MM-DD"
  startTime: string;   // "9:00 AM"
  endTime: string;     // "9:40 AM"
  duration: number;    // minutes
  location: 'Emanuel' | 'StVincent' | 'Virtual';
  condition?: string;
  notes?: string;
  referenceId: string;
}
