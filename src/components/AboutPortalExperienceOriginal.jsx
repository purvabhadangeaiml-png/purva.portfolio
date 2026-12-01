import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowDown, ChevronRight, Play, FileText, Brain, Database, Code, ShieldCheck, Compass, Volume2, RotateCcw } from 'lucide-react';
import { sound } from '../utils/soundEffects';

const GitHubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function AboutPortalExperience({
  onExploreProjects,
  onOpenResume
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [manualScene, setManualScene] = useState(null); // Allows direct scene navigation
  const soundPlayedRef = useRef({ scene2: false, scene3: false });

  // Scroll tracking across the 400vh cinematic container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  // Sync scroll progress with scene index and audio triggers
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      if (manualScene !== null) return; // Don't override if user clicked manual scene

      if (v < 0.22) {
        setActiveSceneIndex(0); // Scene 1: Portal Reveal
      } else if (v < 0.48) {
        setActiveSceneIndex(1); // Scene 2: Door Opens & Camera Pushes
        if (!soundPlayedRef.current.scene2) {
          sound.playDoorOpen();
          soundPlayedRef.current.scene2 = true;
        }
      } else if (v < 0.74) {
        setActiveSceneIndex(2); // Scene 3: The Code Dimension
        if (!soundPlayedRef.current.scene3) {
          sound.playMatrixChime();
          soundPlayedRef.current.scene3 = true;
        }
      } else {
        setActiveSceneIndex(3); // Scene 4: Transition to Full About
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, manualScene]);

  // Video play controller
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [activeSceneIndex]);

  // Framer Motion transforms for continuous cinematic fluidity
  // Scene 1 & 2: Camera Zoom towards portal arch (1.0 -> 2.6)
  const portalScale = useTransform(scrollYProgress, [0, 0.22, 0.46], [1.0, 1.18, 2.5]);
  const portalY = useTransform(scrollYProgress, [0, 0.22, 0.46], ['0%', '-4%', '-14%']);
  const portalOpacity = useTransform(scrollYProgress, [0.38, 0.48], [1.0, 0]);

  // 3D Door Swing: 0deg to -85deg (left) and 85deg (right)
  const doorRotateYLeft = useTransform(scrollYProgress, [0.18, 0.38], [0, -85]);
  const doorRotateYRight = useTransform(scrollYProgress, [0.18, 0.38], [0, 85]);
  const doorLightBloom = useTransform(scrollYProgress, [0.18, 0.42], [0, 1]);

  // Cloaked Figure: stays visible during initial walk, then recedes as camera crosses threshold
  const figureOpacity = useTransform(scrollYProgress, [0.28, 0.44], [1, 0]);
  const figureScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.45]);

  // Scene 3: The Code Dimension (user's video)
  const codeVideoOpacity = useTransform(scrollYProgress, [0.42, 0.48, 0.70, 0.76], [0, 1, 1, 0]);
  const codeVideoScale = useTransform(scrollYProgress, [0.46, 0.74], [0.95, 1.35]);

  // Scene 4: Full Editorial About Section
  const aboutOpacity = useTransform(scrollYProgress, [0.72, 0.78, 1.0], [0, 1, 1]);
  const aboutScale = useTransform(scrollYProgress, [0.72, 0.80], [0.96, 1.0]);

  // Manual jump to specific scene
  const handleJumpToScene = (sceneIdx) => {
    sound.playClick();
    setManualScene(sceneIdx);
    setActiveSceneIndex(sceneIdx);

    if (sceneIdx === 1) sound.playDoorOpen();
    if (sceneIdx === 2) sound.playMatrixChime();

    // Scroll container to corresponding percentage
    if (containerRef.current) {
      const containerTop = containerRef.current.offsetTop;
      const containerHeight = containerRef.current.offsetHeight - window.innerHeight;
      const targets = [0, 0.32, 0.58, 0.88];
      const targetScroll = containerTop + containerHeight * targets[sceneIdx];
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }

    setTimeout(() => setManualScene(null), 1000);
  };

  // Skip Intro straight to Scene 4 (About Profile)
  const handleSkipIntro = () => {
    sound.playClick();
    handleJumpToScene(3);
  };

  // Current active scene (either manual or scroll-driven)
  const currentScene = manualScene !== null ? manualScene : activeSceneIndex;

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${prefersReducedMotion ? 'min-h-screen' : 'h-[360vh] sm:h-[400vh]'} bg-[#070707] text-white`}
    >
      {/* STICKY FULL-VIEWPORT CINEMATIC STAGE */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">

        {/* TOP BAR OVERLAY: Scene Indicator & Quick Navigation */}
        <div className="absolute top-16 sm:top-20 left-0 right-0 z-30 px-4 sm:px-8 flex items-center justify-between pointer-events-none">
          {/* Left: Cinematic Chapter Stamp */}
          <div className="flex items-center space-x-2 pointer-events-auto">
            <span className="h-2 w-2 rounded-full bg-netflix-red animate-ping" />
            <span className="font-mono text-[10px] sm:text-xs tracking-widest text-neutral-400 uppercase">
              DEVFLEX CINEMATIC // {
                currentScene === 0 ? "SCENE 1: THE PORTAL REVEAL" :
                currentScene === 1 ? "SCENE 2: THE THRESHOLD" :
                currentScene === 2 ? "SCENE 3: THE CODE DIMENSION" :
                "SCENE 4: ARCHITECT & PHILOSOPHY"
              }
            </span>
          </div>

          {/* Right: Skip to About Button */}
          {currentScene < 3 && (
            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleSkipIntro}
              className="pointer-events-auto flex items-center space-x-2 px-3 py-1.5 rounded-full bg-black/60 hover:bg-neutral-900 border border-neutral-800 hover:border-netflix-red/60 text-xs font-mono text-neutral-300 hover:text-white transition-all backdrop-blur-md shadow-lg group"
            >
              <span>Skip to About</span>
              <ChevronRight className="w-3.5 h-3.5 text-netflix-red group-hover:translate-x-0.5 transition-transform" />
            </motion.button>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SCENE 1 & SCENE 2: THE PORTAL REVEAL & 3D DOOR OPENING                    */}
        {/* ========================================================================= */}
        <motion.div
          style={{
            scale: prefersReducedMotion ? 1 : portalScale,
            y: prefersReducedMotion ? 0 : portalY,
            opacity: prefersReducedMotion && currentScene > 1 ? 0 : portalOpacity,
            transformOrigin: '50% 48%'
          }}
          className={`absolute inset-0 z-10 w-full h-full pointer-events-none ${
            currentScene >= 3 && !prefersReducedMotion ? 'hidden' : 'block'
          }`}
        >
          {/* High-res Portal Composition matching user reference */}
          <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
            
            {/* Background: Textured Crimson Walls & Cobalt Staircase */}
            <img
              src="/assets/about_portal.jpg"
              alt="The Crimson and Cobalt Archway Portal"
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[1.03] contrast-[1.05]"
            />

            {/* Ambient Volumetric Blue Glow inside the Moorish Archway */}
            <div className="absolute top-[32%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[460px] sm:w-[480px] sm:h-[620px] rounded-t-full bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.7)_0%,rgba(0,85,255,0.45)_50%,transparent_75%)] blur-2xl pointer-events-none" />

            {/* 3D DOOR OPENING MECHANISM (Gothic scalloped double doors that swing inward in 3D perspective) */}
            <div
              className="absolute top-[22%] sm:top-[20%] left-1/2 -translate-x-1/2 w-[160px] sm:w-[220px] md:w-[260px] h-[280px] sm:h-[360px] md:h-[420px] pointer-events-none"
              style={{
                perspective: '1200px',
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Volumetric Blue Light eruption that flares out from behind the opening doors */}
              <motion.div
                style={{
                  opacity: prefersReducedMotion ? 0 : doorLightBloom,
                  scale: useTransform(scrollYProgress, [0.18, 0.42], [0.8, 1.8])
                }}
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#00f0ff_0%,#0066ff_45%,transparent_80%)] blur-xl pointer-events-none mix-blend-screen"
              />

              {/* Atmospheric Digital Light Beams radiating through the opening door cracks */}
              <motion.div
                style={{ opacity: prefersReducedMotion ? 0 : doorLightBloom }}
                className="absolute inset-x-[-40%] inset-y-[-20%] bg-[conic-gradient(from_90deg_at_50%_50%,rgba(0,240,255,0.4)_0deg,transparent_60deg,rgba(0,102,255,0.5)_180deg,transparent_240deg,rgba(0,240,255,0.4)_360deg)] mix-blend-color-dodge blur-lg animate-spin-slow"
              />

              {/* Left Door Leaf (Opens inward to the left) */}
              <motion.div
                style={{
                  rotateY: prefersReducedMotion ? 0 : doorRotateYLeft,
                  transformOrigin: 'left center'
                }}
                className="absolute left-0 top-0 w-1/2 h-full rounded-tl-[90px] border-r border-cyan-400/50 bg-gradient-to-r from-[#03112c]/95 via-[#06204c]/90 to-[#021028]/95 shadow-[inset_0_0_25px_rgba(0,150,255,0.4)] backdrop-blur-sm"
              >
                {/* Door carved filigree line */}
                <div className="absolute inset-2 sm:inset-3 rounded-tl-[80px] border border-cyan-500/30 opacity-60" />
                <div className="absolute top-1/2 right-2 w-1.5 h-6 rounded bg-cyan-400/80 shadow-[0_0_8px_#00f0ff]" />
              </motion.div>

              {/* Right Door Leaf (Opens inward to the right) */}
              <motion.div
                style={{
                  rotateY: prefersReducedMotion ? 0 : doorRotateYRight,
                  transformOrigin: 'right center'
                }}
                className="absolute right-0 top-0 w-1/2 h-full rounded-tr-[90px] border-l border-cyan-400/50 bg-gradient-to-l from-[#03112c]/95 via-[#06204c]/90 to-[#021028]/95 shadow-[inset_0_0_25px_rgba(0,150,255,0.4)] backdrop-blur-sm"
              >
                {/* Door carved filigree line */}
                <div className="absolute inset-2 sm:inset-3 rounded-tr-[80px] border border-cyan-500/30 opacity-60" />
                <div className="absolute top-1/2 left-2 w-1.5 h-6 rounded bg-cyan-400/80 shadow-[0_0_8px_#00f0ff]" />
              </motion.div>
            </div>

            {/* Red-Cloaked Silhouette on the Blue Stairs (stays until camera passes the threshold) */}
            <motion.div
              style={{
                opacity: prefersReducedMotion ? 0.9 : figureOpacity,
                scale: prefersReducedMotion ? 1 : figureScale,
                transformOrigin: 'bottom center'
              }}
              className="absolute bottom-[16%] sm:bottom-[18%] left-1/2 -translate-x-1/2 z-20 pointer-events-none flex flex-col items-center"
            >
              {/* Subtle back blue rim-lighting highlighting the crimson hood & shoulders */}
              <div className="w-14 sm:w-16 h-36 sm:h-44 relative">
                {/* Hood & Silhouette representation overlay blending with the wallpaper figure */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#b30710]/40 to-transparent blur-sm rounded-full" />
              </div>
            </motion.div>

            {/* Editorial Quotes & Text inspired by the User's Reference Screen */}
            <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 sm:p-12 md:p-16">
              
              {/* Left Editorial Text */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: currentScene === 0 ? 1 : 0.2, x: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-xs sm:max-w-sm mt-24 sm:mt-28 space-y-2 select-none"
              >
                <div className="flex items-center space-x-2 text-[10px] font-mono tracking-widest text-cyan-300 uppercase drop-shadow-[0_0_8px_rgba(0,229,255,0.8)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Between Fear and Freedom, There Is a Door</span>
                </div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-light text-white leading-tight drop-shadow-md">
                  Every journey outward is also a journey within
                </h2>
              </motion.div>

              {/* Right Editorial Text & Call to Action */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: currentScene === 0 ? 1 : 0.2, x: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-xs sm:max-w-sm ml-auto text-right space-y-3 mb-16 sm:mb-20 select-none"
              >
                <p className="text-xs sm:text-sm text-neutral-300 font-sans italic leading-relaxed drop-shadow">
                  "She crossed the threshold searching for a distant world, only to discover the one hidden inside herself."
                </p>
                <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-600/30 border border-cyan-400/60 text-cyan-200 text-[11px] font-mono tracking-wider backdrop-blur-md shadow-[0_0_15px_rgba(0,212,255,0.35)]">
                  <Compass className="w-3.5 h-3.5 animate-spin-slow text-cyan-400" />
                  <span>SCROLL DOWN TO ENTER</span>
                </div>
              </motion.div>

            </div>

          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* SCENE 3: THE CODE DIMENSION (User's Exact Grayscale Code Video Source)     */}
        {/* ========================================================================= */}
        <motion.div
          style={{
            opacity: prefersReducedMotion ? (currentScene === 2 ? 1 : 0) : codeVideoOpacity,
            scale: prefersReducedMotion ? 1 : codeVideoScale
          }}
          className={`absolute inset-0 z-20 w-full h-full pointer-events-none flex items-center justify-center bg-black overflow-hidden ${
            (currentScene < 1 || currentScene > 3) && !prefersReducedMotion ? 'hidden' : 'block'
          }`}
        >
          {/* Deep Cosmic Portal Backdrop with Radial Gradients */}
          <div className="absolute inset-0 bg-[#040814]" />
          
          {/* Glowing Radial Core: Electric Blue, Emerald Green, Crimson Red */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,229,255,0.35)_0%,rgba(0,255,136,0.18)_35%,rgba(229,9,20,0.25)_65%,#000000_100%)] pointer-events-none" />

          {/* User's Exact Code Dimension Video with Multi-Layered Cinematic Color Grading */}
          <div className="relative w-full max-w-2xl aspect-[3/4] sm:aspect-[4/5] flex items-center justify-center">
            
            {/* Base Video: High-contrast mix-blend screen removing black backdrop */}
            <video
              ref={videoRef}
              src="/assets/about_code_dimension.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain filter contrast-[135%] brightness-[125%] mix-blend-screen drop-shadow-[0_0_30px_rgba(0,229,255,0.85)]"
            />

            {/* Chromatic Overlay Layer 1: Electric Blue & Cyan Core Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/35 via-blue-600/25 to-transparent mix-blend-color-dodge pointer-events-none" />

            {/* Chromatic Overlay Layer 2: Emerald Green Neon Code Highlights */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,255,136,0.45)_0%,transparent_60%)] mix-blend-screen pointer-events-none" />

            {/* Chromatic Overlay Layer 3: Crimson Red Peripheral Aura */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,transparent_50%,rgba(229,9,20,0.45)_90%)] mix-blend-hard-light pointer-events-none" />

            {/* Chromatic Aberration Optical Split (Duplicate offset with red hue) */}
            <div className="absolute inset-0 translate-x-[2px] translate-y-[-1px] opacity-40 mix-blend-screen pointer-events-none filter hue-rotate-[140deg] contrast-125">
              <video
                src="/assets/about_code_dimension.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Matrix Floating Particle Glyphs */}
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 sm:p-12 z-30">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase bg-emerald-950/60 border border-emerald-500/40 px-2.5 py-1 rounded">
                // SYSTEM IDENT: PURVA BHADANGE
              </span>
              <span className="text-xs font-mono text-cyan-400/80 tracking-widest hidden sm:inline">
                STATUS: DECRYPTING DIGITAL ARCHITECTURE
              </span>
            </div>

            <div className="max-w-md space-y-1 bg-black/40 backdrop-blur-sm p-4 rounded-lg border border-cyan-500/20">
              <p className="font-mono text-[11px] text-cyan-300 tracking-wider">
                &gt; SYNTHESIZING INTELLIGENCE FROM MATHEMATICAL RIGOR...
              </p>
              <p className="font-mono text-[11px] text-emerald-400 tracking-wider">
                &gt; GRAPH REASONING &bull; AGENT SWARMS &bull; NEURAL DYNAMICS
              </p>
              <p className="font-mono text-[10px] text-neutral-400 tracking-widest uppercase">
                DISCOVER THE ARCHITECT BEHIND DEVFLEX
              </p>
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* SCENE 4: TRANSITION INTO FULL ABOUT PAGE SHOWCASE                         */}
        {/* ========================================================================= */}
        <motion.div
          style={{
            opacity: prefersReducedMotion ? (currentScene === 3 ? 1 : 0) : aboutOpacity,
            scale: prefersReducedMotion ? 1 : aboutScale
          }}
          className={`absolute inset-0 z-30 w-full h-full flex items-center justify-center bg-[#070707] px-4 sm:px-8 py-16 sm:py-20 overflow-y-auto ${
            currentScene < 2 && !prefersReducedMotion ? 'hidden pointer-events-none' : 'block pointer-events-auto'
          }`}
        >
          {/* Ambient Crimson Radial Backdrop */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[500px] bg-netflix-red/10 rounded-full blur-[160px] pointer-events-none" />

          {/* Main Editorial Container */}
          <div className="relative z-10 w-full max-w-6xl mx-auto my-auto space-y-8 sm:space-y-10">
            
            {/* Header Badge & Editorial Title */}
            <div className="text-center space-y-2 sm:space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-netflix-red/20 border border-netflix-red/40 text-[11px] font-mono tracking-widest text-netflix-red uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>DEVFLEX ORIGINAL // THE CREATOR</span>
              </div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-cinematic font-black tracking-tight text-white uppercase drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]">
                PURVA BHADANGE
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 font-sans tracking-wide max-w-2xl mx-auto">
                AI/ML Engineer &bull; Data Science Specialist &bull; Intelligent Systems Architect
              </p>
            </div>

            {/* Two-Column Editorial Card Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              
              {/* Left Column (5 Cols): Portrait Showcase & Verified Attributes */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#0e0e0e]/90 border border-neutral-800/80 p-5 sm:p-6 shadow-[0_10px_40px_rgba(0,0,0,0.8)] backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-netflix-red/15 rounded-full blur-3xl pointer-events-none" />

                {/* Portrait Frame */}
                <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden border border-neutral-700/60 group shadow-inner">
                  <img
                    src="/assets/hero_headroom.jpg"
                    alt="Purva Bhadange"
                    className="w-full h-full object-cover object-top filter brightness-[1.03] group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
                  
                  {/* Status Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                    <span className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-black/70 border border-neutral-700 text-neutral-200 backdrop-blur-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-mono text-[10px] tracking-wider uppercase">Open to Opportunities</span>
                    </span>
                    <span className="text-[10px] font-mono text-neutral-400">
                      Pune, India
                    </span>
                  </div>
                </div>

                {/* Quick Social & Portfolio Channels */}
                <div className="mt-5 pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <a
                      href="https://github.com/PurvaBhadange"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/60 text-neutral-300 hover:text-white transition-all hover:scale-105"
                      title="GitHub Profile"
                    >
                      <GitHubIcon className="w-4 h-4" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/60 text-neutral-300 hover:text-white transition-all hover:scale-105"
                      title="LinkedIn Profile"
                    >
                      <LinkedinIcon className="w-4 h-4" />
                    </a>
                  </div>

                  <button
                    onClick={onOpenResume}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-medium text-neutral-200 hover:text-white transition-all"
                  >
                    <FileText className="w-3.5 h-3.5 text-netflix-red" />
                    <span>View Resume</span>
                  </button>
                </div>
              </div>

              {/* Right Column (7 Cols): Engineering Pillars & Philosophy */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                
                {/* Philosophy Statement */}
                <div className="p-6 rounded-2xl bg-[#0e0e0e]/90 border border-neutral-800/80 backdrop-blur-md relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-netflix-red" />
                  <p className="font-serif italic text-base sm:text-lg text-neutral-200 leading-relaxed pl-2">
                    "Turning Data into Intelligence and Ideas into Intelligent Solutions. I architect systems that bridge mathematical machine learning rigor with responsive, cinema-grade human interfaces."
                  </p>
                </div>

                {/* The 4 Engineering Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  
                  {/* Pillar 1 */}
                  <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-netflix-red/40 transition-all group">
                    <div className="flex items-center space-x-2 text-netflix-red font-semibold text-xs mb-1.5">
                      <Brain className="w-4 h-4" />
                      <span>1. AI / ML Engineering</span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Deep learning, computer vision, graph neural networks, and high-precision fraud detection (PRISM FalkorDB & XGBoost).
                    </p>
                  </div>

                  {/* Pillar 2 */}
                  <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-red-400/40 transition-all group">
                    <div className="flex items-center space-x-2 text-red-400 font-semibold text-xs mb-1.5">
                      <Database className="w-4 h-4" />
                      <span>2. Data Science</span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Statistical hypothesis testing, multivariate analysis, chemical reactor yield prediction, and actionable decision pipelines.
                    </p>
                  </div>

                  {/* Pillar 3 */}
                  <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-blue-400/40 transition-all group">
                    <div className="flex items-center space-x-2 text-blue-400 font-semibold text-xs mb-1.5">
                      <Code className="w-4 h-4" />
                      <span>3. Software Architecture</span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Full-stack engineering with React, FastAPI, WebSocket streaming, low-latency audio pipelines, and Dockerized microservices.
                    </p>
                  </div>

                  {/* Pillar 4 */}
                  <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-amber-400/40 transition-all group">
                    <div className="flex items-center space-x-2 text-amber-400 font-semibold text-xs mb-1.5">
                      <ShieldCheck className="w-4 h-4" />
                      <span>4. Agentic AI & Swarms</span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Autonomous research swarms, LangGraph multi-agent orchestration, sub-second conversational voice RAG (EchoSeek).
                    </p>
                  </div>

                </div>

                {/* Key Metrics Ribbon */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#0b0b0b] border border-neutral-800/80 text-center">
                  <div>
                    <span className="block text-xl sm:text-2xl font-bold font-mono text-white">10+</span>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Shipped Projects</span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-bold font-mono text-netflix-red">99%</span>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">AML Precision</span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-bold font-mono text-cyan-400">&lt;500ms</span>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Voice Latency</span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-bold font-mono text-emerald-400">100%</span>
                    <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Open Source</span>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    onClick={() => {
                      sound.playClick();
                      onExploreProjects?.();
                    }}
                    className="flex-1 min-w-[180px] flex items-center justify-center space-x-2 rounded-xl bg-netflix-red hover:bg-netflix-darkRed text-white py-3 px-6 font-semibold text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(229,9,20,0.4)] hover:shadow-[0_0_30px_rgba(229,9,20,0.7)] hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Explore All Projects</span>
                  </button>

                  <button
                    onClick={() => {
                      sound.playClick();
                      handleJumpToScene(0);
                    }}
                    className="flex items-center space-x-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700/80 text-neutral-300 hover:text-white py-3 px-4 text-xs font-mono transition-all"
                    title="Replay Portal Sequence"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Replay Portal</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* BOTTOM TIMELINE CONTROLLER: 4 Scene Dots & Scroll Indicator               */}
        {/* ========================================================================= */}
        <div className="relative z-30 w-full px-4 sm:px-8 pb-3 sm:pb-4 flex items-center justify-between pointer-events-none">
          
          {/* Left: Cinematic Audio status */}
          <div className="hidden sm:flex items-center space-x-2 text-[10px] font-mono text-neutral-500">
            <Volume2 className="w-3.5 h-3.5 text-neutral-400" />
            <span>STEREO CINEMATIC AUDIO ENABLED</span>
          </div>

          {/* Center: Interactive 4-Scene Selector Pills */}
          <div className="pointer-events-auto flex items-center space-x-2 sm:space-x-3 px-3 py-1.5 rounded-full bg-black/60 border border-neutral-800/80 backdrop-blur-md mx-auto sm:mx-0 shadow-lg">
            {[
              { label: '1. Portal', desc: 'The Reveal' },
              { label: '2. Threshold', desc: 'The Door Opens' },
              { label: '3. Dimension', desc: 'The Code Matrix' },
              { label: '4. Architect', desc: 'About Purva' }
            ].map((scene, idx) => {
              const isActive = currentScene === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleJumpToScene(idx)}
                  className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider transition-all ${
                    isActive
                      ? 'bg-netflix-red text-white font-bold shadow-[0_0_12px_rgba(229,9,20,0.8)]'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white' : 'bg-neutral-600'}`} />
                  <span>{scene.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Scroll down clue */}
          <div className="hidden md:flex items-center space-x-1.5 text-[10px] font-mono text-neutral-500">
            <span>SCROLL TO ADVANCE</span>
            <ArrowDown className="w-3 h-3 text-neutral-400 animate-bounce" />
          </div>

        </div>

      </div>
    </div>
  );
}
