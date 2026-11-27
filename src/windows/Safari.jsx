import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCw, 
  Lock, 
  ExternalLink, 
  Compass, 
  Bookmark, 
  ShieldCheck, 
  Copy,
  Check
} from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

const bookmarks = [
  {
    id: 'cube',
    name: "3D Cube Solver",
    url: 'https://cube-solverr.netlify.app/',
    icon: '🕹️',
    desc: '3D Rubik\'s Cube twin built with Three.js & R3F'
  },
  {
    id: 'runaway',
    name: "Runaway Button",
    url: 'https://piyush-zanzad.github.io/runaway-button/',
    icon: '🏃',
    desc: 'Interactive evasive button project built with dynamic event tracking'
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    url: 'https://leetcode.com',
    icon: '🧩',
    desc: 'DSA problem-solving, algorithms, and logic challenges'
  }
];

export default function Safari() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const [currentUrl, setCurrentUrl] = useState('');
  const [inputUrl, setInputUrl] = useState('');
  const [history, setHistory] = useState(['']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [key, setKey] = useState(0); // For reload

  const navigateTo = (url) => {
    let target = url.trim();
    if (target && !target.startsWith('http://') && !target.startsWith('https://')) {
      target = 'https://' + target;
    }
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(target);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCurrentUrl(target);
    setInputUrl(target);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setCurrentUrl(history[newIndex]);
      setInputUrl(history[newIndex]);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setCurrentUrl(history[newIndex]);
      setInputUrl(history[newIndex]);
    }
  };

  const handleReload = () => {
    setKey((prev) => prev + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputUrl) {
      navigateTo(inputUrl);
    }
  };

  const handleCopyUrl = () => {
    if (currentUrl) {
      navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isStartPage = !currentUrl;

  return (
    <div className={`flex-1 flex flex-col min-h-0 select-none h-full relative ${
      isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Safari Top Chrome Toolbar */}
      <div className={`h-11 px-3 flex items-center justify-between gap-3 border-b shrink-0 ${
        isDarkMode ? 'border-white/10 bg-zinc-900/90' : 'border-black/10 bg-slate-100 text-slate-800'
      }`}>
        {/* Navigation Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={handleBack}
            disabled={historyIndex <= 0}
            className={`p-1.5 rounded-md transition-colors ${
              historyIndex <= 0
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer'
            }`}
            title="Back"
          >
            <ArrowLeft size={14} />
          </button>
          <button
            onClick={handleForward}
            disabled={historyIndex >= history.length - 1}
            className={`p-1.5 rounded-md transition-colors ${
              historyIndex >= history.length - 1
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer'
            }`}
            title="Forward"
          >
            <ArrowRight size={14} />
          </button>
          <button
            onClick={handleReload}
            className="p-1.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer transition-colors"
            title="Reload Page"
          >
            <RotateCw size={13} />
          </button>
        </div>

        {/* Address & Search Bar */}
        <form onSubmit={handleSubmit} className="flex-1 max-w-xl mx-auto">
          <div className={`h-8 px-3 rounded-lg flex items-center gap-2 border transition-all ${
            isDarkMode 
              ? 'bg-black/30 border-white/10 focus-within:border-blue-500/60 focus-within:bg-black/50' 
              : 'bg-white border-black/10 focus-within:border-blue-500 shadow-sm'
          }`}>
            <Lock size={12} className="text-gray-400 shrink-0" />
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="Search or enter website name"
              className="w-full bg-transparent border-none outline-none text-xs font-mono select-text"
            />
            {currentUrl && (
              <button
                type="button"
                onClick={() => {
                  setCurrentUrl('');
                  setInputUrl('');
                }}
                className="text-[10px] text-gray-400 hover:text-gray-200 px-1 cursor-pointer"
                title="Return to Start Page"
              >
                ✕
              </button>
            )}
          </div>
        </form>

        {/* Browser Action Icons */}
        <div className="flex items-center gap-1.5">
          {currentUrl && (
            <>
              <button
                onClick={handleCopyUrl}
                className="p-1.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer transition-colors"
                title="Copy link"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
              <a
                href={currentUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer transition-colors"
                title="Open in new browser tab"
              >
                <ExternalLink size={14} />
              </a>
            </>
          )}
        </div>
      </div>

      {/* Bookmarks Bar */}
      <div className={`h-8 px-4 flex items-center gap-2 border-b shrink-0 overflow-x-auto no-scrollbar ${
        isDarkMode ? 'border-white/5 bg-black/20 text-gray-400' : 'border-black/5 bg-slate-50 text-gray-600'
      }`}>
        <Bookmark size={11} className="shrink-0 text-blue-500" />
        <span className="text-[10px] font-bold uppercase tracking-wider mr-1 shrink-0">Favorites:</span>
        {bookmarks.map((bm) => (
          <button
            key={bm.id}
            onClick={() => navigateTo(bm.url)}
            className={`px-2 py-0.5 rounded-md text-[11px] font-medium flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
              currentUrl === bm.url
                ? 'bg-blue-600 text-white'
                : 'hover:bg-black/5 dark:hover:bg-white/5 hover:text-blue-500'
            }`}
          >
            <span>{bm.icon}</span>
            <span>{bm.name}</span>
          </button>
        ))}
      </div>

      {/* Main View Area */}
      <div className="flex-1 w-full h-full min-h-0 overflow-auto relative">
        {isStartPage ? (
          /* Safari Start Page */
          <div className={`min-h-full p-8 flex flex-col items-center justify-start ${
            isDarkMode ? 'bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-950' : 'bg-gradient-to-b from-slate-50 via-indigo-50/30 to-slate-100'
          }`}>
            <div className="w-full max-w-3xl flex flex-col items-center text-center mt-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center shadow-xl shadow-cyan-500/20 mb-3 border border-white/20">
                <Compass size={32} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white mb-1">Safari</h1>
              <p className="text-xs text-gray-600 dark:text-slate-400 mb-8 max-w-md">
                Fast, private web browser. Pick a featured project or enter any URL above.
              </p>

              {/* Favorites Grid */}
              <div className="w-full text-left mb-8">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-slate-400 block mb-4">
                  Favorites & Featured Sites
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4">
                  {bookmarks.map((bm) => (
                    <div
                      key={bm.id}
                      onClick={() => navigateTo(bm.url)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer group flex flex-col justify-between shadow-sm hover:scale-[1.02] ${
                        isDarkMode
                          ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-blue-500/40'
                          : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-blue-500/40'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl p-2 rounded-xl bg-black/5 dark:bg-black/40 border border-black/5 dark:border-white/5">{bm.icon}</span>
                        <div className="flex flex-col truncate">
                          <span className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors truncate">
                            {bm.name}
                          </span>
                          <span className="text-[10px] text-gray-500 dark:text-slate-400 font-mono truncate">
                            {new URL(bm.url).hostname}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-gray-600 dark:text-slate-400 leading-relaxed line-clamp-2 mt-1">
                        {bm.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Privacy Report Card */}
              <div className="w-full p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">Privacy Report</span>
                    <span className="text-[11px] text-slate-400">Safari Intelligent Tracking Prevention is active.</span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  Protected
                </span>
              </div>
            </div>
          </div>
        ) : (
          /* Live Web Frame */
          <div className="w-full h-full flex flex-col relative bg-zinc-950">
            {/* Top Frame Notification Banner for external links */}
            <div className="h-7 px-3 bg-blue-900/40 border-b border-blue-500/20 flex items-center justify-between text-[11px] text-blue-200 shrink-0">
              <span className="truncate">
                Viewing: <span className="font-mono text-white">{currentUrl}</span>
              </span>
              <a
                href={currentUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-blue-400 hover:text-blue-300 font-semibold shrink-0 cursor-pointer ml-2"
              >
                <span>Open in Tab</span>
                <ExternalLink size={11} />
              </a>
            </div>

            {/* Embedded Iframe */}
            <iframe
              key={key}
              src={currentUrl}
              title="Safari Web View"
              className="w-full flex-1 border-none bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        )}
      </div>
    </div>
  );
}
