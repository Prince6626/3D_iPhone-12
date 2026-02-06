import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Reusable Section Component
function Section({ start, end, align = 'center', children }) {
  const { scrollYProgress } = useScroll();
  
  // Transform scroll progress range [start, end] to opacity [0, 1, 1, 0]
  // We want it to fade in at 'start', stay visible, then fade out at 'end'
  // Actually, let's define a smaller window for fade in/out to keep it smooth.
  // e.g. fade in (start -> start+0.05), hold, fade out (end-0.05 -> end)
  
  const fadeInStart = start;
  const fadeInEnd = start + 0.05;
  const fadeOutStart = end - 0.05;
  const fadeOutEnd = end;

  const opacity = useTransform(
    scrollYProgress,
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
    [0, 1, 1, 0]
  );
  
  const y = useTransform(
    scrollYProgress,
    [fadeInStart, fadeInEnd, fadeOutEnd],
    [50, 0, -50]
  );

  const alignClass = {
    left: 'items-start text-left pl-20',
    center: 'items-center text-center',
    right: 'items-end text-right pr-20'
  }[align];

  return (
    <motion.div 
      className={`fixed inset-0 flex flex-col justify-center pointer-events-none ${alignClass}`}
      style={{ opacity, y }}
    >
      <div className="max-w-4xl px-6">
        {children}
      </div>
    </motion.div>
  );
}

export default function TextOverlay() {
  return (
    <>
      {/* 0-100%: Intro - Stays visible throughout scroll */}
      <Section start={0.02} end={1} align="center">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
          iPhone 12
        </h1>
        <h2 className="text-2xl md:text-3xl font-medium text-white/90 mb-2">
          Beauty. Power. Precision.
        </h2>
        <p className="text-lg text-white/60">
          A new generation of design, engineered down to every detail.
        </p>
      </Section>
    </>
  );
}
