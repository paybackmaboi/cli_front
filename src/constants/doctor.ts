import type { DoctorAppointment } from '@/types';

// ── Helper: build a date string relative to today ────────────
function relDate(dayOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  return d.toISOString().split('T')[0];
}

// ── Seed appointments ─────────────────────────────────────────
export const MOCK_APPOINTMENTS: DoctorAppointment[] = [
  // ── Today ──────────────────────────────────────────────────
  {
    id: 'a001', patientName: 'Margaret T.', patientAge: 67,
    type: 'returning', status: 'confirmed',
    date: relDate(0), startTime: '9:00 AM', endTime: '9:40 AM', duration: 40,
    location: 'Emanuel', condition: 'Lumbar Spinal Stenosis',
    notes: 'Post-op 6-week follow-up. Review PT progress.',
    referenceId: 'APT-A001',
  },
  {
    id: 'a002', patientName: 'Robert K.', patientAge: 52,
    type: 'new-patient', status: 'confirmed',
    date: relDate(0), startTime: '10:00 AM', endTime: '10:40 AM', duration: 40,
    location: 'Emanuel', condition: 'Herniated Cervical Disc',
    notes: 'First consult. Bring MRI films.',
    referenceId: 'APT-A002',
  },
  {
    id: 'a003', patientName: 'David M.', patientAge: 44,
    type: 'follow-up', status: 'pending',
    date: relDate(0), startTime: '11:00 AM', endTime: '11:20 AM', duration: 20,
    location: 'StVincent', condition: 'Sciatica & Radiculopathy',
    referenceId: 'APT-A003',
  },
  {
    id: 'a004', patientName: 'Susan P.', patientAge: 71,
    type: 'returning', status: 'confirmed',
    date: relDate(0), startTime: '1:00 PM', endTime: '1:40 PM', duration: 40,
    location: 'Emanuel', condition: 'Spinal Stenosis',
    referenceId: 'APT-A004',
  },
  {
    id: 'a005', patientName: 'James W.', patientAge: 58,
    type: 'virtual', status: 'confirmed',
    date: relDate(0), startTime: '2:00 PM', endTime: '2:20 PM', duration: 20,
    location: 'Virtual', condition: 'Post-op Check-in',
    referenceId: 'APT-A005',
  },
  // ── Tomorrow ───────────────────────────────────────────────
  {
    id: 'a006', patientName: 'Linda S.', patientAge: 58,
    type: 'new-patient', status: 'confirmed',
    date: relDate(1), startTime: '9:00 AM', endTime: '9:40 AM', duration: 40,
    location: 'StVincent', condition: 'Lumbar Disc Herniation',
    referenceId: 'APT-A006',
  },
  {
    id: 'a007', patientName: 'Thomas B.', patientAge: 63,
    type: 'follow-up', status: 'confirmed',
    date: relDate(1), startTime: '10:20 AM', endTime: '10:40 AM', duration: 20,
    location: 'StVincent', condition: 'Cervical Myelopathy',
    referenceId: 'APT-A007',
  },
  {
    id: 'a008', patientName: 'Carol H.', patientAge: 49,
    type: 'returning', status: 'pending',
    date: relDate(1), startTime: '1:20 PM', endTime: '2:00 PM', duration: 40,
    location: 'Emanuel', condition: 'Carpal Tunnel Syndrome',
    referenceId: 'APT-A008',
  },
  {
    id: 'a009', patientName: 'Frank O.', patientAge: 55,
    type: 'new-patient', status: 'cancelled',
    date: relDate(1), startTime: '3:00 PM', endTime: '3:40 PM', duration: 40,
    location: 'Emanuel', condition: 'Spondylolisthesis',
    referenceId: 'APT-A009',
  },
  // ── Day +2 ─────────────────────────────────────────────────
  {
    id: 'a010', patientName: 'Patricia N.', patientAge: 72,
    type: 'returning', status: 'confirmed',
    date: relDate(2), startTime: '9:20 AM', endTime: '10:00 AM', duration: 40,
    location: 'Emanuel', condition: 'Brain Tumor Follow-up',
    referenceId: 'APT-A010',
  },
  {
    id: 'a011', patientName: 'George L.', patientAge: 47,
    type: 'virtual', status: 'confirmed',
    date: relDate(2), startTime: '11:00 AM', endTime: '11:20 AM', duration: 20,
    location: 'Virtual', condition: 'Sciatica',
    referenceId: 'APT-A011',
  },
  {
    id: 'a012', patientName: 'Nancy R.', patientAge: 61,
    type: 'new-patient', status: 'pending',
    date: relDate(2), startTime: '2:00 PM', endTime: '2:40 PM', duration: 40,
    location: 'StVincent', condition: 'Degenerative Disc Disease',
    referenceId: 'APT-A012',
  },
  // ── Day +3 ─────────────────────────────────────────────────
  {
    id: 'a013', patientName: 'Richard A.', patientAge: 39,
    type: 'follow-up', status: 'confirmed',
    date: relDate(3), startTime: '9:00 AM', endTime: '9:20 AM', duration: 20,
    location: 'Emanuel', condition: 'Post-op Microdiscectomy',
    referenceId: 'APT-A013',
  },
  {
    id: 'a014', patientName: 'Barbara C.', patientAge: 66,
    type: 'new-patient', status: 'confirmed',
    date: relDate(3), startTime: '10:40 AM', endTime: '11:20 AM', duration: 40,
    location: 'StVincent', condition: 'Chiari Malformation',
    referenceId: 'APT-A014',
  },
  {
    id: 'a015', patientName: 'Charles E.', patientAge: 53,
    type: 'returning', status: 'confirmed',
    date: relDate(3), startTime: '1:40 PM', endTime: '2:20 PM', duration: 40,
    location: 'Emanuel', condition: 'Cubital Tunnel Syndrome',
    referenceId: 'APT-A015',
  },
  // ── Day +4 ─────────────────────────────────────────────────
  {
    id: 'a016', patientName: 'Dorothy F.', patientAge: 78,
    type: 'returning', status: 'confirmed',
    date: relDate(4), startTime: '9:40 AM', endTime: '10:20 AM', duration: 40,
    location: 'Emanuel', condition: 'Spinal Stenosis',
    referenceId: 'APT-A016',
  },
  {
    id: 'a017', patientName: 'Kenneth G.', patientAge: 45,
    type: 'virtual', status: 'pending',
    date: relDate(4), startTime: '2:20 PM', endTime: '2:40 PM', duration: 20,
    location: 'Virtual', condition: 'Second Opinion',
    referenceId: 'APT-A017',
  },
  // ── Day -1 (yesterday — completed) ────────────────────────
  {
    id: 'a018', patientName: 'Helen I.', patientAge: 60,
    type: 'follow-up', status: 'completed',
    date: relDate(-1), startTime: '10:00 AM', endTime: '10:20 AM', duration: 20,
    location: 'StVincent', condition: 'Herniated Disc',
    referenceId: 'APT-A018',
  },
  {
    id: 'a019', patientName: 'Walter J.', patientAge: 57,
    type: 'new-patient', status: 'completed',
    date: relDate(-1), startTime: '1:00 PM', endTime: '1:40 PM', duration: 40,
    location: 'Emanuel', condition: 'Lumbar Stenosis',
    referenceId: 'APT-A019',
  },
  // ── Day +7 ─────────────────────────────────────────────────
  {
    id: 'a020', patientName: 'Ruth K.', patientAge: 69,
    type: 'new-patient', status: 'confirmed',
    date: relDate(7), startTime: '9:00 AM', endTime: '9:40 AM', duration: 40,
    location: 'Emanuel', condition: 'Brain Tumor Consult',
    referenceId: 'APT-A020',
  },
  {
    id: 'a021', patientName: 'Gary M.', patientAge: 42,
    type: 'returning', status: 'confirmed',
    date: relDate(7), startTime: '11:20 AM', endTime: '12:00 PM', duration: 40,
    location: 'StVincent', condition: 'Scoliosis',
    referenceId: 'APT-A021',
  },
];

