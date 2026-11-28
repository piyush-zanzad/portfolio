import React, { useRef, useState, useEffect } from 'react';
import { 
  User, 
  FolderClosed, 
  Activity, 
  Terminal as TermIcon, 
  FileText, 
  Image as GalleryIcon, 
  MessageSquare, 
  Settings as GearIcon,
  Compass
} from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

export default function Dock() {
  const { windows, openWindow, theme } = useOSStore();
  const dockRef = useRef(null);
  const [mouseX, setMouseX] = useState(null);

  const apps = [
    {
      id: 'about',
      name: 'About Me',
      gradient: 'from-[#4fc3f7] to-[#0288d1]',
      icon: <User size={24} className="text-white" />,
      customIcon: (
        // Replicating Finder icon: split face
        <div className="w-full h-full rounded-xl bg-gradient-to-tr from-[#3b82f6] to-[#60a5fa] relative overflow-hidden flex items-center justify-center border border-blue-400/30 shadow-inner">
          <div className="absolute inset-y-0 left-0 w-1/2 bg-[#2563eb]"></div>
          <div className="w-6 h-6 rounded-full border-2 border-white/90 relative flex items-center justify-center z-10">
            <div className="w-1.5 h-1.5 rounded-full bg-white absolute top-1 left-1.5"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white absolute top-1 right-1.5"></div>
            <div className="w-3 h-1.5 rounded-b-full border-b-2 border-white absolute bottom-1"></div>
          </div>
          <div className="absolute top-0 right-0 w-3 h-3 bg-white/20 rounded-bl-full"></div>
        </div>
      )
    },
    {
      id: 'projects',
      name: 'Projects',
      gradient: 'from-[#ffb74d] to-[#f57c00]',
      icon: <FolderClosed size={24} className="text-white" />,
      customIcon: (
        // Replicating Folder icon
        <div className="w-full h-full rounded-xl bg-gradient-to-b from-[#fcd34d] to-[#d97706] relative flex items-end p-1.5 border border-amber-300/40 shadow-inner">
          <div className="absolute top-1 left-2 w-8 h-2 bg-[#b45309] rounded-t-md"></div>
          <div className="w-full h-[75%] bg-[#f59e0b] rounded-lg border-t border-amber-300/60 shadow-md flex items-center justify-center">
            <FolderClosed size={16} className="text-amber-950/70" />
          </div>
        </div>
      )
    },
    {
      id: 'safari',
      name: 'Safari',
      gradient: 'from-[#38bdf8] to-[#0284c7]',
      icon: <Compass size={24} className="text-white" />,
      customIcon: (
        // macOS Safari Compass icon
        <div className="w-full h-full rounded-xl bg-gradient-to-tr from-[#0284c7] via-[#38bdf8] to-[#bae6fd] p-1 flex items-center justify-center relative overflow-hidden border border-sky-300/40 shadow-inner">
          <div className="w-7 h-7 rounded-full bg-white relative flex items-center justify-center shadow-md overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(2,132,199,0.15)_0%,transparent_70%)]"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-0.5 bg-sky-200/60 rounded"></div>
              <div className="h-6 w-0.5 bg-sky-200/60 rounded absolute"></div>
            </div>
            <div className="relative w-1.5 h-6 rotate-45 flex flex-col items-center justify-center">
              <div className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-b-[12px] border-b-red-500"></div>
              <div className="w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[12px] border-t-slate-400"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-white absolute top-1/2 -translate-y-1/2 shadow-xs border border-slate-300"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'terminal',
      name: 'Terminal',
      gradient: 'from-[#374151] to-[#111827]',
      icon: <TermIcon size={24} className="text-white" />,
      customIcon: (
        // Replicating Terminal
        <div className="w-full h-full rounded-xl bg-[#1e1e24] border border-gray-700/60 p-1 flex flex-col shadow-inner">
          <div className="h-2 w-full flex gap-1 px-1 py-0.5 shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500/60"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500/60"></div>
          </div>
          <div className="flex-1 rounded bg-black/80 p-1 flex items-start gap-0.5 font-mono text-[9px] text-[#22c55e] leading-none select-none">
            <span>&gt;</span>
            <span className="animate-pulse">_</span>
          </div>
        </div>
      )
    },
    {
      id: 'resume',
      name: 'Resume (Preview)',
      gradient: 'from-[#ec4899] to-[#db2777]',
      icon: <FileText size={24} className="text-white" />,
      customIcon: (
        // Replicating Preview app: picture of shapes
        <div className="w-full h-full rounded-xl bg-gradient-to-b from-slate-100 to-slate-200 border border-slate-300 relative overflow-hidden flex flex-col p-1 shadow-inner text-gray-800">
          <div className="flex-1 rounded border border-slate-300/60 bg-white shadow-sm overflow-hidden flex flex-col p-1">
            <div className="h-1.5 w-[75%] bg-blue-500 rounded-sm shrink-0"></div>
            <div className="h-1 w-[90%] bg-slate-300 rounded-sm mt-1 shrink-0"></div>
            <div className="h-1 w-[50%] bg-slate-300 rounded-sm mt-0.5 shrink-0"></div>
            <div className="flex-1 flex items-end justify-between mt-1">
              <div className="w-3.5 h-3.5 rounded bg-emerald-500/80 shadow-sm"></div>
              <div className="w-3 h-3 rounded-full bg-orange-400/80 shadow-sm -ml-1"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'gallery',
      name: 'Photos',
      gradient: 'from-[#a78bfa] to-[#6d28d9]',
      icon: <GalleryIcon size={24} className="text-white" />,
      customIcon: (
        // Replicating Photos: colorful flower/wheel
        <div className="w-full h-full rounded-xl bg-white border border-slate-200 relative flex items-center justify-center shadow-inner overflow-hidden">
          <div className="relative w-7 h-7">
            {/* 8 petals of photos icon */}
            <div className="absolute top-1/2 left-1/2 w-2 h-5 bg-rose-400 rounded-full origin-center -translate-x-1/2 -translate-y-1/2 rotate-0 opacity-85"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-5 bg-orange-400 rounded-full origin-center -translate-x-1/2 -translate-y-1/2 rotate-45 opacity-85"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-5 bg-amber-400 rounded-full origin-center -translate-x-1/2 -translate-y-1/2 rotate-90 opacity-85"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-5 bg-emerald-400 rounded-full origin-center -translate-x-1/2 -translate-y-1/2 rotate-[135deg] opacity-85"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-5 bg-teal-400 rounded-full origin-center -translate-x-1/2 -translate-y-1/2 rotate-180 opacity-85"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-5 bg-sky-400 rounded-full origin-center -translate-x-1/2 -translate-y-1/2 rotate-[225deg] opacity-85"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-5 bg-indigo-400 rounded-full origin-center -translate-x-1/2 -translate-y-1/2 rotate-[270deg] opacity-85"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-5 bg-purple-400 rounded-full origin-center -translate-x-1/2 -translate-y-1/2 rotate-[315deg] opacity-85"></div>
            <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </div>
      )
    },
    {
      id: 'contact',
      name: 'Messages',
      gradient: 'from-[#4ade80] to-[#16a34a]',
      icon: <MessageSquare size={24} className="text-white" />,
      customIcon: (
        // Replicating Messages: green speech bubble
        <div className="w-full h-full rounded-xl bg-gradient-to-b from-[#4ade80] to-[#22c55e] border border-green-400/40 relative flex items-center justify-center shadow-inner">
          <div className="relative w-7 h-6 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <div className="absolute bottom-0 left-1 w-2.5 h-2 bg-white origin-bottom-left -rotate-12 rounded-bl-sm"></div>
            <div className="flex gap-0.5">
              <div className="w-1 h-1 rounded-full bg-green-500"></div>
              <div className="w-1 h-1 rounded-full bg-green-500"></div>
              <div className="w-1 h-1 rounded-full bg-green-500"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'settings',
      name: 'Settings',
      gradient: 'from-[#9ca3af] to-[#4b5563]',
      icon: <GearIcon size={24} className="text-white" />,
      customIcon: (
        // Replicating System Settings: silver/grey wheel
        <div className="w-full h-full rounded-xl bg-gradient-to-b from-zinc-300 to-zinc-500 border border-zinc-400/40 relative flex items-center justify-center shadow-inner">
          <div className="w-7 h-7 rounded-full bg-zinc-600 border border-zinc-700 flex items-center justify-center animate-[spin_40s_linear_infinite]">
            <GearIcon size={18} className="text-zinc-200 stroke-[2.5]" />
          </div>
          <div className="absolute w-2 h-2 rounded-full bg-zinc-400 border border-zinc-500 z-10"></div>
        </div>
      )
    }
  ];

  // Calculate size based on distance to mouse
  const getScale = (elX, elWidth) => {
    if (mouseX === null) return 1;
    const elCenter = elX + elWidth / 2;
    const distance = Math.abs(mouseX - elCenter);
    const maxDistance = 140; // Detection radius
    const maxScale = 0.55; // Additional scale
    
    if (distance < maxDistance) {
      // parabolic curve for natural enlargement
      const factor = 1 - Math.pow(distance / maxDistance, 2);
      return 1 + maxScale * factor;
    }
    return 1;
  };

  const isDarkMode = theme === 'dark';

  return (
    <div className="fixed bottom-2 sm:bottom-3 left-0 right-0 z-[9999] flex justify-center pointer-events-none px-2">
      <div
        ref={dockRef}
        onMouseMove={(e) => setMouseX(e.clientX)}
        onMouseLeave={() => setMouseX(null)}
        className={`max-w-[calc(100vw-16px)] max-[420px]:overflow-x-auto min-[421px]:overflow-visible no-scrollbar px-2 sm:px-3 py-1.5 sm:py-2 rounded-2xl sm:rounded-3xl flex items-end gap-1.5 sm:gap-3 pointer-events-auto transition-colors duration-300 ${
          isDarkMode ? 'glass-dock-dark bg-zinc-950/20' : 'glass-dock bg-white/25'
        }`}
      >
        {apps.map((app) => {
          const isAppRunning = windows[app.id]?.isOpen;
          
          return (
            <DockItem
              key={app.id}
              app={app}
              mouseX={mouseX}
              getScale={getScale}
              isAppRunning={isAppRunning}
              isDarkMode={isDarkMode}
              onClick={() => openWindow(app.id)}
            />
          );
        })}
      </div>
    </div>
  );
}

// Inner Component to get Ref bounds and compute coordinates
function DockItem({ app, mouseX, getScale, isAppRunning, isDarkMode, onClick }) {
  const itemRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (itemRef.current && mouseX !== null) {
      const rect = itemRef.current.getBoundingClientRect();
      const s = getScale(rect.left, rect.width);
      setScale(s);
    } else {
      setScale(1);
    }
  }, [mouseX, getScale]);

  // Handle click animations (bounce)
  const [isBouncing, setIsBouncing] = useState(false);

  const handleClick = () => {
    setIsBouncing(true);
    onClick();
    setTimeout(() => setIsBouncing(false), 900); // Bounce duration
  };

  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;
  const baseSize = isSmallScreen ? 36 : 48; // Responsive base width/height of dock icons
  const currentSize = baseSize * scale;

  return (
    <div
      ref={itemRef}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col items-center justify-end relative cursor-pointer group shrink-0"
      style={{
        width: `${currentSize}px`,
        height: `${currentSize + 8}px`,
        transition: 'width 0.1s ease-out, height 0.1s ease-out',
      }}
    >
      {/* Tooltip */}
      {isHovered && (
        <div
          className={`absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[11px] font-semibold backdrop-blur-md shadow-lg border pointer-events-none select-none z-50 whitespace-nowrap ${
            isDarkMode
              ? 'bg-zinc-900/95 text-white border-white/15'
              : 'bg-white/95 text-gray-900 border-black/10'
          }`}
        >
          {app.name}
        </div>
      )}

      {/* Icon Wrapper with Bounce Animation */}
      <div
        className={`w-full h-full flex items-center justify-center relative ${
          isBouncing ? 'animate-bounce' : ''
        }`}
        style={{
          width: `${baseSize * scale}px`,
          height: `${baseSize * scale}px`,
          transition: 'width 0.1s ease-out, height 0.1s ease-out',
        }}
      >
        {app.customIcon}
      </div>

      {/* Running App Indicator (macOS black dot) */}
      <div className="h-1 w-1 mt-0.5 flex justify-center items-center shrink-0">
        {isAppRunning && (
          <div className="w-1 h-1 rounded-full bg-zinc-800 dark:bg-white/80 transition-colors"></div>
        )}
      </div>
    </div>
  );
}
