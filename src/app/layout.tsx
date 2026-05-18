import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AccessibilityWidget from '@/components/AccessibilityWidget';
import LenisProvider from '@/components/LenisProvider';
import { SITE_CONFIG } from '@/constants';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    template: '%s | Portland Neurosurgery',
    default: 'Portland Neurosurgery — Dr. Jeffrey P. Johnson, MD | Expert Spine & Brain Surgeon',
  },
  description: SITE_CONFIG.description,
  keywords: [
    'Portland Neurosurgery',
    'Dr Jeffrey P Johnson MD',
    'Spine Surgery Portland Oregon',
    'Brain Surgeon Portland',
    'Minimally Invasive Spine Surgery',
    'Neurosurgeon Portland OR',
    'Legacy Emanuel Neurosurgery',
    'Providence St Vincent Spine Surgeon',
    'Carpal Tunnel Surgery Portland',
    'Spinal Stenosis Treatment Oregon',
    'Board Certified Neurosurgeon',
  ],
  authors: [{ name: 'Dr. Jeffrey P. Johnson, MD' }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.portlandneurosurgery.com',
    siteName: 'Portland Neurosurgery',
    title: 'Portland Neurosurgery — Dr. Jeffrey P. Johnson, MD',
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portland Neurosurgery — Dr. Jeffrey P. Johnson, MD',
    description: SITE_CONFIG.description,
  },
  alternates: {
    canonical: 'https://www.portlandneurosurgery.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.variable} font-sans min-h-full flex flex-col antialiased bg-white text-slate-900`}>
        <LenisProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <AccessibilityWidget />
        </LenisProvider>
      </body>
    </html>
  );
}
