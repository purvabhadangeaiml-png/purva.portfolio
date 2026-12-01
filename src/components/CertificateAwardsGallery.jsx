import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Award, ExternalLink, ShieldCheck, Eye, X } from 'lucide-react';
import { sound } from '../utils/soundEffects';

const CERTIFICATES = [
  {
    id: 'nptel',
    title: 'NPTEL Online Certification — Data Science for Engineers',
    shortTitle: 'Data Science for Engineers',
    issuer: 'NPTEL / IIT Madras',
    image: '/assets/cert_nptel.png',
    credentialId: 'NPTEL26CS65S366203204',
    grade: 'Elite Certification · Score: 65%',
    period: 'Jan–Mar 2026',
    verifyUrl: 'https://nptel.ac.in/noc',
    accentColor: '#D97706',
    description: 'Funded by the MoE, Govt. of India and awarded by IIT Madras. Rigorous curriculum in linear algebra, probability, hypothesis testing, predictive regression models, and data manipulation in R and Python.'
  },
  {
    id: 'google-ai',
    title: 'Google AI Professional Certificate',
    shortTitle: 'Google AI Certification',
    issuer: 'Google Career Certificates',
    image: '/assets/cert_google_ai.png',
    credentialId: 'IJRSLBMV8SZA',
    grade: '7-Course Professional Specialization',
    period: 'Jul 2026',
    verifyUrl: 'https://coursera.org/verify/professional-cert/IJRSLBMV8SZA',
    accentColor: '#E50914',
    description: 'Comprehensive 7-course specialization demonstrating mastery in generative AI, prompt engineering, Gemini API integrations, AI-augmented workflows, and deploying production intelligent applications.'
  },
  {
    id: 'cwh',
    title: 'The Ultimate Job Ready Data Science Course',
    shortTitle: 'Data Science & Analytics',
    issuer: 'Code With Harry',
    image: '/assets/cert_cwh.png',
    credentialId: 'CWH-THE-ULTIMATE-JOB-READY-DATA-SCIENCE-COURSE-9KCJ68IA',
    grade: 'Certified Masterclass Graduate',
    period: 'Jun 2026',
    verifyUrl: 'https://codewithharry.com',
    accentColor: '#3B82F6',
    description: 'Hands-on industry masterclass covering end-to-end Python data analytics, NumPy, Pandas, Scikit-learn, XGBoost, advanced data visualization, and full ML model production deployment.'
  }
];

