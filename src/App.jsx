import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { useOSStore } from './store/useOSStore';
import MenuBar from './components/MenuBar';
import Desktop from './components/Desktop';
import Dock from './components/Dock';
import Launchpad from './components/Launchpad';
import Spotlight from './components/Spotlight';
import Notifications from './components/Notifications';
import BootScreen from './components/BootScreen';

export default function App() {
  const { toggleLaunchpad, toggleSpotlight, theme } = useOSStore();
  const [isBooting, setIsBooting] = useState(true);

  // Keyboard shortcut listener for F4 (Launchpad) and Cmd/Ctrl + L (alternative Launchpad shortcut)
  useEffect(() => {
    const handleGlobalKeys = (e) => {
      // F4 key triggers Launchpad
      if (e.key === 'F4') {
        e.preventDefault();
        toggleLaunchpad();
      }
      
      // Ctrl/Cmd + U can toggle launchpad too
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        toggleLaunchpad();
      }
    };
    
    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, [toggleLaunchpad]);

  return (
    <div className={`h-screen w-screen overflow-hidden flex flex-col relative select-none font-sans transition-colors duration-300 ${
      theme === 'dark' ? 'bg-zinc-950 text-white' : 'bg-slate-100 text-gray-800'
    }`}>
      {/* Top Menu Bar */}
      <MenuBar />

      {/* Main Desktop Container (Windows, Icons, Wallpapers) */}
      <div className="flex-1 w-full relative pt-10 min-h-0 z-10">
        <Desktop />
      </div>

      {/* Bottom Floating Application Dock */}
      <Dock />

      {/* Full-Screen Technology Showcase Overlay */}
      <Launchpad />

      {/* Floating System-Wide Search */}
      <Spotlight />

      {/* Sidebar Notification Panel */}
      <Notifications />

      {/* Apple Boot & Fullscreen Prompt Screen */}
      {isBooting && <BootScreen onComplete={() => setIsBooting(false)} />}

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
