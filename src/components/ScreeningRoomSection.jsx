import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  SCREENING_ROOM_BACKDROP,
  SCREENING_ROOM_POSTERS,
} from '../data/screeningRoomData';
import ScreeningPosterArtwork from './ScreeningPosterArtwork';
import { sound } from '../utils/soundEffects';
import { EASE_CINEMA, INSTANT_TRANSITION } from '../utils/transitions';

const WALL_BAY_CENTERS = ['23.62%', '41.35%', '59.05%', '76.82%'];

/**
 * DEVFLEX Screening Room Lobby
 * Renders the full-bleed architectural room with original charcoal wall paneling,
 * recessed moulding, oxblood side curtains, burgundy bench, and floor reflections.
 * Four ceiling-mounted spotlights align directly over the four 3:4 poster frames.
 */
export default function ScreeningRoomSection({
  onSelectPoster,
  returningMeta = null,
  onClearReturningMeta,
}) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);
  const posterLinkRefs = useRef({});
  const artworkBoxRefs = useRef({});
  const isInView = useInView(containerRef, { once: true, amount: 0.14 });
  const spotlightsLit = prefersReducedMotion || isInView;

  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [focusedSlug, setFocusedSlug] = useState(null);
  const [reverseFlip, setReverseFlip] = useState(null);
  const activePosterSlug = hoveredSlug || focusedSlug;
  const anyPosterHighlighted = Boolean(activePosterSlug);

  // Restore keyboard focus + optional 360ms reverse FLIP when returning from a detail view
  useLayoutEffect(() => {
    if (!returningMeta?.slug) {
      setReverseFlip(null);
      return;
    }

    const slug = returningMeta.slug;
    const linkEl = posterLinkRefs.current[slug];
    if (linkEl) {
      requestAnimationFrame(() => {
        try {
          linkEl.focus({ preventScroll: true });
        } catch {
          linkEl.focus();
        }
      });
    }

    const boxEl = artworkBoxRefs.current[slug];
    const fromRect = returningMeta.fromDetailRect;
    if (!prefersReducedMotion && boxEl && fromRect && fromRect.width > 0) {
      const toRect = boxEl.getBoundingClientRect();
      if (toRect.width > 0 && toRect.height > 0) {
        setReverseFlip({
          slug,
          x: fromRect.left + fromRect.width / 2 - (toRect.left + toRect.width / 2),
          y: fromRect.top + fromRect.height / 2 - (toRect.top + toRect.height / 2),
          scaleX: fromRect.width / toRect.width,
          scaleY: fromRect.height / toRect.height,
        });
      }
    }

    const clearTimer = setTimeout(() => {
      setReverseFlip(null);
      onClearReturningMeta?.();
    }, 390);

    return () => clearTimeout(clearTimer);
  }, [returningMeta, prefersReducedMotion, onClearReturningMeta]);

  useEffect(() => {
    if (prefersReducedMotion && reverseFlip) {
      setReverseFlip(null);
    }
  }, [prefersReducedMotion, reverseFlip]);

  const handlePosterClick = (e, poster) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (!onSelectPoster) return;

    e.preventDefault();
    sound.playClick();

    const artEl = artworkBoxRefs.current[poster.slug];
    const rect = artEl ? artEl.getBoundingClientRect() : null;

    onSelectPoster(poster, {
      slug: poster.slug,
      rect,
      windowScrollY: typeof window !== 'undefined' ? window.scrollY : 0,
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#060404] text-white border-t border-neutral-900 select-none"
      data-screening-lobby="true"
    >
      {/* ================================================================= */}
      {/* DESKTOP (lg+): Single-Viewport Architectural Lobby                */}
      {/* ================================================================= */}
      <div className="hidden lg:block relative w-full h-[calc(100dvh-var(--nav-height,64px))] min-h-[520px] bg-[#060404] overflow-hidden">
        {/* Shared 1376:768 Coordinate Stage matching object-cover object-center */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 'max(100%, calc((100dvh - var(--nav-height, 64px)) * 1376 / 768))',
            height: 'max(100%, calc(100vw * 768 / 1376))',
          }}
        >
          {/* Original Detailed Architectural Backdrop (no blur, no horizontal seam) */}
          <img
            src={SCREENING_ROOM_BACKDROP}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-fill pointer-events-none"
            draggable={false}
          />

          {/* Subtle Edge Vignette (keeps recessed wall moulding & trim crisp) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,4,4,0.34) 0%, transparent 14%, transparent 86%, rgba(6,4,4,0.58) 100%)',
            }}
          />

          {/* Room Blackout Scrim: dims entire room & other posters when one poster gets limelight */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: anyPosterHighlighted ? 0.84 : 0 }}
            transition={
              prefersReducedMotion
                ? INSTANT_TRANSITION
                : { duration: 0.24, ease: EASE_CINEMA }
            }
            className="absolute inset-0 z-20 bg-[#020101] pointer-events-none"
          />

          {/* Four 3:4 Posters + Aligned Spotlights mounted in the exact wall bay coordinate system */}
          <nav aria-label="Screening Room Destinations">
            {SCREENING_ROOM_POSTERS.map((poster, index) => {
              const isHighlighted = activePosterSlug === poster.slug;
              const isDimmedByOther = anyPosterHighlighted && !isHighlighted;
              const isReturning = reverseFlip?.slug === poster.slug;
              const bayCenter = WALL_BAY_CENTERS[index];

              return (
                <React.Fragment key={poster.id}>
                  {/* Ceiling-Mounted Spotlight aligned to the wall bay fixture & poster center */}
                  <div
                    aria-hidden="true"
                    style={{ left: bayCenter, top: '6.1%' }}
                    className={`pointer-events-none absolute -translate-x-1/2 flex flex-col items-center w-[20%] ${
                      isHighlighted ? 'z-30' : 'z-10'
                    }`}
                  >
                    <div className="relative flex flex-col items-center">
                      <div className="w-3.5 sm:w-4 h-3 sm:h-3.5 rounded-b-[2px] bg-gradient-to-b from-[#161210] via-[#2b211b] to-[#120e0c] border-x border-b border-[#8e6b47]/45 shadow-[0_2px_6px_rgba(0,0,0,0.9)]" />
                      <div
                        className={`w-2.5 h-[3px] -mt-[1px] rounded-full transition-opacity duration-200 ${
                          isHighlighted
                            ? 'bg-[#fff9eb] opacity-100 shadow-[0_0_12px_rgba(255,236,192,1)]'
                            : isDimmedByOther
                              ? 'bg-[#ffe8be] opacity-0'
                              : 'bg-[#ffe8be] opacity-85 shadow-[0_0_6px_rgba(255,220,164,0.7)]'
                        }`}
                      />
                    </div>

                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, scaleY: 0.9 }
                      }
                      animate={
                        spotlightsLit
                          ? {
                              opacity: isHighlighted ? 0.96 : isDimmedByOther ? 0 : 0.48,
                              scaleY: isHighlighted && !prefersReducedMotion ? 1.05 : 1,
                            }
                          : { opacity: 0, scaleY: 0.9 }
                      }
                      transition={
                        prefersReducedMotion
                          ? INSTANT_TRANSITION
                          : {
                              duration: anyPosterHighlighted ? 0.22 : 0.45,
                              delay: anyPosterHighlighted ? 0 : index * 0.06,
                              ease: EASE_CINEMA,
                            }
                      }
                      style={{
                        transformOrigin: 'top center',
                        clipPath: 'polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)',
                        background:
                          'linear-gradient(180deg, rgba(255, 234, 192, 0.5) 0%, rgba(232, 166, 98, 0.25) 38%, rgba(212, 134, 68, 0.08) 72%, transparent 100%)',
                      }}
                      className="w-full h-28 sm:h-36 lg:h-44 -mt-[1px] mix-blend-screen"
                    />
                  </div>

                  {/* Single Visible Frame centered horizontally inside the 14.97% wall bay (even 0.785% inset each side) */}
                  <a
                    ref={(el) => {
                      posterLinkRefs.current[poster.slug] = el;
                    }}
                    data-screening-poster={poster.slug}
                    href={poster.href}
                    onClick={(e) => handlePosterClick(e, poster)}
                    onMouseEnter={() => setHoveredSlug(poster.slug)}
                    onMouseLeave={() =>
                      setHoveredSlug((prev) =>
                        prev === poster.slug ? null : prev
                      )
                    }
                    onFocus={() => setFocusedSlug(poster.slug)}
                    onBlur={() =>
                      setFocusedSlug((prev) =>
                        prev === poster.slug ? null : prev
                      )
                    }
                    aria-label={poster.title}
                    style={{
                      left: bayCenter,
                      top: '22.5%',
                      width: '13.4%',
                    }}
                    className={`absolute -translate-x-1/2 block aspect-[3/4] p-0 rounded-[2px] border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4d7ad] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0808] ${
                      isHighlighted
                        ? 'z-30 border-[#f5d8ad]/95 shadow-[0_0_38px_rgba(255,212,148,0.48),0_20px_50px_rgba(0,0,0,0.95)]'
                        : 'z-10 border-[#6f5742]/80 shadow-[0_14px_34px_rgba(0,0,0,0.88)]'
                    }`}
                  >
                    <motion.div
                      ref={(el) => {
                        artworkBoxRefs.current[poster.slug] = el;
                      }}
                      initial={
                        isReturning && !prefersReducedMotion
                          ? {
                              x: reverseFlip.x,
                              y: reverseFlip.y,
                              scaleX: reverseFlip.scaleX,
                              scaleY: reverseFlip.scaleY,
                            }
                          : false
                      }
                      animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1 }}
                      transition={
                        prefersReducedMotion
                          ? INSTANT_TRANSITION
                          : { duration: 0.36, ease: EASE_CINEMA }
                      }
                      className="w-full h-full overflow-hidden bg-[#060505]"
                    >
                      <ScreeningPosterArtwork
                        poster={poster}
                        showTitle={!poster.hasBakedTitle}
                        titleClassName="text-base lg:text-xl xl:text-[23px]"
                      />
                    </motion.div>
                  </a>
                </React.Fragment>
              );
            })}
          </nav>
        </div>
      </div>

      {/* ================================================================= */}
      {/* MOBILE & HALF-WINDOW (< lg): Two-by-Two Poster Wall & Single-Tap  */}
      {/* ================================================================= */}
      <div className="lg:hidden relative w-full min-h-[calc(100dvh-var(--nav-height,64px))] flex flex-col justify-center py-6 px-4 sm:px-6 bg-[#070505]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 90% 45% at 50% 0%, rgba(212, 146, 86, 0.16) 0%, transparent 65%), linear-gradient(90deg, rgba(96, 12, 18, 0.34) 0%, transparent 18%, transparent 82%, rgba(96, 12, 18, 0.34) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[360px] sm:max-w-[480px] mx-auto w-full space-y-4">
          <div className="text-center space-y-0.5">
            <span className="block font-mono text-[9px] tracking-[0.28em] text-[#b8865c] uppercase font-semibold">
              DEVFLEX SCREENING ROOM
            </span>
            <h2 className="font-serif text-xl text-[#f7f1e7]">
              Select a Screening
            </h2>
          </div>

          <nav
            aria-label="Screening Room Destinations"
            className="grid grid-cols-2 gap-3"
          >
            {SCREENING_ROOM_POSTERS.map((poster, index) => (
              <motion.a
                key={poster.id}
                ref={(el) => {
                  if (!posterLinkRefs.current[poster.slug]) {
                    posterLinkRefs.current[poster.slug] = el;
                  }
                }}
                data-screening-poster-mobile={poster.slug}
                href={poster.href}
                onClick={(e) => handlePosterClick(e, poster)}
                initial={prefersReducedMotion ? false : { opacity: 0.92 }}
                animate={{ opacity: 1 }}
                transition={
                  prefersReducedMotion
                    ? INSTANT_TRANSITION
                    : { duration: 0.25, delay: index * 0.06, ease: EASE_CINEMA }
                }
                aria-label={poster.title}
                className="relative block w-full aspect-[3/4] p-0 rounded-[2px] border border-[#d6b384]/55 active:border-[#f2d0a4] shadow-[0_10px_28px_rgba(0,0,0,0.85)] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4d7ad]"
              >
                <ScreeningPosterArtwork
                  poster={poster}
                  showTitle={!poster.hasBakedTitle}
                  titleClassName="text-base sm:text-lg"
                />
              </motion.a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
