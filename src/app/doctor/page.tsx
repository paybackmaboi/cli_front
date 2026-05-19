import type { Metadata } from 'next';
import DoctorPortal from '@/components/doctor/DoctorPortal';

export const metadata: Metadata = {
  title: 'Doctor Portal — Portland Neurosurgery',
  description: 'Internal scheduling and appointment management portal for Dr. Jeffrey P. Johnson.',
  robots: { index: false, follow: false },
};

export default function DoctorPage() {
  return <DoctorPortal />;
}
