import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutPortalExperience from './components/AboutPortalExperience';
import EngineeringReelSection from './components/EngineeringReelSection';
import ProjectsPage from './components/ProjectsPage';
import ContactSection, { INITIAL_CONTACT_DRAFTS } from './components/ContactSection';
import IntroAnimation from './components/IntroAnimation';
import ResumeModal from './components/ResumeModal';
import { AboutQuickModal, SearchModal, NotificationModal } from './components/Modals';
import { sound } from './utils/soundEffects';

function isStandaloneContactPath() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/contact';
}

function getInitialHashSection() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'contact') return { page: 'Contact', id: 'contact' };
  if (hash === 'projects') return { page: 'Projects', id: 'projects' };
  if (hash === 'stack' || hash === 'skills' || hash === 'tech stack') return { page: 'Tech Stack', id: 'stack' };
  if (hash === 'about') return { page: 'About', id: 'about' };
  if (hash === 'home') return { page: 'Home', id: 'home' };
  return null;
}

export default function App() {
  const [isStandaloneContact, setIsStandaloneContact] = useState(() => isStandaloneContactPath());

  // Show cinematic intro on fresh root landing, skip on deep-linked sections or direct /contact
  const [showIntro, setShowIntro] = useState(() => {
    if (isStandaloneContactPath()) return false;
    return !getInitialHashSection();
  });

  const [currentPage, setCurrentPage] = useState(() => {
    if (isStandaloneContactPath()) return 'Contact';
    return getInitialHashSection()?.page || 'Home';
  });

  // Preserve Contact selection & visitor drafts across both scroll flow and /contact entry paths
  const [contactReasonId, setContactReasonId] = useState('project');
  const [contactDrafts, setContactDrafts] = useState(INITIAL_CONTACT_DRAFTS);

  const [selectedProject, setSelectedProject] = useState(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleContactDraftChange = useCallback((reasonId, value) => {
    setContactDrafts((prev) => ({
      ...prev,
      [reasonId]: value,
    }));
  }, []);

  // Sync page title cleanly
  useEffect(() => {
    document.title = isStandaloneContact
      ? 'Contact — DEVFLEX | Purva Bhadange'
      : 'DEVFLEX — Purva Bhadange | AI/ML Engineer';
  }, [isStandaloneContact]);

  // Handle initial hash scroll on root & browser Back/Forward (popstate)
  useEffect(() => {
    if (!isStandaloneContactPath()) {
      const initialSection = getInitialHashSection();
      if (initialSection && initialSection.id !== 'home') {
        setTimeout(() => {
          document.getElementById(initialSection.id)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }

    const handlePopState = () => {
      const onStandaloneContact = isStandaloneContactPath();
      setIsStandaloneContact(onStandaloneContact);
      if (onStandaloneContact) {
        setCurrentPage('Contact');
        setShowIntro(false);
        window.scrollTo({ top: 0 });
      } else {
        const sec = getInitialHashSection();
        setCurrentPage(sec?.page || 'Home');
        if (sec?.id) {
          setTimeout(() => {
            document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        } else {
          window.scrollTo({ top: 0 });
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll-spy updates active nav item naturally without redirecting or resetting scroll
  useEffect(() => {
    if (isStandaloneContact) return undefined;

    const handleScroll = () => {
      const contactEl = document.getElementById('contact');
      const projectsEl = document.getElementById('projects');
      const stackEl = document.getElementById('stack');
      const aboutEl = document.getElementById('about');

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if ((contactEl && contactEl.getBoundingClientRect().top <= 340) || nearBottom) {
        setCurrentPage('Contact');
      } else if (projectsEl && projectsEl.getBoundingClientRect().top <= 320) {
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
  }, [isStandaloneContact]);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigation = (sectionName) => {
    sound.playClick();
    const normalized = sectionName.toLowerCase();

    if (normalized === 'resume') {
      setIsResumeOpen(true);
      return;
    }

    if (normalized === 'contact') {
      setCurrentPage('Contact');
      if (isStandaloneContact) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.history.replaceState(null, '', '#contact');
        scrollToSection('contact');
      }
      return;
    }

    const sectionMap = {
      home: { page: 'Home', hash: '#home', id: 'home' },
      about: { page: 'About', hash: '#about', id: 'about' },
      'tech stack': { page: 'Tech Stack', hash: '#stack', id: 'stack' },
      stack: { page: 'Tech Stack', hash: '#stack', id: 'stack' },
      skills: { page: 'Tech Stack', hash: '#stack', id: 'stack' },
      projects: { page: 'Projects', hash: '#projects', id: 'projects' },
    };

    const target = sectionMap[normalized];
    if (!target) return;

    setCurrentPage(target.page);

    if (isStandaloneContact) {
      setIsStandaloneContact(false);
      window.history.pushState({}, '', `/${target.hash}`);
      setTimeout(() => {
        scrollToSection(target.id);
      }, 60);
    } else {
      window.history.replaceState(null, '', target.hash);
      scrollToSection(target.id);
    }
  };

  const handleReplayIntro = () => {
    try {
      sessionStorage.removeItem('devflex_intro_seen');
    } catch (e) { }
    if (isStandaloneContact) {
      setIsStandaloneContact(false);
      setCurrentPage('Home');
      window.history.pushState({}, '', '/');
    }
    setShowIntro(true);
    window.scrollTo({ top: 0 });
  };

  const handleSelectProject = (project) => {
    sound.playClick();
    setSelectedProject(project);
    setCurrentPage('Projects');

    if (isStandaloneContact) {
      setIsStandaloneContact(false);
      window.history.pushState({}, '', '/#projects');
    }

    setTimeout(() => {
      scrollToSection('projects');
      if (project?.id) {
        setTimeout(() => {
          const cardEl = document.getElementById(`project-card-${project.id}`);
          if (cardEl) {
            cardEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
          }
        }, 120);
      }
    }, isStandaloneContact ? 80 : 0);
  };

  return (
    <div className="relative min-h-screen bg-[#080808] text-white selection:bg-netflix-red selection:text-white">
      {/* 1. CINEMATIC INTRO SEQUENCE (Root entry only) */}
      {showIntro && !isStandaloneContact && (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      )}

      {/* 2. PERSISTENT NAVBAR: DEVFLEX | HOME | ABOUT | TECH STACK | PROJECTS | CONTACT */}
      <Navbar
        activeSection={currentPage}
        onNavigate={handleNavigation}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotifications={() => setIsNotificationOpen(!isNotificationOpen)}
        onOpenProfile={() => setIsAboutOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      {isStandaloneContact ? (
        /* DIRECT /contact ROUTE — aligns below --nav-height and reuses the exact same Contact component */
        <main className="relative" style={{ paddingTop: 'var(--nav-height, 64px)' }}>
          <section
            id="contact"
            className="relative w-full"
            style={{ scrollMarginTop: 'var(--nav-height, 64px)' }}
          >
            <ContactSection
              activeReasonId={contactReasonId}
              onSelectReason={setContactReasonId}
              drafts={contactDrafts}
              onDraftChange={handleContactDraftChange}
              onOpenResume={() => setIsResumeOpen(true)}
              onBackToProjects={() => handleNavigation('Projects')}
            />
          </section>
        </main>
      ) : (
        /* CONTINUOUS CINEMATIC STREAM: HOME -> ABOUT -> TECH STACK -> PROJECTS -> CONTACT */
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

          {/* SECTION 1: APPROVED HERO LANDING */}
          <section id="home" className="relative w-full h-screen">
            <HeroSection
              onExplore={() => handleNavigation('Projects')}
              onOpenAbout={() => handleNavigation('About')}
              onScrollNext={() => handleNavigation('About')}
            />
          </section>

          {/* SECTION 2: CINEMATIC FILM CLAPPERBOARD & MOVIE DEBUT ABOUT */}
          <section id="about" className="relative w-full">
            <AboutPortalExperience
              onExploreProjects={() => handleNavigation('Projects')}
              onOpenResume={() => setIsResumeOpen(true)}
            />
          </section>

          {/* SECTION 3: DYNAMIC 3D CINEMATIC ENGINEERING REEL & RECOGNITION */}
          <section id="stack" className="relative w-full lg:h-screen lg:max-h-screen overflow-hidden">
            <EngineeringReelSection />
          </section>

          {/* SECTION 4: CINEMATIC PROJECTS SHOWCASE */}
          <section id="projects" className="relative w-full">
            <ProjectsPage
              selectedProject={selectedProject}
              onSelectProject={setSelectedProject}
            />
          </section>

          {/* SECTION 5: FULL-BLEED CINEMA CONTACT & END-CREDIT FOOTER */}
          <section
            id="contact"
            className="relative w-full"
            style={{ scrollMarginTop: 'var(--nav-height, 64px)' }}
          >
            <ContactSection
              activeReasonId={contactReasonId}
              onSelectReason={setContactReasonId}
              drafts={contactDrafts}
              onDraftChange={handleContactDraftChange}
              onOpenResume={() => setIsResumeOpen(true)}
              onBackToProjects={() => handleNavigation('Projects')}
            />
          </section>
        </main>
      )}

      {/* 3. INTERACTIVE MODALS */}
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
