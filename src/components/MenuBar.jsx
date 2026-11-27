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
  Zap,
  Power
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
  const [shutdownModalOpen, setShutdownModalOpen] = useState(false);
  const [isPoweredOff, setIsPoweredOff] = useState(false);

  const handleConfirmShutdown = () => {
    try {
      window.opener = null;
      window.open('', '_self');
      window.close();
    } catch {
      // Browser may block script-triggered tab close on user-opened tabs
    }
    setShutdownModalOpen(false);
    setTimeout(() => {
      if (!window.closed) {
        setIsPoweredOff(true);
      }
    }, 150);
  };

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
    <>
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
            <img 
              src="/apple-white.png" 
              alt="Apple Menu" 
              className={`w-3.5 h-3.5 object-contain select-none ${isDarkMode ? '' : 'invert'}`}
            />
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
              <div className="h-px bg-black/10 dark:bg-white/10 my-1"></div>
              <button 
                onClick={() => { window.location.reload(); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors cursor-pointer"
              >
                Restart...
              </button>
              <button 
                onClick={() => { setAppleMenuOpen(false); setShutdownModalOpen(true); }}
                className="w-full text-left px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded transition-colors cursor-pointer"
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

    {/* Shut Down Confirmation Popup */}
    {shutdownModalOpen && (
      <div
        onClick={() => setShutdownModalOpen(false)}
        className="fixed inset-0 z-[999999] bg-black/45 backdrop-blur-sm flex items-center justify-center p-4 select-none"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-sm rounded-2xl border p-6 shadow-2xl flex flex-col items-center text-center gap-4 animate-fade-in ${
            isDarkMode
              ? 'bg-zinc-900/95 border-white/10 text-white shadow-black/70'
              : 'bg-white/95 border-slate-200 text-gray-900 shadow-black/20'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-red-500/15 text-red-500 flex items-center justify-center border border-red-500/20">
            <Power size={24} />
          </div>

          <div className="flex flex-col gap-1.5">
            <h3 className="text-sm font-bold m-0">Close this website?</h3>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-normal m-0">
              Are you sure you want to shut down and close this tab?
            </p>
          </div>

          <div className="flex items-center gap-2.5 w-full mt-1">
            <button
              onClick={() => setShutdownModalOpen(false)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isDarkMode
                  ? 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-200'
                  : 'bg-gray-100 hover:bg-gray-200 border-slate-200 text-gray-800'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmShutdown}
              className="flex-1 py-2 rounded-lg text-xs font-semibold bg-red-600 hover:bg-red-700 text-white shadow-sm transition-colors cursor-pointer"
            >
              Yes
            </button>
          </div>
        </div>
      </div>
    )}

    {/* Powered Off Fallback Screen (when browser blocks window.close) */}
    {isPoweredOff && (
      <div className="fixed inset-0 z-[9999999] bg-black text-white flex flex-col items-center justify-center p-6 text-center gap-4 select-none">
        <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-400">
          <Power size={26} />
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-bold m-0">System Shut Down</h2>
          <p className="text-xs text-zinc-400 max-w-xs leading-relaxed font-normal m-0">
            Your browser blocked closing this tab automatically. You can close this tab manually, or turn the portfolio back on.
          </p>
        </div>
        <button
          onClick={() => setIsPoweredOff(false)}
          className="mt-2 px-4 py-2 rounded-lg bg-white text-black hover:bg-zinc-200 text-xs font-semibold transition-colors cursor-pointer"
        >
          Power On
        </button>
      </div>
    )}
    </>
  );
}
