import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectRow, { QuoteCard } from './ProjectRow';
import ProjectDetailModal from './ProjectDetailModal';
import { PROJECTS, MY_PROJECTS, MORE_PROJECTS } from '../data/projectsData';
import { sound } from '../utils/soundEffects';
import { EASE_OUT, INSTANT_TRANSITION } from '../utils/transitions';

// ─── GitHub Icon ────────────────────────────────────────────────────────────
function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

// ─── Netflix-style Progress Dot Indicators ───────────────────────────────────
function ProgressDots({ total, current, onSelect }) {
  return (
    <div className="flex items-center space-x-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          aria-label={`Go to project ${i + 1}`}
          className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${i === current
            ? 'w-6 bg-netflix-red shadow-[0_0_6px_rgba(229,9,20,0.8)]'
            : 'w-2 bg-neutral-600 hover:bg-neutral-400'
            }`}
        />
      ))}
    </div>
  );
}

// ─── Thin Countdown Progress Bar ─────────────────────────────────────────────
function CountdownBar({ duration, running, resetKey }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-black/40 overflow-hidden z-30">
      <motion.div
        key={resetKey}
        className="h-full bg-netflix-red/80 origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: running ? 1 : 0 }}
        transition={{ duration: duration / 1000, ease: 'linear' }}
      />
    </div>
  );
}

// ─── Main Billboard Slide ─────────────────────────────────────────────────────
function BillboardSlide({ project, onExplore, prefersReducedMotion }) {
  const billboardImgRef = useRef(null);

  const handleExploreClick = () => {
    const imgEl = billboardImgRef.current;
    const isReady = Boolean(imgEl && imgEl.complete && imgEl.naturalWidth > 0);
    const rect = imgEl ? imgEl.getBoundingClientRect() : null;
    const originRect =
      isReady && rect && rect.width > 0 && rect.height > 0
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null;

    onExplore(project, {
      originRect,
      originCardId: null,
      trackEl: null,
      trackScrollLeft: 0,
      windowScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
    });
  };

  return (
    <motion.div
      key={project.id}
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.45, ease: 'easeInOut' }}
      className="absolute inset-0"
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          ref={billboardImgRef}
          key={project.id + '-img'}
          src={project.image}
          alt={project.title}
          initial={prefersReducedMotion ? false : { scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 6, ease: 'easeOut' }}
          className="w-full h-full object-cover object-center filter brightness-[0.82]"
        />
        {/* Left-to-right cinematic fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/55 to-transparent pointer-events-none" />
        {/* Bottom fade into page */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent pointer-events-none" />
        {/* Top vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="absolute bottom-7 sm:bottom-8 lg:bottom-10 left-4 sm:left-10 lg:left-12 right-4 sm:right-12 z-20 max-w-2xl">
        <motion.div
          key={project.id + '-content'}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.22, ease: EASE_OUT }}
          className="space-y-2.5 sm:space-y-4"
        >
          {/* Badge row */}
          <div className="flex items-center space-x-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase">
            <span className="h-2 w-2 rounded-full bg-netflix-red animate-pulse flex-shrink-0" />
            <span className="text-netflix-red">FEATURED DEVFLEX ORIGINAL</span>
            <span className="text-neutral-500">•</span>
            <span className="text-green-400">{project.matchScore}</span>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-cinematic font-bold text-white drop-shadow-xl tracking-wide leading-tight">
            {project.title}
          </h2>

          {/* Description */}
          <p className="text-xs sm:text-sm md:text-base text-neutral-300 font-sans leading-relaxed line-clamp-2 sm:line-clamp-3 drop-shadow max-w-xl">
            {project.description}
          </p>

          {/* Metric tags — dynamic from project data */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 pt-0.5 text-[10px] sm:text-[11px] font-mono text-neutral-300">
            {(project.metrics || []).slice(0, 3).map((m, i) => (
              <span
                key={i}
                className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-black/60 border backdrop-blur-sm ${i === 2
                  ? 'hidden sm:inline-block border-netflix-red/50 text-netflix-red font-semibold'
                  : 'border-neutral-700/80'
                  }`}
              >
                {m.label}: {m.value}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 pt-1">
            <button
              onClick={handleExploreClick}
              className="flex items-center space-x-2 rounded-lg bg-white px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold text-black hover:bg-neutral-200 transition-all hover:scale-105 active:scale-95 shadow-lg"
            >
              <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-black" />
              <span>Explore Project</span>
            </button>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="flex items-center space-x-1.5 sm:space-x-2 rounded-lg border border-neutral-600 bg-black/60 backdrop-blur-sm px-3.5 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white hover:border-white hover:bg-white/10 transition-all active:scale-95"
              >
                <GitHubIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>GitHub Repository</span>
              </a>
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClick()}
                className="flex items-center space-x-1.5 sm:space-x-2 rounded-lg border border-green-600/70 bg-green-950/40 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-3 text-xs font-semibold text-green-300 hover:border-green-400 hover:bg-green-900/40 transition-all active:scale-95"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── Auto-Rotating Netflix Hero Billboard ────────────────────────────────────
