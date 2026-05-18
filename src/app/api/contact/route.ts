import { NextResponse } from 'next/server';

// MedicalClinic structured data (Phase 5 SEO)
export async function GET() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: 'Portland Neurosurgery',
    description: 'Board-certified neurosurgical practice led by Dr. Jeffrey P. Johnson, specializing in spine, brain, and peripheral nerve surgery.',
    url: 'https://www.portlandneurosurgery.com',
    telephone: '(503) 224-4300',
    email: 'info@portlandneurosurgery.com',
    medicalSpecialty: 'Neurosurgery',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '501 N Graham St, Suite 330',
      addressLocality: 'Portland',
      addressRegion: 'OR',
      postalCode: '97227',
      addressCountry: 'US',
    },
    physician: {
      '@type': 'Physician',
      name: 'Dr. Jeffrey P. Johnson',
      description: 'Fellowship-trained, board-certified neurosurgeon.',
      medicalSpecialty: 'Neurological Surgery',
    },
  };
  return NextResponse.json(structuredData);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, location, referral, preferredDate, message } = body;

    // ── Server-side field validation ──────────────────────────
    const errors: string[] = [];

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      errors.push('Full name must be at least 2 characters.');
    }
    if (!email || typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email)) {
      errors.push('A valid email address is required.');
    }
    if (!phone || typeof phone !== 'string' || phone.replace(/\D/g, '').length < 7) {
      errors.push('A valid phone number is required.');
    }
    if (!location || !['Emanuel', 'StVincent'].includes(location)) {
      errors.push('Please select a valid clinical location.');
    }
    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      errors.push('Please provide a message with at least 10 characters.');
    }

    if (errors.length > 0) {
      return NextResponse.json({ error: errors[0] }, { status: 400 });
    }

    // ── Input sanitization ────────────────────────────────────
    const sanitize = (str: string) => str.replace(/[<>"'&]/g, '');

    const intake = {
      name: sanitize(name.trim()),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      location,
      referral: referral === 'yes',
      preferredDate: preferredDate || null,
      message: sanitize(message.trim()),
      submittedAt: new Date().toISOString(),
      referenceId: `PNS-${Date.now().toString(36).toUpperCase()}`,
    };

    // ── Integration Point ─────────────────────────────────────
    // TODO: Connect to:
    //   - Email provider (SendGrid / AWS SES / Resend)
    //   - EHR system (Epic / Cerner API)
    //   - CMS (Sanity / Contentful webhook)
    //   - CRM (Salesforce Health Cloud)
    console.log('[Portland Neurosurgery] New patient intake:', intake);

    return NextResponse.json({
      success: true,
      message: 'Your consultation request has been securely submitted.',
      referenceId: intake.referenceId,
    });

  } catch (err) {
    console.error('[Contact API Error]', err);
    return NextResponse.json(
      { error: 'An internal server error occurred. Please call us directly.' },
      { status: 500 }
    );
  }
}
