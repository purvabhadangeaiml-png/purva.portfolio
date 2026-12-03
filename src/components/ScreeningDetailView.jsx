import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import ScreeningPosterArtwork from './ScreeningPosterArtwork';
import { sound } from '../utils/soundEffects';
import { EASE_CINEMA, EASE_OUT, INSTANT_TRANSITION } from '../utils/transitions';

/**
 * Full-bleed Screening Room detail view for any of the 4 posters:
 * Experience, Tech Stack & Subjects, Hackathons, Achievements.
 * Supports 360ms FLIP artwork transition from the lobby poster and reverse on Back.
 */
export default function ScreeningDetailView({
  poster,
  originMeta = null,
  backHref = '/#stack',
  onBackToLobby,
  onOpenResume,
}) {
  const prefersReducedMotion = useReducedMotion();
  const artworkSlotRef = useRef(null);
  const [flipDelta, setFlipDelta] = useState(null);
  const [isLeaving, setIsLeaving] = useState(false);

  // Measure target artwork slot vs clicked poster rect for 360ms FLIP entry
  useLayoutEffect(() => {
    setIsLeaving(false);

    if (prefersReducedMotion || !originMeta?.rect || !artworkSlotRef.current) {
      setFlipDelta(null);
      return;
    }

    const targetRect = artworkSlotRef.current.getBoundingClientRect();
    const orig = originMeta.rect;

    if (targetRect.width > 0 && targetRect.height > 0 && orig.width > 0 && orig.height > 0) {
      const originCenterX = orig.left + orig.width / 2;
      const originCenterY = orig.top + orig.height / 2;
      const targetCenterX = targetRect.left + targetRect.width / 2;
      const targetCenterY = targetRect.top + targetRect.height / 2;

      setFlipDelta({
        x: originCenterX - targetCenterX,
        y: originCenterY - targetCenterY,
        scaleX: orig.width / targetRect.width,
        scaleY: orig.height / targetRect.height,
      });
    } else {
      setFlipDelta(null);
    }
  }, [poster?.id, originMeta, prefersReducedMotion]);

  if (!poster) return null;

  const handleBackClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    if (isLeaving) return;

    sound.playClick();
    const currentArtworkRect = artworkSlotRef.current
      ? artworkSlotRef.current.getBoundingClientRect()
      : null;

    setIsLeaving(true);
    onBackToLobby?.({
      slug: poster.slug,
      fromDetailRect: currentArtworkRect,
    });
  };

  return (
    <div
      className="relative w-full min-h-[calc(100dvh-var(--nav-height,64px))] bg-[#060505] text-[#f5efe4] overflow-x-hidden flex flex-col justify-between"
      data-screening-detail={poster.slug}
    >
      {/* Subtle architectural dark charcoal + warm overhead spotlight ambiance */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 46% 62% at 28% 12%, rgba(212, 146, 86, 0.14) 0%, rgba(72, 24, 18, 0.08) 45%, rgba(6, 5, 5, 0.98) 85%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex-1 px-4 sm:px-8 lg:px-12 py-4 sm:py-5 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-9 items-center">
        {/* LEFT COLUMN: Poster Artwork (FLIP target over 360ms) */}
        <div className="lg:col-span-5 flex justify-center">
          <div
            ref={artworkSlotRef}
            className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[min(370px,calc((100dvh-var(--nav-height,64px)-72px)*0.72))] aspect-[3/4]"
          >
            <motion.div
              key={`detail-art-${poster.id}`}
              initial={
                flipDelta && !prefersReducedMotion
                  ? {
                      x: flipDelta.x,
                      y: flipDelta.y,
                      scaleX: flipDelta.scaleX,
                      scaleY: flipDelta.scaleY,
                      opacity: 0.96,
                    }
                  : prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 8 }
              }
              animate={{
                x: 0,
                y: 0,
                scaleX: 1,
                scaleY: 1,
                opacity: 1,
              }}
              transition={
                prefersReducedMotion
                  ? INSTANT_TRANSITION
                  : { duration: 0.36, ease: EASE_CINEMA }
              }
              style={{ transformOrigin: 'center center' }}
              className="w-full h-full rounded-[3px] overflow-hidden border border-[#d6b384]/25 shadow-[0_24px_70px_rgba(0,0,0,0.92),0_0_42px_rgba(180,108,52,0.14)]"
            >
              <ScreeningPosterArtwork
                poster={poster}
                isActive={true}
                showTitle={false}
              />
            </motion.div>
          </div>
        </div>

        {/* RIGHT COLUMN: Editorial Detail List + Back to Lobby */}
        <motion.div
          key={`detail-copy-${poster.id}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? INSTANT_TRANSITION
              : { duration: 0.24, delay: 0.08, ease: EASE_OUT }
          }
          className="lg:col-span-7 flex flex-col justify-center space-y-3.5"
        >
          {/* Header */}
          <div className="space-y-1 border-b border-white/10 pb-3">
            <span className="block font-mono text-[10px] tracking-[0.26em] text-[#b8865c] uppercase font-semibold">
              {poster.eyebrow}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#f7f1e7]">
              {poster.title}
            </h1>
            <p className="font-sans text-xs sm:text-[13px] text-neutral-300/90 leading-snug max-w-xl">
              {poster.detailSummary}
            </p>
          </div>

          {/* Destination-Specific Content */}
          {poster.id === 'hackathons' && (
            <ul className="divide-y divide-white/10" aria-label="Hackathons list">
              {poster.items.map((hack) => (
                <li key={hack.title} className="py-2 first:pt-0 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h2 className="font-serif text-lg sm:text-xl text-[#f7f1e7] font-normal">
                      {hack.title}
                    </h2>
                    <span className="font-mono text-[10px] sm:text-[11px] text-neutral-400 tracking-wider">
                      {hack.date}
                    </span>
                  </div>
                  <p className="font-sans text-[11px] sm:text-xs text-neutral-400 mt-0.5">
                    {hack.organizer} &middot; {hack.detail}
                  </p>
                  <div className="mt-1">
                    <a
                      href={hack.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#e0484e] hover:text-[#ff6b70] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-xs"
                    >
                      <span>View participation certificate</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {poster.id === 'experience' && (
            <div className="space-y-3">
              <ul className="divide-y divide-white/10">
                {poster.items.map((exp) => (
                  <li key={exp.title} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h2 className="font-serif text-lg sm:text-xl text-[#f7f1e7]">
                        {exp.title}
                      </h2>
                      <span className="font-mono text-[10.5px] text-[#e0484e] font-medium">
                        {exp.period}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 text-xs font-sans text-neutral-300">
                      <span className="font-medium text-white">{exp.role}</span>
                      <span className="text-neutral-600">&bull;</span>
                      <span className="text-neutral-400">{exp.location}</span>
                    </div>
                    <p className="text-[11.5px] sm:text-xs text-neutral-400 leading-snug">
                      {exp.description}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href="/assets/Purva_Bhadange_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-[#e0484e] hover:text-[#ff6b70] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-xs"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open full résumé PDF</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                {onOpenResume && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      onOpenResume();
                    }}
                    className="font-sans text-xs text-neutral-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Interactive résumé modal
                  </button>
                )}
              </div>
            </div>
          )}

          {poster.id === 'tech-stack' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {poster.items.map((group, idx) => (
                <div
                  key={group.title}
                  className={`p-2.5 rounded-md bg-[#110e0d]/90 border border-white/10 space-y-1.5 ${
                    idx === poster.items.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-serif text-sm sm:text-base text-[#f7f1e7]">
                      {group.title}
                    </h2>
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#b8865c]">
                      {group.role}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 py-0.5 text-[10.5px] font-sans rounded bg-white/5 text-neutral-200 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {poster.id === 'achievements' && (
            <ul className="divide-y divide-white/10">
              {poster.items.map((ach) => (
                <li
                  key={ach.title}
                  className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <h2 className="font-serif text-base sm:text-lg text-[#f7f1e7] leading-snug">
                        {ach.title}
                      </h2>
                      {ach.period && (
                        <span className="font-mono text-[10px] text-neutral-400">
                          {ach.period}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] sm:text-xs text-neutral-400 leading-snug break-words">
                      {ach.issuer} &middot; {ach.meta}
                    </p>
                    {ach.linkUrl && (
                      <a
                        href={ach.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sound.playClick()}
                        className="inline-flex items-center gap-1 font-sans text-[11.5px] font-medium text-[#e0484e] hover:text-[#ff6b70] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-xs"
                      >
                        <span>{ach.linkLabel || 'Verify'}</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  {ach.image && (
                    <img
                      src={ach.image}
                      alt={ach.title}
                      className="hidden sm:block w-12 h-9 object-cover rounded border border-white/15 flex-shrink-0"
                    />
                  )}
                </li>
              ))}
            </ul>
          )}

          {/* Back to lobby link (ordinary anchor + instant state/history reverse) */}
          <div className="pt-2.5 border-t border-white/10">
            <a
              href={backHref}
              onClick={handleBackClick}
              className="inline-flex items-center gap-2 font-sans text-xs sm:text-sm font-medium text-[#e0484e] hover:text-[#ff6b70] transition-colors py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to lobby</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
