import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutPortalExperience from './components/AboutPortalExperience';
import EngineeringReelSection from './components/EngineeringReelSection';
import ScreeningRoomSection from './components/ScreeningRoomSection';
import ScreeningDetailView from './components/ScreeningDetailView';
import ProjectsPage from './components/ProjectsPage';
import ProjectDetailModal from './components/ProjectDetailModal';
import ContactSection, { INITIAL_CONTACT_DRAFTS } from './components/ContactSection';
import IntroAnimation from './components/IntroAnimation';
import ResumeModal from './components/ResumeModal';
import { AboutQuickModal, SearchModal, NotificationModal } from './components/Modals';
import { getScreeningRouteFromPathname } from './data/screeningRoomData';
import { sound } from './utils/soundEffects';
import { getOrdinaryEntryProps } from './utils/transitions';

function isStandaloneContactPath() {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/contact';
}

function getInitialScreeningRoute() {
  if (typeof window === 'undefined') return null;
  return getScreeningRouteFromPathname(window.location.pathname);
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
  const prefersReducedMotion = useReducedMotion();
  const [isStandaloneContact, setIsStandaloneContact] = useState(() => isStandaloneContactPath());
  const [screeningRoute, setScreeningRoute] = useState(() => getInitialScreeningRoute());
  const [screeningOriginMeta, setScreeningOriginMeta] = useState(null);
  const [returningScreeningMeta, setReturningScreeningMeta] = useState(null);
  const screeningOriginMetaRef = useRef(null);
  const closingScreeningViaUiRef = useRef(false);

  // Show cinematic intro on fresh root landing, skip on deep-linked sections, /contact, or /skills*
  const [showIntro, setShowIntro] = useState(() => {
    if (isStandaloneContactPath() || getInitialScreeningRoute()) return false;
    return !getInitialHashSection();
  });

  const [currentPage, setCurrentPage] = useState(() => {
    if (isStandaloneContactPath()) return 'Contact';
    if (getInitialScreeningRoute()) return 'Tech Stack';
    return getInitialHashSection()?.page || 'Home';
  });

  // Preserve Contact selection & visitor drafts across both scroll flow and /contact entry paths
  const [contactReasonId, setContactReasonId] = useState('project');
  const [contactDrafts, setContactDrafts] = useState(INITIAL_CONTACT_DRAFTS);

  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedProjectMeta, setSelectedProjectMeta] = useState(null);
  const selectedProjectMetaRef = useRef(null);
  const closingViaUiRef = useRef(false);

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

  const restoreProjectOrigin = useCallback((meta) => {
    if (!meta) return;
    if (meta.trackEl && typeof meta.trackScrollLeft === 'number') {
      meta.trackEl.scrollLeft = meta.trackScrollLeft;
    }
    if (typeof meta.windowScrollY === 'number' && typeof window !== 'undefined') {
      window.scrollTo({ top: meta.windowScrollY, behavior: 'auto' });
    }
  }, []);

  // Sync page title cleanly
  useEffect(() => {
    if (isStandaloneContact) {
      document.title = 'Contact — DEVFLEX | Purva Bhadange';
    } else if (screeningRoute?.poster) {
      document.title = `${screeningRoute.poster.title} — DEVFLEX | Purva Bhadange`;
    } else if (screeningRoute?.mode === 'lobby') {
      document.title = 'Screening Room — DEVFLEX | Purva Bhadange';
    } else {
      document.title = 'DEVFLEX — Purva Bhadange | AI/ML Engineer';
    }
  }, [isStandaloneContact, screeningRoute]);

  // Handle initial hash scroll on root & browser Back/Forward (popstate)
  useEffect(() => {
    if (!isStandaloneContactPath() && !getInitialScreeningRoute()) {
      const initialSection = getInitialHashSection();
      if (initialSection && initialSection.id !== 'home') {
        setTimeout(() => {
          document.getElementById(initialSection.id)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }

    const handlePopState = (event) => {
      // If a UI close already popped the modal entry, ignore duplicate popstate
      if (closingViaUiRef.current) {
        closingViaUiRef.current = false;
        return;
      }

      // If Back to lobby UI already popped the screening detail history entry, ensure we stay on #stack
      if (closingScreeningViaUiRef.current) {
        closingScreeningViaUiRef.current = false;
        setCurrentPage('Tech Stack');
        requestAnimationFrame(() => {
          document.getElementById('stack')?.scrollIntoView({ behavior: 'instant' });
        });
        return;
      }

      // Close open project modal cleanly on browser Back & restore scroll/carousel
      if (!event.state?.devflexProjectId && selectedProjectMetaRef.current !== undefined) {
        const meta = selectedProjectMetaRef.current;
        if (meta) {
          restoreProjectOrigin(meta);
        }
        setSelectedProject(null);
        setSelectedProjectMeta(null);
        selectedProjectMetaRef.current = null;
      }

      const nextScreening = getInitialScreeningRoute();
      const prevScreeningMeta = screeningOriginMetaRef.current;
      setScreeningRoute(nextScreening);

      if (nextScreening) {
        setIsStandaloneContact(false);
        setCurrentPage('Tech Stack');
        setShowIntro(false);
        if (nextScreening.mode === 'lobby' && prevScreeningMeta?.slug) {
          setReturningScreeningMeta({ slug: prevScreeningMeta.slug, fromDetailRect: null });
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const onStandaloneContact = isStandaloneContactPath();
      setIsStandaloneContact(onStandaloneContact);
      if (onStandaloneContact) {
        setCurrentPage('Contact');
        setShowIntro(false);
        window.scrollTo({ top: 0 });
      } else {
        // Returning from Screening Room detail to root stream (#stack)
        if (prevScreeningMeta?.slug) {
          setReturningScreeningMeta({ slug: prevScreeningMeta.slug, fromDetailRect: null });
          setTimeout(() => {
            document.getElementById('stack')?.scrollIntoView({ behavior: 'instant' });
          }, 40);
          screeningOriginMetaRef.current = null;
          setScreeningOriginMeta(null);
          setCurrentPage('Tech Stack');
          return;
        }

        const sec = getInitialHashSection();
        setCurrentPage(sec?.page || 'Home');
        if (sec?.id) {
          setTimeout(() => {
            document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        } else if (!event.state?.devflexProjectId) {
          window.scrollTo({ top: 0 });
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [restoreProjectOrigin]);

  // Scroll-spy updates active nav item naturally without redirecting or resetting scroll
  useEffect(() => {
    if (isStandaloneContact || screeningRoute) return undefined;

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
  }, [isStandaloneContact, screeningRoute]);

  const scrollToSection = useCallback(
    (id) => {
      const el = document.getElementById(id);
      const behavior = prefersReducedMotion ? 'auto' : 'smooth';
      if (el) {
        el.scrollIntoView({ behavior });
      } else if (id === 'home') {
        window.scrollTo({ top: 0, behavior });
      }
    },
    [prefersReducedMotion]
  );

  const handleNavigation = (sectionName) => {
    sound.playClick();
    const normalized = sectionName.toLowerCase();

    if (normalized === 'resume') {
      setIsResumeOpen(true);
      return;
    }

    // Close open project modal immediately if visitor navigates via Navbar
    if (selectedProject) {
      setSelectedProject(null);
      setSelectedProjectMeta(null);
      selectedProjectMetaRef.current = null;
    }

    if (normalized === 'contact') {
      setCurrentPage('Contact');
      if (isStandaloneContact) {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      } else if (screeningRoute) {
        setScreeningRoute(null);
        window.history.pushState({}, '', '/#contact');
        setTimeout(() => scrollToSection('contact'), 60);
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

    if (isStandaloneContact || screeningRoute) {
      setIsStandaloneContact(false);
      setScreeningRoute(null);
      window.history.pushState({}, '', `/${target.hash}`);
      setTimeout(() => {
        scrollToSection(target.id);
      }, 60);
    } else {
      window.history.replaceState(null, '', target.hash);
      scrollToSection(target.id);
    }
  };

  const handleSelectScreeningPoster = useCallback((poster, originMeta) => {
    if (!poster) return;
    const cameFromLobbyRoute = screeningRoute?.mode === 'lobby';
    const fullMeta = {
      ...originMeta,
      cameFromRoot: !cameFromLobbyRoute,
    };
    screeningOriginMetaRef.current = fullMeta;
    setScreeningOriginMeta(fullMeta);
    setReturningScreeningMeta(null);
    setScreeningRoute({ mode: 'detail', poster });
    setCurrentPage('Tech Stack');
    setShowIntro(false);

    if (typeof window !== 'undefined') {
      window.history.pushState(
        {
          ...(window.history.state || {}),
          devflexSkillsSlug: poster.slug,
          cameFromRoot: !cameFromLobbyRoute,
        },
        '',
        poster.href
      );
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [screeningRoute]);

  const handleBackFromScreeningDetail = useCallback(
    ({ slug, fromDetailRect }) => {
      const originMeta = screeningOriginMetaRef.current;
      const cameFromRoot = originMeta?.cameFromRoot ?? true;

      setReturningScreeningMeta({
        slug,
        fromDetailRect,
      });

      if (cameFromRoot) {
        setScreeningRoute(null);
        setCurrentPage('Tech Stack');
        if (typeof window !== 'undefined') {
          if (window.history.state?.devflexSkillsSlug) {
            closingScreeningViaUiRef.current = true;
            window.history.back();
          } else {
            window.history.replaceState({}, '', '/#stack');
          }
          const snapToStack = () => {
            document.getElementById('stack')?.scrollIntoView({ behavior: 'instant' });
          };
          requestAnimationFrame(snapToStack);
          setTimeout(snapToStack, 60);
        }
      } else {
        setScreeningRoute({ mode: 'lobby', poster: null });
        setCurrentPage('Tech Stack');
        if (typeof window !== 'undefined') {
          if (window.history.state?.devflexSkillsSlug) {
            closingScreeningViaUiRef.current = true;
            window.history.back();
          } else {
            window.history.replaceState({}, '', '/skills');
          }
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }

      screeningOriginMetaRef.current = null;
      setScreeningOriginMeta(null);
    },
    []
  );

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

  const handleSelectProject = useCallback(
    (project, originMeta = null) => {
      if (!project) return;
      sound.playClick();
      setSelectedProject(project);
      setSelectedProjectMeta(originMeta);
      selectedProjectMetaRef.current = originMeta;
      setCurrentPage('Projects');

      // Record a single modal history entry so browser Back closes detail view cleanly
      const targetUrl = isStandaloneContact ? '/#projects' : window.location.href;
      if (isStandaloneContact) {
        setIsStandaloneContact(false);
      }

      if (typeof window !== 'undefined') {
        if (window.history.state?.devflexProjectId) {
          window.history.replaceState(
            { ...(window.history.state || {}), devflexProjectId: project.id },
            '',
            targetUrl
          );
        } else {
          window.history.pushState(
            { ...(window.history.state || {}), devflexProjectId: project.id },
            '',
            targetUrl
          );
        }
      }

      if (isStandaloneContact) {
        setTimeout(() => {
          scrollToSection('projects');
        }, 80);
      } else if (!originMeta) {
        // When opened from SearchModal without a card origin, scroll to card context cleanly
        scrollToSection('projects');
        if (project?.id) {
          setTimeout(() => {
            const cardEl = document.getElementById(`project-card-${project.id}`);
            if (cardEl) {
              cardEl.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'center',
                inline: 'center',
              });
            }
          }, 120);
        }
      }
    },
    [isStandaloneContact, scrollToSection, prefersReducedMotion]
  );

  const handleCloseProject = useCallback(() => {
    const meta = selectedProjectMetaRef.current;
    setSelectedProject(null);
    setSelectedProjectMeta(null);
    selectedProjectMetaRef.current = null;
    restoreProjectOrigin(meta);

    if (typeof window !== 'undefined' && window.history.state?.devflexProjectId) {
      closingViaUiRef.current = true;
      window.history.back();
    }
  }, [restoreProjectOrigin]);

  const routeEntryProps = getOrdinaryEntryProps(prefersReducedMotion);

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
        <motion.main
          key="route-contact"
          {...routeEntryProps}
          className="relative"
          style={{ paddingTop: 'var(--nav-height, 64px)' }}
        >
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
        </motion.main>
      ) : screeningRoute ? (
        /* STANDALONE /skills OR /skills/:slug ROUTE — preserves persistent Navbar above */
        <main
          key={`route-skills-${screeningRoute.mode}-${screeningRoute.poster?.slug || 'lobby'}`}
          className="relative"
          style={{ paddingTop: 'var(--nav-height, 64px)' }}
        >
          {screeningRoute.mode === 'detail' && screeningRoute.poster ? (
            <ScreeningDetailView
              poster={screeningRoute.poster}
              originMeta={screeningOriginMeta}
              backHref={screeningOriginMeta?.cameFromRoot === false ? '/skills' : '/#stack'}
              onBackToLobby={handleBackFromScreeningDetail}
              onOpenResume={() => setIsResumeOpen(true)}
            />
          ) : (
            <ScreeningRoomSection
              onSelectPoster={handleSelectScreeningPoster}
              returningMeta={returningScreeningMeta}
              onClearReturningMeta={() => setReturningScreeningMeta(null)}
            />
          )}
        </main>
      ) : (
        /* CONTINUOUS CINEMATIC STREAM: HOME -> ABOUT -> SKILLS SCREENING ROOM -> PROJECTS -> CONTACT */
        <motion.main
          key="route-portfolio"
          {...routeEntryProps}
          className="relative"
        >
          {/* SECTION 1: APPROVED HERO LANDING */}
          <section id="home" className="relative w-full h-[64dvh] sm:h-[78dvh] md:h-screen min-h-[420px]">
            <HeroSection />
          </section>

          {/* SECTION 2: CINEMATIC FILM CLAPPERBOARD & MOVIE DEBUT ABOUT */}
          <section id="about" className="relative w-full">
            <AboutPortalExperience
              onExploreProjects={() => handleNavigation('Projects')}
              onOpenResume={() => setIsResumeOpen(true)}
            />
          </section>

          {/* SECTION 3: DEVFLEX SCREENING ROOM (SKILLS & CREDENTIALS LOBBY) */}
          <section
            id="stack"
            className="relative w-full"
            style={{ scrollMarginTop: 'var(--nav-height, 64px)' }}
          >
            <ScreeningRoomSection
              onSelectPoster={handleSelectScreeningPoster}
              returningMeta={returningScreeningMeta}
              onClearReturningMeta={() => setReturningScreeningMeta(null)}
            />
          </section>

          {/* SECTION 4: CINEMATIC PROJECTS SHOWCASE */}
          <section
            id="projects"
            className="relative w-full"
            style={{ scrollMarginTop: 'var(--nav-height, 64px)' }}
          >
            <ProjectsPage
              selectedProject={selectedProject}
              originMeta={selectedProjectMeta}
              onSelectProject={handleSelectProject}
              onCloseProject={handleCloseProject}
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
        </motion.main>
      )}

      {/* 3. EXPANDED PROJECT DETAIL MODAL (Single shared instance with FLIP + Back restoration) */}
      <ProjectDetailModal
        project={selectedProject}
        originMeta={selectedProjectMeta}
        isOpen={!!selectedProject}
        onClose={handleCloseProject}
        onSelectProject={handleSelectProject}
      />

      {/* 4. INTERACTIVE MODALS */}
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
