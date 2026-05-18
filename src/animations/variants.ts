import type { Variants } from 'framer-motion';

// Premium easing curves
const ease = {
  premium: [0.22, 1, 0.36, 1] as const,
  smooth: [0.16, 1, 0.3, 1] as const,
  cinematic: [0.76, 0, 0.24, 1] as const,
};

// Fade up — general reveal
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: ease.premium },
  },
};

// Fade in — simple opacity
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

// Blur-in — luxury reveal with blur
export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(12px)', y: 20 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.9, ease: ease.smooth },
  },
};

// Stagger container
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// Stagger fast — tighter timing for card grids
export const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

// Slide in from left
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: ease.premium },
  },
};

// Slide in from right
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: ease.premium },
  },
};

// Scale up — card hover / pop
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: ease.premium },
  },
};

// Hero text — large heading entrance (cinematic)
export const heroText: Variants = {
  hidden: { opacity: 0, y: 60, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease: ease.cinematic },
  },
};

// Hero subtitle — slightly delayed
export const heroSubtext: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: ease.premium, delay: 0.3 },
  },
};

// Float card — gentle entrance from below-right
export const floatCard: Variants = {
  hidden: { opacity: 0, y: 40, x: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    transition: { duration: 1, ease: ease.smooth, delay: 0.5 },
  },
};

// Shared viewport options for scroll-triggered reveals
export const viewportOnce = { once: true, margin: '-100px' as const };
