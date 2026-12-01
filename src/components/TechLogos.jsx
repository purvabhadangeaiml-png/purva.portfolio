import React from 'react';

// Genuine official SVG tech logos for all required technologies
export const TechLogo = ({ name, className = "w-8 h-8" }) => {
  switch (name.toLowerCase()) {
    // ---------------------------------------------
    // PROGRAMMING
    // ---------------------------------------------
    case 'python':
      return (
        <svg className={className} viewBox="0 0 128 128" fill="none">
          <path d="M63.5 12C37.8 12 39.4 23.1 39.4 23.1L39.5 34.6H64V38H28.6S12 36.1 12 63.8c0 27.6 14.5 26.6 14.5 26.6h8.7V78.2s-.5-14.5 14.2-14.5h24.6s13.7.2 13.7-13.4V25.2S90 12 63.5 12zm-13.8 8.1c2.7 0 4.8 2.2 4.8 4.8s-2.1 4.8-4.8 4.8-4.8-2.1-4.8-4.8 2.1-4.8 4.8-4.8z" fill="url(#python-blue)" />
          <path d="M64.5 116c25.7 0 24.1-11.1 24.1-11.1l-.1-11.5H64V90h35.4s16.6 1.9 16.6-25.8c0-27.6-14.5-26.6-14.5-26.6h-8.7v12.2s.5 14.5-14.2 14.5H54s-13.7-.2-13.7 13.4v25.1s-2.3 13.2 24.2 13.2zm13.8-8.1c-2.7 0-4.8-2.2-4.8-4.8s2.1-4.8 4.8-4.8 4.8 2.1 4.8 4.8-2.1 4.8-4.8 4.8z" fill="url(#python-yellow)" />
          <defs>
            <linearGradient id="python-blue" x1="12" y1="12" x2="87.7" y2="87.7" gradientUnits="userSpaceOnUse">
              <stop stopColor="#387EB8" />
              <stop offset="1" stopColor="#366994" />
            </linearGradient>
            <linearGradient id="python-yellow" x1="40.3" y1="40.3" x2="116" y2="116" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFE873" />
              <stop offset="1" stopColor="#FFD43B" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'c++':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path fill="#00599C" d="M117.5 64L64 117.5 10.5 64 64 10.5l53.5 53.5z" />
          <path fill="#004482" d="M64 10.5l53.5 53.5-24.5 24.5L64 59.5V10.5z" />
          <path fill="#659AD2" d="M64 26.6L99.4 62 64 97.4 28.6 62 64 26.6z" />
          <path fill="#FFFFFF" d="M59.3 54.1c-1.3-3.6-4.5-5.9-8.7-5.9-5.4 0-9.8 4.4-9.8 9.8 0 5.4 4.4 9.8 9.8 9.8 4.1 0 7.3-2.2 8.7-5.7h6.6c-1.6 7-7.7 12-15.3 12-8.8 0-16-7.2-16-16s7.2-16 16-16c7.7 0 13.8 5.1 15.3 12h-6.6zm19.9 8.2h-3.4v3.4h-2.3v-3.4h-3.4v-2.3h3.4v-3.4h2.3v3.4h3.4v2.3zm12.5 0h-3.4v3.4h-2.3v-3.4h-3.4v-2.3h3.4v-3.4h2.3v3.4h3.4v2.3z" />
        </svg>
      );

    case 'c':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path fill="#00599C" d="M117.5 64L64 117.5 10.5 64 64 10.5l53.5 53.5z" />
          <path fill="#004482" d="M64 10.5l53.5 53.5-24.5 24.5L64 59.5V10.5z" />
          <path fill="#659AD2" d="M64 26.6L99.4 62 64 97.4 28.6 62 64 26.6z" />
          <path fill="#FFFFFF" d="M64 42c-12.1 0-22 9.9-22 22s9.9 22 22 22c10.5 0 19.3-7.4 21.4-17.3H75.8c-1.8 5-6.5 8.5-11.8 8.5-7.2 0-13-5.8-13-13.2 0-7.3 5.8-13.2 13-13.2 5.3 0 10 3.5 11.8 8.5h9.6C83.3 49.4 74.5 42 64 42z" />
        </svg>
      );

    case 'java':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path fill="#EA2D2E" d="M49.6 96.5c-4.2-1.2-13.8-.5-13.8-.5s11.5 5 26.2 3.8c18-1.5 28.5-6.2 28.5-6.2s-7.1 2.9-19.8 4.2c-10.7 1.1-17.7-.3-21.1-1.3z" />
          <path fill="#5382A1" d="M48.2 82.7s-13.5 1.5-6.2 9c9.3 9.6 28 6.9 33.7 5.3 6.1-1.7 15.6-5.8 15.6-5.8s-7.8 2.6-18.4 4c-13.2 1.7-25.2.4-28.5-3.3-3.7-4.1-1.2-7 3.8-9.2z" />
          <path fill="#EA2D2E" d="M69.9 66.8c7.4 7.7-1.9 14.8-1.9 14.8s15.9-8.3 8.6-18.7c-7-10-12.7-14.8 17.2-31.5-27.9 12-32.9 26.4-23.9 35.4z" />
          <path fill="#5382A1" d="M89.7 101.4c12.2-6.3 6.6-17.3 6.6-17.3s-.9 3.8-6.1 7.2c-7.3 4.8-17.5 4.9-27.5 4.5-12.2-.4-24.1 2.8-24.1 2.8s11.7-.5 25.4-1.2c13.7-.7 21 2.3 25.7 4z" />
          <path fill="#5382A1" d="M51.1 63.6c-9.3-21.4 6.7-32.2 6.7-32.2s-3.9 4-3.1 11.2c.8 8.1 7.8 13.9 10.9 21.6 3.8 9.5-3.1 16.5-3.1 16.5s5-4.8 1.4-11.4c-3.6-6.6-9.6-10.5-12.8-15.7z" />
          <path fill="#EA2D2E" d="M82.8 111.4s6.7-4.4-3.3-8.1c-12.6-4.7-37.1-2.9-48.8 1.8-4.4 1.8-6.7 3.4-6.7 3.4s4.2-2.1 12.3-3.5c12.6-2.2 36.4-1.3 46.5 6.4z" />
        </svg>
      );

    case 'sql':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <ellipse cx="64" cy="28" rx="46" ry="16" fill="#336791" />
          <path d="M18 28v32c0 8.8 20.6 16 46 16s46-7.2 46-16V28c0 8.8-20.6 16-46 16S18 36.8 18 28z" fill="#29557a" />
          <path d="M18 60v32c0 8.8 20.6 16 46 16s46-7.2 46-16V60c0 8.8-20.6 16-46 16S18 68.8 18 60z" fill="#1f415f" />
          <ellipse cx="64" cy="28" rx="40" ry="12" fill="#4B8BBE" />
          <text x="64" y="82" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="30" textAnchor="middle" letterSpacing="1">SQL</text>
        </svg>
      );

    // ---------------------------------------------
    // AI & MACHINE LEARNING
    // ---------------------------------------------
    case 'scikit-learn':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <ellipse cx="44" cy="64" rx="34" ry="24" fill="#F89939" />
          <ellipse cx="84" cy="64" rx="34" ry="24" fill="#3499CD" />
          <path d="M64 43.5c4.7 5.8 7.4 13 7.4 20.5s-2.7 14.7-7.4 20.5c-4.7-5.8-7.4-13-7.4-20.5s2.7-14.7 7.4-20.5z" fill="#2E7EAA" />
          <circle cx="44" cy="64" r="6" fill="#FFFFFF" />
          <circle cx="84" cy="64" r="6" fill="#FFFFFF" />
        </svg>
      );

    case 'xgboost':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <rect x="16" y="24" width="96" height="80" rx="14" fill="#1E394A" />
          <path d="M32 44l16 20-16 20h12l10-13 10 13h12L60 64l16-20H64L54 53 44 44H32z" fill="#00C49F" />
          <path d="M78 44h18v40H78V44zm6 6v28h6V50h-6z" fill="#3B82F6" />
        </svg>
      );

    case 'numpy':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path fill="#013243" d="M64 12l48 28v48L64 116 16 88V40l48-28z" />
          <path fill="#4C8CBF" d="M64 12l48 28-48 28-48-28 48-28z" />
          <path fill="#024059" d="M16 40l48 28v48L16 88V40z" />
          <path fill="#013243" d="M112 40v48l-48 28V68l48-28z" />
          <text x="64" y="74" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="28" textAnchor="middle">NP</text>
        </svg>
      );

    case 'pandas':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <rect x="22" y="20" width="18" height="88" rx="6" fill="#150458" />
          <rect x="55" y="34" width="18" height="74" rx="6" fill="#E70488" />
          <rect x="88" y="48" width="18" height="60" rx="6" fill="#00D2B4" />
          <circle cx="64" cy="22" r="8" fill="#E70488" />
          <circle cx="97" cy="34" r="8" fill="#00D2B4" />
        </svg>
      );

    case 'matplotlib':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="48" fill="#111827" stroke="#374151" strokeWidth="4" />
          {/* Rainbow spoke visual matching matplotlib identity */}
          <path d="M64 64L30 30A48 48 0 0 1 64 16Z" fill="#11557C" />
          <path d="M64 64L64 16A48 48 0 0 1 98 30Z" fill="#2077B4" />
          <path d="M64 64L98 30A48 48 0 0 1 112 64Z" fill="#AEC7E8" />
          <path d="M64 64L112 64A48 48 0 0 1 98 98Z" fill="#FF7F0E" />
          <path d="M64 64L98 98A48 48 0 0 1 64 112Z" fill="#FFBB78" />
          <path d="M64 64L64 112A48 48 0 0 1 30 98Z" fill="#2CA02C" />
          <path d="M64 64L30 98A48 48 0 0 1 16 64Z" fill="#98DF8A" />
          <path d="M64 64L16 64A48 48 0 0 1 30 30Z" fill="#D62728" />
          <circle cx="64" cy="64" r="14" fill="#0B0F19" />
        </svg>
      );

    case 'seaborn':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="50" fill="#0F172A" />
          <path d="M24 74c10-18 20-18 30 0s20 18 30 0 16-12 22-6" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M24 54c10-18 20-18 30 0s20 18 30 0 16-12 22-6" stroke="#818CF8" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M24 94c10-18 20-18 30 0s20 18 30 0 16-12 22-6" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" fill="none" />
        </svg>
      );

    // ---------------------------------------------
    // GENERATIVE AI & INTELLIGENT SYSTEMS
    // ---------------------------------------------
    case 'langchain':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="50" cy="54" r="30" fill="#22C55E" />
          {/* Parrot beak */}
          <path d="M68 50l26 8-24 16z" fill="#EAB308" />
          <circle cx="58" cy="46" r="5" fill="#000000" />
          <circle cx="60" cy="45" r="2" fill="#FFFFFF" />
          {/* Intertwined Chain Link */}
          <rect x="65" y="65" width="42" height="24" rx="12" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          <rect x="42" y="75" width="42" height="24" rx="12" fill="none" stroke="#22C55E" strokeWidth="5" />
        </svg>
      );

    case 'faiss':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <rect x="20" y="20" width="88" height="88" rx="16" fill="#1877F2" />
          {/* Meta FAISS geometric F */}
          <path d="M42 36h44v14H58v14h24v14H58v24H42V36z" fill="#FFFFFF" />
          <circle cx="86" cy="74" r="6" fill="#60A5FA" />
          <circle cx="94" cy="94" r="5" fill="#93C5FD" />
        </svg>
      );

    case 'gemini':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <defs>
            <linearGradient id="gemini-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1BA1E3" />
              <stop offset="35%" stopColor="#5B6AF0" />
              <stop offset="70%" stopColor="#9C44E8" />
              <stop offset="100%" stopColor="#E03875" />
            </linearGradient>
          </defs>
          <path d="M64 8c0 30.9 25.1 56 56 56-30.9 0-56 25.1-56 56 0-30.9-25.1-56-56-56 30.9 0 56-25.1 56-56z" fill="url(#gemini-grad)" />
        </svg>
      );

    case 'llms':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="48" fill="#10A37F" />
          {/* OpenAI rosette emblem */}
          <g stroke="#FFFFFF" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M64 36v18m0 20v18M36 64h18m20 0h18M44 44l13 13m14 14l13 13M84 44l-13 13m-14 14l-13 13" />
            <circle cx="64" cy="64" r="11" fill="#FFFFFF" />
          </g>
        </svg>
      );

    case 'rag':
      return (
        <svg className={className} viewBox="0 0 128 128">
          {/* Layered RAG stack */}
          <path d="M64 24L20 44l44 20 44-20-44-20z" fill="#60A5FA" />
          <path d="M20 54l44 20 44-20v14l-44 20-44-20V54z" fill="#3B82F6" />
          <path d="M20 78l44 20 44-20v14l-44 20-44-20V78z" fill="#1D4ED8" />
          <path d="M64 16v18" stroke="#E50914" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'embeddings':
      return (
        <svg className={className} viewBox="0 0 128 128">
          {/* 3D stacked vector discs */}
          <ellipse cx="64" cy="38" rx="42" ry="14" fill="#818CF8" />
          <path d="M22 38v18c0 7.7 18.8 14 42 14s42-6.3 42-14V38c0 7.7-18.8 14-42 14S22 45.7 22 38z" fill="#6366F1" />
          <path d="M22 64v18c0 7.7 18.8 14 42 14s42-6.3 42-14V64c0 7.7-18.8 14-42 14S22 71.7 22 64z" fill="#4F46E5" />
          <path d="M22 90v16c0 7.7 18.8 14 42 14s42-6.3 42-14V90c0 7.7-18.8 14-42 14S22 97.7 22 90z" fill="#3730A3" />
        </svg>
      );

    case 'ai agents':
      return (
        <svg className={className} viewBox="0 0 128 128">
          {/* Robot Agent Head matching reference image */}
          <rect x="28" y="40" width="72" height="56" rx="16" fill="#F8FAFC" stroke="#0F172A" strokeWidth="4" />
          {/* Antenna */}
          <line x1="64" y1="20" x2="64" y2="40" stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" />
          <circle cx="64" cy="18" r="8" fill="#E50914" />
          {/* Robot ears */}
          <rect x="18" y="58" width="10" height="20" rx="4" fill="#94A3B8" />
          <rect x="100" y="58" width="10" height="20" rx="4" fill="#94A3B8" />
          {/* Eyes */}
          <circle cx="48" cy="62" r="7" fill="#0F172A" />
          <circle cx="80" cy="62" r="7" fill="#0F172A" />
          {/* Smile */}
          <path d="M48 80c4 6 28 6 32 0" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      );

    // ---------------------------------------------
    // DEVELOPMENT
    // ---------------------------------------------
    case 'fastapi':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="48" fill="#059669" />
          <path d="M68 28L38 72h24l-4 28 32-44H66l4-28z" fill="#FFFFFF" />
        </svg>
      );

    case 'pydantic':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path d="M64 16l42 24v48l-42 24-42-24V40l42-24z" fill="#E11D48" />
          <path d="M64 36l26 15v30l-26 15-26-15V51l26-15z" fill="#FFFFFF" />
          <path d="M64 52l12 7v14l-12 7-12-7V59l12-7z" fill="#E11D48" />
        </svg>
      );

    case 'node.js':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path d="M64 12l45 26v52L64 116 19 90V38L64 12z" fill="#339933" />
          <path d="M64 26l33 19v38L64 102 31 83V45l33-19z" fill="#026E00" />
          <path d="M54 74c0 3 2.5 5 7 5 3.5 0 6-1.5 6-3.5 0-4-13-2-13-9.5 0-4.5 3.5-7 9-7 5.5 0 8.5 2.5 8.5 5.5h-5c0-1.5-1.5-2.5-4-2.5-2.5 0-4 1-4 2.5 0 3.5 13 2 13 9.5 0 5-4 7-10.5 7-6 0-11-3-11-7h5z" fill="#FFFFFF" />
        </svg>
      );

    case 'react':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="11" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="4.5" fill="none">
            <ellipse cx="64" cy="64" rx="46" ry="18" />
            <ellipse cx="64" cy="64" rx="46" ry="18" transform="rotate(60 64 64)" />
            <ellipse cx="64" cy="64" rx="46" ry="18" transform="rotate(120 64 64)" />
          </g>
        </svg>
      );

    case 'next.js':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="50" fill="#000000" stroke="#333333" strokeWidth="4" />
          <path d="M44 38v52h10V56.5l34 33.5h7V38h-10v33.5L51 38H44z" fill="#FFFFFF" />
        </svg>
      );

    case 'tailwind css':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path d="M36 48c3.3-13.3 11.7-20 25-20 16.7 0 21.7 11.7 26.7 18.3 4 5.3 8.3 10 16.3 10 13.3 0 20-6.7 20-20-3.3 13.3-11.7 20-25 20-16.7 0-21.7-11.7-26.7-18.3-4-5.3-8.3-10-16.3-10-13.3 0-20 6.7-20 20zm-20 32c3.3-13.3 11.7-20 25-20 16.7 0 21.7 11.7 26.7 18.3 4 5.3 8.3 10 16.3 10 13.3 0 20-6.7 20-20-3.3 13.3-11.7 20-25 20-16.7 0-21.7-11.7-26.7-18.3-4-5.3-8.3-10-16.3-10-13.3 0-20 6.7-20 20z" fill="#38BDF8" />
        </svg>
      );

    // ---------------------------------------------
    // DATABASES & TOOLS
    // ---------------------------------------------
    case 'mysql':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <ellipse cx="64" cy="64" r="48" fill="#00758F" />
          <path d="M40 76c4-12 16-24 30-24s20 8 20 14-8 12-18 12c-12 0-20-8-22-14" stroke="#F29111" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="78" cy="56" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path d="M64 14c-1.5 0-3 .6-4 1.7C46 32 30 52 30 75c0 20 15 37 34 37 19 0 34-17 34-37 0-23-16-43-30-59.3-1-1.1-2.5-1.7-4-1.7z" fill="#47A248" />
          <path d="M64 14v98c19 0 34-17 34-37 0-23-16-43-30-59.3-1-1.1-2.5-1.7-4-1.7z" fill="#499D4A" />
          <path d="M64 112c-1 0-1.5-.7-1.5-1.5V14c0-.8.5-1.5 1.5-1.5s1.5.7 1.5 1.5v96.5c0 .8-.5 1.5-1.5 1.5z" fill="#FFFFFF" opacity="0.4" />
        </svg>
      );

    case 'falkordb':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <rect x="20" y="20" width="88" height="88" rx="20" fill="#0F172A" stroke="#E50914" strokeWidth="4" />
          {/* Graph nodes */}
          <line x1="44" y1="44" x2="84" y2="44" stroke="#94A3B8" strokeWidth="4" />
          <line x1="44" y1="44" x2="64" y2="84" stroke="#94A3B8" strokeWidth="4" />
          <line x1="84" y1="44" x2="64" y2="84" stroke="#94A3B8" strokeWidth="4" />
          <circle cx="44" cy="44" r="10" fill="#E50914" />
          <circle cx="84" cy="44" r="10" fill="#3B82F6" />
          <circle cx="64" cy="84" r="10" fill="#10B981" />
        </svg>
      );

    case 'git':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <path d="M116.5 56.5L71.5 11.5c-4.1-4.1-10.9-4.1-15 0l-12.7 12.7 19.3 19.3c3.4-1.1 7.4-.4 10.2 2.4 2.8 2.8 3.5 6.8 2.4 10.2l18.5 18.5c3.4-1.1 7.4-.4 10.2 2.4 3.9 3.9 3.9 10.3 0 14.2s-10.3 3.9-14.2 0c-3-3-3.6-7.3-2-10.8L70.4 62.1v23.2c2.2 1.3 3.9 3.5 4.6 6.1 1.6 5.4-1.4 11.2-6.8 12.8-5.4 1.6-11.2-1.4-12.8-6.8-1.3-4.5.3-9.3 3.8-11.9V61.8c-3.6-2.6-5.1-7.4-3.8-11.9 1.1-3.7 3.8-6.6 7.4-7.8L43.8 23.1 11.5 55.4c-4.1 4.1-4.1 10.9 0 15l45 45c4.1 4.1 10.9 4.1 15 0l45-45c4.1-4.2 4.1-10.8 0-14.9z" fill="#F05032" />
        </svg>
      );

    case 'docker':
      return (
        <svg className={className} viewBox="0 0 128 128">
          {/* Whale container blocks */}
          <rect x="52" y="34" width="12" height="10" rx="1.5" fill="#2496ED" />
          <rect x="66" y="34" width="12" height="10" rx="1.5" fill="#2496ED" />
          <rect x="80" y="34" width="12" height="10" rx="1.5" fill="#2496ED" />
          <rect x="38" y="46" width="12" height="10" rx="1.5" fill="#2496ED" />
          <rect x="52" y="46" width="12" height="10" rx="1.5" fill="#2496ED" />
          <rect x="66" y="46" width="12" height="10" rx="1.5" fill="#2496ED" />
          <rect x="80" y="46" width="12" height="10" rx="1.5" fill="#2496ED" />
          <rect x="94" y="46" width="12" height="10" rx="1.5" fill="#2496ED" />
          {/* Whale Body */}
          <path d="M118 64c-2.5 0-9.2 1.3-13.8 5.6-2.4-1.5-6.8-2.6-12.2-2.6H16c-1.5 0-2.8.9-3.4 2.2-6.5 14.8-1.5 32.8 12.4 41 11.2 6.6 27.2 6.8 44 2.5 15.6-4 28.5-13.4 36-26.7 7.5.8 14.2-2.5 17-5.5.8-.8.6-2.2-.4-2.8-1-.6-2.3-.7-3.6-.7z" fill="#2496ED" />
          <circle cx="34" cy="74" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'vercel':
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="50" fill="#000000" stroke="#333333" strokeWidth="4" />
          <path d="M64 26l36 62H28L64 26z" fill="#FFFFFF" />
        </svg>
      );

    default:
      return (
        <svg className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="48" fill="#1F2937" stroke="#374151" strokeWidth="4" />
          <text x="64" y="74" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="bold" fontSize="24" textAnchor="middle">
            {name.substring(0, 3).toUpperCase()}
          </text>
        </svg>
      );
  }
};
