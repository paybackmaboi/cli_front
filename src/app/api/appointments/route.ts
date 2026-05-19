import { NextResponse } from 'next/server';
import type { AppointmentFormData, AppointmentTicket } from '@/types';

export async function POST(request: Request) {
  try {
    const body: AppointmentFormData = await request.json();

    const {
      patientType,
      visitType,
      provider,
      selectedDate,
      selectedTime,
      location,
      name,
      email,
      phone,
      insuranceProvider,
    } = body;

    // ── Server-side validation ────────────────────────────────
    const errors: string[] = [];

    if (!patientType || !['new', 'returning'].includes(patientType))
      errors.push('Patient type is required.');
    if (!visitType || !['in-person', 'virtual'].includes(visitType))
      errors.push('Visit type is required.');
    if (!selectedDate || !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate))
      errors.push('A valid appointment date is required.');
    if (!selectedTime)
      errors.push('An appointment time slot is required.');
    if (!location || !['Emanuel', 'StVincent'].includes(location))
      errors.push('Please select a valid clinic location.');
    if (!name || name.trim().length < 2)
      errors.push('Full name must be at least 2 characters.');
    if (!email || !/^\S+@\S+\.\S+$/.test(email))
      errors.push('A valid email address is required.');
    if (!phone || phone.replace(/\D/g, '').length < 7)
      errors.push('A valid phone number is required.');

    if (errors.length > 0) {
      return NextResponse.json({ error: errors[0] }, { status: 400 });
    }

    // ── Sanitize ──────────────────────────────────────────────
    const sanitize = (s: string) => s.replace(/[<>"'&]/g, '');

    const ticket: AppointmentTicket = {
      referenceId: `APT-${Date.now().toString(36).toUpperCase()}`,
      patientName: sanitize(name.trim()),
      provider: provider || 'Dr. Jeffrey P. Johnson, MD',
      location,
      date: selectedDate,
      time: selectedTime,
      visitType,
      submittedAt: new Date().toISOString(),
    };

    // ── Integration point ─────────────────────────────────────
    // TODO: persist to EHR / calendar system / send confirmation email
    console.log('[Portland Neurosurgery] New appointment ticket:', ticket);
    console.log('[Portland Neurosurgery] Insurance:', insuranceProvider || 'Not provided');

    return NextResponse.json({ success: true, ticket }, { status: 201 });
  } catch (err) {
    console.error('[Appointments API Error]', err);
    return NextResponse.json(
      { error: 'An internal server error occurred. Please call us directly.' },
      { status: 500 },
    );
  }
}
