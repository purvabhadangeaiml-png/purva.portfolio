import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { X, Download, ExternalLink, FileText, Briefcase, GraduationCap, Code2, Award, Mail, Phone, MapPin, Eye } from 'lucide-react';
import { sound } from '../utils/soundEffects';
import { getOrdinaryEntryProps } from '../utils/transitions';

export default function ResumeModal({ isOpen, onClose }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState('interactive'); // 'interactive' or 'pdf'

  if (!isOpen) return null;
  const entryProps = getOrdinaryEntryProps(prefersReducedMotion);

  return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/85 overflow-hidden select-none" onClick={onClose}>
        <motion.div
          {...entryProps}
          className="relative w-full max-w-4xl h-[90vh] max-h-[900px] flex flex-col rounded-2xl bg-[#121212] border border-neutral-800 shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* HEADER BAR */}
          <div className="relative px-6 py-4 bg-[#181818] border-b border-neutral-800 flex items-center justify-between z-10">
            <div className="flex items-center space-x-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-netflix-red/20 text-netflix-red border border-netflix-red/30">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-wide flex items-center gap-2">
                  <span>Purva Manishrao Bhadange</span>
                  <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-mono font-bold bg-netflix-red text-white rounded">
                    Resume
                  </span>
                </h3>
                <p className="text-xs text-neutral-400">
                  AI/ML Engineer &bull; Pune, Maharashtra, India
                </p>
              </div>
            </div>

            {/* TAB TOGGLE & ACTIONS */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="hidden sm:flex items-center rounded-lg bg-neutral-900 p-1 border border-neutral-800 text-xs font-medium">
                <button
                  onClick={() => {
                    sound.playClick();
                    setActiveTab('interactive');
                  }}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    activeTab === 'interactive'
                      ? 'bg-neutral-800 text-white font-semibold shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Interactive View
                </button>
                <button
                  onClick={() => {
                    sound.playClick();
                    setActiveTab('pdf');
                  }}
                  className={`px-3 py-1 rounded-md transition-colors ${
                    activeTab === 'pdf'
                      ? 'bg-neutral-800 text-white font-semibold shadow-sm'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Original PDF
                </button>
              </div>

              {/* Direct PDF Download */}
              <a
                href="/assets/Purva_Bhadange_Resume.pdf"
                download="Purva_Bhadange_Resume.pdf"
                className="flex items-center space-x-1.5 rounded-lg bg-netflix-red px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-netflix-darkRed transition-all shadow-md active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>

              {/* Close Button */}
              <button
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800/80 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* BODY CONTENT */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'interactive' ? (
              <div className="p-6 sm:p-8 space-y-7 text-neutral-300">
                
                {/* CONTACT & LINKS STRIP */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-neutral-900/70 border border-neutral-800 text-xs">
                  <div className="flex flex-wrap items-center gap-4 text-neutral-400">
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-netflix-red" />
                      <a href="mailto:purvabhadange06@gmail.com" className="hover:text-white transition-colors">purvabhadange06@gmail.com</a>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-netflix-red" />
                      <span>+91-9527018240</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-netflix-red" />
                      <span>Pune, Maharashtra, India</span>
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs font-semibold">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="text-neutral-300 hover:text-white flex items-center gap-1">
                      GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                    <span>&bull;</span>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-neutral-300 hover:text-white flex items-center gap-1">
                      LinkedIn <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* EXPERIENCE SECTION */}
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-netflix-red mb-3">
                    <Briefcase className="w-4 h-4" />
                    <span>Experience</span>
                  </h4>
                  <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h5 className="font-semibold text-white text-sm sm:text-base">Blue Planet InfoSolutions India Pvt. Ltd.</h5>
                      <span className="text-xs text-neutral-400 font-mono">Nov 2026 – May 2027 (Currently Working)</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-netflix-red font-medium">
                      <span>AI/ML Intern</span>
                      <span className="text-neutral-400">Remote</span>
                    </div>
                  </div>
                </div>

                {/* EDUCATION SECTION */}
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-netflix-red mb-3">
                    <GraduationCap className="w-4 h-4" />
                    <span>Education</span>
                  </h4>
                  <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                      <h5 className="font-semibold text-white text-sm sm:text-base">PES Modern College of Engineering</h5>
                      <span className="text-xs text-neutral-400 font-mono">Aug 2024 – Jul 2028</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-neutral-300">B.Tech in Artificial Intelligence & Machine Learning</span>
                      <span className="text-neutral-400">Pune, India</span>
                    </div>
                    <p className="text-xs text-netflix-red font-semibold">
                      CGPA: 9.31 / 10
                    </p>
                  </div>
                </div>

                {/* PROJECTS SECTION */}
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-netflix-red mb-3">
                    <Code2 className="w-4 h-4" />
                    <span>Key Engineering Projects</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                    
                    {/* Project 1: PRISM */}
                    <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-2 hover:border-neutral-700 transition-colors">
                      <div className="flex items-center justify-between">
                        <h5 className="font-semibold text-white text-sm sm:text-base">PRISM – Financial Crime Surveillance Platform</h5>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-netflix-red/15 text-netflix-red border border-netflix-red/30">
                          AI/ML &bull; Graph
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 font-mono">
                        Python, XGBoost, DuckDB, FalkorDB, FastAPI, React
                      </p>
                      <ul className="list-disc list-inside text-xs space-y-1 text-neutral-300">
                        <li><strong>Goal:</strong> Analyst tool that detects fraudulent transactions and money-laundering rings from transaction data.</li>
                        <li><strong>ML Engine:</strong> 24-feature XGBoost with a leakage-safe time split: 0.346 PR-AUC (3.4x base rate), 88.4% recall.</li>
                        <li><strong>Graph Intelligence:</strong> FalkorDB Cypher queries expose layering cycles, smurfing, and mule networks; React & Cytoscape.js UI shows subgraphs with SHAP explanations.</li>
                      </ul>
                    </div>

                    {/* Project 2: EchoSeek */}
                    <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-2 hover:border-neutral-700 transition-colors">
                      <div className="flex items-center justify-between">
                        <h5 className="font-semibold text-white text-sm sm:text-base">EchoSeek – Multilingual Voice RAG Assistant</h5>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-netflix-red/15 text-netflix-red border border-netflix-red/30">
                          Voice RAG &bull; GenAI
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 font-mono">
                        FastAPI, React, Gemini, Sarvam AI, FAISS
                      </p>
                      <ul className="list-disc list-inside text-xs space-y-1 text-neutral-300">
                        <li><strong>Goal:</strong> Voice assistant that answers spoken questions in English and Indic languages using retrieved, cited sources.</li>
                        <li><strong>Performance:</strong> 252ms server-side time-to-first-token (P50) with Sarvam AI STT & Gemini 2.5 Flash; FAISS search over 10,000+ passages in 0.03ms.</li>
                        <li><strong>Trust:</strong> Grounding guardrails reduce unsupported answers; React dashboard tracks live P50/P70/P100 latency.</li>
                      </ul>
                    </div>

                    {/* Project 3: SANKALP */}
                    <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-2 hover:border-neutral-700 transition-colors">
                      <div className="flex items-center justify-between">
                        <h5 className="font-semibold text-white text-sm sm:text-base">SANKALP – Government Innovation Procurement Platform</h5>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-netflix-red/15 text-netflix-red border border-netflix-red/30">
                          Full-Stack &bull; AI Agents
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 font-mono">
                        Next.js, TypeScript, FastAPI, PostgreSQL, Docker
                      </p>
                      <ul className="list-disc list-inside text-xs space-y-1 text-neutral-300">
                        <li><strong>Goal:</strong> Moves government challenges through startup matching, expert evaluation, pilots, and procurement decisions for 4 user roles.</li>
                        <li><strong>AI Screening:</strong> Startup eligibility checked by a rules engine and Gemini KYC document review; disagreements go to human review, never auto-rejected.</li>
                        <li><strong>Integrity:</strong> Blind expert scoring, hash-chained audit trail, and maker-checker approval for milestone payments.</li>
                      </ul>
                    </div>

                  </div>
                </div>

                {/* TECHNICAL SKILLS GRID */}
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-netflix-red mb-3">
                    <Code2 className="w-4 h-4" />
                    <span>Technical Skills</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-neutral-900/70 border border-neutral-800">
                      <span className="font-semibold text-white block mb-1">Languages:</span>
                      <span className="text-neutral-400">Python, C++, C, Java, SQL</span>
                    </div>
                    <div className="p-3 rounded-lg bg-neutral-900/70 border border-neutral-800">
                      <span className="font-semibold text-white block mb-1">Machine Learning & Data Science:</span>
                      <span className="text-neutral-400">Supervised & Unsupervised Learning, Scikit-learn, XGBoost, Pandas, NumPy, EDA, Data Preprocessing, Feature Engineering, Model Evaluation, Data Visualization (Matplotlib, Seaborn)</span>
                    </div>
                    <div className="p-3 rounded-lg bg-neutral-900/70 border border-neutral-800">
                      <span className="font-semibold text-white block mb-1">Generative AI:</span>
                      <span className="text-neutral-400">LLMs, RAG, LangChain, Embeddings, Vector Search (FAISS), Prompt Engineering, AI Agents</span>
                    </div>
                    <div className="p-3 rounded-lg bg-neutral-900/70 border border-neutral-800">
                      <span className="font-semibold text-white block mb-1">Backend & Web:</span>
                      <span className="text-neutral-400">FastAPI, Pydantic, Node.js, React, Next.js, Tailwind CSS</span>
                    </div>
                    <div className="p-3 rounded-lg bg-neutral-900/70 border border-neutral-800">
                      <span className="font-semibold text-white block mb-1">Databases & Tools:</span>
                      <span className="text-neutral-400">MySQL, MongoDB, FalkorDB, Git, Docker, Vercel</span>
                    </div>
                    <div className="p-3 rounded-lg bg-neutral-900/70 border border-neutral-800">
                      <span className="font-semibold text-white block mb-1">Core CS:</span>
                      <span className="text-neutral-400">Data Structures & Algorithms, Object-Oriented Programming</span>
                    </div>
                  </div>
                </div>

                {/* ACHIEVEMENTS & LEADERSHIP */}
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-netflix-red mb-3">
                    <Award className="w-4 h-4" />
                    <span>Achievements & Leadership</span>
                  </h4>
                  <ul className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-2 text-xs text-neutral-300">
                    <li className="flex items-start gap-2">
                      <span className="text-netflix-red font-bold">&bull;</span>
                      <span><strong>LeetCode:</strong> Solved 200+ Data Structures & Algorithms problems.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-netflix-red font-bold">&bull;</span>
                      <span><strong>Certifications:</strong> Google AI Certification; NPTEL Data Science for Engineers; Data Science & Analytics Masterclass (Code With Harry).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-netflix-red font-bold">&bull;</span>
                      <span><strong>App Club:</strong> Secretary at PES Modern College of Engineering; previously Technical Team member.</span>
                    </li>
                  </ul>
                </div>

              </div>
            ) : (
              /* PDF VIEWER TAB */
              <div className="h-full w-full flex flex-col bg-neutral-950 p-4">
                <iframe
                  src="/assets/Purva_Bhadange_Resume.pdf#toolbar=1"
                  title="Purva Bhadange Resume PDF"
                  className="w-full h-full min-h-[600px] rounded-lg border border-neutral-800"
                />
              </div>
            )}
          </div>

          {/* FOOTER ACTIONS */}
          <div className="px-6 py-3 bg-[#181818] border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
            <span>Purva Manishrao Bhadange &bull; Official Resume</span>
            <div className="flex items-center space-x-3">
              <a
                href="/assets/Purva_Bhadange_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1 text-neutral-300 hover:text-white transition-colors"
              >
                <span>Open PDF in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
  );
}
