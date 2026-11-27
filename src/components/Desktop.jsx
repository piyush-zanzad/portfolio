import React, { useState, useEffect, useRef } from 'react';
import { useOSStore } from '../store/useOSStore';
import Window from './Window';

// Import App Contents
import About from '../windows/About';
import Projects from '../windows/Projects';
import Terminal from '../windows/Terminal';
import Resume from '../windows/Resume';
import Gallery from '../windows/Gallery';
import Contact from '../windows/Contact';
import Settings from '../windows/Settings';
import Safari from '../windows/Safari';

// Import Sub-projects
import RubiksCube from '../windows/Projects/RubiksCube';
import ResumeBuilder from '../windows/Projects/ResumeBuilder';
import FinanceDashboard from '../windows/Projects/FinanceDashboard';
import TicTacToe from '../windows/Projects/TicTacToe';

const desktopShortcuts = [
  { id: 'about', name: 'About Me', icon: '👤' },
  { id: 'projects', name: 'Projects', icon: '📁' },
  { id: 'terminal', name: 'Terminal', icon: '🐚' },
  { id: 'resume', name: 'Resume.pdf', icon: '📄' },
  { id: 'contact', name: 'Contact.app', icon: '💬' }
];

export default function Desktop() {
  const { 
    windows, 
    openWindow, 
    wallpaper, 
    reducedMotion, 
    theme 
  } = useOSStore();

  const desktopRef = useRef(null);
  
  // Parallax wallpaper states
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [selectedIcon, setSelectedIcon] = useState(null);

  // Mouse move handler for wallpaper parallax
  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    // Calculate translation offset (shifting image by max 12px)
    const xOffset = ((clientX / innerWidth) - 0.5) * 16;
    const yOffset = ((clientY / innerHeight) - 0.5) * 16;
    setParallax({ x: xOffset, y: yOffset });
  };

  // Reset selected icon on desktop backdrop click
  const handleDesktopClick = (e) => {
    if (e.target === e.currentTarget) {
      setSelectedIcon(null);
    }
  };

  // Determine wallpaper image URL based on store
  const getWallpaperUrl = () => {
    switch (wallpaper) {
      case 'ventura':
        return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920';
      case 'sonoma':
        return 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1920';
      case 'sequoia':
        return 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1920';
      case 'dark':
      case 'monterey':
        return 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1920';
      default:
        return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1920';
    }
  };

  const wallpaperUrl = getWallpaperUrl();
  const isDarkMode = theme === 'dark';

  // Open shortcut (handles mobile vs desktop click UX)
  const handleShortcutClick = (id) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      openWindow(id);
    } else {
      setSelectedIcon(id);
    }
  };

  const handleShortcutDoubleClick = (id) => {
    openWindow(id);
  };

  return (
    <div
      ref={desktopRef}
      onMouseMove={handleMouseMove}
      onClick={handleDesktopClick}
      className="flex-1 w-full h-full relative overflow-hidden select-none"
    >
      {/* Background Wallpaper with Parallax */}
      <div 
        className={`absolute inset-0 z-0 bg-cover bg-center pointer-events-none transition-filter duration-700 select-none ${
          isDarkMode ? 'brightness-[0.7] contrast-[1.05]' : 'brightness-100'
        }`}
        style={{
          backgroundColor: '#000000',
          backgroundImage: wallpaper === 'dark' || wallpaper === 'monterey'
            ? `radial-gradient(ellipse at center, rgba(35, 35, 42, 0.7) 0%, rgba(10, 10, 12, 0.95) 60%, #000000 100%), url(${wallpaperUrl})`
            : `url(${wallpaperUrl})`,
          transform: reducedMotion 
            ? 'scale(1.00)' 
            : `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.03)`,
          transition: reducedMotion ? 'none' : 'transform 0.05s ease-out',
        }}
      ></div>

      {/* Desktop Folder Shortcuts (macOS Style on Right Edge) */}
      <div className="absolute top-14 right-2 sm:right-4 z-10 flex flex-col gap-3 sm:gap-6 items-end pointer-events-auto">
        {desktopShortcuts.map((shortcut) => {
          const isSelected = selectedIcon === shortcut.id;
          return (
            <div
              key={shortcut.id}
              onClick={() => handleShortcutClick(shortcut.id)}
              onDoubleClick={() => handleShortcutDoubleClick(shortcut.id)}
              className={`flex flex-col items-center justify-center p-1.5 sm:p-2.5 rounded-xl border border-transparent w-16 sm:w-20 text-center cursor-pointer transition-all hover:bg-white/10 dark:hover:bg-white/5 ${
                isSelected 
                  ? 'bg-blue-600/35 border-blue-400/40 shadow-inner' 
                  : ''
              }`}
            >
              <div className="text-3xl filter drop-shadow-md select-none">{shortcut.icon}</div>
              <span className={`text-[10px] font-bold mt-1 leading-normal select-none break-words w-full truncate text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] ${
                isSelected ? 'bg-blue-600 text-white px-1.5 py-0.5 rounded shadow' : ''
              }`}>
                {shortcut.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mounting draggable Window wraps */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        
        {/* Finder - About Me */}
        <Window id="about" title="Finder — About Me" minWidth={600} minHeight={420}>
          <About />
        </Window>

        {/* Finder - Projects Grid */}
        <Window id="projects" title="Finder — Applications" minWidth={650} minHeight={420}>
          <Projects />
        </Window>

        {/* Terminal zsh */}
        <Window id="terminal" title="Terminal — zsh — 80×24" minWidth={600} minHeight={380}>
          <Terminal />
        </Window>

        {/* Preview - PDF CV */}
        <Window id="resume" title="Preview — Piyush_Zanzad_CV.pdf" minWidth={600} minHeight={500}>
          <Resume />
        </Window>

        {/* Photos - Gallery */}
        <Window id="gallery" title="Photos — Library" minWidth={650} minHeight={450}>
          <Gallery />
        </Window>

        {/* Messages - Contact */}
        <Window id="contact" title="Messages" minWidth={600} minHeight={420}>
          <Contact />
        </Window>

        {/* System Settings */}
        <Window id="settings" title="System Settings" minWidth={600} minHeight={420}>
          <Settings />
        </Window>

        {/* Safari Web Browser */}
        <Window id="safari" title="Safari" minWidth={720} minHeight={460}>
          <Safari />
        </Window>

        {/* Sub-projects direct launch */}
        <Window id="rubiks" title="Rubik's Cube 3D Showcase" minWidth={750} minHeight={520}>
          <RubiksCube />
        </Window>

        <Window id="resumebuilder" title="AI Resume Builder Studio" minWidth={750} minHeight={520}>
          <ResumeBuilder />
        </Window>

        <Window id="finance" title="Personal Finance Metrics" minWidth={800} minHeight={520}>
          <FinanceDashboard />
        </Window>

        <Window id="tictactoe" title="Tic Tac Toe Arena" minWidth={550} minHeight={450}>
          <TicTacToe />
        </Window>

      </div>
    </div>
  );
}
