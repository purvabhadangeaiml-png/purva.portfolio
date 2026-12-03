import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import FilmstripReel from './FilmstripReel';
import CertificateAwardsGallery from './CertificateAwardsGallery';
import { sound } from '../utils/soundEffects';
import { EASE_OUT, EASE_CINEMA, INSTANT_TRANSITION } from '../utils/transitions';

export const LEETCODE_PROFILE_URL = 'https://leetcode.com/u/purva_bhadange/';

export default function EngineeringReelSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.14 });
  const isVisible = prefersReducedMotion || isInView;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen lg:h-screen lg:max-h-screen bg-[#050505] text-white overflow-hidden border-t border-neutral-900 select-none flex flex-col justify-between py-3 sm:py-4 lg:py-5 px-4 sm:px-8 lg:px-12"
    >

      {/* ------------------------------------------------------------- */}
      {/* ATMOSPHERIC BACKGROUND: CRIMSON SMOKE & VIGNETTE             */}
      {/* ------------------------------------------------------------- */}
      <div className="absolute top-0 left-0 w-[450px] h-[450px] bg-gradient-to-br from-netflix-red/16 via-netflix-red/4 to-transparent rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-6 left-0 w-[380px] h-[380px] bg-gradient-to-tr from-netflix-red/12 via-netflix-red/3 to-transparent rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[350px] h-[350px] bg-netflix-red/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Subtle Film Grain Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      <div className="relative z-10 max-w-[1540px] mx-auto w-full flex-1 flex flex-col justify-between">

        {/* ============================================================= */}
        {/* TOP SECTION: MY TECH STACK & DYNAMIC 3D CINEMATIC FILM REEL    */}
        {/* ============================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-1 lg:mb-2">

          {/* LEFT EDITORIAL COLUMN (35% width matching reference) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
            transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.2, ease: EASE_OUT }}
            className="lg:col-span-4 flex flex-col justify-center space-y-2.5 sm:space-y-3"
          >

            {/* DEVFLEX ORIGINALS META TAG */}
            <div className="flex items-center space-x-2.5">
              <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.32em] text-neutral-400 uppercase font-semibold">
                DEVFLEX ORIGINALS
              </span>
              <div className="w-10 h-[1.5px] bg-netflix-red shadow-[0_0_8px_rgba(229,9,20,0.8)]" />
            </div>

            {/* EDITORIAL DISPLAY TITLE: MY TECH STACK. */}
            <h2 className="font-serif tracking-tight leading-[0.92] select-none">
              <span className="block text-4xl sm:text-5xl lg:text-[56px] font-normal text-white">
                MY TECH
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-[56px] font-bold italic text-netflix-red drop-shadow-[0_0_30px_rgba(229,9,20,0.5)]">
                STACK<span className="text-netflix-red not-italic">.</span>
              </span>
            </h2>

            {/* EDITORIAL SUBHEADING */}
            <p className="font-sans text-[11px] sm:text-xs tracking-wider text-neutral-300 uppercase leading-relaxed max-w-xs font-medium">
              THE TOOLS, TECHNOLOGIES AND FRAMEWORKS I USE TO BRING IDEAS TO LIFE.
            </p>

            {/* CATEGORY BREADCRUMB / BADGE */}
            <div className="pt-1 flex items-center space-x-2">
              <span className="text-netflix-red font-mono text-[10px] sm:text-xs font-bold tracking-widest uppercase">
                SKILLS
              </span>
              <span className="text-neutral-600 font-bold">/</span>
              <span className="text-neutral-400 font-mono text-[10px] sm:text-xs tracking-widest uppercase">
                TECHNOLOGIES
              </span>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: THE DYNAMIC 3D CINEMATIC FILM REEL (65% width) */}
          <div className="lg:col-span-8 relative">
            <FilmstripReel />
          </div>
        </div>

        {/* ============================================================= */}
        {/* THIN GLOWING CRIMSON RED SECTION DIVIDER BEAM                 */}
        {/* ============================================================= */}
        <div className="relative my-2 sm:my-3">
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0.4 }}
            animate={isVisible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.4 }}
            transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.26, ease: EASE_CINEMA }}
            style={{ transformOrigin: 'left' }}
            className="h-[1.5px] w-full bg-gradient-to-r from-netflix-red via-netflix-red/70 to-transparent shadow-[0_0_15px_rgba(229,9,20,0.85)]"
          />
          <div className="absolute top-0 left-0 w-8 h-[2px] bg-white shadow-[0_0_10px_#ffffff]" />
        </div>

        {/* ============================================================= */}
        {/* LOWER SECTION: MILESTONES THAT MATTER & AWARDS EXHIBITION     */}
        {/* ============================================================= */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
          transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.22, ease: EASE_OUT, delay: 0.04 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center py-1"
        >

          {/* 1. LEFT SIDE: CHAPTER 02 RECOGNITION & STATS */}
          <div className="lg:col-span-3 flex flex-col justify-center space-y-2">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.28em] text-neutral-400 uppercase font-semibold">
                CHAPTER 02 — RECOGNITION
              </span>
              <div className="w-6 h-[1px] bg-netflix-red" />
            </div>

            <h3 className="font-serif leading-[0.95] tracking-tight">
              <span className="block text-2xl sm:text-3xl lg:text-[34px] font-normal text-white">
                MILESTONES
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-[34px] font-bold italic text-netflix-red drop-shadow-[0_0_20px_rgba(229,9,20,0.45)]">
                THAT MATTER<span className="not-italic">.</span>
              </span>
            </h3>

            <p className="font-sans text-[10.5px] sm:text-xs text-neutral-400 leading-snug font-normal max-w-xs">
              A journey of consistent effort, curiosity and growth.
            </p>

            {/* OVERSIZED CRIMSON STATS COUNTERS */}
            <div className="flex items-center space-x-5 pt-1.5">
              <a
                href={LEETCODE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                aria-label="Open LeetCode profile (200+ problems solved)"
                title="View LeetCode profile"
                className="group block rounded-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-netflix-red focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <span className="block font-sans font-black text-3xl sm:text-4xl text-netflix-red drop-shadow-[0_0_16px_rgba(229,9,20,0.55)] group-hover:brightness-110 leading-none transition-all duration-150">
                  200+
                </span>
                <span className="block mt-0.5 font-mono text-[8.5px] sm:text-[9.5px] text-neutral-400 group-hover:text-neutral-200 uppercase tracking-widest font-semibold leading-tight max-w-[96px] transition-colors">
                  LEETCODE PROBLEMS SOLVED
                  <ArrowUpRight
                    className="inline-block w-2.5 h-2.5 ml-1 -mt-0.5 text-netflix-red opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <div className="w-[1px] h-9 bg-neutral-800" />

              <div>
                <span className="block font-sans font-black text-3xl sm:text-4xl text-netflix-red drop-shadow-[0_0_16px_rgba(229,9,20,0.55)] leading-none">
                  03
                </span>
                <span className="block mt-0.5 font-mono text-[8.5px] sm:text-[9.5px] text-neutral-400 uppercase tracking-widest font-semibold leading-tight">
                  CERTIFICATIONS
                </span>
              </div>
            </div>
          </div>

          {/* 2. CENTRE: CERTIFICATE AWARDS PODIUM EXHIBITION (6 cols) */}
          <div className="lg:col-span-6 flex justify-center">
            <CertificateAwardsGallery />
          </div>

          {/* 3. RIGHT SIDE: BEYOND THE CODE & CHESS KNIGHT ELEMENT (3 cols) */}
          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end space-x-3 pl-0 lg:pl-3">
            <div className="flex flex-col space-y-1 text-left">
              <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.25em] text-neutral-400 uppercase font-semibold">
                BEYOND THE CODE
              </span>

              <h4 className="font-serif text-base sm:text-lg leading-tight">
                <span className="text-white font-normal">SECRETARY — </span>
                <br />
                <span className="font-bold text-netflix-red drop-shadow-[0_0_12px_rgba(229,9,20,0.5)]">
                  APP CLUB
                </span>
              </h4>

              <p className="font-mono text-[9px] sm:text-[10px] tracking-wider text-white uppercase font-bold pt-0.5">
                PES MODERN COLLEGE<br />OF ENGINEERING
              </p>

              <p className="font-sans italic text-neutral-400 text-[9.5px] sm:text-[10px] pt-0.5 leading-snug">
                Previously served as a<br />Technical Team Member.
              </p>
            </div>

            {/* METALLIC / OBSIDIAN CHESS KNIGHT ELEMENT */}
            <div className="relative flex-shrink-0 w-16 sm:w-20 md:w-24 opacity-90 drop-shadow-[0_0_18px_rgba(229,9,20,0.4)]">
              <img
                src="/assets/chess_piece.png"
                alt="Beyond The Code — Strategy & Intellect"
                className="w-full h-auto object-contain filter contrast-125 brightness-105"
              />
            </div>
          </div>
        </motion.div>

        {/* ============================================================= */}
        {/* BOTTOM SECTION: THE NEXT FRONTIER INFINITE TICKER STRIP       */}
        {/* ============================================================= */}
        <div className="pt-2 pb-0.5 border-t border-neutral-900/90 flex flex-col md:flex-row items-center justify-between gap-3">

          {/* LEFT: THE NEXT FRONTIER */}
          <div className="flex-shrink-0">
            <span className="font-mono text-[10px] tracking-[0.28em] text-neutral-400 uppercase font-semibold">
              THE NEXT FRONTIER
            </span>
          </div>

          {/* CENTER: ANIMATED INFINITE TICKER MARQUEE */}
          <div className="flex-1 w-full overflow-hidden mx-0 md:mx-4 py-0.5 relative">
            <style>{`
              @keyframes frontier-ticker {
                0% { transform: translate3d(0, 0, 0); }
                100% { transform: translate3d(-50%, 0, 0); }
              }
              .animate-frontier {
                animation: frontier-ticker 24s linear infinite;
                will-change: transform;
              }
            `}</style>

            <div className="flex whitespace-nowrap animate-frontier text-[10px] sm:text-[11px] font-mono font-medium tracking-widest text-neutral-300 uppercase">
              <span className="mr-8">
                AI RESEARCH <span className="text-netflix-red mx-2">/</span> MULTI-AGENT SYSTEMS <span className="text-netflix-red mx-2">/</span> GENERATIVE AI <span className="text-netflix-red mx-2">/</span> INTELLIGENT PRODUCT ENGINEERING
              </span>
              <span className="mr-8">
                AI RESEARCH <span className="text-netflix-red mx-2">/</span> MULTI-AGENT SYSTEMS <span className="text-netflix-red mx-2">/</span> GENERATIVE AI <span className="text-netflix-red mx-2">/</span> INTELLIGENT PRODUCT ENGINEERING
              </span>
              <span className="mr-8">
                AI RESEARCH <span className="text-netflix-red mx-2">/</span> MULTI-AGENT SYSTEMS <span className="text-netflix-red mx-2">/</span> GENERATIVE AI <span className="text-netflix-red mx-2">/</span> INTELLIGENT PRODUCT ENGINEERING
              </span>
            </div>

            <div className="absolute top-0 left-0 bottom-0 w-6 bg-gradient-to-r from-[#050505] to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 bottom-0 w-6 bg-gradient-to-l from-[#050505] to-transparent pointer-events-none" />
          </div>

          {/* RIGHT: RED SCRIPT "Always Exploring..." */}
          <div className="flex-shrink-0">
            <span className="font-script text-xl sm:text-2xl text-netflix-red drop-shadow-[0_0_10px_rgba(229,9,20,0.7)] select-none">
              Always Exploring...
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
