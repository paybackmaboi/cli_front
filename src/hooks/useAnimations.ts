'use client';

import { useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { useMotionValue, useSpring } from 'framer-motion';

export function useCountUp(target: number, duration = 2000) {
  const count = useMotionValue(0);
  const spring = useSpring(count, { duration, bounce: 0 });
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      count.set(target);
    }
  }, [inView, target, count]);

  return { ref, spring };
}

export function useScrollProgress() {
  const scrollY = useMotionValue(0);

  useEffect(() => {
    const handleScroll = () => scrollY.set(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  return scrollY;
}
