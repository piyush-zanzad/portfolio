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

  const handlePointerDown = (e) => {
    focusWindow(id);
  };

  const handleDragEnd = (event, info) => {
    // Calculate new position based on drag offsets
    const newX = windowState.position.x + info.offset.x;
    const newY = windowState.position.y + info.offset.y;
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
          ? { scale: 0.2, y: window.innerHeight, x: window.innerWidth / 2 - 200, opacity: 0 }
          : isMaximized
          ? { x: 0, y: 40, width: '100vw', height: 'calc(100vh - 92px)', scale: 1, opacity: 1 }
          : { 
              x: windowState.position.x, 
              y: windowState.position.y, 
              width: windowState.size.width, 
              height: windowState.size.height, 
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
        minWidth: isMaximized ? '100vw' : minWidth,
        minHeight: isMaximized ? 'calc(100vh - 92px)' : minHeight,
      }}
      drag={!isMaximized}
      dragControls={dragControls}
      dragListener={false} // Only drag by the title bar
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{
        left: -200,
        right: window.innerWidth - 100,
        top: 0,
        bottom: window.innerHeight - 150
      }}
      onDragEnd={handleDragEnd}
      className={`rounded-xl overflow-hidden flex flex-col pointer-events-auto border select-none ${
        isActive ? 'window-active' : 'window-inactive'
      } ${
        isDarkMode 
          ? 'glass-panel-dark text-white shadow-2xl shadow-black/50 border-white/10' 
          : 'glass-panel text-gray-800 shadow-xl shadow-black/15 border-white/30'
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={(e) => {
          dragControls.start(e);
          focusWindow(id);
        }}
        className={`h-11 flex items-center px-4 select-none relative border-b shrink-0 ${
          isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-white/10'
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
        <div className={`absolute inset-x-0 text-center text-sm font-medium tracking-wide select-none pointer-events-none ${
          isDarkMode ? 'text-gray-200' : 'text-gray-700'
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
