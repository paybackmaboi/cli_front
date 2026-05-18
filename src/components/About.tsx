'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Award, Heart, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';
import { fadeUp, slideInLeft, slideInRight, staggerContainer, blurIn, viewportOnce } from '@/animations/variants';

const education = [
  {
    type: 'Fellowship',
    title: 'Complex Spine & Peripheral Nerve Surgery',
    institution: 'University of Washington Medical Center',
    detail: 'Advanced Spinal Reconstruction Focus',
  },
  {
    type: 'Residency',
    title: 'Neurological Surgery Residency',
    institution: 'Oregon Health & Science University (OHSU)',
    detail: 'Chief Resident — Neurosurgery',
  },
  {
    type: 'Medical Degree',
    title: 'Doctor of Medicine (MD)',
    institution: 'Cornell University Medical College',
    detail: 'Honors in Surgical Sciences Research',
  },
  {
    type: 'Undergraduate',
    title: 'Bachelor of Science — Biology',
    institution: 'University of California, Los Angeles (UCLA)',
    detail: 'Magna Cum Laude',
  },
];

const values = [
  {
    icon: Heart,
    title: 'Patient-First',
    desc: 'Conservative treatment protocols first — surgery only when truly necessary.',
  },
  {
    icon: Award,
    title: 'Precision',
    desc: 'Computer-guided navigation and microscopy for millimeter-level accuracy.',
  },
  {
    icon: BookOpen,
    title: 'Education',
    desc: 'Full understanding of your diagnosis and all available treatment options.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-py bg-white relative overflow-hidden"
      aria-label="About Dr. Jeffrey P. Johnson"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-50/40 rounded-full blur-[160px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-navy-50/50 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Label */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-20"
        >
          <motion.span variants={fadeUp} className="text-[11px] font-extrabold text-teal-600 tracking-[0.25em] uppercase block mb-4">
            About the Practice
          </motion.span>
          <motion.h2 variants={blurIn} className="text-3xl md:text-4xl lg:text-[3.25rem] font-black text-navy-900 leading-[1.1] max-w-2xl mx-auto">
            Dr. Jeffrey P. Johnson, <span className="gradient-text">MD</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-500 mt-5 max-w-xl mx-auto text-base leading-relaxed">
            Board-certified neurosurgeon dedicated to exceptional outcomes and compassionate, personalized care.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">

          {/* Left — Biography & Values */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-10"
          >
            {/* Bio */}
            <div className="space-y-5 text-slate-600 leading-[1.85]">
              <p className="text-[1.1rem] font-medium text-slate-700 leading-[1.85]">
                Portland Neurosurgery was founded as a small practice with a commitment to getting to know each patient personally. They plan to stay that way, as the Portland, Oregon, practice, led by board-certified neurosurgeon Jeffrey Johnson, MD, has developed a reputation for providing truly individualized care. The entire team makes each patient feel important, heard, and cared for.
              </p>
              <p>
                As specialists in the full scope of brain and spine problems, the team at Portland Neurosurgery understands the challenges patients face. The team is committed to helping each person get their life back, beginning with conservative therapies and only recommending surgery when necessary.
              </p>
              <p>
                Patients at Portland Neurosurgery receive comprehensive care for the array of conditions that affect the brain and spine. These issues can cause a variety of symptoms including headaches, vision changes, seizure, back and neck pain, as well as tingling, numbness, and pain radiating through arms and legs.
              </p>
              <p>
                When all other treatments fail and patients face brain or spine surgery, they have confidence in the exceptional experience and surgical skills of Dr. Johnson. The team ensures each patient achieves the best possible recovery by providing post-surgery care for as long as needed.
              </p>
            </div>

            {/* Value pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {values.map((v) => (
                <div key={v.title} className="p-5 bg-slate-50/80 rounded-2xl border border-slate-100 flex flex-col gap-3 hover:border-teal-200 hover:bg-teal-50/30 transition-all duration-500 group">
                  <span className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-all duration-500">
                    <v.icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 mb-1">{v.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary self-start">
              Schedule a Consultation
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Right — Education Timeline */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="card-premium p-8 lg:p-10">
              <div className="flex items-center gap-4 mb-10 pb-7 border-b border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-white flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black text-navy-900 text-lg leading-snug">Academic Training</h3>
                  <p className="text-[11px] text-slate-400 font-bold tracking-[0.18em] uppercase mt-1">Education & Credentials</p>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative space-y-8">
                {/* Vertical line */}
                <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-teal-500/50 via-slate-200 to-transparent" />

                {education.map((item, i) => (
                  <div key={i} className="flex gap-5 items-start group">
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-slate-200 group-hover:border-teal-500 text-teal-600 flex items-center justify-center shrink-0 z-10 transition-all duration-500">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div className="flex-1 pt-0.5">
                      <span className="text-[10px] font-extrabold text-teal-600 tracking-[0.2em] uppercase block mb-1">{item.type}</span>
                      <h4 className="text-sm font-black text-navy-900 leading-snug">{item.title}</h4>
                      <p className="text-sm text-slate-600 font-semibold mt-0.5">{item.institution}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Board cert badge */}
              <div className="mt-10 pt-7 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-[0.15em]">American Board of Neurological Surgery</span>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-200/80 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  Active Diplomate
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
