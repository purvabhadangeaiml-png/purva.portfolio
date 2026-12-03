import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, ArrowUpRight, ArrowLeft, Phone } from 'lucide-react';
import { sound } from '../utils/soundEffects';
import { EASE_CINEMA } from '../utils/transitions';

export const CONTACT_EMAIL = 'purvabhadange06@gmail.com';
export const CONTACT_PHONE = '9527018240';
export const LINKEDIN_PROFILE_URL = 'https://linkedin.com/in/purva-b-660982259';
export const GITHUB_PROFILE_URL = 'https://github.com/PurvaBhadange';
export const HEADLINE_TEXT = 'What should we build next?';

function LinkedInIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export const CONTACT_REASONS = [
  {
    id: 'role',
    label: 'Hire me for a role',
    openingLine: 'Hi Purva, I’d like to talk about a role on our team.',
    subject: 'Role opportunity — DEVFLEX Portfolio',
  },
  {
    id: 'project',
    label: 'Build a project together',
    openingLine: 'Hi Purva, I have a project in mind…',
    subject: 'Project collaboration — DEVFLEX Portfolio',
  },
  {
    id: 'hello',
    label: 'Say hello',
    openingLine: 'Hi Purva, I came across your portfolio and…',
    subject: 'Hello from your DEVFLEX Portfolio',
  },
];

export const INITIAL_CONTACT_DRAFTS = CONTACT_REASONS.reduce((acc, reason) => {
  acc[reason.id] = reason.openingLine;
  return acc;
}, {});

