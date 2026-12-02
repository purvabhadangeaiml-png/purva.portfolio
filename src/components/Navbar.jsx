import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, Volume2, VolumeX, Menu, X, FileText, RotateCcw } from 'lucide-react';
import { sound } from '../utils/soundEffects';

// Crisp Brand SVGs
const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Navbar({
  activeSection = 'Home',
  onNavigate,
  onOpenSearch,
  onOpenNotifications,
  onOpenProfile,
  onOpenResume,
  onReplayIntro
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const navItems = ['Home', 'About', 'Tech Stack', 'Projects', 'Contact'];

  useEffect(() => {
    const el = headerRef.current;
    if (!el || typeof document === 'undefined') return undefined;

    const updateHeight = () => {
      const h = Math.ceil(el.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty('--nav-height', `${h}px`);
      }
    };

    updateHeight();

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateHeight);
      ro.observe(el);
    }
    window.addEventListener('resize', updateHeight, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateHeight);
    };
  }, [isScrolled]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled
          ? 'bg-[#080808]/90 backdrop-blur-md border-b border-neutral-900/60 shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-3 sm:py-3.5'
          : 'bg-gradient-to-b from-black/85 via-black/40 to-transparent py-4 sm:py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* LEFT: DEVFLEX Brand Logo */}
          <div className="flex items-center space-x-6 lg:space-x-10">
            <button
              onClick={() => {
                sound.playClick();
                onNavigate?.('Home');
              }}
              className="group flex items-center focus:outline-none"
            >
              <span className="font-bebas text-2xl sm:text-3xl tracking-wider text-netflix-red drop-shadow-[0_0_12px_rgba(229,9,20,0.6)] group-hover:drop-shadow-[0_0_20px_rgba(229,9,20,0.9)] transition-all">
                DEVFLEX
              </span>
            </button>

            {/* CENTER NAVIGATION (Desktop) */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-sm">
              {navItems.map((item) => {
                const isActive = activeSection === item;
                return (
                  <button
                    key={item}
                    onClick={() => {
                      sound.playClick();
                      onNavigate?.(item);
                    }}
                    className={`relative py-1 font-medium tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 ${isActive ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
                      }`}
                  >
                    <span>{item}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-netflix-red shadow-[0_0_12px_rgba(229,9,20,0.95),0_0_4px_rgba(255,255,255,0.8)] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* RIGHT CONTROLS */}
          <div className="flex items-center space-x-3 sm:space-x-5">

            {/* Audio Ambient Mute/Unmute */}
            <button
              onClick={handleSoundToggle}
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              className="p-1.5 sm:p-2 text-neutral-400 hover:text-white transition-colors rounded-full hover:bg-neutral-800/40"
            >
              {isMuted ? <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-500" /> : <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            {/* Search Icon */}
            <button
              onClick={() => {
                sound.playClick();
                onOpenSearch?.();
              }}
              title="Search Portfolio"
              className="p-1.5 sm:p-2 text-neutral-300 hover:text-white transition-colors rounded-full hover:bg-neutral-800/40 focus:outline-none"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Notification Bell with Badge '3' */}
            <button
              onClick={() => {
                sound.playClick();
                onOpenNotifications?.();
              }}
              title="Notifications"
              className="relative p-1.5 sm:p-2 text-neutral-300 hover:text-white transition-colors rounded-full hover:bg-neutral-800/40 focus:outline-none"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-netflix-red text-[10px] font-bold text-white shadow-[0_0_8px_rgba(229,9,20,0.8)]">
                3
              </span>
            </button>

            {/* Profile Avatar & Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  sound.playClick();
                  setIsProfileOpen(!isProfileOpen);
                }}
                className="group flex items-center focus:outline-none"
              >
                <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full overflow-hidden border-2 border-neutral-700/80 group-hover:border-netflix-red transition-all shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                  <img
                    src="/assets/purva_avatar.png"
                    alt="Purva Bhadange"
                    className="h-full w-full object-cover object-center"
                    onError={(e) => {
                      e.target.src = '/assets/reference_original.jpg';
                    }}
                  />
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-3 w-56 rounded-md bg-[#121212]/95 border border-neutral-800 shadow-[0_10px_35px_rgba(0,0,0,0.95)] backdrop-blur-xl py-2 z-50 text-sm animate-in fade-in zoom-in-95 duration-200">
                  <div className="px-4 py-2 border-b border-neutral-800/80">
                    <p className="text-white font-medium">Purva Bhadange</p>
                    <p className="text-xs text-netflix-red font-medium">AI/ML Engineer</p>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        onNavigate?.('About');
                      }}
                      className="w-full flex items-center space-x-2.5 px-4 py-2 text-left text-neutral-300 hover:text-white hover:bg-neutral-800/60 transition-colors"
                    >
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span>About Purva (Movie Debut)</span>
                    </button>
                    <a
                      href="https://github.com/PurvaBhadange"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2.5 px-4 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800/60 transition-colors"
                    >
                      <GithubIcon className="w-4 h-4 text-neutral-400" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2.5 px-4 py-2 text-neutral-300 hover:text-white hover:bg-neutral-800/60 transition-colors"
                    >
                      <LinkedinIcon className="w-4 h-4 text-neutral-400" />
                      <span>LinkedIn</span>
                    </a>
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        sound.playClick();
                        onOpenResume?.();
                      }}
                      className="w-full flex items-center space-x-2.5 px-4 py-2 text-left text-neutral-300 hover:text-white hover:bg-neutral-800/60 transition-colors"
                    >
                      <FileText className="w-4 h-4 text-netflix-red" />
                      <span>Resume (PDF)</span>
                    </button>
                  </div>

                  <div className="border-t border-neutral-800/80 pt-1 mt-1">
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        onReplayIntro?.();
                      }}
                      className="w-full flex items-center space-x-2.5 px-4 py-2 text-left text-xs text-neutral-400 hover:text-white hover:bg-neutral-800/60 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Replay Cinematic Intro</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 text-neutral-400 hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#0c0c0c]/98 border-b border-neutral-800 px-4 pt-3 pb-5 space-y-3">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => {
                  sound.playClick();
                  onNavigate?.(item);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left py-2 px-3 rounded text-base font-medium ${activeSection === item ? 'bg-netflix-red/15 text-netflix-red font-semibold' : 'text-neutral-300'
                  }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
