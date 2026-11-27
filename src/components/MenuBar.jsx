import React, { useState, useEffect, useRef } from 'react';
import { 
  Wifi, 
  WifiOff, 
  Battery, 
  BatteryCharging, 
  Search, 
  Sliders, 
  Moon, 
  Sun, 
  Volume2, 
  Sun as BrightnessIcon,
  RotateCcw,
  Zap
} from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

export default function MenuBar() {
  const { 
    activeWindow, 
    theme, 
    setTheme, 
    wifiOn, 
    toggleWiFi, 
    batteryLevel, 
    batteryCharging, 
    toggleSpotlight, 
    reducedMotion, 
    setReducedMotion,
    openWindow,
    toggleNotifications
  } = useOSStore();

  const [time, setTime] = useState(new Date());
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);

  const controlCenterRef = useRef(null);
  const appleMenuRef = useRef(null);

  // Close panels on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (controlCenterRef.current && !controlCenterRef.current.contains(event.target)) {
        setControlCenterOpen(false);
      }
      if (appleMenuRef.current && !appleMenuRef.current.contains(event.target)) {
        setAppleMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  };

  // Determine Active App Name
  const getActiveAppName = () => {
    if (!activeWindow) return 'Finder';
    switch (activeWindow) {
      case 'about':
      case 'projects':
        return 'Finder';
      case 'rubiks':
        return 'RubikSolver';
      case 'resumebuilder':
        return 'ResumeBuilder';
      case 'finance':
        return 'FinanceDash';
      case 'tictactoe':
        return 'TicTacToe';
      case 'terminal':
        return 'Terminal';
      case 'resume':
        return 'Preview';
      case 'gallery':
        return 'Photos';
      case 'contact':
        return 'Messages';
      case 'safari':
        return 'Safari';
      case 'settings':
        return 'System Settings';
      default:
        return 'Finder';
    }
  };

  const activeApp = getActiveAppName();
  const isDarkMode = theme === 'dark';

  return (
    <div className={`h-10 w-full fixed top-0 left-0 right-0 z-[9999] px-4 flex items-center justify-between select-none text-xs font-semibold backdrop-blur-md shadow-sm border-b transition-colors ${
      isDarkMode 
        ? 'glass-menu-dark text-white border-white/5 bg-black/15' 
        : 'glass-menu text-gray-900 border-black/5 bg-white/30'
    }`}>
      {/* Left Menu Items */}
      <div className="flex items-center space-x-4">
        {/* Apple Menu */}
        <div className="relative" ref={appleMenuRef}>
          <button 
            onClick={() => setAppleMenuOpen(!appleMenuOpen)}
            className="flex items-center hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors"
            title="Apple Menu"
          >
            <svg className="w-3.5 h-3.5 fill-white text-white drop-shadow-sm" viewBox="0 0 170 170">
              <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.08-7.73-7.93-12.12-14.54-6.42-9.67-11.45-20.73-15.09-33.18-3.63-12.45-5.46-24.31-5.46-35.58 0-14.39 3.5-26.68 10.5-36.88 7-10.2 16.03-15.42 27.08-15.67 4.13 0 9.07 1.15 14.81 3.44 5.74 2.29 9.53 3.48 11.36 3.58 2.07-.1 5.92-1.35 11.55-3.75 5.63-2.4 10.33-3.53 14.11-3.38 12.86.65 23.01 5.37 30.45 14.16-11.33 6.86-16.89 16.48-16.68 28.86.21 9.8 4.07 17.97 11.58 24.51 5.12 4.47 11.06 7.42 17.82 8.85-2.5 7.4-5.35 14.4-8.55 21.01zM119.22 31.84c0-7.39 2.64-14.28 7.91-20.67 5.27-6.39 11.95-10.45 20.03-12.17.43 1.09.65 2.18.65 3.27 0 7.39-2.73 14.41-8.19 21.05-5.46 6.64-12.19 10.59-20.19 11.85-.07-1.12-.21-2.23-.21-3.33z" />
            </svg>
          </button>

          {appleMenuOpen && (
            <div className={`absolute top-8 left-0 w-56 rounded-lg shadow-2xl border flex flex-col p-1.5 backdrop-blur-2xl z-[99999] ${
              isDarkMode 
                ? 'bg-zinc-900/90 text-gray-200 border-zinc-700/50' 
                : 'bg-white/90 text-gray-800 border-gray-200 shadow-black/10'
            }`}>
              <button 
                onClick={() => { openWindow('about'); setAppleMenuOpen(false); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors"
              >
                About This Mac
              </button>
              <button 
                onClick={() => { openWindow('settings'); setAppleMenuOpen(false); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors"
              >
                System Settings...
              </button>
              <div className="h-px bg-white/10 dark:bg-black/20 my-1"></div>
              <button 
                onClick={() => { openWindow('projects'); setAppleMenuOpen(false); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors"
              >
                Recent Projects
              </button>
              <div className="h-px bg-white/10 dark:bg-black/20 my-1"></div>
              <button 
                onClick={() => { window.location.reload(); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors"
              >
                Force Reload
              </button>
              <div className="h-px bg-white/10 dark:bg-black/20 my-1"></div>
              <button 
                onClick={() => { alert('Goodnight, recruiter!'); setAppleMenuOpen(false); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors"
              >
                Sleep
              </button>
              <button 
                onClick={() => { window.location.reload(); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors"
              >
                Restart...
              </button>
              <button 
                onClick={() => { alert('Shutting down... Goodbye!'); setAppleMenuOpen(false); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors"
              >
                Shut Down...
              </button>
            </div>
          )}
        </div>

        {/* Active App Title */}
        <span className="font-bold text-sm tracking-wide px-1">{activeApp}</span>

        {/* Menu Options (Mocked for active app feeling) */}
        <span className="hidden md:inline-block hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors cursor-pointer">File</span>
        <span className="hidden md:inline-block hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors cursor-pointer">Edit</span>
        <span className="hidden md:inline-block hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors cursor-pointer">View</span>
        <span className="hidden md:inline-block hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors cursor-pointer">Go</span>
        <span className="hidden md:inline-block hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors cursor-pointer">Window</span>
        <span className="hidden md:inline-block hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors cursor-pointer">Help</span>
      </div>

      {/* Right Status Items */}
      <div className="flex items-center space-x-3">
        {/* WiFi Status */}
        <button 
          onClick={toggleWiFi}
          className="hover:bg-white/10 dark:hover:bg-white/5 p-1.5 rounded transition-colors"
        >
          {wifiOn ? <Wifi size={14} /> : <WifiOff size={14} className="text-red-500" />}
        </button>

        {/* Battery Status */}
        <div className="flex items-center space-x-1.5 hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors">
          <span>{batteryLevel}%</span>
          {batteryCharging ? <BatteryCharging size={14} className="text-green-500" /> : <Battery size={14} />}
        </div>

        {/* Spotlight Search Toggle */}
        <button 
          onClick={toggleSpotlight}
          className="hover:bg-white/10 dark:hover:bg-white/5 p-1.5 rounded transition-colors"
          title="Spotlight Search (Cmd + K)"
        >
          <Search size={14} />
        </button>

        {/* Control Center Toggle */}
        <div className="relative" ref={controlCenterRef}>
          <button 
            onClick={() => setControlCenterOpen(!controlCenterOpen)}
            className={`p-1.5 rounded transition-colors ${
              controlCenterOpen 
                ? 'bg-blue-600/30 text-blue-500' 
                : 'hover:bg-white/10 dark:hover:bg-white/5'
            }`}
          >
            <Sliders size={14} />
          </button>

          {/* Control Center Panel */}
          {controlCenterOpen && (
            <div className={`absolute top-8 right-0 w-80 rounded-2xl shadow-2xl border flex flex-col p-4.5 gap-4.5 backdrop-blur-3xl z-[99999] ${
              isDarkMode 
                ? 'bg-zinc-950/85 text-gray-200 border-white/10 shadow-black/50' 
                : 'bg-white/85 text-gray-800 border-black/10 shadow-black/10'
            }`}>
              {/* Quick Toggle Cards */}
              <div className="grid grid-cols-2 gap-3">
                {/* WiFi / Bluetooth Control Panel */}
                <div className={`p-3 rounded-xl border flex flex-col gap-2 ${
                  isDarkMode ? 'bg-zinc-900/60 border-white/5' : 'bg-gray-100/75 border-black/5'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <button 
                      onClick={toggleWiFi}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                        wifiOn ? 'bg-blue-600 text-white' : 'bg-gray-500/30 text-gray-500'
                      }`}
                    >
                      <Wifi size={14} />
                    </button>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[11px]">Wi-Fi</span>
                      <span className="text-[9px] text-gray-500">{wifiOn ? 'Home-5G' : 'Off'}</span>
                    </div>
                  </div>
                </div>

                {/* Theme / Contrast toggles */}
                <div className={`p-3 rounded-xl border flex flex-col gap-2 ${
                  isDarkMode ? 'bg-zinc-900/60 border-white/5' : 'bg-gray-100/75 border-black/5'
                }`}>
                  <div className="flex items-center gap-2.5">
                    <button 
                      onClick={() => setTheme(isDarkMode ? 'light' : 'dark')}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                        isDarkMode ? 'bg-indigo-600 text-white' : 'bg-amber-500 text-white'
                      }`}
                    >
                      {isDarkMode ? <Moon size={14} /> : <Sun size={14} />}
                    </button>
                    <div className="flex flex-col">
                      <span className="font-semibold text-[11px]">Dark Mode</span>
                      <span className="text-[9px] text-gray-500">{isDarkMode ? 'On' : 'Off'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reduced Motion and Settings toggles */}
              <div className={`p-3 rounded-xl border flex items-center justify-between ${
                isDarkMode ? 'bg-zinc-900/60 border-white/5' : 'bg-gray-100/75 border-black/5'
              }`}>
                <div className="flex items-center gap-2.5">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                    reducedMotion ? 'bg-purple-600 text-white' : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    <Zap size={13} />
                  </div>
                  <span className="font-semibold text-[11px]">Reduced Motion</span>
                </div>
                <input 
                  type="checkbox" 
                  checked={reducedMotion}
                  onChange={(e) => setReducedMotion(e.target.checked)}
                  className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                />
              </div>

              {/* Sliders for Display and Sound */}
              <div className="flex flex-col gap-3.5">
                {/* Display Slider Mock */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-semibold text-gray-500">Display (Brightness)</span>
                  <div className="flex items-center gap-3">
                    <BrightnessIcon size={14} className="text-gray-400" />
                    <div className={`flex-1 h-5 rounded-full relative overflow-hidden border ${
                      isDarkMode ? 'bg-zinc-800 border-white/5' : 'bg-gray-200 border-black/5'
                    }`}>
                      <div className="w-[85%] h-full bg-white/70 dark:bg-white/40 rounded-full"></div>
                    </div>
                    <span className="text-[10px] text-gray-400 w-6 text-right">85%</span>
                  </div>
                </div>

                {/* Sound Slider Mock */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-semibold text-gray-500">Sound (Volume)</span>
                  <div className="flex items-center gap-3">
                    <Volume2 size={14} className="text-gray-400" />
                    <div className={`flex-1 h-5 rounded-full relative overflow-hidden border ${
                      isDarkMode ? 'bg-zinc-800 border-white/5' : 'bg-gray-200 border-black/5'
                    }`}>
                      <div className="w-[60%] h-full bg-white/70 dark:bg-white/40 rounded-full"></div>
                    </div>
                    <span className="text-[10px] text-gray-400 w-6 text-right">60%</span>
                  </div>
                </div>
              </div>

              {/* Shortcut buttons */}
              <div className="flex justify-between items-center pt-1 text-[10px] text-gray-500">
                <button 
                  onClick={() => { openWindow('settings'); setControlCenterOpen(false); }}
                  className="hover:underline flex items-center gap-1"
                >
                  System Preferences
                </button>
                <span className="flex items-center gap-1">
                  <RotateCcw size={10} /> v2.0
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Date & Time */}
        <button 
          onClick={toggleNotifications}
          className="hover:bg-white/10 dark:hover:bg-white/5 px-2 py-1 rounded transition-colors"
        >
          <span>{formatDate(time)}</span>
          <span className="ml-2">{formatTime(time)}</span>
        </button>
      </div>
    </div>
  );
}
