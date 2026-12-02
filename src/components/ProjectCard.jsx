import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ThumbsUp, ChevronDown, ChevronRight, Layers, ExternalLink } from 'lucide-react';
import { sound } from '../utils/soundEffects';

// Official GitHub Icon Component
function GitHubIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function ProjectCard({ project, onSelectProject }) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState(null);
  const [isLiked, setIsLiked] = useState(false);

  const cardRef = useRef(null);
  const posterBoxRef = useRef(null);
  const posterImgRef = useRef(null);
  const openTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const calculatePosition = () => {
    if (!cardRef.current) return null;
    const rect = cardRef.current.getBoundingClientRect();
    const isMobile = window.innerWidth < 768;

    const expandedWidth = isMobile
      ? Math.min(window.innerWidth - 32, 330)
      : Math.min(Math.max(rect.width * 1.32, 360), 420);

    const widthDiff = expandedWidth - rect.width;
    const padding = 16;

    let left = rect.left - widthDiff / 2;
    if (left < padding) {
      left = Math.max(padding, rect.left);
    } else if (left + expandedWidth > window.innerWidth - padding) {
      left = Math.min(window.innerWidth - padding - expandedWidth, rect.right - expandedWidth);
    }

    const imgHeight = expandedWidth * (9 / 16);
    const estimatedTotalHeight = imgHeight + 175;

    let top = rect.top - 36;
    if (top < 72) {
      top = Math.max(72, rect.top - 8);
    }
    if (top + estimatedTotalHeight > window.innerHeight - padding) {
      top = Math.max(72, window.innerHeight - padding - estimatedTotalHeight);
    }

    return { top, left, width: expandedWidth };
  };

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    openTimerRef.current = setTimeout(() => {
      const pos = calculatePosition();
      if (pos) {
        setCoords(pos);
        setIsOpen(true);
      }
    }, 180);
  };

  const handleMouseLeave = () => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 180);
  };

  const handlePopoutMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handlePopoutMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 140);
  };

  // Close instantly whenever user scrolls the page or row carousel
  useEffect(() => {
    if (!isOpen) return;

    const handleScrollOrResize = () => {
      setIsOpen(false);
    };

    window.addEventListener('scroll', handleScrollOrResize, { capture: true, passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize, { capture: true });
      window.removeEventListener('resize', handleScrollOrResize);
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [isOpen]);

  const handleCardClick = () => {
    sound.playClick();
    setIsOpen(false);

    const imgEl = posterImgRef.current;
    const boxEl = posterBoxRef.current;
    const isArtworkReady = Boolean(imgEl && imgEl.complete && imgEl.naturalWidth > 0);
    const rect = boxEl ? boxEl.getBoundingClientRect() : null;
    const originRect =
      isArtworkReady && rect && rect.width > 0 && rect.height > 0
        ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        : null;

    const trackEl = cardRef.current?.closest('[data-project-row-track]') || null;

    onSelectProject(project, {
      originRect,
      originCardId: project.id,
      trackEl,
      trackScrollLeft: trackEl ? trackEl.scrollLeft : 0,
      windowScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
    });
  };

  const handleLiveDemoClick = (e) => {
    e.stopPropagation();
    sound.playClick();
    if (project.liveDemo) {
      window.open(project.liveDemo, '_blank', 'noopener,noreferrer');
    }
  };

  const handleGithubClick = (e) => {
    e.stopPropagation();
    sound.playClick();
    if (project.github) {
      window.open(project.github, '_blank', 'noopener,noreferrer');
    }
  };

  const handleLikeClick = (e) => {
    e.stopPropagation();
    sound.playClick();
    setIsLiked(!isLiked);
  };

  return (
    <>
      {/* 1. AUTHENTIC CARD IN CAROUSEL (1:1 with user reference in Image 3) */}
      <div
        id={`project-card-${project.id}`}
        ref={cardRef}
        className="relative flex-shrink-0 w-[260px] sm:w-[285px] md:w-[310px] group cursor-pointer select-none rounded-lg overflow-hidden bg-[#121212] border border-neutral-800/90 shadow-md hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
      >
        {/* Top 16:9 Image Thumbnail */}
        <div
          ref={posterBoxRef}
          data-project-poster-box={project.id}
          className="relative aspect-[16/9] w-full overflow-hidden bg-black"
        >
          <img
            ref={posterImgRef}
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-center filter brightness-[0.92] group-hover:brightness-105 group-hover:scale-[1.03] transition-all duration-400"
          />
          {/* Subtle bottom fade */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent pointer-events-none" />

          {/* Badges on artwork */}
          {project.liveDemo && (
            <span className="absolute top-2.5 right-2.5 px-1.5 py-0.5 rounded text-[9px] font-bold font-mono tracking-wider bg-green-950/85 border border-green-500/60 text-green-300">
              LIVE
            </span>
          )}
        </div>

        {/* Bottom Information Drawer */}
        <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between bg-[#121212]">
          
          {/* Title & Tagline */}
          <div>
            <h4 className="text-sm font-bold text-white font-sans tracking-tight truncate group-hover:text-netflix-red transition-colors">
              {project.title}
            </h4>
            <p className="text-[11px] text-neutral-400 font-sans line-clamp-1 mt-0.5 leading-snug">
              {project.shortDesc || project.tagline || project.description}
            </p>
          </div>

          {/* Bottom Row: Tags on left, dedicated buttons on right */}
          <div className="flex items-center justify-between pt-1 border-t border-neutral-800/60 gap-2">
            
            {/* Tech Tags / Badges */}
            <div className="flex items-center space-x-1.5 overflow-hidden">
              {(project.tags || (project.technologies && project.technologies.slice(0, 3)) || []).map((t, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-full bg-neutral-900 border border-neutral-800 text-[9px] text-neutral-400 font-mono truncate max-w-[70px]"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Circular Action Buttons (Never duplicated) */}
            <div className="flex items-center space-x-1.5 flex-shrink-0">
              
              {/* BUTTON 1: LIVE DEMO (If live URL exists) */}
              {project.liveDemo && (
                <button
                  onClick={handleLiveDemoClick}
                  title="Launch Live Hosted Application"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black hover:bg-neutral-200 transition-all hover:scale-110 active:scale-95 shadow group/btn"
                >
                  <Play className="w-3 h-3 fill-black translate-x-0.2" />
                </button>
              )}

              {/* BUTTON 2: GITHUB (Single dedicated link to repository) */}
              <button
                onClick={handleGithubClick}
                title="View GitHub Repository"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-600 bg-neutral-900/90 text-white hover:border-white hover:bg-neutral-800 transition-all hover:scale-110 active:scale-95"
              >
                <GitHubIcon className="w-3.5 h-3.5 fill-white" />
              </button>

              {/* BUTTON 3: ARROW TO VIEW MODAL */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick();
                }}
                title="View Full Architecture & Specs"
                className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900/90 text-neutral-300 hover:text-white hover:border-white transition-all hover:scale-110 active:scale-95"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* 2. NETFLIX CINEMATIC EXPANDED PORTAL (Zero clipping, fixed overlay) */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isOpen && coords && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'fixed',
                top: `${coords.top}px`,
                left: `${coords.left}px`,
                width: `${coords.width}px`,
                zIndex: 9999,
              }}
              className="rounded-lg overflow-hidden bg-[#181818] border border-neutral-700/80 shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_20px_rgba(229,9,20,0.2)] cursor-pointer select-none pointer-events-auto"
              onMouseEnter={handlePopoutMouseEnter}
              onMouseLeave={handlePopoutMouseLeave}
              onClick={handleCardClick}
            >
              {/* Media Billboard (16:9) */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center filter brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent pointer-events-none" />

                {/* Red Brand Badge */}
                <span className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded text-[10px] font-bold font-sans uppercase bg-netflix-red text-white shadow-md">
                  {project.badge || 'DEVFLEX ORIGINAL'}
                </span>

                {/* Match Score Overlay */}
                <span className="absolute bottom-2.5 right-3 text-xs text-green-400 font-bold font-mono drop-shadow">
                  {project.matchScore}
                </span>

                {/* Title Overlay */}
                <h4 className="absolute top-2.5 left-3 right-3 text-sm sm:text-base font-bold font-cinematic text-white drop-shadow-md truncate">
                  {project.title}
                </h4>
              </div>

              {/* Bottom Information Drawer */}
              <div className="p-3.5 sm:p-4 space-y-2.5 bg-[#181818] text-white">

                {/* Row 1: Action Circular Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    
                    {/* BUTTON 1: LIVE DEMO (If live URL exists) OR ARCHITECTURE (If research/CLI) */}
                    {project.liveDemo ? (
                      <button
                        onClick={handleLiveDemoClick}
                        title="Launch Live Hosted Application"
                        className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white text-black hover:bg-neutral-200 transition-all hover:scale-110 active:scale-95 shadow group/btn"
                      >
                        <Play className="w-4 h-4 fill-black translate-x-0.5" />
                      </button>
                    ) : (
                      <button
                        onClick={handleCardClick}
                        title="Explore System Architecture & Technical Specs"
                        className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-neutral-800 text-white border border-neutral-600 hover:border-white hover:bg-neutral-700 transition-all hover:scale-110 active:scale-95 shadow"
                      >
                        <Layers className="w-4 h-4 text-white" />
                      </button>
                    )}

                    {/* BUTTON 2: GITHUB REPOSITORY */}
                    <button
                      onClick={handleGithubClick}
                      title="View GitHub Repository"
                      className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-neutral-400/80 bg-neutral-900/80 text-white hover:border-white hover:bg-neutral-800 transition-all hover:scale-110 active:scale-95"
                    >
                      <GitHubIcon className="w-4 h-4 fill-white" />
                    </button>

                    {/* BUTTON 3: STAR / LIKE PROJECT */}
                    <button
                      onClick={handleLikeClick}
                      title="Star Project"
                      className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-neutral-400/80 bg-neutral-900/80 text-white hover:border-white hover:bg-neutral-800 transition-all hover:scale-110 active:scale-95"
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isLiked ? 'text-netflix-red fill-netflix-red' : ''}`} />
                    </button>
                  </div>

                  {/* BUTTON 4: CHEVRON DOWN */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardClick();
                    }}
                    title="Episode Details & Architecture"
                    className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-neutral-400/80 bg-neutral-900/80 text-neutral-300 hover:text-white hover:border-white transition-all hover:scale-110 active:scale-95 ml-auto"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>

                {/* Row 2: Metadata Stats & Availability Badge */}
                <div className="flex items-center space-x-2 text-xs font-sans font-medium">
                  <span className="text-green-400 font-bold font-mono">
                    {project.matchScore}
                  </span>
                  
                  {project.liveDemo ? (
                    <span className="px-1.5 py-0.2 rounded bg-green-950/80 border border-green-500/70 text-[9px] font-mono font-bold text-green-300">
                      LIVE APP
                    </span>
                  ) : (
                    <span className="px-1.5 py-0.2 rounded bg-amber-950/80 border border-amber-500/70 text-[9px] font-mono font-bold text-amber-300">
                      CODEBASE
                    </span>
                  )}

                  <span className="text-neutral-400 text-xs">
                    {project.year || '2026'}
                  </span>
                  <span className="px-1 py-0.2 rounded border border-neutral-600 text-[9px] font-mono font-bold text-neutral-300">
                    HD
                  </span>
                  <span className="text-neutral-400 text-[11px] truncate">
                    {project.duration || 'Production Ready'}
                  </span>
                </div>

                {/* Row 3: Tagline / Description Snippet */}
                <p className="text-xs text-neutral-300 font-sans line-clamp-2 leading-relaxed">
                  {project.shortDesc || project.tagline || project.description}
                </p>

                {/* Row 4: Tech Stack Dots */}
                <div className="text-[11px] text-neutral-400 font-sans truncate pt-1 border-t border-neutral-800/80">
                  {(project.technologies || []).slice(0, 4).join(' • ')}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
