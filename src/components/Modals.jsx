import React, { useState, useEffect } from 'react';
import { X, Play, Brain, Database, Code, Sparkles, ExternalLink, Search, CheckCircle, ChevronRight, Home, FileText, Layers, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/projectsData';
import { sound } from '../utils/soundEffects';

function GitHubIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

/**
 * AboutQuickModal — Triggered by '+' button on Hero
 * Styled like Netflix "More Info" modal with authentic engineering details
 */
export function AboutQuickModal({ isOpen, onClose, onExplore }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-[#141414] border border-neutral-800 shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
        >
          {/* Header Banner */}
          <div className="relative h-44 sm:h-52 w-full bg-gradient-to-r from-netflix-red/30 via-neutral-900 to-black overflow-hidden flex items-end p-6">
            <div className="absolute inset-0 ambient-red-glow opacity-60" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10">
              <span className="inline-block px-2.5 py-0.5 mb-2 text-[11px] font-bold tracking-wider uppercase bg-netflix-red text-white rounded">
                DEVFLEX ORIGINAL
              </span>
              <h3 className="text-2xl sm:text-3xl font-cinematic font-bold text-white">
                PURVA BHADANGE
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 font-sans tracking-wide">
                AI/ML Engineer &bull; Data Science Specialist
              </p>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6 text-sm text-neutral-300 leading-relaxed max-h-[60vh] overflow-y-auto">
            {/* Tagline */}
            <blockquote className="border-l-2 border-netflix-red pl-4 italic text-neutral-200 font-serif text-base">
              "Turning Data into Intelligence and Ideas into Intelligent Solutions."
            </blockquote>

            {/* Professional Hierarchy */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">
                Core Engineering Focus
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-lg bg-neutral-900/80 border border-neutral-800/80">
                  <div className="flex items-center space-x-2 text-netflix-red font-semibold mb-1">
                    <Brain className="w-4 h-4" />
                    <span>1. AI / ML Engineering</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Primary focus: Machine learning pipelines, deep learning, computer vision, and neural network architectures.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-neutral-900/80 border border-neutral-800/80">
                  <div className="flex items-center space-x-2 text-red-400 font-semibold mb-1">
                    <Database className="w-4 h-4" />
                    <span>2. Data Science</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Data analytics, statistical modeling, hypothesis testing, predictive analysis, and actionable insights.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-neutral-900/80 border border-neutral-800/80">
                  <div className="flex items-center space-x-2 text-neutral-200 font-semibold mb-1">
                    <Code className="w-4 h-4" />
                    <span>3. Software Development</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Engineering solid application foundations, clean APIs, scalable backends, and responsive user experiences.
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-neutral-900/80 border border-neutral-800/80">
                  <div className="flex items-center space-x-2 text-amber-400 font-semibold mb-1">
                    <Sparkles className="w-4 h-4" />
                    <span>4. AI Engineering (Exploring)</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Emerging focus: LLM applications, agentic workflows, RAG systems, and next-gen intelligent tooling.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  onClose();
                  onExplore?.();
                }}
                className="flex items-center space-x-2 rounded-md bg-netflix-red px-5 py-2 text-xs font-semibold text-white hover:bg-netflix-darkRed transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Explore Journey</span>
              </button>
              <button
                onClick={onClose}
                className="rounded-md border border-neutral-700 px-4 py-2 text-xs font-medium text-neutral-300 hover:border-neutral-400 hover:text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

/**
 * SearchModal — Authentic Command Palette with Deep Project Discovery
 * Clicking any project immediately opens that exact project modal & centers it on screen
 */
export function SearchModal({ isOpen, onClose, onSelect, onSelectProject }) {
  const [query, setQuery] = useState('');

  // Quick suggestion tags matching the user's technical stack
  const quickTags = [
    'Voice RAG', 'XGBoost', 'LangGraph', 'FastAPI', 'React', 'Next.js', 'Streamlit', 'FalkorDB', 'Physics ML'
  ];

  // Comprehensive multi-attribute project search
  const filteredProjects = PROJECTS.filter((p) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase().trim();
    const searchCorpus = [
      p.title,
      p.fullTitle,
      p.tagline,
      p.shortDesc,
      p.description,
      p.problemStatement,
      p.approach,
      p.category,
      p.badge,
      ...(p.technologies || []),
      ...(p.tags || []),
      ...(p.highlights || [])
    ].filter(Boolean).join(' ').toLowerCase();

    return searchCorpus.includes(q);
  });

  const generalItems = [
    { title: 'Page 1: Home — Hero Landing', section: 'Home', category: 'Page 1', desc: 'Hero introduction & profile spotlight', icon: Home },
    { title: 'Page 2: Projects — The Collection (Chapter 02)', section: 'Projects', category: 'Page 2', desc: 'Engineered systems & collections', icon: Layers },
    { title: 'About Purva Bhadange', section: 'About', category: 'Profile', desc: 'Core engineering focus & philosophy', icon: Brain },
    { title: 'Curriculum Vitae / Resume (PDF)', section: 'Resume', category: 'Credentials', desc: 'Verified technical qualifications', icon: FileText },
  ].filter((s) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase().trim();
    return s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q);
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Enter' && filteredProjects.length > 0) {
        handlePickProject(filteredProjects[0]);
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredProjects]);

  const handlePickProject = (proj) => {
    sound.playClick();
    if (onSelectProject) {
      onSelectProject(proj);
    } else if (onSelect) {
      onSelect('Projects');
    }
    onClose();
  };

  const handlePickSection = (sec) => {
    sound.playClick();
    onSelect?.(sec);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-3 sm:px-4 bg-black/85 backdrop-blur-md overflow-hidden select-none"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -20 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl rounded-2xl bg-[#141414] border border-neutral-800 shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. SEARCH INPUT HEADER */}
        <div className="flex items-center border-b border-neutral-800 px-4 sm:px-5 py-3.5 bg-[#181818]">
          <Search className="w-5 h-5 text-neutral-400 mr-3 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search projects, engineering skills, topics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm sm:text-base text-white placeholder-neutral-500 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-neutral-400 hover:text-white px-2 py-1 mr-2 rounded hover:bg-neutral-800"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-white flex-shrink-0 p-1 hover:bg-neutral-800 rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2. SUGGESTION PILLS (When query is empty or short) */}
        {!query && (
          <div className="px-4 sm:px-5 py-2.5 border-b border-neutral-800/80 bg-[#121212] flex items-center space-x-2 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1 flex-shrink-0">
              <Sparkles className="w-3 h-3 text-netflix-red" />
              <span>Quick Topics:</span>
            </span>
            {quickTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className="px-2.5 py-1 rounded-full bg-neutral-900 border border-neutral-800 hover:border-neutral-600 text-[11px] font-mono text-neutral-300 hover:text-white whitespace-nowrap transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* 3. SCROLLABLE RESULTS CONTAINER */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-4">
          
          {/* SECTION A: MATCHING PROJECTS */}
          {filteredProjects.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between px-2 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                <span>Projects ({filteredProjects.length})</span>
                <span className="text-netflix-red">Click to open full specs</span>
              </div>

              <div className="space-y-2">
                {filteredProjects.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handlePickProject(p)}
                    className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl bg-neutral-900/60 hover:bg-neutral-800/80 border border-neutral-800/80 hover:border-neutral-600 transition-all cursor-pointer shadow-sm hover:shadow-md"
                  >
                    {/* Left: Thumbnail + Metadata */}
                    <div className="flex items-center space-x-3.5 min-w-0">
                      {/* Thumbnail Image */}
                      <div className="relative w-20 sm:w-24 aspect-[16/9] rounded-md overflow-hidden bg-black flex-shrink-0 border border-neutral-800">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover object-center filter brightness-95 group-hover:scale-105 transition-transform duration-300"
                        />
                        {p.liveDemo && (
                          <span className="absolute top-1 right-1 px-1 py-0.2 rounded text-[8px] font-mono font-bold bg-green-950/90 border border-green-500/70 text-green-300">
                            LIVE
                          </span>
                        )}
                      </div>

                      {/* Title & Tagline */}
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-sm font-bold text-white group-hover:text-netflix-red transition-colors truncate">
                            {p.title}
                          </h4>
                          <span className="text-[10px] text-green-400 font-mono font-bold hidden sm:inline">
                            {p.matchScore}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 font-sans truncate">
                          {p.shortDesc || p.tagline || p.description}
                        </p>
                        {/* Tech tags */}
                        <div className="flex items-center space-x-1.5 overflow-hidden pt-0.5">
                          {(p.tags || p.technologies || []).slice(0, 3).map((t, idx) => (
                            <span
                              key={idx}
                              className="px-1.5 py-0.5 rounded bg-black/60 border border-neutral-800 text-[9px] font-mono text-neutral-400 truncate max-w-[80px]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right: Badges & Direct Actions */}
                    <div className="flex items-center justify-between sm:justify-end space-x-2 sm:space-x-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-800/60 flex-shrink-0">
                      
                      {/* Category Badge */}
                      <span className="text-[10px] text-neutral-400 font-mono uppercase bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded truncate max-w-[130px] hidden md:inline-block">
                        {p.category}
                      </span>

                      {/* Direct Buttons */}
                      <div className="flex items-center space-x-1.5 ml-auto sm:ml-0">
                        {/* Live Demo Direct Link */}
                        {p.liveDemo && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              sound.playClick();
                              window.open(p.liveDemo, '_blank', 'noopener,noreferrer');
                            }}
                            title="Launch Live Demo"
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black hover:bg-neutral-200 transition-all hover:scale-110 active:scale-95 shadow"
                          >
                            <Play className="w-3 h-3 fill-black translate-x-0.2" />
                          </button>
                        )}

                        {/* GitHub Direct Link */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            sound.playClick();
                            window.open(p.github, '_blank', 'noopener,noreferrer');
                          }}
                          title="View GitHub Repository"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-600 bg-neutral-900 text-white hover:border-white hover:bg-neutral-800 transition-all hover:scale-110 active:scale-95"
                        >
                          <GitHubIcon className="w-3.5 h-3.5 fill-white" />
                        </button>

                        {/* Arrow indicator */}
                        <div className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 group-hover:text-white group-hover:border-white transition-all">
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION B: NAVIGATION & PAGES */}
          {generalItems.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-neutral-800/80">
              <div className="px-2 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                Navigation & Pages
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {generalItems.map((item, idx) => {
                  const Icon = item.icon || Layers;
                  return (
                    <button
                      key={idx}
                      onClick={() => handlePickSection(item.section)}
                      className="flex items-center justify-between p-3 rounded-xl bg-neutral-900/40 hover:bg-neutral-800/70 border border-neutral-800/80 hover:border-neutral-700 text-left transition-all group"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-300 group-hover:text-netflix-red transition-colors flex-shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h5 className="text-xs font-semibold text-white truncate group-hover:text-netflix-red transition-colors">
                            {item.title}
                          </h5>
                          <p className="text-[11px] text-neutral-400 truncate">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors flex-shrink-0 ml-2" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* NO RESULTS FOUND */}
          {filteredProjects.length === 0 && generalItems.length === 0 && (
            <div className="p-10 text-center space-y-2">
              <p className="text-sm text-neutral-300">
                No matching projects or topics found for <span className="text-netflix-red font-semibold">"{query}"</span>
              </p>
              <p className="text-xs text-neutral-400">
                Try searching by technology ("Voice RAG", "Python", "XGBoost", "React", "LangGraph", "FastAPI") or system name.
              </p>
            </div>
          )}

        </div>
      </motion.div>
    </div>
  );
}

/**
 * NotificationModal — Quick recent updates popover
 */
export function NotificationModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 1,
      title: 'Welcome to DEVFLEX',
      description: 'Cinematic portfolio platform v1.0 launched.',
      time: 'Just now',
    },
    {
      id: 2,
      title: 'AI/ML Engineering Focus',
      description: 'New deep learning & predictive pipelines in development.',
      time: 'Phase 1',
    },
    {
      id: 3,
      title: 'Resume & Connect',
      description: 'Feel free to explore and connect via LinkedIn or GitHub.',
      time: 'Active',
    },
  ];

  return (
    <div className="fixed top-16 right-4 sm:right-16 z-50 w-80 rounded-xl bg-[#141414]/95 border border-neutral-800 shadow-2xl backdrop-blur-xl p-4 animate-in fade-in zoom-in-95 duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">Notifications</h4>
        <button onClick={onClose} className="text-neutral-400 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="divide-y divide-neutral-800/60 mt-2">
        {notifications.map((n) => (
          <div key={n.id} className="py-2.5 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-200">{n.title}</span>
              <span className="text-[10px] text-neutral-500">{n.time}</span>
            </div>
            <p className="text-xs text-neutral-400">{n.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * SectionPlaceholder — High-end architectural placeholder for future sections
 * As requested in Section 11: Only Phase 1 (Home) is active, subsequent sections are placeholders.
 */
export function SectionPlaceholder({ id, title, subtitle, episodeNumber }) {
  return (
    <section
      id={id}
      className="relative min-h-[70vh] w-full flex items-center justify-center bg-[#080808] border-t border-neutral-900 px-6 py-24 select-none"
    >
      <div className="max-w-3xl text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-netflix-red/15 text-netflix-red border border-netflix-red/30">
          EPISODE {episodeNumber} &bull; PHASE 2 COMING NEXT
        </span>
        <h2 className="text-3xl sm:text-5xl font-cinematic font-bold text-neutral-200">
          {title}
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base font-sans max-w-xl mx-auto">
          {subtitle}
        </p>
        <p className="text-xs text-neutral-500 pt-2 font-mono">
          [ Planned Architecture Placeholder &bull; Awaiting Phase 2 Development ]
        </p>
      </div>
    </section>
  );
}
