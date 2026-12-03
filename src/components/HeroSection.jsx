import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ParticleBackground from './ParticleBackground';
import { EASE_OUT, INSTANT_TRANSITION } from '../utils/transitions';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setMousePos({ x: 0, y: 0 });
      return undefined;
    }

    const handleMouseMove = (e) => {
      // Extremely subtle micro-parallax (-3px to +3px) so image stays razor-sharp
      const x = (e.clientX / window.innerWidth - 0.5) * 6;
      const y = (e.clientY / window.innerHeight - 0.5) * 6;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <section className="relative w-full h-full min-h-[420px] md:min-h-[600px] overflow-hidden bg-[#080808] flex flex-col justify-between select-none">

      {/* 1. CRYSTAL-CLEAR CINEMATIC IMAGE (Subtle GPU reveal + micro-parallax) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.88, scale: 1.015 }}
        animate={{
          opacity: 1,
          scale: 1,
          x: prefersReducedMotion ? 0 : mousePos.x,
          y: prefersReducedMotion ? 0 : mousePos.y,
        }}
        transition={
          prefersReducedMotion
            ? INSTANT_TRANSITION
            : {
                opacity: { duration: 0.24, ease: EASE_OUT },
                scale: { duration: 0.28, ease: EASE_OUT },
                x: { type: 'spring', damping: 50, stiffness: 80 },
                y: { type: 'spring', damping: 50, stiffness: 80 },
              }
        }
        className="absolute inset-0 z-0 h-full w-full pointer-events-none"
      >
        <img
          src="/assets/hero_headroom.jpg"
          alt="Purva Bhadange — AI/ML Engineer"
          className="h-full w-full object-cover object-top filter brightness-[1.04] contrast-[1.03]"
        />
      </motion.div>

      {/* 2. SUBTLE FLOATING RED PARTICLES & AMBIENT BREATHING GLOW */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-netflix-red/10 rounded-full blur-[140px] pointer-events-none" />
      <ParticleBackground />

      {/* 3. SPACER FOR TOP NAVIGATION */}
      <div className="relative z-10 w-full h-20 pointer-events-none" />

    </section>
  );
}