export function buildMailtoHref(subject, body) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactSection({
  activeReasonId,
  onSelectReason,
  drafts: controlledDrafts,
  onDraftChange,
  onOpenResume,
  onBackToProjects,
}) {
  const prefersReducedMotion = useReducedMotion();

  const [internalReasonId, setInternalReasonId] = useState('project');
  const [internalDrafts, setInternalDrafts] = useState(INITIAL_CONTACT_DRAFTS);
  const [transitionKey, setTransitionKey] = useState(0);
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'copied' | 'error'
  const [showPhone, setShowPhone] = useState(false);

  const [screenLit, setScreenLit] = useState(() => Boolean(prefersReducedMotion));
  const [revealedChars, setRevealedChars] = useState(() =>
    prefersReducedMotion ? HEADLINE_TEXT.length : 0
  );

  const activeId = activeReasonId ?? internalReasonId;
  const drafts = controlledDrafts ?? internalDrafts;

  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const footerRef = useRef(null);
  const tabRefs = useRef([]);
  const textareaRef = useRef(null);
  const actionsRef = useRef(null);
  const copyTimerRef = useRef(null);

  const hasTriggeredEntryRef = useRef(Boolean(prefersReducedMotion));
  const glowTimerRef = useRef(null);
  const typingRafRef = useRef(null);

  const activeReason =
    CONTACT_REASONS.find((item) => item.id === activeId) || CONTACT_REASONS[1];
  const currentMessage = drafts[activeReason.id] ?? '';
  const mailtoHref = buildMailtoHref(activeReason.subject, currentMessage);

  const cancelHeadlineTimers = useCallback(() => {
    if (glowTimerRef.current) {
      clearTimeout(glowTimerRef.current);
      glowTimerRef.current = null;
    }
    if (typingRafRef.current) {
      cancelAnimationFrame(typingRafRef.current);
      typingRafRef.current = null;
    }
  }, []);

  const triggerHeadlineReveal = useCallback(() => {
    if (prefersReducedMotion) {
      hasTriggeredEntryRef.current = true;
      setScreenLit(true);
      setRevealedChars(HEADLINE_TEXT.length);
      return;
    }
    if (hasTriggeredEntryRef.current) return;

    hasTriggeredEntryRef.current = true;
    cancelHeadlineTimers();
    setScreenLit(true);
    setRevealedChars(0);

    // Subtle ~200ms warm ivory glow, then print headline letter by letter over ~1000ms
    glowTimerRef.current = setTimeout(() => {
      const duration = 1000;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const nextCount = Math.min(
          HEADLINE_TEXT.length,
          Math.floor(progress * HEADLINE_TEXT.length) + (progress > 0 ? 1 : 0)
        );
        setRevealedChars(nextCount);

        if (progress < 1) {
          typingRafRef.current = requestAnimationFrame(step);
        } else {
          setRevealedChars(HEADLINE_TEXT.length);
          typingRafRef.current = null;
        }
      };

      typingRafRef.current = requestAnimationFrame(step);
    }, 180);
  }, [prefersReducedMotion, cancelHeadlineTimers]);

  const disarmHeadline = useCallback(() => {
    if (prefersReducedMotion) return;
    cancelHeadlineTimers();
    hasTriggeredEntryRef.current = false;
    setScreenLit(false);
    setRevealedChars(0);
  }, [prefersReducedMotion, cancelHeadlineTimers]);

  // Measure actual footer height so row 1 fits cleanly in 100dvh - nav - footer
  useEffect(() => {
    const footerEl = footerRef.current;
    const shellEl = sectionRef.current;
    if (!footerEl || !shellEl) return undefined;

    const updateFooterHeight = () => {
      const h = Math.ceil(footerEl.getBoundingClientRect().height);
      if (h > 0) {
        shellEl.style.setProperty('--contact-footer-height', `${h}px`);
      }
    };

    updateFooterHeight();

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateFooterHeight);
      ro.observe(footerEl);
    }
    window.addEventListener('resize', updateFooterHeight, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateFooterHeight);
    };
  }, []);

  // Reduced-motion immediate reveal
  useEffect(() => {
    if (prefersReducedMotion) {
      cancelHeadlineTimers();
      hasTriggeredEntryRef.current = true;
      setScreenLit(true);
      setRevealedChars(HEADLINE_TEXT.length);
    }
  }, [prefersReducedMotion, cancelHeadlineTimers]);

  // Trigger headline when heading enters view; re-arm only when visitor completely leaves Contact section
  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const sectionEl = sectionRef.current;
    const headlineEl = headlineRef.current;
    if (!sectionEl || !headlineEl) return undefined;

    // Direct entry / immediate viewport check on mount
    const headRect = headlineEl.getBoundingClientRect();
    if (headRect.top < window.innerHeight * 0.96 && headRect.bottom > 0) {
      triggerHeadlineReveal();
    }

    const headlineObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerHeadlineReveal();
        }
      },
      { threshold: 0.15 }
    );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting) {
          disarmHeadline();
        }
      },
      { threshold: 0 }
    );

    headlineObserver.observe(headlineEl);
    sectionObserver.observe(sectionEl);

    return () => {
      headlineObserver.disconnect();
      sectionObserver.disconnect();
      cancelHeadlineTimers();
      hasTriggeredEntryRef.current = false;
    };
  }, [prefersReducedMotion, triggerHeadlineReveal, disarmHeadline, cancelHeadlineTimers]);

  // Auto-size ruled textarea without shifting surrounding layout unnecessarily
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(el.scrollHeight, 34)}px`;
  }, [currentMessage, activeId]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const selectReason = (reasonId) => {
    if (reasonId === activeId) return;
    sound.playClick();
    if (onSelectReason) {
      onSelectReason(reasonId);
    } else {
      setInternalReasonId(reasonId);
    }
    setTransitionKey((k) => k + 1);
  };

  const handleTabKeyDown = (e, index) => {
    const total = CONTACT_REASONS.length;
    let nextIndex = null;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (index + 1) % total;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (index - 1 + total) % total;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const target = CONTACT_REASONS[nextIndex];
      selectReason(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleDraftChange = (e) => {
    const value = e.target.value;
    if (onDraftChange) {
      onDraftChange(activeReason.id, value);
    } else {
      setInternalDrafts((prev) => ({
        ...prev,
        [activeReason.id]: value,
      }));
    }
  };

  const handleEditorFocus = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setTimeout(() => {
        actionsRef.current?.scrollIntoView({
          block: 'nearest',
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }, 220);
    }
  };

  const handleCopyEmail = async () => {
    sound.playClick();
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);

    let copied = false;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const helper = document.createElement('textarea');
        helper.value = CONTACT_EMAIL;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        copied = false;
      }
    }

    setCopyStatus(copied ? 'copied' : 'error');
    copyTimerRef.current = setTimeout(() => {
      setCopyStatus('idle');
    }, 2600);
  };

  const handleBackProjectsClick = (e) => {
    e.preventDefault();
    sound.playClick();
    onBackToProjects?.();
  };

  return (
    <div
      ref={sectionRef}
      className="relative w-full min-h-[calc(100dvh-var(--nav-height,64px))] bg-[#060505] text-[#f3ece0] grid grid-rows-[minmax(0,1fr)_auto] overflow-x-clip"
    >
      {/* ROW 1: FULL-BLEED EDGE-TO-EDGE CINEMA THEATER STAGE */}
      <div className="contact-theater-stage relative w-full min-h-0 flex flex-col items-center bg-[#060505]">
        {/* Top subtle transition blend when scrolling from Projects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#080808] to-transparent z-20"
        />

        {/* Wide Desktop Theater Backdrop (2880x1122, height-fitted edge-to-edge with continuous walls & seat rows) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 pointer-events-none select-none overflow-hidden"
        >
          <img
            src="/assets/cinema_theater_wide.jpg"
            alt=""
            className="w-full h-full object-cover object-center block"
          />
        </div>

        {/* Desktop top ceiling bezel spacer (~5.7% of theater height) */}
        <div
          aria-hidden="true"
          className="hidden md:block w-full shrink-0 h-[calc(var(--theater-h)*0.057)] pointer-events-none"
        />

        {/* LIVE HTML PROJECTION SCREEN (aligned inside central ivory screen on desktop; full-width on mobile) */}
        <div className="relative z-10 w-full flex-1 md:flex-initial md:w-[min(92vw,calc(var(--theater-h)*1.3155))] md:min-h-[calc(var(--theater-h)*0.624)] border-[6px] border-[#090808] md:border-0 flex flex-col justify-center overflow-hidden">
          {/* Mobile warm-ivory surface (desktop uses the photographic warm-ivory screen directly) */}
          <div
            aria-hidden="true"
            className="md:hidden pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 92% 86% at 50% 46%, #f1e7d5 0%, #e7dac3 66%, #cfbda1 100%)',
            }}
          />

          {/* Subtle warm horizontal projector light band expanding vertically inside screen (up to 300ms; controls stay usable) */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                screenLit
                  ? { scaleY: [0.12, 1], opacity: [0.58, 0] }
                  : { scaleY: 0.12, opacity: 0.2 }
              }
              transition={{ duration: 0.28, ease: EASE_CINEMA }}
              style={{ transformOrigin: 'center' }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_95%_65%_at_50%_50%,rgba(255,248,232,0.85)_0%,rgba(243,229,203,0.4)_55%,transparent_100%)]"
            />
          )}

          {/* Subtle 200ms projector pulse on option switch */}
          {!prefersReducedMotion && transitionKey > 0 && (
            <motion.div
              key={`beam-${transitionKey}`}
              aria-hidden="true"
              initial={{ opacity: 0.24 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 bg-[#fff9ef]"
            />
          )}

          {/* READABLE-WIDTH SCREEN CONTENT */}
          <div className="contact-screen-inner relative z-10 w-full max-w-[780px] lg:max-w-[840px] mx-auto px-5 py-4 sm:px-8 sm:py-6 md:px-[6.5%] md:py-[3.5%] text-[#171310]">
            {/* Eyebrow */}
            <p className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#3f362e]/85 mb-1.5 sm:mb-2.5">
              CONTACT
            </p>

            {/* Opening Title: starts blank visually, types ~1s when in view, reserves wrapped height */}
            <h1
              ref={headlineRef}
              className="relative font-serif font-bold text-[#14100d] text-[1.85rem] sm:text-[2.25rem] md:text-[clamp(1.65rem,3vw,3rem)] leading-[1.08] tracking-[-0.015em] mb-3.5 sm:mb-5"
            >
              <span className="sr-only">{HEADLINE_TEXT}</span>
              <span aria-hidden="true" className="invisible block select-none">
                {HEADLINE_TEXT}
              </span>
              <span aria-hidden="true" className="absolute inset-0 block">
                {HEADLINE_TEXT.slice(0, revealedChars)}
              </span>
            </h1>

            {/* Three Selectable Reasons (always usable from frame 0; roving tabindex + arrow keys) */}
            <div
              role="tablist"
              aria-label="Reason for reaching out"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-7 md:gap-x-8 mb-4 sm:mb-5"
            >
              {CONTACT_REASONS.map((reason, index) => {
                const isSelected = reason.id === activeId;
                return (
                  <button
                    key={reason.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`contact-tab-${reason.id}`}
                    aria-selected={isSelected}
                    aria-controls="contact-draft-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectReason(reason.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`relative pb-1 font-sans text-[13px] sm:text-[14.5px] md:text-[clamp(0.82rem,1.08vw,1rem)] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9e1b24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ece0cc] rounded-xs ${
                      isSelected
                        ? 'text-[#8e141c] font-semibold'
                        : 'text-[#312922]/90 font-medium hover:text-[#14100d]'
                    }`}
                  >
                    <span>{reason.label}</span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#8e141c]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Static Draft Panel (always interactive; preserves drafts across option changes) */}
            <motion.div
              id="contact-draft-panel"
              role="tabpanel"
              aria-labelledby={`contact-tab-${activeReason.id}`}
              key={prefersReducedMotion ? 'static' : `panel-${activeReason.id}`}
              initial={
                prefersReducedMotion || transitionKey === 0
                  ? false
                  : { opacity: 0.55, y: 2 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            >
              {/* Editable Ruled Opening Line */}
              <div className="mb-4 sm:mb-5">
                <label htmlFor="contact-message-input" className="sr-only">
                  Your message for {activeReason.label}
                </label>
                <textarea
                  id="contact-message-input"
                  ref={textareaRef}
                  rows={1}
                  value={currentMessage}
                  onChange={handleDraftChange}
                  onFocus={handleEditorFocus}
                  placeholder={activeReason.openingLine}
                  className="w-full resize-none bg-transparent border-0 border-b border-[#3a3027]/55 focus:border-[#8e141c] pb-1.5 font-sans text-[14.5px] sm:text-base md:text-[clamp(0.9rem,1.2vw,1.1rem)] leading-relaxed text-[#191511] placeholder:text-[#5c4f43]/60 focus:outline-none focus-visible:ring-0 select-text transition-colors"
                />
              </div>

              {/* Action Row: Open Email Draft + Copy Email + Phone / LinkedIn Icons + Selectable Fallback */}
              <div
                ref={actionsRef}
                className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
              >
                <a
                  href={mailtoHref}
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center justify-center rounded-[3px] bg-[#8e141c] hover:bg-[#a91822] active:bg-[#751017] px-5 py-2 sm:py-2.5 font-sans text-xs sm:text-sm font-medium tracking-wide text-[#faf5ed] shadow-[0_3px_12px_rgba(110,14,20,0.28)] transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14100d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ece0cc]"
                >
                  Open email draft
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center space-x-1.5 font-sans text-xs sm:text-sm font-medium text-[#2c241d] hover:text-[#8e141c] py-1.5 px-1 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9e1b24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ece0cc] rounded-xs"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#8e141c]" aria-hidden="true" />
                      <span className="text-[#8e141c] font-semibold">Email copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                      <span>
                        {copyStatus === 'error' ? 'Copy failed — select address' : 'Copy email'}
                      </span>
                    </>
                  )}
                </button>

                {/* Compact Icon-Only Direct Channels (Phone reveal + LinkedIn profile) */}
                <div className="inline-flex items-center gap-2.5">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClick();
                        setShowPhone((prev) => !prev);
                      }}
                      aria-expanded={showPhone}
                      aria-label={showPhone ? 'Hide phone number' : 'Show phone number'}
                      title={showPhone ? 'Hide phone number' : 'Phone'}
                      className={`inline-flex items-center justify-center p-1.5 rounded-xs transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9e1b24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ece0cc] ${
                        showPhone
                          ? 'text-[#8e141c]'
                          : 'text-[#2c241d] hover:text-[#8e141c]'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5 opacity-85" aria-hidden="true" />
                    </button>
                    {showPhone && (
                      <a
                        href={`tel:${CONTACT_PHONE}`}
                        onClick={() => sound.playClick()}
                        className="font-sans text-xs sm:text-sm font-medium text-[#8e141c] hover:text-[#751017] border-b border-dotted border-[#8e141c]/55 pb-0.5 select-all transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9e1b24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ece0cc] rounded-xs"
                      >
                        {CONTACT_PHONE}
                      </a>
                    )}
                  </div>

                  <a
                    href={LINKEDIN_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sound.playClick()}
                    aria-label="Open LinkedIn profile"
                    title="LinkedIn"
                    className="inline-flex items-center justify-center p-1.5 rounded-xs text-[#2c241d] hover:text-[#8e141c] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9e1b24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#ece0cc]"
                  >
                    <LinkedInIcon className="w-4 h-4 opacity-85" />
                  </a>
                </div>

                {/* Selectable Fallback Email Address */}
                <span className="sm:ml-auto font-sans text-[11px] sm:text-xs text-[#4b4036]/90 select-all cursor-text border-b border-dotted border-[#4b4036]/45 pb-0.5">
                  {CONTACT_EMAIL}
                </span>

                {/* Screen-reader live region for clipboard confirmation */}
                <span className="sr-only" role="status" aria-live="polite">
                  {copyStatus === 'copied'
                    ? `${CONTACT_EMAIL} copied to clipboard.`
                    : copyStatus === 'error'
                      ? `Unable to copy automatically. Email address is ${CONTACT_EMAIL}.`
                      : ''}
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Desktop burgundy seat rows spacer (~31.9% of theater height) */}
        <div
          aria-hidden="true"
          className="hidden md:block w-full flex-1 min-h-[calc(var(--theater-h)*0.319)] pointer-events-none"
        />

        {/* Mobile Decorative Front Seats & Crimson Aisle (separate mobile crop, natural 1754:301 aspect ratio) */}
        <div
          aria-hidden="true"
          className="md:hidden w-full shrink-0 bg-[#060505] select-none"
        >
          <img
            src="/assets/cinema_seats_strip.jpg"
            alt=""
            className="w-full h-auto block"
          />
        </div>
      </div>

      {/* ROW 2: AUTO-SIZED END-CREDIT FOOTER INTEGRATED INTO FLOOR SHADOWS BELOW SEATS */}
      <footer
        ref={footerRef}
        className="relative z-10 w-full bg-gradient-to-t from-[#050303] via-[#060404] to-[#060505]/95 border-t border-[#8e141c]/30 px-5 sm:px-10 md:px-14 py-2.5 sm:py-3"
      >
        <div className="w-full max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-[13px] font-sans">
          <div className="text-[#f3ece0] tracking-wide">
            Built by Purva Bhadange
          </div>

          <nav
            aria-label="Contact end credits"
            className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-1"
          >
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-1 text-[#f3ece0] hover:text-netflix-red focus-visible:text-netflix-red transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-netflix-red focus-visible:ring-offset-2 focus-visible:ring-offset-[#050303] rounded-sm px-1 py-0.5"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                sound.playClick();
                onOpenResume?.();
              }}
              className="inline-flex items-center gap-1 text-[#f3ece0] hover:text-netflix-red focus-visible:text-netflix-red transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-netflix-red focus-visible:ring-offset-2 focus-visible:ring-offset-[#050303] rounded-sm px-1 py-0.5"
            >
              <span>Résumé</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <a
              href="/#projects"
              onClick={handleBackProjectsClick}
              className="inline-flex items-center gap-1 text-[#f3ece0] hover:text-netflix-red focus-visible:text-netflix-red transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-netflix-red focus-visible:ring-offset-2 focus-visible:ring-offset-[#050303] rounded-sm px-1 py-0.5"
            >
              <span>Back to projects</span>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
