import React from 'react';
import { TechLogo } from './TechLogos';

// 4 Cinematic Tiers matching the exact reference composition & covering all requested technologies
const FILMSTRIP_ROWS = [
  {
    id: 'row-1',
    category: 'PROGRAMMING',
    direction: 'left',
    duration: '30s',
    rotation: 'perspective(1200px) rotateY(-7deg) rotateZ(-2.2deg) scale(0.98)',
    items: [
      { name: 'Python', label: 'Python' },
      { name: 'C++', label: 'C++' },
      { name: 'C', label: 'C' },
      { name: 'Java', label: 'Java' },
      { name: 'SQL', label: 'SQL' },
    ]
  },
  {
    id: 'row-2',
    category: 'AI & MACHINE LEARNING',
    direction: 'right',
    duration: '36s',
    rotation: 'perspective(1200px) rotateY(-5deg) rotateZ(-1deg) scale(1.0)',
    items: [
      { name: 'scikit-learn', label: 'scikit-learn' },
      { name: 'XGBoost', label: 'XGBoost' },
      { name: 'NumPy', label: 'NumPy' },
      { name: 'Pandas', label: 'Pandas' },
      { name: 'Matplotlib', label: 'Matplotlib' },
      { name: 'Seaborn', label: 'Seaborn' },
    ]
  },
  {
    id: 'row-3',
    category: 'GENERATIVE AI & INTELLIGENT SYSTEMS',
    direction: 'left',
    duration: '28s',
    rotation: 'perspective(1200px) rotateY(-3deg) rotateZ(0.5deg) scale(1.01)',
    items: [
      { name: 'LangChain', label: 'LangChain' },
      { name: 'FAISS', label: 'FAISS' },
      { name: 'Gemini', label: 'Gemini' },
      { name: 'LLMs', label: 'LLMs' },
      { name: 'RAG', label: 'RAG' },
      { name: 'Embeddings', label: 'Embeddings' },
      { name: 'AI Agents', label: 'AI Agents' },
    ]
  },
  {
    id: 'row-4',
    category: 'DEVELOPMENT & TOOLS',
    direction: 'right',
    duration: '34s',
    rotation: 'perspective(1200px) rotateY(-1deg) rotateZ(1.8deg) scale(1.0)',
    items: [
      { name: 'FastAPI', label: 'FastAPI' },
      { name: 'Pydantic', label: 'Pydantic' },
      { name: 'Node.js', label: 'Node.js' },
      { name: 'React', label: 'React' },
      { name: 'Next.js', label: 'Next.js' },
      { name: 'Tailwind CSS', label: 'Tailwind CSS' },
      { name: 'MySQL', label: 'MySQL' },
      { name: 'MongoDB', label: 'MongoDB' },
      { name: 'FalkorDB', label: 'FalkorDB' },
      { name: 'Git', label: 'Git' },
      { name: 'Docker', label: 'Docker' },
      { name: 'Vercel', label: 'Vercel' },
    ]
  }
];

