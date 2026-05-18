import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Conditions from '@/components/Conditions';
import Insurance from '@/components/Insurance';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Conditions />
      <Insurance />
      <Contact />
    </>
  );
}
