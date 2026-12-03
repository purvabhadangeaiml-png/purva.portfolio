import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Play, FileText, RotateCcw, Clapperboard, ChevronRight } from 'lucide-react';
import { sound } from '../utils/soundEffects';
import { EASE_OUT, INSTANT_TRANSITION } from '../utils/transitions';

export default function AboutPortalExperience({
  onExploreProjects,
  onOpenResume
}) {
  const containerRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Clapperboard Sequence States:
  // 'idle': Waiting for user to arrive at About section
  // 'approaching': Camera tracks into clapperboard with studio spotlight & red light sweep
  // 'snapped': Upper stick snaps shut with sharp impact & clack sound
  // 'flash': Split-second cinematic flash cut (120ms)
  // 'poster': Movie Debut Poster revealed
  const [stage, setStage] = useState('idle');
  const clackAudioFiredRef = useRef(false);
  const sequenceTriggeredRef = useRef(false);
  const timeoutIdsRef = useRef([]);

  // Detect when the About section enters the viewport
  const isInView = useInView(containerRef, { amount: 0.2, once: true });

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches) {
        setStage('poster');
      }
      const listener = (e) => {
        setPrefersReducedMotion(e.matches);
        if (e.matches) setStage('poster');
      };
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  // Run the Clapperboard Animation Sequence
  const runClapperSequence = () => {
    timeoutIdsRef.current.forEach(clearTimeout);
    timeoutIdsRef.current = [];
    clackAudioFiredRef.current = false;

    setStage('approaching');

    // 1. Camera tracks toward clapperboard with top slate open for 1.2s
    const snapTimer = setTimeout(() => {
      // 2. Snap Clapper Shut
      setStage('snapped');
      if (!clackAudioFiredRef.current) {
        sound.playClapperClack();
        clackAudioFiredRef.current = true;
      }

      // 3. Sharp Cinematic Flash Cut 140ms after snap
      const flashTimer = setTimeout(() => {
        setStage('flash');

        // 4. Reveal Debut Poster immediately after flash
        const posterTimer = setTimeout(() => {
          setStage('poster');
        }, 120);
        timeoutIdsRef.current.push(posterTimer);
      }, 140);
      timeoutIdsRef.current.push(flashTimer);
    }, 1200);

    timeoutIdsRef.current.push(snapTimer);
  };

  // Trigger sequence ONLY when the user actually scrolls into view of the About section!
  useEffect(() => {
    if (isInView && !sequenceTriggeredRef.current && !prefersReducedMotion) {
      sequenceTriggeredRef.current = true;
      runClapperSequence();
    }
  }, [isInView, prefersReducedMotion]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      timeoutIdsRef.current.forEach(clearTimeout);
    };
  }, []);

  // Manually snap clapper
  const handleManualSnap = () => {
    timeoutIdsRef.current.forEach(clearTimeout);
    setStage('snapped');
    sound.playClapperClack();
    clackAudioFiredRef.current = true;

    setTimeout(() => {
      setStage('flash');
      setTimeout(() => {
        setStage('poster');
      }, 120);
    }, 140);
  };

  // Skip straight to poster
  const handleSkipToPoster = () => {
    timeoutIdsRef.current.forEach(clearTimeout);
    sound.playClick();
    setStage('poster');
  };

  // Replay Clapperboard Sequence
  const handleReplayClapper = () => {
    sound.playClick();
    sequenceTriggeredRef.current = true;
    runClapperSequence();
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#000000] text-white flex flex-col justify-center items-center overflow-hidden"
      style={{ backgroundColor: '#000000' }}
    >
      {/* ========================================================================= */}
      {/* SCENE 1: CINEMATIC FILM PRODUCTION CLAPPERBOARD                           */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {stage !== 'poster' && !prefersReducedMotion && (
          <motion.div
            key="clapperboard-scene"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="relative w-full min-h-screen flex flex-col items-center justify-center bg-[#000000] py-16 px-4 overflow-hidden z-30"
          >
            {/* Overhead Studio Spotlight */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.12)_0%,rgba(0,0,0,0.98)_70%)] pointer-events-none" />

            {/* Skip Control */}
            <div className="absolute top-8 sm:top-12 right-6 sm:right-10 z-50">
              <button
                onClick={handleSkipToPoster}
                className="flex items-center space-x-2 px-4 py-2 rounded-full bg-black/80 hover:bg-neutral-900 border border-neutral-800 hover:border-netflix-red/60 text-xs font-mono text-neutral-300 hover:text-white transition-all backdrop-blur-md shadow-xl group cursor-pointer"
              >
                <span>Skip to Debut</span>
                <ChevronRight className="w-3.5 h-3.5 text-netflix-red group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* REALISTIC PHYSICAL CLAPPERBOARD WRAPPER WITH CAMERA TRACK-IN */}
            <motion.div
              animate={{
                scale: stage === 'approaching' ? [0.94, 1.03] : stage === 'idle' ? 0.94 : 1.03,
                y: stage === 'snapped' ? [0, -5, 2, 0] : 0
              }}
              transition={{
                scale: { duration: 1.2, ease: 'easeOut' },
                y: { duration: 0.15, ease: 'easeInOut' }
              }}
              className="relative w-full max-w-[340px] sm:max-w-[480px] md:max-w-[540px] px-4 select-none"
            >
              {/* Clapperboard Container */}
              <div className="relative rounded-2xl bg-[#0f0f0f] border-2 border-neutral-800/90 shadow-[0_25px_80px_rgba(0,0,0,0.98),0_0_50px_rgba(229,9,20,0.3)] overflow-hidden p-3 sm:p-4 backdrop-blur-sm">

                {/* Red Studio Light Flare sweeping across surface */}
                <motion.div
                  animate={{
                    x: ['-120%', '150%']
                  }}
                  transition={{
                    duration: 1.8,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatDelay: 0.5
                  }}
                  className="pointer-events-none absolute -top-12 bottom-0 w-36 bg-gradient-to-r from-transparent via-netflix-red/20 to-transparent skew-x-[-25deg] z-20"
                />

                {/* 1. CLAPPER HINGE & DUAL CHEVRON SLATE STICKS */}
                <div className="relative w-full mb-3">

                  {/* Upper Hinged Clapper Stick */}
                  <motion.div
                    animate={{
                      rotate: (stage === 'idle' || stage === 'approaching') ? -24 : 0,
                    }}
                    transition={{
                      duration: stage === 'snapped' ? 0.09 : 0.3,
                      ease: stage === 'snapped' ? [0.4, 0, 0.2, 1] : 'easeOut'
                    }}
                    style={{ transformOrigin: 'bottom left' }}
                    className="relative w-full h-8 sm:h-11 rounded-t-lg overflow-hidden border border-neutral-700 shadow-md z-10"
                  >
                    <div
                      className="w-full h-full"
                      style={{
                        background: 'repeating-linear-gradient(-45deg, #f0f0f0 0px, #f0f0f0 22px, #141414 22px, #141414 44px)'
                      }}
                    />
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-white/40" />
                  </motion.div>

                  {/* Lower Fixed Clapper Stick */}
                  <div className="relative w-full h-8 sm:h-11 rounded-b-sm overflow-hidden border border-neutral-800 shadow-inner -mt-[1px]">
                    <div
                      className="w-full h-full"
                      style={{
                        background: 'repeating-linear-gradient(-45deg, #f0f0f0 0px, #f0f0f0 22px, #141414 22px, #141414 44px)'
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-[2px] bg-black/60" />
                  </div>

                  {/* Metallic Pivot Hinge Bolt on Left */}
                  <div className="absolute -left-1.5 top-5 w-6 h-6 rounded-full bg-gradient-to-br from-neutral-200 via-neutral-400 to-neutral-700 border-2 border-neutral-900 shadow-lg flex items-center justify-center z-30">
                    <div className="w-2 h-2 rounded-full bg-netflix-red shadow-[0_0_8px_rgba(229,9,20,0.8)]" />
                  </div>

                  {/* Right Lock Bracket */}
                  <div className="absolute -right-1 top-6 w-3 h-7 rounded-sm bg-gradient-to-b from-neutral-400 to-neutral-700 border border-neutral-900 z-20" />
                </div>

                {/* 2. CHALK SLATE BODY & REQUIRED PRODUCTION METADATA */}
                <div className="rounded-xl bg-[#141414] border border-neutral-800 p-3 sm:p-5 space-y-3 font-mono">

                  {/* Top Header: DEVFLEX STUDIOS */}
                  <div className="flex items-center justify-between pb-2 border-b border-netflix-red/60">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-netflix-red animate-pulse" />
                      <span className="font-bebas text-white tracking-[0.22em] text-xl sm:text-2xl font-bold">
                        DEVFLEX STUDIOS
                      </span>
                    </div>
                    <span className="text-[10px] tracking-widest text-neutral-400 uppercase font-sans">
                      HOLLYWOOD &bull; CINEMA RIG
                    </span>
                  </div>

                  {/* Production Title */}
                  <div className="py-1 border-b border-neutral-800">
                    <span className="block text-[9px] sm:text-[10px] tracking-widest text-netflix-red font-bold uppercase">
                      PRODUCTION
                    </span>
                    <span className="block text-xs sm:text-sm font-bold text-white tracking-wider mt-0.5 uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                      THE STORY OF PURVA BHADANGE
                    </span>
                  </div>

                  {/* Three-Column Slate Fields (SCENE, TAKE, SOUND) */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 py-1">

                    <div className="p-2 sm:p-2.5 rounded-lg bg-neutral-900/80 border border-neutral-800 text-center">
                      <span className="block text-[9px] font-bold text-netflix-red tracking-widest uppercase">
                        SCENE
                      </span>
                      <span className="block text-2xl sm:text-3xl font-bebas font-bold text-white tracking-wider drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                        01
                      </span>
                    </div>

                    <div className="p-2 sm:p-2.5 rounded-lg bg-neutral-900/80 border border-neutral-800 text-center">
                      <span className="block text-[9px] font-bold text-netflix-red tracking-widest uppercase">
                        TAKE
                      </span>
                      <span className="block text-2xl sm:text-3xl font-bebas font-bold text-white tracking-wider drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                        01
                      </span>
                    </div>

                    <div className="p-2 sm:p-2.5 rounded-lg bg-neutral-900/80 border border-neutral-800 text-center">
                      <span className="block text-[9px] font-bold text-netflix-red tracking-widest uppercase">
                        SOUND
                      </span>
                      <span className="block text-2xl sm:text-3xl font-bebas font-bold text-white tracking-wider drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                        SYNC
                      </span>
                    </div>

                  </div>

                  {/* Director & Roll Meta */}
                  <div className="pt-2 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-neutral-300">
                    <div>
                      <span className="text-netflix-red font-bold">DIRECTOR: </span>
                      <span className="font-bold text-white uppercase tracking-wider">PURVA BHADANGE</span>
                    </div>
                    <div className="text-[10px] text-neutral-400">
                      <span>ROLL: </span>
                      <span className="text-white font-bold">A01</span>
                      <span className="mx-1.5 text-neutral-600">&bull;</span>
                      <span>DATE: </span>
                      <span className="text-white font-bold">2026</span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Action Button: Manual Snap Option */}
              <div className="mt-6 flex justify-center">
                <button
                  onClick={handleManualSnap}
                  className="flex items-center space-x-2 px-6 py-2.5 rounded-full bg-netflix-red hover:bg-netflix-darkRed text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-[0_0_25px_rgba(229,9,20,0.6)] hover:shadow-[0_0_35px_rgba(229,9,20,0.9)] hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Clapperboard className="w-4 h-4" />
                  <span>ACTION &bull; SNAP SLATE</span>
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* SHARP CINEMATIC FLASH CUT (120ms TRANSITION OVERLAY)                     */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {stage === 'flash' && (
          <motion.div
            key="cinematic-cut-flash"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-white pointer-events-none mix-blend-screen"
          />
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* SCENE 2: NETFLIX ORIGINAL MOVIE DEBUT POSTER — 1:1 EXACT ALIGNMENT & MODEL*/}
      {/* ========================================================================= */}
      {(stage === 'poster' || prefersReducedMotion) && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.22, ease: EASE_OUT }}
          className="relative w-full min-h-screen bg-[#000000] flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: '#000000' }}
        >
          {/* ----------------------------------------------------------------- */}
          {/* EXACT BACKGROUND & MODEL INTEGRATION (Desktop lg+ full-bleed)     */}
          {/* ----------------------------------------------------------------- */}
          <div
            className="hidden lg:flex absolute inset-0 z-0 items-center justify-center pointer-events-none overflow-hidden bg-[#000000]"
            style={{
              padding: '2.8cm',
              boxSizing: 'border-box'
            }}
          >
            <img
              src="/assets/about_debut_backdrop_original.jpg?v=3"
              alt="Purva Bhadange — Debut Poster Model"
              className="w-full h-full object-contain object-center filter contrast-[102%] brightness-[101%] select-none"
              style={{
                transform: 'translateX(2cm) scale(0.96)',
                imageRendering: '-webkit-optimize-contrast',
                maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
              }}
            />
          </div>

          {/* Giant Faint Vertical Name Layer (sits behind the portrait cutout) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex items-center justify-center absolute inset-y-0 right-[2.5%] xl:right-[4%] z-[1] pointer-events-none select-none overflow-hidden"
          >
            <span
              className="font-bebas text-netflix-red/20 text-[clamp(112px,15vh,188px)] tracking-tight leading-[0.86] [writing-mode:vertical-rl] rotate-180 drop-shadow-[0_0_24px_rgba(229,9,20,0.16)]"
            >
              PURVA BHADANGE
            </span>
          </div>

          {/* Foreground Portrait Cutout (keeps girl in front if giant name overlaps) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex absolute inset-0 z-[2] items-center justify-center pointer-events-none overflow-hidden"
            style={{
              padding: '2.8cm',
              boxSizing: 'border-box'
            }}
          >
            <img
              src="/assets/about_debut_portrait_cutout.png"
              alt=""
              className="w-full h-full object-contain object-center filter contrast-[102%] brightness-[101%] select-none"
              style={{
                transform: 'translateX(2cm) scale(0.96)',
                imageRendering: '-webkit-optimize-contrast',
                maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
              }}
            />
          </div>

          {/* ----------------------------------------------------------------- */}
          {/* EDITORIAL CONTENT OVERLAY — EXACT ALIGNMENT WITH REFERENCE POSTER   */}
          {/* ----------------------------------------------------------------- */}
          <div className="relative z-10 w-full max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-14 py-8 sm:py-10 lg:py-14 flex flex-col justify-between min-h-[90vh]">

            {/* Mobile & Half-Window Framed Portrait (prevents text overlapping face < lg) */}
            <div className="lg:hidden relative w-full max-w-lg mx-auto mb-6 rounded-2xl overflow-hidden border border-neutral-800/80 bg-black shadow-[0_18px_50px_rgba(0,0,0,0.9)]">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full">
                <img
                  src="/assets/about_debut_backdrop_original.jpg?v=3"
                  alt="Purva Bhadange — Debut Poster Model"
                  className="w-full h-full object-cover object-[64%_18%] filter contrast-[103%] brightness-[102%] select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
                <span className="absolute bottom-3 left-4 font-bebas text-netflix-red text-2xl sm:text-3xl tracking-wider drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  PURVA BHADANGE
                </span>
              </div>
            </div>

            {/* MAIN WIDESCREEN GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:min-h-[78vh]">

              {/* LEFT EDITORIAL COLUMN (Exact 42% width matching poster composition) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.22, ease: EASE_OUT, delay: 0.04 }}
                className="lg:col-span-5 flex flex-col justify-center space-y-4 lg:pr-4"
              >

                {/* Meta Tagline: A DEVFLEX ORIGINAL */}
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-[10px] sm:text-xs tracking-[0.32em] text-neutral-400 uppercase font-semibold">
                    A DEVFLEX ORIGINAL
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-netflix-red animate-pulse" />
                </div>

                {/* Massive Bold Condensed Red Title: ABOUT ME */}
                <h1 className="font-bebas text-netflix-red text-6xl sm:text-7xl md:text-8xl lg:text-[102px] xl:text-[116px] leading-[0.88] tracking-tight select-none drop-shadow-[0_0_35px_rgba(229,9,20,0.4)]">
                  ABOUT ME
                </h1>

                {/* Authentic Personal Introduction */}
                <div className="space-y-3 text-white text-[14.5px] sm:text-[15.5px] lg:text-[16px] font-sans font-bold leading-relaxed max-w-xl">
                  <p>
                    I'm Purva Bhadange, an Artificial Intelligence and Machine Learning engineering student driven by curiosity, creativity, and the excitement of building things that solve real-world problems.
                  </p>
                  <p>
                    I enjoy exploring AI research, experimenting with emerging technologies, and transforming interesting ideas into practical products.
                  </p>
                  <p>
                    For me, engineering is more than writing code. It's about understanding problems, exploring possibilities, and creating solutions that can make a meaningful difference.
                  </p>
                  <p>
                    I'm curious by nature, creative in my approach, persistent when facing challenges, and always eager to learn.
                  </p>
                  <p>
                    My ambition is to become a strong AI/ML Engineer and build impactful intelligent products.
                  </p>
                </div>

                {/* Film-Inspired Tagline Divider */}
                <div className="pt-0.5">
                  <div className="w-12 h-[2px] bg-netflix-red mb-2" />
                  <p className="text-netflix-red font-mono text-[11px] sm:text-xs tracking-[0.22em] uppercase font-bold leading-snug">
                    CURIOUS BY NATURE.<br />
                    CREATIVE BY INSTINCT.<br />
                    PERSISTENT BY CHOICE.
                  </p>
                </div>

                {/* Sleek Information Blocks: Education & Experience */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5 max-w-lg">

                  {/* 1. EDUCATION */}
                  <div className="p-3 sm:p-3.5 rounded-xl bg-black/85 border-l-2 border-netflix-red border-t border-r border-b border-neutral-900 shadow-[0_4px_20px_rgba(0,0,0,0.8)] backdrop-blur-md">
                    <span className="block text-[9px] font-mono tracking-widest text-netflix-red uppercase font-semibold mb-0.5">
                      EDUCATION
                    </span>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wide leading-snug">
                      PES Modern College of Engineering
                    </h4>
                    <p className="text-[10px] text-neutral-400 mt-0.5">
                      B.Tech &bull; AI &amp; Machine Learning
                    </p>
                    <div className="flex items-center space-x-2 mt-1.5 pt-1.5 border-t border-neutral-900 font-mono text-[10px] text-neutral-300">
                      <span>2024–2028</span>
                      <span className="text-neutral-600">&bull;</span>
                      <span className="text-netflix-red font-semibold">CGPA: 9.31/10</span>
                    </div>
                  </div>

                  {/* 2. PROFESSIONAL EXPERIENCE */}
                  <div className="p-3 sm:p-3.5 rounded-xl bg-black/85 border-l-2 border-netflix-red border-t border-r border-b border-neutral-900 shadow-[0_4px_20px_rgba(0,0,0,0.8)] backdrop-blur-md">
                    <span className="block text-[9px] font-mono tracking-widest text-netflix-red uppercase font-semibold mb-0.5">
                      PROFESSIONAL EXPERIENCE
                    </span>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wide leading-snug">
                      AI/ML INTERN
                    </h4>
                    <p className="text-[10px] text-neutral-300 font-medium">
                      Blue Planet InfoSolutions India Pvt. Ltd.
                    </p>
                    <div className="flex items-center space-x-2 mt-1 font-mono text-[9px] text-neutral-400">
                      <span>Remote</span>
                      <span className="text-neutral-600">&bull;</span>
                      <span className="text-neutral-300">Nov 2026 – May 2027</span>
                    </div>
                    <p className="text-[9.5px] text-neutral-400 mt-1 leading-snug">
                      Applied AI engineering &amp; professional mindset.
                    </p>
                  </div>

                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    onClick={() => {
                      sound.playClick();
                      onExploreProjects?.();
                    }}
                    className="flex items-center space-x-2 px-5 py-2 rounded-full bg-netflix-red hover:bg-netflix-darkRed text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-[0_0_25px_rgba(229,9,20,0.55)] hover:shadow-[0_0_35px_rgba(229,9,20,0.85)] hover:scale-105 active:scale-95 cursor-pointer group"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Explore Projects</span>
                  </button>

                  <button
                    onClick={() => {
                      sound.playClick();
                      onOpenResume?.();
                    }}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-mono transition-all cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-netflix-red" />
                    <span>View Resume</span>
                  </button>

                  <button
                    onClick={handleReplayClapper}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/70 hover:bg-neutral-900 border border-neutral-900 hover:border-neutral-800 text-neutral-500 hover:text-neutral-300 text-[10px] font-mono transition-all ml-auto cursor-pointer"
                    title="Replay Clapperboard Sequence"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span className="hidden sm:inline">Replay Slate</span>
                  </button>
                </div>

              </motion.div>

              {/* CENTER SPACER: Perfectly frames the model in the backdrop */}
              <div className="hidden lg:block lg:col-span-5 pointer-events-none" />

              {/* RIGHT COLUMN: VERTICAL CONDENSED TYPOGRAPHY & CREDITS (Exact alignment matching poster) */}
              <div className="hidden lg:flex lg:col-span-2 flex-col justify-between items-end h-full min-h-[620px] py-4 select-none">

                {/* Top Right: DEVFLEX — */}
                <div className="flex items-center space-x-2">
                  <span className="font-sans text-xs tracking-[0.28em] text-neutral-300 font-bold uppercase">
                    DEVFLEX
                  </span>
                  <span className="w-8 h-[2px] bg-netflix-red inline-block" />
                </div>

                {/* Bottom Right Script Accent */}
                <div className="text-right">
                  <div className="pt-2">
                    <span className="font-script text-netflix-red text-2xl xl:text-3xl tracking-wide drop-shadow-[0_0_15px_rgba(229,9,20,0.7)] block">
                      The journey just begins...
                    </span>
                  </div>
                </div>

              </div>

            </div>

            {/* Mobile Signature (shown only on smaller devices) */}
            <div className="lg:hidden mt-6 pt-4 border-t border-neutral-900 text-center space-y-1">
              <span className="font-bebas text-netflix-red text-2xl tracking-wider">
                PURVA BHADANGE
              </span>
              <span className="block font-mono text-[10px] text-neutral-400 tracking-widest uppercase">
                AI/ML ENGINEER &bull; PUNE, INDIA
              </span>
              <span className="block font-script text-netflix-red text-xl pt-1">
                The journey just begins...
              </span>
            </div>

            {/* Film Credits Footer Strip */}
            <div className="mt-8 pt-3 border-t border-neutral-900/80 flex flex-col sm:flex-row items-center justify-between text-[10px] font-mono text-neutral-600 tracking-widest uppercase gap-2">
              <div>
                DIRECTED &amp; ARCHITECTED BY PURVA BHADANGE
              </div>
              <div className="flex items-center space-x-3">
                <span>DEVFLEX STUDIOS</span>
                <span>&bull;</span>
                <span>SCENE 01 &bull; TAKE 01</span>
                <span>&bull;</span>
                <span>2026 DEBUT</span>
              </div>
            </div>

          </div>

        </motion.div>
      )}

    </div>
  );
}