// Single 35mm Celluloid Film Frame Component with Sprockets
const FilmFrame = ({ item }) => {
  return (
    <div className="relative flex-shrink-0 w-[88px] sm:w-[98px] md:w-[108px] h-[58px] sm:h-[64px] md:h-[68px] bg-[#0c0c0c] border-x border-neutral-900/90 flex flex-col justify-between select-none group transition-all duration-300 hover:bg-[#141414] hover:shadow-[0_0_15px_rgba(229,9,20,0.35)] cursor-default">

      {/* TOP SPROCKET RAIL */}
      <div className="h-[9px] bg-black border-b border-neutral-900 flex items-center justify-around px-1 py-0.5">
        <span className="w-2 h-1 bg-[#050505] rounded-[1px] border border-neutral-800 shadow-inner" />
        <span className="w-2 h-1 bg-[#050505] rounded-[1px] border border-neutral-800 shadow-inner" />
        <span className="w-2 h-1 bg-[#050505] rounded-[1px] border border-neutral-800 shadow-inner" />
        <span className="w-2 h-1 bg-[#050505] rounded-[1px] border border-neutral-800 shadow-inner" />
      </div>

      {/* CENTER EXPOSURE CELL (LOGO & LABEL) */}
      <div className="flex-1 flex flex-col items-center justify-center px-1.5 py-0.5 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-netflix-red/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <div className="transform transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
          <TechLogo name={item.name} className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        <span className="mt-0.5 text-[8.5px] sm:text-[9.5px] font-sans font-medium tracking-wide text-neutral-300 group-hover:text-white transition-colors truncate max-w-full">
          {item.label}
        </span>
      </div>

      {/* BOTTOM SPROCKET RAIL */}
      <div className="h-[9px] bg-black border-t border-neutral-900 flex items-center justify-around px-1 py-0.5">
        <span className="w-2 h-1 bg-[#050505] rounded-[1px] border border-neutral-800 shadow-inner" />
        <span className="w-2 h-1 bg-[#050505] rounded-[1px] border border-neutral-800 shadow-inner" />
        <span className="w-2 h-1 bg-[#050505] rounded-[1px] border border-neutral-800 shadow-inner" />
        <span className="w-2 h-1 bg-[#050505] rounded-[1px] border border-neutral-800 shadow-inner" />
      </div>
    </div>
  );
};

export default function FilmstripReel() {
  return (
    <div className="relative w-full overflow-hidden select-none py-1">
      {/* Inline styles for butter-smooth GPU marquee animations */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes marquee-right {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-filmstrip-left {
          animation: marquee-left var(--duration, 30s) linear infinite;
          will-change: transform;
        }
        .animate-filmstrip-right {
          animation: marquee-right var(--duration, 35s) linear infinite;
          will-change: transform;
        }
      `}</style>

      {/* Ambient Red Rim Glow */}
      <div className="absolute -top-10 -right-10 w-72 h-72 bg-netflix-red/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-60 h-60 bg-netflix-red/10 rounded-full blur-3xl pointer-events-none" />

      {/* S-SHAPED CURVED FILMSTRIP TIERS */}
      <div className="space-y-1.5 sm:space-y-2 relative z-10">
        {FILMSTRIP_ROWS.map((row) => {
          const loopedItems = [...row.items, ...row.items, ...row.items, ...row.items];

          return (
            <div
              key={row.id}
              className="relative w-full overflow-hidden"
              style={{
                transform: row.rotation,
                transformOrigin: 'left center',
                transition: 'transform 0.4s ease'
              }}
            >
              {/* Glowing Crimson Rail Borders */}
              <div className="relative border-t border-b border-netflix-red/60 shadow-[0_0_10px_rgba(229,9,20,0.5)] bg-black/90">
                <div
                  className={`flex ${row.direction === 'left' ? 'animate-filmstrip-left' : 'animate-filmstrip-right'
                    }`}
                  style={{ '--duration': row.duration }}
                >
                  {loopedItems.map((item, itemIdx) => (
                    <FilmFrame key={`${row.id}-${item.name}-${itemIdx}`} item={item} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CINEMATIC FILM CANISTER / SPOOL ON THE FAR RIGHT */}
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-20 pointer-events-none opacity-90 drop-shadow-[0_0_25px_rgba(229,9,20,0.45)]">
        <img
          src="/assets/film_spool.png"
          alt="35mm Cinema Reel Spool"
          className="w-36 md:w-44 h-auto object-contain filter contrast-125 brightness-110"
        />
      </div>

      {/* Cinematic Edge Dissolve Gradients */}
      <div className="absolute top-0 left-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent pointer-events-none z-10" />
      <div className="absolute top-0 right-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-[#050505] via-[#050505]/70 to-transparent pointer-events-none z-10" />
    </div>
  );
}
