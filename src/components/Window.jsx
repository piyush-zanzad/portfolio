import React, { useRef } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { useOSStore } from '../store/useOSStore';

export default function Window({ id, title, children, minWidth = 450, minHeight = 350 }) {
  const { 
    windows, 
    activeWindow, 
    focusWindow, 
    closeWindow, 
    minimizeWindow, 
    toggleMaximizeWindow, 
    updateWindowPosition,
    theme 
  } = useOSStore();
  
  const windowState = windows[id];
  const windowRef = useRef(null);
  const dragControls = useDragControls();

  if (!windowState || !windowState.isOpen) return null;

  const isActive = activeWindow === id;
  const isMaximized = windowState.isMaximized;
  const isMinimized = windowState.isMinimized;

  // Responsive calculations based on current viewport
  const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 900;
  const isMobile = screenWidth < 768;

  // Maximum allowed bounds so windows never clip outside viewport
  const maxAvailWidth = Math.max(320, screenWidth - 16);
  const maxAvailHeight = Math.max(300, screenHeight - 96);

  const responsiveWidth = isMobile || isMaximized 
    ? screenWidth 
    : Math.min(windowState.size.width, maxAvailWidth);

  const responsiveHeight = isMobile || isMaximized 
    ? screenHeight - 92 
    : Math.min(windowState.size.height, maxAvailHeight);

  // Keep window inside visible bounds (safe margins: 8px left/right, 40px top, 64px bottom for dock)
  let responsiveX = windowState.position.x;
  let responsiveY = windowState.position.y;

  if (isMobile || isMaximized) {
    responsiveX = 0;
    responsiveY = 40;
  } else {
    // Prevent right overflow
    if (responsiveX + responsiveWidth > screenWidth - 8) {
      responsiveX = Math.max(8, screenWidth - responsiveWidth - 8);
    }
    // Prevent left overflow
    if (responsiveX < 8) {
      responsiveX = 8;
    }
    // Prevent bottom overflow under dock
    if (responsiveY + responsiveHeight > screenHeight - 64) {
      responsiveY = Math.max(40, screenHeight - 64 - responsiveHeight);
    }
    // Prevent top overflow above menu bar
    if (responsiveY < 40) {
      responsiveY = 40;
    }
  }

  const handlePointerDown = (e) => {
    focusWindow(id);
  };

  const handleDragEnd = (event, info) => {
    // Calculate new position based on drag offsets and clamp within screen
    let newX = responsiveX + info.offset.x;
    let newY = responsiveY + info.offset.y;

    newX = Math.max(8, Math.min(newX, screenWidth - responsiveWidth - 8));
    newY = Math.max(40, Math.min(newY, screenHeight - responsiveHeight - 64));

    updateWindowPosition(id, newX, newY);
  };

  const isDarkMode = theme === 'dark';

  return (
    <motion.div
      ref={windowRef}
      onPointerDown={handlePointerDown}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={
        isMinimized
          ? { scale: 0.2, y: screenHeight, x: screenWidth / 2 - 100, opacity: 0 }
          : { 
              x: responsiveX, 
              y: responsiveY, 
              width: responsiveWidth, 
              height: responsiveHeight, 
              scale: 1, 
              opacity: 1 
            }
      }
      transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      exit={{ scale: 0.85, opacity: 0 }}
      style={{
        zIndex: windowState.zIndex,
        position: 'absolute',
        left: 0,
        top: 0,
        maxWidth: '100vw',
        maxHeight: 'calc(100vh - 40px)',
      }}
      drag={!isMaximized && !isMobile}
      dragControls={dragControls}
      dragListener={false} // Only drag by the title bar
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        left: 8,
        right: Math.max(8, screenWidth - responsiveWidth - 8),
        top: 40,
        bottom: Math.max(40, screenHeight - responsiveHeight - 64)
      }}
      onDragEnd={handleDragEnd}
      className={`rounded-xl overflow-hidden flex flex-col pointer-events-auto border select-none ${
        isActive ? 'window-active' : 'window-inactive'
      } ${
        isDarkMode 
          ? 'glass-panel-dark text-white shadow-2xl shadow-black/50 border-white/10' 
          : 'glass-panel text-gray-900 shadow-2xl shadow-black/20 border-black/10'
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={(e) => {
          dragControls.start(e);
          focusWindow(id);
        }}
        className={`h-11 flex items-center px-4 select-none relative border-b shrink-0 ${
          isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-100/60'
        }`}
        style={{ cursor: isMaximized ? 'default' : 'grab' }}
      >
        {/* Traffic Lights */}
        <div className="flex items-center space-x-2 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(id);
            }}
            className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 flex items-center justify-center text-[7px] text-red-950 font-bold group relative border border-red-600/30"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity">×</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(id);
            }}
            className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:bg-[#ffbd2e]/80 flex items-center justify-center text-[7px] text-amber-950 font-bold group relative border border-amber-600/30"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity">-</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximizeWindow(id);
            }}
            className="w-3 h-3 rounded-full bg-[#27c93f] hover:bg-[#27c93f]/80 flex items-center justify-center text-[5px] text-green-950 font-bold group relative border border-green-600/30"
          >
            <span className="opacity-0 group-hover:opacity-100 transition-opacity">↕</span>
          </button>
        </div>

        {/* Window Title */}
        <div className={`absolute inset-x-0 text-center text-sm font-semibold tracking-wide select-none pointer-events-none ${
          isDarkMode ? 'text-gray-200' : 'text-gray-800'
        }`}>
          {title}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto flex flex-col min-h-0 bg-transparent">
        {children}
      </div>
    </motion.div>
  );
}