export const TYPE_CONFIG: Record<string, { label: string; bg: string; text: string; dot: string; border: string }> = {
  'new-patient': {
    label: 'New Patient',
    bg: 'bg-teal-50',
    text: 'text-teal-700',
    dot: 'bg-teal-500',
    border: 'border-teal-200',
  },
  returning: {
    label: 'Returning',
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    dot: 'bg-blue-500',
    border: 'border-blue-200',
  },
  'follow-up': {
    label: 'Follow-up',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    dot: 'bg-amber-500',
    border: 'border-amber-200',
  },
  virtual: {
    label: 'Virtual',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    dot: 'bg-violet-500',
    border: 'border-violet-200',
  },
  blocked: {
    label: 'Blocked',
    bg: 'bg-red-50',
    text: 'text-red-700',
    dot: 'bg-red-500',
    border: 'border-red-200',
  },
};

export const STATUS_CONFIG: Record<string, { label: string; color: string }> = {
  confirmed:  { label: 'Confirmed',  color: 'text-emerald-600' },
  pending:    { label: 'Pending',    color: 'text-amber-600'   },
  cancelled:  { label: 'Cancelled',  color: 'text-red-500'     },
  completed:  { label: 'Completed',  color: 'text-slate-400'   },
  blocked:    { label: 'Blocked',    color: 'text-red-500'     },
};
