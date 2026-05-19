import type { Metadata } from 'next';
import AppointmentBooking from '@/components/AppointmentBooking';

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description:
    'Schedule an appointment with Dr. Jeffrey P. Johnson, MD — board-certified neurosurgeon in Portland, OR. Select your preferred date, time, and clinic location.',
};

export default function AppointmentPage() {
  return <AppointmentBooking />;
}