const ROTATION_INTERVAL = 5000; // 5 seconds

function NetflixHeroBillboard({ onExplore, prefersReducedMotion }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [barKey, setBarKey] = useState(0);
  const timerRef = useRef(null);

  const goTo = useCallback((idx) => {
    setCurrentIdx(idx);
    setBarKey((k) => k + 1);
  }, []);

  const goNext = useCallback(() => {
    goTo((prev) => (prev + 1) % PROJECTS.length);
  }, [goTo]);

  const goPrev = useCallback(() => {
    setCurrentIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
    setBarKey((k) => k + 1);
  }, []);

  // Auto-rotate
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % PROJECTS.length);
      setBarKey((k) => k + 1);
    }, ROTATION_INTERVAL);
    return () => clearInterval(timerRef.current);
  }, [paused]);

  const project = PROJECTS[currentIdx];

  return (
    <section
      className="relative w-full max-w-7xl mx-auto flex-1 min-h-0 flex flex-col"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient red glow */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-netflix-red/20 via-transparent to-netflix-red/10 blur-2xl opacity-60 pointer-events-none" />

      {/* Billboard container */}
      <div className="relative flex-1 min-h-0 rounded-2xl overflow-hidden bg-[#121212] border border-neutral-800 shadow-[0_20px_60px_rgba(0,0,0,0.95),0_0_35px_rgba(229,9,20,0.15)]">
        {/* Responsive height canvas filling remaining screen height */}
        <div className="relative h-[430px] sm:h-[460px] lg:h-full w-full">
          <AnimatePresence mode="wait">
            <BillboardSlide
              key={project.id}
              project={project}
              onExplore={onExplore}
              prefersReducedMotion={prefersReducedMotion}
            />
          </AnimatePresence>

          {/* ── Left / Right Nav Arrows (top-left on mobile so they never overlap text) ── */}
          <button
            onClick={() => { sound.playClick(); goPrev(); }}
            aria-label="Previous project"
            className="absolute top-3.5 left-3.5 sm:top-1/2 sm:-translate-y-1/2 sm:left-3 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 border border-neutral-700/80 text-white hover:bg-black hover:border-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 backdrop-blur-sm"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={() => { sound.playClick(); goNext(); }}
            aria-label="Next project"
            className="absolute top-3.5 left-14 sm:left-auto sm:top-1/2 sm:-translate-y-1/2 sm:right-3 z-30 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/70 border border-neutral-700/80 text-white hover:bg-black hover:border-white flex items-center justify-center transition-all hover:scale-110 active:scale-95 backdrop-blur-sm"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* ── Project counter top-right ── */}
          <div className="absolute top-4 right-4 z-30 flex items-center space-x-2">
            <span className="text-[11px] font-mono text-neutral-400 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm border border-neutral-700/60">
              {String(currentIdx + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            {/* Pause indicator */}
            {paused && (
              <span className="text-[9px] font-mono text-neutral-500 bg-black/60 px-2 py-0.5 rounded">
                PAUSED
              </span>
            )}
          </div>

          {/* ── Progress Dots ── */}
          <div className="absolute bottom-5 right-6 z-30">
            <ProgressDots
              total={PROJECTS.length}
              current={currentIdx}
              onSelect={(i) => { sound.playClick(); goTo(i); }}
            />
          </div>

          {/* ── Countdown bar at very bottom of billboard ── */}
          <CountdownBar
            duration={ROTATION_INTERVAL}
            running={!paused}
            resetKey={barKey}
          />
        </div>
      </div>
    </section>
  );
}

