import React, { useState } from 'react';
import { 
  Folder, 
  Grid, 
  ArrowLeft, 
  ArrowRight, 
  Monitor, 
  Star, 
  FileText, 
  Link as LinkIcon, 
  Play, 
  X,
  FileCode
} from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

const projects = [
  {
    id: 'rubiks',
    name: "3D Rubik's Cube Solver",
    tech: 'React, Three.js, R3F, GSAP',
    desc: 'A 3D digital twin of a physical Rubik\'s Cube built using React Three Fiber and Three.js. Users can recreate cube states, validate configurations, and visualize animated solutions.',
    features: ['3D cube rendering', 'Cube validation', 'Animated solving', 'Interactive controls'],
    github: 'https://github.com/piyush-zanzad/cube-solver'
  },
  {
    id: 'scalp',
    name: 'Hair & Scalp Analyzer',
    tech: 'React, TypeScript, Python, PyTorch',
    desc: 'An AI-powered diagnostic platform utilizing deep convolutional neural networks (ResNet50 / EfficientNet) for real-time scalp health assessment, Norwood/Ludwig staging, and Grad-CAM visual explainability heatmaps.',
    features: ['Real-Time Webcam Quality Assessor', 'Deep Learning Norwood/Ludwig Staging', 'Grad-CAM Visual Explainability Heatmaps', 'Clinical PDF Diagnostics & Treatment Plans'],
    github: 'https://github.com/piyush-zanzad/hair-scalp-analyzer'
  },
  {
    id: 'macros',
    name: 'Macros & Workout Tracker',
    tech: 'React, Vite, GSAP, Tailwind CSS',
    desc: 'A high-performance daily nutrition macro calculator and gym workout logging dashboard with interactive calendars, gym gatekeeper streaks, dynamic theme switching, and GSAP micro-animations.',
    features: ['Daily Macro & Calorie Target Calculator', 'Gym Split Workout Logger', 'Consistency Calendar & Streaks', 'GSAP Staggered Micro-animations'],
    github: 'https://github.com/piyush-zanzad/macros-workout-tracker'
  },
  {
    id: 'tictactoe',
    name: 'Tic Tac Toe Arena',
    tech: 'React, Minimax AI',
    desc: 'Interactive Tic Tac Toe game powered by an optimal Minimax decision algorithm.',
    features: ['Unbeatable Minimax AI', 'Zero latency state evaluations', 'Confetti win celebrations', 'Fluid animated game board'],
    github: 'https://github.com/piyush-zanzad/multiplayer-tic-tac-toe'
  }
];

