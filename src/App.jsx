import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutPortalExperience from './components/AboutPortalExperience';
import EngineeringReelSection from './components/EngineeringReelSection';
import ProjectsPage from './components/ProjectsPage';
import IntroAnimation from './components/IntroAnimation';
import ResumeModal from './components/ResumeModal';
import { AboutQuickModal, SearchModal, NotificationModal } from './components/Modals';
import { sound } from './utils/soundEffects';

export default function App() {
  // Always show cinematic intro on initial entry/refresh from the very beginning
  const [showIntro, setShowIntro] = useState(true);
  // Default to 'Home' on initial landing
  const [currentPage, setCurrentPage] = useState('Home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    // Check initial URL hash
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash === 'projects') {
      setCurrentPage('Projects');
      setShowIntro(false);
      setTimeout(() => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else if (hash === 'stack' || hash === 'skills' || hash === 'tech stack') {
      setCurrentPage('Tech Stack');
      setShowIntro(false);
      setTimeout(() => {
        document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else if (hash === 'about') {
      setCurrentPage('About');
      setShowIntro(false);
      setTimeout(() => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      setCurrentPage('Home');
      setShowIntro(true);
    }

    // Scroll listener to update active navbar section dynamically as user scrolls down
    const handleScroll = () => {
      const projectsEl = document.getElementById('projects');
      const stackEl = document.getElementById('stack');
      const aboutEl = document.getElementById('about');

      if (projectsEl && projectsEl.getBoundingClientRect().top <= 320) {
        setCurrentPage('Projects');
      } else if (stackEl && stackEl.getBoundingClientRect().top <= 320) {
        setCurrentPage('Tech Stack');
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= 320) {
        setCurrentPage('About');
      } else {
        setCurrentPage('Home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();


    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (sectionName) => {
    sound.playClick();
    const normalized = sectionName.toLowerCase();

    if (normalized === 'home') {
      setCurrentPage('Home');
      window.history.replaceState(null, '', '#home');
      const el = document.getElementById('home');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (normalized === 'about') {
      setCurrentPage('About');
      window.history.replaceState(null, '', '#about');
      const el = document.getElementById('about');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (normalized === 'tech stack' || normalized === 'stack' || normalized === 'skills') {
      setCurrentPage('Tech Stack');
      window.history.replaceState(null, '', '#stack');
      const el = document.getElementById('stack');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (normalized === 'projects') {
      setCurrentPage('Projects');
      window.history.replaceState(null, '', '#projects');
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (normalized === 'contact') {
      handleNavigation('about');
    } else if (normalized === 'resume') {
      setIsResumeOpen(true);
    }
  };

  const handleReplayIntro = () => {
    try {
      sessionStorage.removeItem('devflex_intro_seen');
    } catch (e) { }
    setShowIntro(true);
    window.scrollTo({ top: 0 });
  };

  const handleSelectProject = (project) => {
    sound.playClick();
    setSelectedProject(project);
    setCurrentPage('Projects');

    // Smooth scroll to projects section
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }

    // Also focus/center the exact card in the carousel track
    if (project?.id) {
      setTimeout(() => {
        const cardEl = document.getElementById(`project-card-${project.id}`);
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }
      }, 150);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#080808] text-white selection:bg-netflix-red selection:text-white">
      {/* 1. CINEMATIC INTRO SEQUENCE */}
      {showIntro && (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      )}

      {/* 2. PERSISTENT NAVBAR: DEVFLEX | HOME | ABOUT | PROJECTS | CONTACT */}
      <Navbar
        activeSection={currentPage}
        onNavigate={handleNavigation}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotifications={() => setIsNotificationOpen(!isNotificationOpen)}
        onOpenProfile={() => setIsAboutOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      {/* 3. CONTINUOUS CINEMATIC STREAM: PAGE 1 (HOME) FOLLOWED DIRECTLY BY PAGE 2 (PROJECTS) */}
      <main className="relative">
        {/* Subtle Ambient Red Lighting Sweep that pulses on active section change */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + '-ambient-lighting'}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: [0, 0.35, 0], scale: [0.96, 1.08, 1.15] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
            className="pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(229,9,20,0.28),transparent_75%)]"
          />
        </AnimatePresence>

        {/* SECTION 1: APPROVED HERO LANDING (PAGE 1) */}
        <section id="home" className="relative w-full h-screen">
          <HeroSection
            onExplore={() => handleNavigation('Projects')}
            onOpenAbout={() => handleNavigation('About')}
            onScrollNext={() => handleNavigation('About')}
          />
        </section>

        {/* SECTION 2: CINEMATIC FILM CLAPPERBOARD & MOVIE DEBUT ABOUT (PAGE 2) */}
        <section id="about" className="relative w-full">
          <AboutPortalExperience
            onExploreProjects={() => handleNavigation('Projects')}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        </section>

        {/* SECTION 3: DYNAMIC 3D CINEMATIC ENGINEERING REEL & RECOGNITION (PAGE 3) */}
        <section id="stack" className="relative w-full lg:h-screen lg:max-h-screen overflow-hidden">
          <EngineeringReelSection />
        </section>

        {/* SECTION 4: CINEMATIC PROJECTS SHOWCASE (PAGE 4) */}
        <section id="projects" className="relative w-full">
          <ProjectsPage
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
          />
        </section>
      </main>

      {/* 4. CINEMATIC FOOTER */}
      <footer className="w-full border-t border-neutral-900 bg-[#060606] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
          <div className="flex items-center space-x-3">
            <span className="font-bebas text-lg text-netflix-red tracking-wider">DEVFLEX</span>
            <span>&bull;</span>
            <span>Purva Bhadange Portfolio</span>
          </div>

          <div className="flex items-center space-x-6 text-neutral-400">
            <button
              onClick={() => handleNavigation('Home')}
              className={`hover:text-white transition-colors ${currentPage === 'Home' ? 'text-netflix-red font-semibold' : ''}`}
            >
              Page 1: Home
            </button>
            <button
              onClick={() => handleNavigation('About')}
              className={`hover:text-white transition-colors ${currentPage === 'About' ? 'text-netflix-red font-semibold' : ''}`}
            >
              Page 2: About
            </button>
            <button
              onClick={() => handleNavigation('Tech Stack')}
              className={`hover:text-white transition-colors ${currentPage === 'Tech Stack' ? 'text-netflix-red font-semibold' : ''}`}
            >
              Tech Stack
            </button>
            <button
              onClick={() => handleNavigation('Projects')}
              className={`hover:text-white transition-colors ${currentPage === 'Projects' ? 'text-netflix-red font-semibold' : ''}`}
            >
              Page 3: Projects
            </button>
            <button
              onClick={() => setIsResumeOpen(true)}
              className="hover:text-white transition-colors"
            >
              Resume
            </button>
          </div>

          <button
            onClick={handleReplayIntro}
            className="text-neutral-400 hover:text-white transition-colors underline underline-offset-4"
          >
            Replay Intro Sequence
          </button>
        </div>
      </footer>

      {/* 5. INTERACTIVE MODALS */}
      <AboutQuickModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        onExplore={() => {
          setIsAboutOpen(false);
          handleNavigation('Projects');
        }}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelect={(sec) => handleNavigation(sec)}
        onSelectProject={handleSelectProject}
      />

      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
