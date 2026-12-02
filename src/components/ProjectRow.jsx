import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { sound } from '../utils/soundEffects';

// Elegant Quote Card matching 5th item of Row 2 in user reference (Image 3)
export function QuoteCard() {
  return (
    <div className="relative flex-shrink-0 w-[260px] sm:w-[285px] md:w-[310px] rounded-lg overflow-hidden bg-gradient-to-br from-[#1c0808] via-[#120808] to-[#0a0a0a] border border-netflix-red/30 shadow-[0_4px_25px_rgba(229,9,20,0.15)] p-6 flex flex-col justify-between select-none group transition-all duration-300 hover:border-netflix-red/60 hover:shadow-[0_4px_30px_rgba(229,9,20,0.25)]">
      {/* Top ambient glowing red star / diamond accent */}
      <div className="flex justify-center pt-2">
        <div className="w-2.5 h-2.5 rotate-45 bg-netflix-red shadow-[0_0_12px_#E50914] group-hover:scale-125 transition-transform" />
      </div>

      {/* Middle Quote in elegant serif font */}
      <div className="text-center space-y-1.5 my-auto py-3">
        <p className="font-serif italic text-2xl sm:text-3xl text-neutral-100 font-light tracking-wide drop-shadow leading-snug">
          Dream it.
        </p>
        <p className="font-serif italic text-2xl sm:text-3xl text-neutral-100 font-light tracking-wide drop-shadow leading-snug">
          Build it.
        </p>
        <p className="font-serif italic text-2xl sm:text-3xl text-neutral-100 font-light tracking-wide drop-shadow leading-snug">
          Ship it.
        </p>
      </div>

      {/* Bottom author */}
      <div className="text-center pb-1">
        <span className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-semibold">
          &mdash; DEVFLEX
        </span>
      </div>
    </div>
  );
}

export default function ProjectRow({
  categoryTitle,
  projects = [],
  onSelectProject,
  extraCard = null,
  showExploreAll = false
}) {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 20);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  const scroll = (direction) => {
    sound.playClick();
    if (rowRef.current) {
      const scrollAmount = rowRef.current.clientWidth * 0.75;
      rowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative group/row my-6 sm:my-8 px-4 sm:px-6 lg:px-8">
      {/* Category Header with Red Bar (1:1 with user reference in Image 3) */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2.5">
          <span className="w-1.5 h-5 bg-netflix-red rounded-full shadow-[0_0_8px_#E50914]" />
          <h3 className="text-base sm:text-lg md:text-xl font-bold font-cinematic text-neutral-100 tracking-wider uppercase">
            {categoryTitle}
          </h3>
        </div>

        {showExploreAll && (
          <span className="text-xs text-netflix-red font-semibold hover:underline cursor-pointer">
            Explore All Projects &gt;
          </span>
        )}
      </div>

      {/* Row Carousel Track Container */}
      <div className="relative">
        
        {/* Left Scroll Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            aria-label="Scroll Left"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 sm:w-12 h-32 sm:h-36 rounded-r-md bg-black/80 hover:bg-black/95 text-white opacity-0 group-hover/row:opacity-100 transition-all backdrop-blur-sm shadow-xl"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8 hover:scale-125 transition-transform" />
          </button>
        )}

        {/* Scrollable Track (Zero vertical scroll, completely smooth, clean Netflix spacing) */}
        <div
          ref={rowRef}
          data-project-row-track="true"
          onScroll={handleScroll}
          className="flex items-stretch space-x-3 sm:space-x-4 overflow-x-auto overflow-y-hidden no-scrollbar py-3 px-1 scroll-smooth"
          style={{ overflowY: 'hidden', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
          {extraCard}
        </div>

        {/* Right Scroll Arrow */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            aria-label="Scroll Right"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 flex items-center justify-center w-10 sm:w-12 h-32 sm:h-36 rounded-l-md bg-black/80 hover:bg-black/95 text-white opacity-0 group-hover/row:opacity-100 transition-all backdrop-blur-sm shadow-xl"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8 hover:scale-125 transition-transform" />
          </button>
        )}

      </div>
    </div>
  );
}
