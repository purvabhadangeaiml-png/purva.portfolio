import React from 'react';

/**
 * Renders the 3:4 poster artwork for any Screening Room destination.
 * Supplied prints fill the 3:4 inner aperture edge-to-edge with object-fit: contain
 * and remain fixed inside the frame during spotlight lift effects.
 */
export default function ScreeningPosterArtwork({
  poster,
  showTitle = true,
  className = '',
  titleClassName = '',
}) {
  if (!poster) return null;

  // Supplied 3:4 prints (Experience, Hackathons, Achievement and Certifications)
  if (poster.hasBakedTitle) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-[#060505] select-none ${className}`}
      >
        <img
          src={poster.artwork}
          alt=""
          aria-hidden="true"
          className="block w-full h-full object-contain"
          draggable={false}
        />
      </div>
    );
  }

  // Tech Stack & Subjects (retained 4-layer silicon artwork + live HTML title)
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#060505] select-none ${className}`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 62%, rgba(42, 22, 16, 0.35) 0%, rgba(10, 8, 8, 0.92) 72%, #050404 100%)',
        }}
      />

      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {[
          { src: '/assets/screening-room/silicon-layer-4.png', z: 10 },
          { src: '/assets/screening-room/silicon-layer-3.png', z: 20 },
          { src: '/assets/screening-room/silicon-layer-2.png', z: 30 },
          { src: '/assets/screening-room/silicon-layer-1.png', z: 40 },
        ].map((layer) => (
          <img
            key={layer.src}
            src={layer.src}
            alt=""
            aria-hidden="true"
            style={{ zIndex: layer.z }}
            className="block absolute inset-0 w-full h-full object-contain pointer-events-none"
            draggable={false}
          />
        ))}
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,5,5,0.72) 0%, rgba(6,5,5,0.18) 28%, transparent 45%, rgba(6,5,5,0.35) 100%)',
        }}
      />

      {showTitle && (
        <div className="relative z-20 pt-[10%] px-[8%] text-center">
          <h3
            className={`font-serif font-normal tracking-[-0.01em] text-[#f5efe4] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] leading-[1.08] ${titleClassName}`}
          >
            {poster.title}
          </h3>
        </div>
      )}
    </div>
  );
}
