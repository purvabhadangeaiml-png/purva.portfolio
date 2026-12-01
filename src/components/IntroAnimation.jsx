import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sound } from '../utils/soundEffects';

export default function IntroAnimation({ onComplete }) {
  const [phase, setPhase] = useState(0); // 0: Black, 1: N letter, 2: DEVFLEX, 3: Dissolve
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    // Check if user has prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      onComplete();
      return;
    }

    // Sequence timing
    // Frame 1: Pure black pause
    const timer1 = setTimeout(() => {
      setPhase(1);
      sound.playTaDum();
    }, 600);

    // Frame 2 -> Frame 3: Letter N transitions into DEVFLEX
    const timer2 = setTimeout(() => {
      setPhase(2);
    }, 2000);

    // Frame 3 -> Frame 4: Fade out and reveal hero
    const timer3 = setTimeout(() => {
      setPhase(3);
    }, 3500);

    // Completion
    const timer4 = setTimeout(() => {
      handleFinish();
    }, 4200);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ') {
        handleFinish();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleFinish = () => {
    if (skipped) return;
    setSkipped(true);
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808] overflow-hidden select-none"
    >
      {/* Background Radial Glow */}
      <AnimatePresence>
        {phase >= 1 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: phase === 1 ? 0.35 : 0.6, scale: 1.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute h-[600px] w-[600px] rounded-full bg-netflix-red/30 blur-[130px] pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* FRAME 2: Cinematic 3D Letter 'N' */}
      <AnimatePresence>
        {phase === 1 && (
          <motion.div
            key="letter-n"
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.08, filter: 'blur(6px)' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center"
          >
            <svg
              className="w-28 sm:w-36 md:w-44 h-auto drop-shadow-[0_0_40px_rgba(229,9,20,0.85)]"
              viewBox="0 0 100 140"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="nGrad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#831010" />
                  <stop offset="50%" stopColor="#B81D24" />
                  <stop offset="100%" stopColor="#4A0505" />
                </linearGradient>
                <linearGradient id="nGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B81D24" />
                  <stop offset="50%" stopColor="#E50914" />
                  <stop offset="100%" stopColor="#831010" />
                </linearGradient>
                <linearGradient id="nGradDiag" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E50914" />
                  <stop offset="50%" stopColor="#FF3333" />
                  <stop offset="100%" stopColor="#B81D24" />
                </linearGradient>
                <filter id="cinematicShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="-2" dy="2" stdDeviation="4" floodColor="#000" floodOpacity="0.8" />
                </filter>
              </defs>

              {/* Left Vertical Ribbon */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                d="M18 10 H38 V130 H18 Z"
                fill="url(#nGrad1)"
              />

              {/* Right Vertical Ribbon */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
                d="M62 10 H82 V130 H62 Z"
                fill="url(#nGrad2)"
              />

              {/* Center Diagonal Ribbon with Depth Shadow */}
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
                d="M18 10 L82 130 H62 L18 42 Z"
                fill="url(#nGradDiag)"
                filter="url(#cinematicShadow)"
              />
            </svg>

            {/* Specular Light Sweep */}
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: '140%', opacity: [0, 0.9, 0] }}
              transition={{ duration: 1.1, delay: 0.4, ease: 'easeInOut' }}
              className="absolute inset-0 w-16 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-[-25deg] pointer-events-none"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* FRAME 3: DEVFLEX Brand Reveal */}
      <AnimatePresence>
        {phase === 2 && (
          <motion.div
            key="brand-reveal"
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.12, filter: 'blur(12px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center justify-center text-center px-4"
          >
            {/* Ambient Brand Flare */}
            <div className="absolute inset-0 -top-8 flex items-center justify-center pointer-events-none">
              <div className="w-[120%] h-24 bg-gradient-to-r from-transparent via-netflix-red/25 to-transparent blur-2xl" />
            </div>

            {/* DEVFLEX Bold Logo */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-bebas tracking-wider text-netflix-red drop-shadow-[0_0_45px_rgba(229,9,20,0.8)] relative">
              DEVFLEX
              {/* Internal Letter Lighting Sweep */}
              <motion.span
                initial={{ x: '-120%' }}
                animate={{ x: '180%' }}
                transition={{ duration: 1.3, ease: 'easeInOut' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] mix-blend-overlay pointer-events-none"
              />
            </h1>

            {/* Cinematic Tagline / Intro Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-3 flex items-center space-x-3 text-xs sm:text-sm tracking-widest-xl text-neutral-400 font-sans uppercase"
            >
              <span className="h-[1px] w-8 sm:w-16 bg-netflix-red/60" />
              <span>An Engineering Original</span>
              <span className="h-[1px] w-8 sm:w-16 bg-netflix-red/60" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FRAME 4: Curtain Dissolve Flare */}
      <AnimatePresence>
        {phase === 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 bg-gradient-to-t from-netflix-red/30 via-black to-black pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* Subtle Skip Intro Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        onClick={handleFinish}
        className="absolute bottom-6 right-6 sm:bottom-8 sm:right-10 z-50 flex items-center space-x-2 rounded-full border border-neutral-700/80 bg-black/60 px-4 py-1.5 text-xs font-medium tracking-wider text-neutral-400 backdrop-blur-md transition-all hover:border-neutral-400 hover:text-white active:scale-95"
      >
        <span>SKIP INTRO</span>
        <span className="text-[10px] text-neutral-500 font-mono">(ESC)</span>
      </motion.button>
    </motion.div>
  );
}
