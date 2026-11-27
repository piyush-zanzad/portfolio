import React, { useState, useEffect, useRef } from 'react';
import { Search, Monitor, ArrowRight, CornerDownLeft } from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

const searchItems = [
  { id: 'about', name: 'About Piyush', category: 'Applications', desc: 'Finder profile summary, college details, education history' },
  { id: 'projects', name: 'Developer Projects Folders', category: 'Applications', desc: 'Finder file directory showing built utilities' },
  { id: 'safari', name: 'Safari Web Browser', category: 'Applications', desc: 'Browse live deployed projects, GitHub, LinkedIn, and websites' },
  { id: 'terminal', name: 'Zsh Terminal Emulator', category: 'Applications', desc: 'Interactive developer command-line terminal' },
  { id: 'resume', name: 'Resume PDF Preview', category: 'Applications', desc: 'Preview-style printable CV reader' },
  { id: 'gallery', name: 'Photos Gallery', category: 'Applications', desc: 'Gallery grids of certificates, hackathons, coding achievements' },
  { id: 'contact', name: 'Contact Messages', category: 'Applications', desc: 'iMessage-style instant messenger connection form' },
  { id: 'settings', name: 'System Settings', category: 'Applications', desc: 'System preferences, Dark Mode toggles, wall options' },
  
  // Projects
  { id: 'rubiks', name: "3D Rubik's Cube Solver", category: 'Projects', desc: 'WebGL 3D cube model sandbox with GSAP auto-solver' },
  { id: 'scalp', name: 'Hair & Scalp Analyzer diagnostics', category: 'Projects', desc: 'Deep learning real-time scalp diagnostic system with Grad-CAM' },
  { id: 'macros', name: 'Macros & Workout Tracker dashboard', category: 'Projects', desc: 'Daily calorie, macro target and workout logging dashboard' },
  { id: 'tictactoe', name: 'Tic Tac Toe AI Arena', category: 'Projects', desc: 'Playable game powered by an optimal Minimax decision algorithm' }
];

export default function Spotlight() {
  const { spotlightOpen, setSpotlight, openWindow, theme } = useOSStore();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const containerRef = useRef(null);

  // Toggle Spotlight with Cmd + K / Ctrl + K
  useEffect(() => {
    const handleShortcut = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlight(!spotlightOpen);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [spotlightOpen, setSpotlight]);

  // Handle keyboard navigation (Arrows & Enter)
  useEffect(() => {
    if (!spotlightOpen) return;

    const handleKeys = (e) => {
      const filtered = getFilteredItems();
      if (filtered.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleItemClick(filtered[selectedIndex]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setSpotlight(false);
      }
    };

    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [spotlightOpen, selectedIndex, query]);

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setSpotlight(false);
      }
    }
    if (spotlightOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [spotlightOpen]);

  const getFilteredItems = () => {
    if (!query) return searchItems.slice(0, 5); // Default list when query is empty
    return searchItems.filter((item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.desc.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
    );
  };

  const handleItemClick = (item) => {
    openWindow(item.id);
    setSpotlight(false);
    setQuery('');
    setSelectedIndex(0);
  };

  if (!spotlightOpen) return null;

  const filtered = getFilteredItems();
  const isDarkMode = theme === 'dark';

  return (
    <div className="fixed inset-0 z-[999999] bg-black/30 backdrop-blur-xs flex justify-center items-start pt-[18vh]">
      <div 
        ref={containerRef}
        className={`w-full max-w-[600px] rounded-2xl shadow-2xl border flex flex-col overflow-hidden animate-fade-in ${
          isDarkMode 
            ? 'bg-zinc-900/90 border-white/10 text-white shadow-black/60' 
            : 'bg-white/95 border-gray-200 text-gray-800 shadow-black/15'
        }`}
      >
        {/* Floating Input row */}
        <div className="h-14 px-4 flex items-center gap-3 border-b border-white/5 relative">
          <Search size={20} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Spotlight Search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="flex-1 bg-transparent border-none outline-none text-base focus:ring-0 p-0 text-gray-900 dark:text-white placeholder-gray-400 font-medium"
            autoFocus
          />
          <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded-md absolute right-4">
            ESC
          </span>
        </div>

        {/* Search Feed Results */}
        <div className="max-h-[320px] overflow-y-auto flex flex-col p-1.5">
          {filtered.length === 0 ? (
            <div className="p-4 text-xs text-gray-500 dark:text-gray-400 italic text-center select-none">
              No results found for "{query}"
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`p-2.5 rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                    isSelected 
                      ? 'bg-blue-600 text-white' 
                      : isDarkMode 
                      ? 'hover:bg-white/5' 
                      : 'hover:bg-black/5'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
                      isSelected 
                        ? 'bg-blue-500 border-blue-400/40' 
                        : isDarkMode 
                        ? 'bg-zinc-950 border-white/5 text-gray-300' 
                        : 'bg-gray-100 border-black/5 text-gray-700 shadow-sm'
                    }`}>
                      <Monitor size={15} />
                    </div>
                    <div className="flex flex-col truncate">
                      <span className="text-xs font-bold truncate leading-tight">{item.name}</span>
                      <span className={`text-[10px] mt-0.5 truncate leading-none ${
                        isSelected ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'
                      }`}>
                        {item.desc}
                      </span>
                    </div>
                  </div>

                  {/* Icon indicators */}
                  {isSelected && (
                    <div className="flex items-center gap-1.5 text-[9px] font-semibold text-blue-100 shrink-0">
                      <span>Open</span>
                      <CornerDownLeft size={10} />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