export default function CertificateAwardsGallery() {
  const [activeIndex, setActiveIndex] = useState(1); // Default to Google AI in the center
  const [modalCert, setModalCert] = useState(null);

  const handlePrev = () => {
    sound.playClick();
    setActiveIndex((prev) => (prev === 0 ? CERTIFICATES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    sound.playClick();
    setActiveIndex((prev) => (prev === CERTIFICATES.length - 1 ? 0 : prev + 1));
  };

  const leftCert = CERTIFICATES[(activeIndex + 2) % CERTIFICATES.length];
  const centerCert = CERTIFICATES[activeIndex];
  const rightCert = CERTIFICATES[(activeIndex + 1) % CERTIFICATES.length];

  const orderedDisplay = [
    { cert: leftCert, role: 'left' },
    { cert: centerCert, role: 'center' },
    { cert: rightCert, role: 'right' }
  ];

  return (
    <div className="relative w-full flex flex-col items-center select-none py-1">
      {/* 1. EXHIBITION PODIUM GALLERY */}
      <div className="relative w-full max-w-2xl flex items-center justify-center">

        {/* LEFT NAVIGATION ARROW */}
        <button
          onClick={handlePrev}
          aria-label="Previous Certificate"
          className="absolute -left-3 sm:-left-6 md:-left-9 z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/85 border border-neutral-700/80 hover:border-netflix-red text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-[0_0_12px_rgba(0,0,0,0.8)] hover:shadow-[0_0_15px_rgba(229,9,20,0.6)] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* THE THREE PODIUM AWARDS FRAMES */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-5 items-end justify-center w-full px-1">
          {orderedDisplay.map(({ cert, role }) => {
            const isCenter = role === 'center';

            return (
              <motion.div
                key={cert.id}
                layout
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                onClick={() => {
                  if (!isCenter) {
                    sound.playClick();
                    const targetIdx = CERTIFICATES.findIndex((c) => c.id === cert.id);
                    setActiveIndex(targetIdx);
                  } else {
                    sound.playClick();
                    setModalCert(cert);
                  }
                }}
                className={`relative flex flex-col items-center cursor-pointer transition-all duration-300 group ${
                  isCenter ? 'z-20 -translate-y-2' : 'z-10 opacity-70 hover:opacity-95 hover:-translate-y-1'
                }`}
              >
                {/* AMBIENT SPOTLIGHT BEHIND CENTER CERTIFICATE */}
                {isCenter && (
                  <div className="absolute -inset-2 bg-gradient-to-t from-netflix-red/35 via-netflix-red/10 to-transparent blur-xl pointer-events-none -z-10" />
                )}

                {/* LUXURY AWARDS FRAME */}
                <div
                  className={`relative overflow-hidden rounded-md transition-all duration-500 bg-[#070707] ${
                    isCenter
                      ? 'w-[145px] sm:w-[185px] md:w-[215px] border-2 border-netflix-red shadow-[0_0_30px_rgba(229,9,20,0.5),0_10px_25px_rgba(0,0,0,0.95)]'
                      : 'w-[105px] sm:w-[130px] md:w-[150px] border border-neutral-700/80 hover:border-netflix-red/60 shadow-[0_8px_20px_rgba(0,0,0,0.85)]'
                  }`}
                >
                  {/* Aspect ratio frame box */}
                  <div className="relative aspect-[1.38/1] w-full p-1 sm:p-1.5 flex items-center justify-center bg-gradient-to-b from-[#141414] to-[#0a0a0a]">
                    {/* Inner bevel border */}
                    <div className="absolute inset-1 border border-white/5 pointer-events-none rounded-sm" />

                    {/* High-Resolution Certificate Artwork */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-contain filter brightness-[1.02] contrast-[1.03] transition-all duration-300 group-hover:scale-[1.02]"
                      loading="eager"
                    />

                    {/* Museum Glass Glare / Sheen Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 pointer-events-none" />

                    {/* Hover Inspection Pill on center */}
                    {isCenter && (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                        <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-netflix-red text-white text-[9px] font-mono font-bold uppercase tracking-wider shadow-lg">
                          <Eye className="w-3 h-3" />
                          <span>Inspect</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* SOLID EXHIBITION PODIUM BASE */}
                <div
                  className={`transition-all duration-300 ${
                    isCenter
                      ? 'w-[155px] sm:w-[195px] md:w-[225px] h-3 sm:h-3.5 bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border-t-2 border-netflix-red shadow-[0_4px_16px_rgba(229,9,20,0.5)] rounded-t-sm'
                      : 'w-[110px] sm:w-[135px] md:w-[155px] h-2 sm:h-2.5 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border-t border-neutral-700/80 rounded-t-sm'
                  }`}
                />

                {/* PODIUM FLOOR LIGHTING REFLECTION */}
                <div
                  className={`w-full h-2 bg-gradient-to-b ${
                    isCenter ? 'from-netflix-red/30' : 'from-neutral-700/20'
                  } to-transparent blur-sm`}
                />

                {/* ELEGANT TITLE BENEATH PODIUM */}
                <div className="mt-1.5 text-center px-1 max-w-[130px] sm:max-w-[170px] md:max-w-[200px]">
                  <p
                    className={`font-sans tracking-wide transition-colors duration-300 line-clamp-1 ${
                      isCenter
                        ? 'text-white font-bold text-[10px] sm:text-[11.5px] leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]'
                        : 'text-neutral-400 font-medium text-[8.5px] sm:text-[9.5px] leading-tight group-hover:text-neutral-200'
                    }`}
                  >
                    {cert.shortTitle}
                  </p>
                  {cert.issuer && (
                    <span className="block text-[8px] sm:text-[8.5px] font-mono tracking-wider text-neutral-400 uppercase truncate mt-0.5">
                      {cert.issuer}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* RIGHT NAVIGATION ARROW */}
        <button
          onClick={handleNext}
          aria-label="Next Certificate"
          className="absolute -right-3 sm:-right-6 md:-right-9 z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/85 border border-neutral-700/80 hover:border-netflix-red text-neutral-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-[0_0_12px_rgba(0,0,0,0.8)] hover:shadow-[0_0_15px_rgba(229,9,20,0.6)] cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 2. HIGH-RES FULLSCREEN INSPECTION MODAL */}
      <AnimatePresence>
        {modalCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md"
            onClick={() => setModalCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#0c0c0c] border border-neutral-700/80 rounded-2xl p-5 sm:p-7 shadow-[0_0_60px_rgba(229,9,20,0.35)] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setModalCert(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors p-1.5 rounded-full hover:bg-neutral-800/60 cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Verified Badge Header */}
              <div className="flex items-center space-x-2 text-netflix-red font-mono text-xs uppercase tracking-widest mb-1.5 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Official Credential</span>
              </div>

              {/* Title & Metadata */}
              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-white mb-1 pr-8">
                {modalCert.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-neutral-400 font-mono mb-4">
                <span>Issued by {modalCert.issuer}</span>
                <span>&bull;</span>
                <span className="text-netflix-red font-semibold">{modalCert.grade}</span>
                <span>&bull;</span>
                <span>{modalCert.period}</span>
              </div>

              {/* Razor-Sharp Certificate Display Box */}
              <div className="relative rounded-xl overflow-hidden border border-neutral-800 shadow-2xl mb-4 bg-black flex items-center justify-center p-2">
                <img
                  src={modalCert.image}
                  alt={modalCert.title}
                  className="w-full h-auto max-h-[58vh] object-contain rounded"
                />
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans mb-5">
                {modalCert.description}
              </p>

              {/* Footer Actions: Verification Link + Close */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-800">
                <div className="text-[11px] font-mono text-neutral-400">
                  Credential ID: <span className="text-neutral-200 font-semibold">{modalCert.credentialId}</span>
                </div>

                <div className="flex items-center space-x-3 ml-auto">
                  {modalCert.verifyUrl && (
                    <a
                      href={modalCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold tracking-wider transition-all"
                    >
                      <span>Verify Certificate</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    onClick={() => setModalCert(null)}
                    className="px-5 py-2 rounded-lg bg-netflix-red hover:bg-netflix-darkRed text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(229,9,20,0.5)] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
