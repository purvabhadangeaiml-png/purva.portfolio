import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { X, Play, ThumbsUp, Volume2, VolumeX, ArrowLeft, ExternalLink } from 'lucide-react';
import { sound } from '../utils/soundEffects';
import { PROJECTS } from '../data/projectsData';
import { EASE_OUT, EASE_CINEMA, INSTANT_TRANSITION } from '../utils/transitions';

// Official GitHub Icon Component
function GitHubIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function ProjectDetailModal({
  project,
  originMeta = null,
  isOpen,
  onClose,
  onSelectProject,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState(project);
  const [isLiked, setIsLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const headerPosterRef = useRef(null);
  const headerImgRef = useRef(null);
  const activeAnimRef = useRef(null);
  const closeTimerRef = useRef(null);

  const cancelPendingAnimations = useCallback(() => {
    if (activeAnimRef.current) {
      try {
        activeAnimRef.current.cancel();
      } catch { }
      activeAnimRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    setActiveProject(project);
    setIsClosing(false);
    cancelPendingAnimations();
  }, [project, isOpen, cancelPendingAnimations]);

  const restoreScrollAndCarousel = useCallback(() => {
    if (!originMeta) return;
    if (originMeta.trackEl && typeof originMeta.trackScrollLeft === 'number') {
      originMeta.trackEl.scrollLeft = originMeta.trackScrollLeft;
    }
    if (typeof originMeta.windowScrollY === 'number' && typeof window !== 'undefined') {
      window.scrollTo({ top: originMeta.windowScrollY, behavior: 'auto' });
    }
  }, [originMeta]);

  const handleClose = useCallback(() => {
    if (isClosing) {
      cancelPendingAnimations();
      restoreScrollAndCarousel();
      onClose?.();
      return;
    }

    restoreScrollAndCarousel();

    if (prefersReducedMotion || !activeProject) {
      cancelPendingAnimations();
      onClose?.();
      return;
    }

    const headerBox = headerPosterRef.current;
    const headerImg = headerImgRef.current;
    const cardPoster =
      typeof document !== 'undefined'
        ? document.querySelector(`[data-project-poster-box="${activeProject.id}"]`)
        : null;

    const cardRect = cardPoster ? cardPoster.getBoundingClientRect() : null;
    const headerRect = headerBox ? headerBox.getBoundingClientRect() : null;
    const canFlipBack = Boolean(
      headerBox &&
        headerImg &&
        headerImg.complete &&
        headerImg.naturalWidth > 0 &&
        headerRect &&
        headerRect.width > 0 &&
        cardRect &&
        cardRect.width > 0 &&
        cardRect.bottom > 0 &&
        cardRect.top < window.innerHeight
    );

    setIsClosing(true);

    if (canFlipBack && typeof headerBox.animate === 'function') {
      const dx = cardRect.left + cardRect.width / 2 - (headerRect.left + headerRect.width / 2);
      const dy = cardRect.top + cardRect.height / 2 - (headerRect.top + headerRect.height / 2);
      const sx = cardRect.width / headerRect.width;
      const sy = cardRect.height / headerRect.height;

      activeAnimRef.current = headerBox.animate(
        [
          { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
          { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`, opacity: 0.25 },
        ],
        { duration: 200, easing: 'cubic-bezier(0, 0, 0.2, 1)', fill: 'forwards' }
      );
      closeTimerRef.current = setTimeout(() => {
        onClose?.();
      }, 200);
    } else {
      closeTimerRef.current = setTimeout(() => {
        onClose?.();
      }, 120);
    }
  }, [isClosing, cancelPendingAnimations, restoreScrollAndCarousel, prefersReducedMotion, activeProject, onClose]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      cancelPendingAnimations();
    };
  }, [isOpen, handleClose, cancelPendingAnimations]);

  // Expand poster into detail header via pure GPU FLIP only when artwork is ready & both positions known
  useLayoutEffect(() => {
    if (!isOpen || !activeProject || prefersReducedMotion) return undefined;

    const headerBox = headerPosterRef.current;
    const headerImg = headerImgRef.current;
    const originRect = originMeta?.originRect;

    const artworkReady = Boolean(headerImg && headerImg.complete && headerImg.naturalWidth > 0);
    if (!headerBox || !originRect || !artworkReady || typeof headerBox.animate !== 'function') {
      return undefined;
    }

    const targetRect = headerBox.getBoundingClientRect();
    if (targetRect.width <= 0 || targetRect.height <= 0) return undefined;

    const dx = originRect.left + originRect.width / 2 - (targetRect.left + targetRect.width / 2);
    const dy = originRect.top + originRect.height / 2 - (targetRect.top + targetRect.height / 2);
    const sx = originRect.width / targetRect.width;
    const sy = originRect.height / targetRect.height;

    const anim = headerBox.animate(
      [
        { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`, opacity: 0.92 },
        { transform: 'translate3d(0, 0, 0) scale(1, 1)', opacity: 1 },
      ],
      { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'none' }
    );
    activeAnimRef.current = anim;

    return () => {
      try {
        anim.cancel();
      } catch { }
      if (activeAnimRef.current === anim) activeAnimRef.current = null;
    };
  }, [isOpen, activeProject?.id, originMeta, prefersReducedMotion]);

  if (!isOpen || !activeProject) return null;

  // Related projects for "More Like This"
  const moreLikeThis = PROJECTS.filter((p) => p.id !== activeProject.id).slice(0, 6);

  const handleSwitchProject = (newProj) => {
    sound.playClick();
    cancelPendingAnimations();
    setActiveProject(newProj);
    onSelectProject?.(newProj, originMeta);
    const modalBody = document.getElementById('netflix-modal-body');
    if (modalBody) modalBody.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: isClosing ? 0 : 1 }}
      transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: isClosing ? 0.16 : 0.18, ease: EASE_OUT }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 overflow-hidden select-none"
      onClick={handleClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: originMeta?.originRect ? 1 : 0, y: originMeta?.originRect ? 0 : 4 }}
        animate={{ opacity: isClosing ? 0 : 1, y: 0 }}
        transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.2, ease: EASE_OUT }}
        className="relative w-full max-w-4xl h-[92vh] max-h-[950px] flex flex-col rounded-xl bg-[#181818] border border-neutral-800 shadow-[0_25px_70px_rgba(0,0,0,0.98)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-left Back control + Top-right Close button */}
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            handleClose();
          }}
          aria-label="Back to projects"
          className="absolute top-4 left-4 z-40 inline-flex items-center space-x-1.5 rounded-full bg-[#181818]/90 px-3 py-1.5 text-xs font-medium text-neutral-200 hover:bg-neutral-800 hover:text-white transition-colors border border-neutral-700 shadow-md cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            handleClose();
          }}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-40 flex h-9 w-9 items-center justify-center rounded-full bg-[#181818]/90 text-white hover:bg-neutral-800 hover:scale-105 transition-transform border border-neutral-700 shadow-md cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* SCROLLABLE MODAL CONTAINER */}
        <div id="netflix-modal-body" className="flex-1 overflow-y-auto overflow-x-hidden text-neutral-300">

          {/* 1. TOP CINEMATIC BILLBOARD BANNER */}
          <div
            ref={headerPosterRef}
            style={{ transformOrigin: 'center center' }}
            className="relative aspect-[16/9] sm:h-[400px] w-full overflow-hidden bg-black"
          >
            <img
              ref={headerImgRef}
              src={activeProject.image}
              alt={activeProject.title}
              className="w-full h-full object-cover object-center filter brightness-[0.95]"
            />
              {/* Cinematic Netflix Gradient Fade */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/30 to-transparent pointer-events-none" />

              {/* Banner Foreground Controls */}
              <div className="absolute bottom-6 left-6 right-6 z-20 space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold font-sans uppercase bg-netflix-red text-white shadow-md">
                    {activeProject.badge || 'DEVFLEX ORIGINAL'}
                  </span>
                  {activeProject.liveDemo ? (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase bg-green-950/90 border border-green-500/70 text-green-300">
                      LIVE HOSTED
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase bg-amber-950/90 border border-amber-500/70 text-amber-300">
                      RESEARCH REPO
                    </span>
                  )}
                </div>
                
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-cinematic text-white drop-shadow-xl tracking-wide">
                  {activeProject.title}
                </h2>

                <p className="text-xs sm:text-sm text-neutral-200 font-sans max-w-xl drop-shadow line-clamp-2">
                  {activeProject.tagline || activeProject.description}
                </p>

                {/* Banner Actions Bar (DEDICATED BUTTONS, NO DUPLICATES) */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center space-x-3">
                    
                    {/* CASE A: PROJECT HAS LIVE DEMO */}
                    {activeProject.liveDemo ? (
                      <>
                        <a
                          href={activeProject.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sound.playClick()}
                          className="flex items-center space-x-2 rounded-md bg-white px-6 py-2.5 text-xs sm:text-sm font-bold text-black hover:bg-neutral-200 transition-all hover:scale-105 active:scale-95 shadow-lg"
                        >
                          <Play className="w-4 h-4 fill-black" />
                          <span>Launch Live Demo</span>
                        </a>

                        <a
                          href={activeProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sound.playClick()}
                          className="flex items-center space-x-2 rounded-md border border-neutral-500 bg-neutral-900/80 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:border-white hover:bg-neutral-800 transition-all hover:scale-105"
                        >
                          <GitHubIcon className="w-4 h-4 fill-white" />
                          <span>GitHub Code</span>
                        </a>
                      </>
                    ) : (
                      /* CASE B: PROJECT IS CODEBASE ONLY (PRISM, Chemical Reactor, Globetrotter) */
                      <>
                        <a
                          href={activeProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sound.playClick()}
                          className="flex items-center space-x-2 rounded-md bg-white px-6 py-2.5 text-xs sm:text-sm font-bold text-black hover:bg-neutral-200 transition-all hover:scale-105 active:scale-95 shadow-lg"
                        >
                          <GitHubIcon className="w-4 h-4 fill-black" />
                          <span>View GitHub Repository</span>
                        </a>

                        <span className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-2 rounded-md border border-neutral-700/80 bg-neutral-900/70 text-xs text-neutral-400 font-mono">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                          <span>Engine / Notebook (No Hosted UI)</span>
                        </span>
                      </>
                    )}

                    {/* Star / Like Button */}
                    <button
                      onClick={() => {
                        sound.playClick();
                        setIsLiked(!isLiked);
                      }}
                      title="Star Project"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-400/80 bg-neutral-900/70 text-white hover:border-white hover:bg-neutral-800 transition-all hover:scale-105"
                    >
                      <ThumbsUp className={`w-4 h-4 ${isLiked ? 'text-netflix-red fill-netflix-red' : ''}`} />
                    </button>
                  </div>

                  {/* Audio ambient toggle */}
                  <button
                    onClick={() => {
                      const muted = sound.toggleMute();
                      setIsMuted(muted);
                    }}
                    title={isMuted ? "Unmute" : "Mute Audio"}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-400/80 bg-neutral-900/70 text-neutral-300 hover:text-white transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>

              </div>
            </div>

            {/* 2. DETAILED METADATA & ARCHITECTURE CONTENT */}
            <div className="p-6 sm:p-8 space-y-8">
              
              {/* Row: Overview & Metadata Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                
                {/* Left 2 Columns: Core Narrative */}
                <div className="md:col-span-2 space-y-4">
                  {/* Badges line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-green-400 font-bold font-mono text-sm">
                      {activeProject.matchScore}
                    </span>
                    <span className="px-1.5 py-0.5 rounded border border-neutral-600 text-neutral-300">
                      {activeProject.year || '2026'}
                    </span>
                    <span className="px-1.5 py-0.5 rounded border border-neutral-600 text-neutral-300">
                      HD
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300">
                      {activeProject.duration}
                    </span>
                    {activeProject.liveDemo && (
                      <span className="px-2 py-0.5 rounded bg-green-950/80 border border-green-500/70 text-green-300 text-[10px] font-bold">
                        LIVE APP ACTIVE
                      </span>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-neutral-100 font-sans leading-relaxed">
                    {activeProject.description}
                  </p>

                  {/* Problem & Approach */}
                  <div className="space-y-3 pt-2 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-lg bg-neutral-900/60 border border-neutral-800">
                      <h4 className="font-bold text-netflix-red font-mono uppercase text-xs mb-1">
                        Problem Statement:
                      </h4>
                      <p className="text-neutral-300 leading-relaxed font-sans">
                        {activeProject.problemStatement}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-neutral-900/60 border border-neutral-800">
                      <h4 className="font-bold text-green-400 font-mono uppercase text-xs mb-1">
                        Engineering Approach:
                      </h4>
                      <p className="text-neutral-300 leading-relaxed font-sans">
                        {activeProject.approach}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Technical Metadata Sidebar */}
                <div className="space-y-4 text-xs font-sans border-t md:border-t-0 md:border-l border-neutral-800 md:pl-6">
                  
                  {/* Live URL Link (If Available) */}
                  {activeProject.liveDemo ? (
                    <div>
                      <span className="text-neutral-500 block">Live Application:</span>
                      <a
                        href={activeProject.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:text-green-300 hover:underline flex items-center gap-1 font-mono text-[11px] mt-1 break-all"
                      >
                        <span>{activeProject.liveDemo.replace('https://', '')}</span>
                        <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                      </a>
                    </div>
                  ) : (
                    <div>
                      <span className="text-neutral-500 block">Deployment Type:</span>
                      <span className="text-amber-400/90 font-mono text-[11px] mt-0.5 block">
                        Open-Source Algorithm / CLI Engine
                      </span>
                    </div>
                  )}

                  {/* GitHub Link (Always Single & Dedicated) */}
                  <div>
                    <span className="text-neutral-500 block">GitHub Repository:</span>
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-netflix-red hover:underline flex items-center gap-1 font-mono text-[11px] mt-1 break-all"
                    >
                      <span>{activeProject.github.replace('https://github.com/', '')}</span>
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                    </a>
                  </div>

                  <div>
                    <span className="text-neutral-500 block">Domain:</span>
                    <span className="text-neutral-200 font-medium">{activeProject.category}</span>
                  </div>

                  <div>
                    <span className="text-neutral-500 block">Core Technologies:</span>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {activeProject.technologies.map((t, idx) => (
                        <span key={idx} className="px-1.5 py-0.5 rounded bg-neutral-900 text-[10px] font-mono text-neutral-300 border border-neutral-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* 3. ARCHITECTURE HIGHLIGHTS (Styled like Netflix Episodes list) */}
              <div className="space-y-4 pt-4 border-t border-neutral-800">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg sm:text-xl font-bold font-sans text-white">
                    Architecture Highlights & Modules
                  </h3>
                  <span className="text-xs font-mono text-neutral-400">
                    {activeProject.highlights ? activeProject.highlights.length : 3} Technical Modules
                  </span>
                </div>

                {/* Numbered Netflix Episode Rows */}
                <div className="space-y-3">
                  {(activeProject.highlights || [
                    "High-throughput asynchronous data processing pipeline",
                    "Custom machine learning evaluation and explainability module",
                    "Production containerization and responsive user dashboard"
                  ]).map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg bg-neutral-900/40 hover:bg-neutral-900/90 border border-neutral-800/80 transition-colors"
                    >
                      {/* Episode Number */}
                      <span className="text-xl sm:text-2xl font-bold font-mono text-neutral-500 w-6 text-center">
                        {idx + 1}
                      </span>

                      {/* Episode Thumbnail */}
                      <div className="relative w-full sm:w-36 aspect-[16/9] rounded overflow-hidden bg-black flex-shrink-0">
                        <img
                          src={activeProject.image}
                          alt={highlight}
                          className="w-full h-full object-cover object-center filter brightness-[0.9]"
                        />
                      </div>

                      {/* Episode Info */}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-white font-sans">
                            {highlight}
                          </h4>
                          <span className="text-xs font-mono text-netflix-red font-semibold">
                            {activeProject.metrics && activeProject.metrics[idx]
                              ? activeProject.metrics[idx].value
                              : 'Production Ready'}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                          {activeProject.metrics && activeProject.metrics[idx]
                            ? `${activeProject.metrics[idx].label}: ${activeProject.metrics[idx].value}`
                            : 'Engineered for resilience, low latency and scalable inference.'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. MORE LIKE THIS (Exact Netflix 3-Column Grid) */}
              <div className="space-y-4 pt-6 border-t border-neutral-800">
                <h3 className="text-lg sm:text-xl font-bold font-sans text-white">
                  More Like This
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {moreLikeThis.map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => handleSwitchProject(proj)}
                      className="group/card rounded-lg overflow-hidden bg-[#222222] border border-neutral-800 hover:border-neutral-700 transition-all cursor-pointer flex flex-col justify-between"
                    >
                      {/* Top Thumbnail */}
                      <div className="relative aspect-[16/9] w-full bg-black overflow-hidden">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover object-center group-hover/card:scale-105 transition-transform duration-500"
                        />
                        {/* Top-right live badge */}
                        {proj.liveDemo && (
                          <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-green-950/90 border border-green-500/70 text-green-300">
                            LIVE
                          </span>
                        )}
                        {/* Bottom-left badge */}
                        <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded text-[8px] font-bold font-sans uppercase bg-netflix-red text-white">
                          {proj.badge || 'DEVFLEX ORIGINAL'}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-xs">
                            <span className="text-green-400 font-bold font-mono">
                              {proj.matchScore}
                            </span>
                            <span className="px-1 py-0.2 rounded border border-neutral-600 text-[9px] text-neutral-400">
                              AI/ML
                            </span>
                            <span className="text-neutral-400 text-[10px]">
                              {proj.year || '2026'}
                            </span>
                          </div>

                          <span className="text-xs text-netflix-red font-semibold opacity-0 group-hover/card:opacity-100 transition-opacity">
                            View &rarr;
                          </span>
                        </div>

                        {/* Title & Description */}
                        <div>
                          <h4 className="text-sm font-bold text-white font-cinematic mb-1">
                            {proj.title}
                          </h4>
                          <p className="text-[11px] text-neutral-400 font-sans leading-relaxed line-clamp-2">
                            {proj.tagline || proj.description}
                          </p>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* 5. ABOUT THIS PROJECT FOOTER */}
              <div className="pt-6 border-t border-neutral-800 space-y-2 text-xs text-neutral-400">
                <h4 className="text-sm font-bold text-white uppercase font-sans tracking-wide">
                  About {activeProject.title}
                </h4>
                <div className="space-y-1">
                  <p><span className="text-neutral-500">Lead Developer:</span> Purva Bhadange (AI/ML Engineer)</p>
                  <p><span className="text-neutral-500">Architecture Category:</span> {activeProject.category}</p>
                  <p><span className="text-neutral-500">All Technologies:</span> {activeProject.technologies.join(', ')}</p>
                  <p><span className="text-neutral-500">Source Repository:</span> <a href={activeProject.github} target="_blank" rel="noopener noreferrer" className="text-netflix-red underline">{activeProject.github}</a></p>
                  {activeProject.liveDemo && (
                    <p><span className="text-neutral-500">Live Application:</span> <a href={activeProject.liveDemo} target="_blank" rel="noopener noreferrer" className="text-green-400 underline">{activeProject.liveDemo}</a></p>
                  )}
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </motion.div>
  );
}