// ─── Main ProjectsPage ────────────────────────────────────────────────────────
export default function ProjectsPage({
  selectedProject: externalSelected,
  originMeta: externalOriginMeta,
  onSelectProject: externalOnSelect,
  onCloseProject: externalOnClose,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [internalSelected, setInternalSelected] = useState(null);
  const [internalOriginMeta, setInternalOriginMeta] = useState(null);
  const selectedProject = externalSelected !== undefined ? externalSelected : internalSelected;
  const originMeta = externalOriginMeta !== undefined ? externalOriginMeta : internalOriginMeta;

  const handleSelectProject = (project, meta = null) => {
    sound.playClick();
    if (externalOnSelect) {
      externalOnSelect(project, meta);
    } else {
      setInternalOriginMeta(meta);
      setInternalSelected(project);
    }
  };

  const handleCloseProject = () => {
    if (externalOnClose) {
      externalOnClose();
    } else {
      setInternalSelected(null);
      setInternalOriginMeta(null);
    }
  };

  return (
    <div className="relative bg-[#080808] text-white select-none overflow-x-hidden">

      {/* SCREEN 1: CHAPTER INTRO + AUTO-ROTATING HERO BILLBOARD (Fits 1 viewport below navbar) */}
      <div className="lg:h-[calc(100dvh-var(--nav-height,64px))] lg:min-h-[580px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-5 sm:pt-5 sm:pb-6 flex flex-col justify-between gap-3 sm:gap-4">
        {/* 1. CHAPTER INTRO */}
        <section className="relative text-center shrink-0">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={prefersReducedMotion ? INSTANT_TRANSITION : { duration: 0.22, ease: EASE_OUT }}
            className="space-y-1.5 sm:space-y-2"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-0.5 rounded-full bg-netflix-red/15 border border-netflix-red/30 text-netflix-red text-[11px] font-mono font-bold tracking-widest uppercase">
              <span>CHAPTER 02 &bull; THE COLLECTION</span>
            </div>

            <h1 className="metallic-title font-cinematic font-bold text-2xl sm:text-4xl lg:text-[44px] leading-tight tracking-wider uppercase">
              ENGINEERED TO MAKE AN IMPACT.
            </h1>

            <p className="max-w-2xl mx-auto font-serif italic text-neutral-300 text-xs sm:text-sm md:text-base leading-snug">
              "Ideas transformed into intelligent systems. Explore the work, the experiments and the engineering behind them."
            </p>
          </motion.div>
        </section>

        {/* 2. AUTO-ROTATING NETFLIX HERO BILLBOARD */}
        <NetflixHeroBillboard onExplore={handleSelectProject} prefersReducedMotion={prefersReducedMotion} />
      </div>

      {/* SCREEN 2: PROJECT ROWS (MY PROJECTS + MORE PROJECTS fit cleanly in 1 viewport below navbar) */}
      <section className="relative lg:min-h-[calc(100dvh-var(--nav-height,64px))] flex flex-col justify-center gap-3 sm:gap-4 py-4 sm:py-5 max-w-[1440px] mx-auto">
        <ProjectRow
          categoryTitle="MY PROJECTS"
          projects={MY_PROJECTS}
          onSelectProject={handleSelectProject}
          showExploreAll={true}
        />

        <ProjectRow
          categoryTitle="MORE PROJECTS"
          projects={MORE_PROJECTS}
          onSelectProject={handleSelectProject}
          extraCard={<QuoteCard />}
          showExploreAll={false}
        />
      </section>

      {/* 4. DETAIL MODAL (Only mounted internally when not controlled by App) */}
      {externalSelected === undefined && (
        <ProjectDetailModal
          project={selectedProject}
          originMeta={originMeta}
          isOpen={!!selectedProject}
          onClose={handleCloseProject}
          onSelectProject={(p) => handleSelectProject(p, null)}
        />
      )}
    </div>
  );
}