export default function Projects() {
  const { openWindow, theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const [currentFolder, setCurrentFolder] = useState(null); // null = applications root, or project object
  const [viewingReadme, setViewingReadme] = useState(false);

  const handleOpenFolder = (proj) => {
    setCurrentFolder(proj);
    setViewingReadme(false);
  };

  const handleBack = () => {
    setCurrentFolder(null);
    setViewingReadme(false);
  };

  return (
    <div className="flex-1 flex min-h-0 select-none relative">
      {/* Sidebar (Finder Left Pane) */}
      <div className={`w-48 shrink-0 flex flex-col p-3 border-r ${
        isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-100/50'
      }`}>
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 mb-2 block ${
          isDarkMode ? 'text-gray-500' : 'text-gray-400'
        }`}>
          Favorites
        </span>
        <div className="flex flex-col space-y-0.5">
          <button 
            onClick={handleBack}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors ${
              currentFolder === null
                ? 'bg-blue-600 text-white'
                : isDarkMode
                ? 'text-gray-300 hover:bg-white/5'
                : 'text-gray-700 hover:bg-black/5'
            }`}
          >
            <Monitor size={15} />
            Applications
          </button>
          <button className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-2.5 hover:bg-black/5 dark:hover:bg-white/5 cursor-not-allowed">
            <Star size={15} />
            Recents
          </button>
        </div>

        {/* Tags */}
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 mt-6 mb-2 block ${
          isDarkMode ? 'text-gray-500' : 'text-gray-400'
        }`}>
          Tags
        </span>
        <div className="flex flex-col space-y-1.5 px-2.5">
          <span className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> Red
          </span>
          <span className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> Orange
          </span>
          <span className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span> Green
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={`flex-1 overflow-auto flex flex-col ${
        isDarkMode ? 'bg-zinc-950/20' : 'bg-white/40'
      }`}>
        {/* Navigation bar mimics finder header options */}
        <div className={`h-11 px-4 flex items-center justify-between border-b shrink-0 ${
          isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-50/50'
        }`}>
          {/* Back/Forward buttons */}
          <div className="flex gap-2.5 items-center">
            <button 
              onClick={handleBack}
              disabled={currentFolder === null}
              className={`p-1 rounded transition-colors ${
                currentFolder === null
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'hover:bg-black/5 dark:hover:bg-white/5 text-gray-700 dark:text-gray-200 cursor-pointer'
              }`}
            >
              <ArrowLeft size={14} />
            </button>
            <button className="p-1 rounded hover:bg-black/5 dark:hover:bg-white/5 text-gray-400 cursor-not-allowed">
              <ArrowRight size={14} />
            </button>
            <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 px-2 flex items-center gap-1.5">
              <span>src</span> / <span>applications</span> 
              {currentFolder && (
                <> / <span className="font-bold text-gray-700 dark:text-gray-200">{currentFolder.id}</span></>
              )}
            </span>
          </div>

          <div className="flex gap-1.5">
            <button className="p-1 rounded bg-black/5 dark:bg-white/5 text-gray-700 dark:text-gray-300">
              <Grid size={14} />
            </button>
          </div>
        </div>

        {/* Directory Listings */}
        {currentFolder === null ? (
          /* Root Applications List (Folders) */
          <div className="flex-1 p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 content-start">
            {projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => handleOpenFolder(proj)}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-transparent hover:border-blue-500/20 hover:bg-blue-500/5 transition-all cursor-pointer group text-center select-none"
              >
                {/* Folder icon */}
                <div className="relative w-16 h-12 mb-2 flex items-end justify-center">
                  <div className="absolute top-0.5 left-1 w-6 h-2 bg-[#b45309] dark:bg-[#78350f] rounded-t-md opacity-80 transition-transform group-hover:-translate-y-0.5"></div>
                  <div className="w-16 h-[88%] bg-gradient-to-br from-[#f59e0b] to-[#d97706] rounded-lg border-t border-amber-300/40 shadow-md flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.15),transparent)]"></div>
                  </div>
                </div>

                <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-500 transition-colors truncate w-full max-w-[130px]">
                  {proj.name}
                </span>
                <span className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5 font-medium truncate w-full max-w-[120px]">
                  {proj.tech}
                </span>
              </div>
            ))}
          </div>
        ) : (
          /* Inside Project Folder (Show README.md, Link, executable App) */
          <div className="flex-1 p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 content-start">
            {/* 1. README.md File */}
            <div 
              onClick={() => setViewingReadme(true)}
              className="flex flex-col items-center justify-center p-4 rounded-xl border border-transparent hover:border-blue-500/20 hover:bg-blue-500/5 transition-all cursor-pointer group text-center select-none"
            >
              <div className="w-14 h-14 mb-2 bg-gradient-to-tr from-slate-100 to-white dark:from-zinc-800 dark:to-zinc-900 border border-slate-300 dark:border-zinc-700 rounded-lg flex flex-col p-1.5 shadow relative overflow-hidden">
                <FileText size={24} className="text-blue-500 shrink-0" />
                <span className="absolute bottom-1 right-1.5 text-[7px] font-bold font-mono text-gray-400 select-none uppercase">MD</span>
              </div>
              <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-500 transition-colors">
                README.md
              </span>
              <span className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5 font-medium">
                Markdown Doc
              </span>
            </div>

            {/* 2. Source Code Internet Shortcut */}
            <a 
              href={currentFolder.github}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center justify-center p-4 rounded-xl border border-transparent hover:border-blue-500/20 hover:bg-blue-500/5 transition-all cursor-pointer group text-center select-none"
            >
              <div className="w-14 h-14 mb-2 bg-gradient-to-b from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-850 border border-zinc-400 dark:border-zinc-650 rounded-lg flex items-center justify-center shadow">
                <LinkIcon size={22} className="text-slate-600 dark:text-slate-300" />
              </div>
              <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-500 transition-colors">
                GitHub Link
              </span>
              <span className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5 font-medium">
                Internet Location
              </span>
            </a>

            {/* 3. Run App executable link */}
            <div 
              onClick={() => {
                if (currentFolder.id === 'rubiks') {
                  window.open('https://cube-solverr.netlify.app/', '_blank');
                } else if (currentFolder.id === 'macros') {
                  window.open('https://macros-workout-tracker-zeta.vercel.app/', '_blank');
                } else if (currentFolder.id === 'scalp') {
                  window.open('https://github.com/piyush-zanzad/hair-scalp-analyzer', '_blank');
                } else {
                  openWindow(currentFolder.id);
                }
              }}
              className="flex flex-col items-center justify-center p-4 rounded-xl border border-transparent hover:border-blue-500/20 hover:bg-blue-500/5 transition-all cursor-pointer group text-center select-none"
            >
              <div className="w-14 h-14 mb-2 bg-gradient-to-tr from-blue-500 to-indigo-600 border border-blue-400/40 rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-102">
                <Play size={20} className="text-white fill-current translate-x-0.5" />
              </div>
              <span className="text-xs font-semibold text-gray-800 dark:text-gray-200 group-hover:text-blue-500 transition-colors">
                Run App.app
              </span>
              <span className="text-[9px] text-gray-400 dark:text-gray-500 mt-0.5 font-medium">
                Application
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Mock TextEdit Reader modal for README.md */}
      {viewingReadme && currentFolder && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className={`w-full max-w-[450px] rounded-xl border flex flex-col overflow-hidden shadow-2xl animate-fade-in ${
            isDarkMode ? 'bg-zinc-900 border-white/10 text-white' : 'bg-white border-black/10 text-gray-800'
          }`}>
            {/* Header / Traffic lights mock */}
            <div className={`h-10 px-4 flex items-center justify-between border-b shrink-0 ${
              isDarkMode ? 'border-white/5 bg-zinc-950/40' : 'border-black/5 bg-gray-50/70'
            }`}>
              <div className="flex gap-1.5 items-center">
                <button 
                  onClick={() => setViewingReadme(false)}
                  className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 flex items-center justify-center text-[7px] text-red-950 font-bold"
                >
                  ×
                </button>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e] opacity-40"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f] opacity-40"></div>
              </div>
              <span className="text-xs font-semibold tracking-wide truncate max-w-[200px]">
                TextEdit — README.md
              </span>
              <span className="w-10"></span>
            </div>

            {/* Read Content */}
            <div className="flex-1 p-5 overflow-y-auto max-h-[300px] text-left select-text font-sans leading-relaxed">
              <h1 className="text-base font-extrabold text-blue-600 my-0 pb-1.5 border-b border-blue-500/10">
                {currentFolder.name}
              </h1>
              
              <div className="mt-3.5 flex flex-col gap-1.5 text-xs text-gray-500">
                <span className="font-bold text-gray-800 dark:text-gray-300">Stack Config:</span>
                <span className="font-mono text-[10px] bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded border border-black/5 dark:border-white/5 w-fit">
                  {currentFolder.tech}
                </span>
              </div>

              <div className="mt-3.5 flex flex-col gap-1 text-xs">
                <span className="font-bold text-gray-800 dark:text-gray-300">Description:</span>
                <p className="text-gray-600 dark:text-gray-400 mt-0.5">{currentFolder.desc}</p>
              </div>

              <div className="mt-4 flex flex-col gap-1.5 text-xs">
                <span className="font-bold text-gray-800 dark:text-gray-300">Key Features:</span>
                <ul className="list-disc pl-4 text-gray-600 dark:text-gray-400 flex flex-col gap-1">
                  {currentFolder.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className={`h-11 px-4 flex items-center justify-end border-t shrink-0 ${
              isDarkMode ? 'border-white/5 bg-zinc-950/20' : 'border-black/5 bg-gray-50/50'
            }`}>
              <button 
                onClick={() => setViewingReadme(false)}
                className="px-3.5 py-1 rounded bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold shadow-sm"
              >
                Close Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
