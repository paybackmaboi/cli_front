export const SITE_CONFIG = {
  name: 'Portland Neurosurgery',
  tagline: 'Expert Neurosurgical Care in Portland, OR',
  description:
    'Board-certified neurosurgeon Dr. Jeffrey P. Johnson provides world-class spine, brain, and peripheral nerve surgical care to patients throughout the Pacific Northwest.',
  phone: '(503) 224-4300',
  fax: '(503) 224-4301',
  email: 'info@portlandneurosurgery.com',
  patientPortalUrl: 'https://patientportal.kareo.com',
  locations: [
    {
      name: 'Legacy Emanuel Medical Center',
      address: '501 N Graham St, Suite 330',
      city: 'Portland, OR 97227',
      mapsUrl: 'https://maps.google.com/?q=501+N+Graham+St+Portland+OR',
      value: 'Emanuel',
    },
    {
      name: 'Providence St. Vincent Medical Center',
      address: '9155 SW Barnes Rd, Suite 440',
      city: 'Portland, OR 97225',
      mapsUrl: 'https://maps.google.com/?q=9155+SW+Barnes+Rd+Portland+OR',
      value: 'StVincent',
    },
  ],
  hours: [
    { days: 'Monday – Friday', time: '8:30 AM – 5:00 PM' },
    { days: 'Saturday – Sunday', time: 'Closed' },
  ],
  social: {
    linkedin: 'https://linkedin.com',
    healthgrades: 'https://healthgrades.com',
    zocdoc: 'https://zocdoc.com',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Conditions', href: '#conditions' },
  { label: 'Insurance', href: '#insurance' },
  { label: 'Contact', href: '#contact' },
];

export const STATS = [
  { value: '20+', label: 'Years Experience' },
  { value: '5,000+', label: 'Procedures Performed' },
  { value: '98%', label: 'Patient Satisfaction' },
  { value: '2', label: 'Hospital Affiliations' },
];

export const SERVICES = [
  {
    id: 'spine',
    title: 'Spine Surgery',
    icon: 'spine',
    shortDesc: 'Advanced minimally invasive spinal procedures for disc, stenosis, and deformity conditions.',
    description:
      'Dr. Johnson specializes in the full spectrum of spinal pathology — from lumbar microdiscectomy to complex multi-level reconstructive fusion using computer-guided navigation systems.',
    procedures: [
      'Microdiscectomy & Herniated Disc Repair',
      'Lumbar & Cervical Spinal Fusion',
      'Minimally Invasive Decompression',
      'Artificial Cervical Disc Replacement',
      'Laminectomy for Spinal Stenosis',
      'Scoliosis Correction',
    ],
  },
  {
    id: 'sciatica',
    title: 'Sciatica Treatment',
    icon: 'nerve',
    shortDesc: 'Targeted interventions to relieve radiating nerve pain from the spine to the lower extremities.',
    description:
      'Comprehensive evaluation and treatment of lumbar radiculopathy — from conservative epidural injections to precision surgical decompression of compressed sciatic nerve roots.',
    procedures: [
      'Epidural Steroid Injections',
      'Transforaminal Nerve Root Blocks',
      'Foraminotomy (Nerve Root Decompression)',
      'Laser-Assisted Discectomy',
      'Physical Therapy Coordination',
    ],
  },
  {
    id: 'brain',
    title: 'Brain Surgery',
    icon: 'brain',
    shortDesc: 'State-of-the-art cranial microsurgery using GPS-guided neuronavigation technology.',
    description:
      'Utilizing StealthStation™ computer-guided navigation and high-powered surgical microscopes to safely resect tumors, evacuate hematomas, and decompress cranial nerve pathways.',
    procedures: [
      'Computer-Guided Tumor Resection',
      'Subdural & Epidural Hematoma Evacuation',
      'Stereotactic Brain Biopsy',
      'Chiari Malformation Decompression',
      'Microvascular Decompression (MVD)',
    ],
  },
  {
    id: 'minimally-invasive',
    title: 'Minimally Invasive',
    icon: 'precision',
    shortDesc: 'Ultra-small incisions with tubular retractors for faster recovery and minimal tissue disruption.',
    description:
      'Pioneering minimally invasive approaches that preserve muscle tissue, dramatically reduce hospital stays, minimize blood loss, and accelerate return-to-activity timelines.',
    procedures: [
      'Endoscopic Spine Surgery',
      'MIS-TLIF (Transforaminal Lumbar Interbody Fusion)',
      'Percutaneous Pedicle Screw Fixation',
      'XLIF / LLIF Lateral Approach Surgery',
      'Robotic-Assisted Spinal Navigation',
    ],
  },
  {
    id: 'consultation',
    title: 'Neurological Consultation',
    icon: 'consult',
    shortDesc: 'Comprehensive neurosurgical evaluations with imaging review and second opinion services.',
    description:
      'Thorough clinical consultations including MRI/CT review, neurological examination, and collaborative treatment planning. Conservative-first philosophy, surgery when truly necessary.',
    procedures: [
      'MRI & CT Imaging Review',
      'Second Opinion Services',
      'Multidisciplinary Treatment Planning',
      'Pre-operative Planning & Education',
      'Post-operative Follow-up Care',
    ],
  },
  {
    id: 'rehabilitation',
    title: 'Rehabilitation',
    icon: 'rehab',
    shortDesc: 'Coordinated recovery programs integrating physical therapy and pain management.',
    description:
      'Post-surgical rehabilitation coordination with certified physical therapists and pain management specialists to ensure optimal recovery outcomes and long-term functional restoration.',
    procedures: [
      'Post-surgical PT Coordination',
      'Occupational Therapy Referrals',
      'Pain Management Integration',
      'Activity & Work Hardening Programs',
      'Long-term Outcome Monitoring',
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Margaret T.',
    age: 67,
    condition: 'Lumbar Spinal Stenosis',
    rating: 5,
    text: 'Dr. Johnson gave me my life back. After years of debilitating back pain and two failed treatments elsewhere, his minimally invasive surgery had me walking without pain within weeks. His patience in explaining the procedure was extraordinary.',
    location: 'Portland, OR',
  },
  {
    id: 2,
    name: 'Robert K.',
    age: 52,
    condition: 'Herniated Cervical Disc',
    rating: 5,
    text: 'I was terrified of neck surgery. Dr. Johnson took the time to walk me through every detail, answer every question, and his team made me feel safe throughout. The results exceeded every expectation. I am pain-free for the first time in years.',
    location: 'Beaverton, OR',
  },
  {
    id: 3,
    name: 'Linda S.',
    age: 58,
    condition: 'Lumbar Disc Herniation',
    rating: 5,
    text: 'From the first consultation to my last follow-up, the care I received was exceptional. Dr. Johnson\'s expertise and his staff\'s compassion set Portland Neurosurgery apart. I have recommended him to three family members already.',
    location: 'Lake Oswego, OR',
  },
  {
    id: 4,
    name: 'David M.',
    age: 44,
    condition: 'Sciatica & Radiculopathy',
    rating: 5,
    text: 'Six months of conservative treatment hadn\'t touched my sciatica. Dr. Johnson\'s targeted surgical approach resolved it completely. I was back at my desk in two weeks. His precision and professionalism are unmatched in the Pacific Northwest.',
    location: 'Vancouver, WA',
  },
  {
    id: 5,
    name: 'Susan P.',
    age: 71,
    condition: 'Spinal Stenosis',
    rating: 5,
    text: 'At my age, I was very hesitant about surgery. Dr. Johnson reassured me with patience, honesty, and clear communication. The procedure was seamless. I can now walk my grandchildren to school — something I never thought possible again.',
    location: 'Tigard, OR',
  },
];

export const INSURANCE_PROVIDERS = [
  { name: 'Providence Health Plan', status: 'in-network', id: 'providence' },
  { name: 'Regence BlueCross BlueShield', status: 'in-network', id: 'bcbs' },
  { name: 'Medicare (Part A & B)', status: 'in-network', id: 'medicare' },
  { name: 'PacificSource Health Plans', status: 'in-network', id: 'pacificsource' },
  { name: 'Aetna (Commercial & PPO)', status: 'in-network', id: 'aetna' },
  { name: 'Cigna PPO', status: 'in-network', id: 'cigna' },
  { name: 'UnitedHealthcare', status: 'conditional', id: 'united' },
  { name: 'Oregon Health Plan (OHP)', status: 'referral-required', id: 'ohp' },
  { name: 'Moda Health', status: 'in-network', id: 'moda' },
  { name: 'Kaiser Permanente', status: 'conditional', id: 'kaiser' },
];

export const CONDITIONS = [
  {
    name: 'Spinal Stenosis',
    category: 'spine',
    description:
      'Narrowing of the spinal canal causing compression of the cord or nerve roots, resulting in back, leg, and walking-related pain.',
    symptoms: ['Leg cramping while walking', 'Lower back ache', 'Numbness or tingling in legs', 'Weakness with prolonged standing'],
  },
  {
    name: 'Herniated Disc',
    category: 'spine',
    description:
      'Displacement of intervertebral disc material that compresses adjacent nerve roots, causing sharp radiating pain (sciatica) or arm numbness.',
    symptoms: ['Sharp radiating pain', 'Arm or leg weakness', 'Tingling sensations', 'Pain worsened by sitting'],
  },
  {
    name: 'Degenerative Disc Disease',
    category: 'spine',
    description:
      'Age-related wear and tear of intervertebral discs resulting in localized neck or back pain and secondary nerve compressions.',
    symptoms: ['Chronic localized pain', 'Morning stiffness', 'Pain worse with sitting', 'Reduced spinal flexibility'],
  },
  {
    name: 'Spondylolisthesis',
    category: 'spine',
    description:
      'Slippage of one vertebra over an adjacent vertebra, creating mechanical instability and severe neural compression.',
    symptoms: ['Lower back instability', 'Tight hamstrings', 'Sciatica-like symptoms', 'Pain with walking or standing'],
  },
  {
    name: 'Cervical Myelopathy',
    category: 'spine',
    description:
      'Compression of the cervical spinal cord causing progressive neurological deterioration, balance loss, and hand weakness.',
    symptoms: ['Balance difficulties', 'Clumsy hand movements', 'Electric shock sensation with neck flexion', 'Coordination problems'],
  },
  {
    name: 'Brain Tumors',
    category: 'brain',
    description:
      'Primary or metastatic intracranial lesions requiring stereotactic surgical resection, diagnostic biopsy, or decompressive craniotomy.',
    symptoms: ['Chronic headaches', 'Seizures', 'Cognitive changes', 'Vision or speech disturbances'],
  },
  {
    name: 'Subdural Hematoma',
    category: 'brain',
    description:
      'Accumulation of blood between the brain and its outermost covering, often following head trauma, creating dangerous intracranial pressure.',
    symptoms: ['Confusion or lethargy', 'Headache worsening over days', 'Slurred speech', 'Weakness on one body side'],
  },
  {
    name: 'Chiari Malformation',
    category: 'brain',
    description:
      'Structural defect where cerebellar tissue extends into the spinal canal, obstructing normal cerebrospinal fluid circulation.',
    symptoms: ['Headache worsened by coughing', 'Neck stiffness', 'Balance problems', 'Upper limb weakness'],
  },
  {
    name: 'Carpal Tunnel Syndrome',
    category: 'nerve',
    description:
      'Entrapment of the median nerve within the wrist carpal tunnel, producing nighttime numbness, grip weakness, and hand pain.',
    symptoms: ['Night numbness in hand', 'Loss of grip strength', 'Wrist pain and tingling', 'Dropping objects frequently'],
  },
  {
    name: 'Cubital Tunnel Syndrome',
    category: 'nerve',
    description:
      'Compression of the ulnar nerve at the elbow causing tingling in the ring and little fingers and progressive hand muscle wasting.',
    symptoms: ['Pinky and ring finger tingling', 'Weak pinch grip', 'Elbow ache at night', 'Forearm muscle wasting'],
  },
  {
    name: 'Sciatica',
    category: 'nerve',
    description:
      'Irritation or compression of the sciatic nerve causing sharp, burning pain radiating from the lower back through the buttock and down the leg.',
    symptoms: ['Burning leg pain', 'Shooting pain from back to foot', 'Weakness in affected leg', 'Pain worsened by sitting'],
  },
];

// ── Appointment Booking ──────────────────────────────────────

export const PROVIDER = {
  name: 'Dr. Jeffrey P. Johnson, MD',
  title: 'Fellowship-Trained Neurosurgeon',
  note: 'Appointments in PST',
};

/** Base time slots generated per day (9 AM – 4 PM, every 20 min) */
export const BASE_TIME_SLOTS: string[] = [
  '9:00 AM', '9:20 AM', '9:40 AM',
  '10:00 AM', '10:20 AM', '10:40 AM',
  '11:00 AM', '11:20 AM', '11:40 AM',
  '1:00 PM', '1:20 PM', '1:40 PM',
  '2:00 PM', '2:20 PM', '2:40 PM',
  '3:00 PM', '3:20 PM', '3:40 PM',
  '4:00 PM',
];

/**
 * Seed availability — some slots intentionally removed to simulate
 * a partially-booked schedule. Keyed by day-of-week index (0=Mon).
 */
export const SLOT_BLACKOUTS: Record<number, string[]> = {
  0: ['9:00 AM', '10:00 AM', '1:00 PM'],          // Mon — a few taken
  1: ['9:20 AM', '11:00 AM', '2:00 PM', '3:00 PM'], // Tue
  2: ['9:00 AM', '9:20 AM', '9:40 AM', '1:40 PM'], // Wed — morning busy
  3: [],                                             // Thu — wide open
  4: ['9:00 AM', '10:00 AM', '10:20 AM', '11:00 AM', '11:20 AM', '11:40 AM', '3:40 PM', '4:00 PM'], // Fri — limited
};

export const APPOINTMENT_STEPS = [
  'Appointment Details',
  'Contact Info',
  'Insurance Info',
];
