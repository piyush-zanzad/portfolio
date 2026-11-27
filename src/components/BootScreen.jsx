import React, { useState, useEffect } from 'react';
import { Maximize2, Monitor, ArrowRight, Sparkles } from 'lucide-react';

export default function BootScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  // Smooth loading progress bar
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Progressively advance
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  const handleFinish = (goFullscreen = false) => {
    if (goFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
        // Fullscreen request may be blocked if no user gesture
      });
    }

    setIsFading(true);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  // Keyboard shortcut listener for F11, Enter, Space
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'F11') {
        // Browser handles F11 fullscreen; we finish boot
        setTimeout(() => handleFinish(false), 200);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleFinish(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div 
      className={`fixed inset-0 z-[9999999] bg-black text-white flex flex-col items-center justify-between p-8 select-none transition-opacity duration-500 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top spacer */}
      <div className="h-6"></div>

      {/* Center Progress Bar & Prompt */}
      <div className="flex flex-col items-center max-w-md w-full">
        {/* macOS Loading Bar */}
        <div className="w-56 h-1.5 bg-zinc-800 rounded-full overflow-hidden border border-white/5 mb-8">
          <div 
            className="h-full bg-white rounded-full transition-all duration-75 ease-out shadow-[0_0_8px_rgba(255,255,255,0.8)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* F11 / Fullscreen Prompt Glassmorphic Card */}
        <div className="w-full bg-zinc-900/80 border border-white/10 rounded-2xl p-5 backdrop-blur-md flex flex-col items-center text-center shadow-2xl animate-fade-in">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3 border border-blue-500/30">
            <Monitor size={20} />
          </div>

          <h2 className="text-sm font-bold text-white mb-1.5 flex items-center gap-1.5">
            Press <span className="bg-white/15 px-2 py-0.5 rounded text-xs font-mono text-blue-400 border border-white/10">F11</span> for Best Experience
          </h2>
          
          <p className="text-xs text-gray-400 leading-relaxed mb-4 max-w-xs">
            Switch to full screen mode to immerse yourself in the authentic macOS desktop experience.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5 w-full">
            <button
              onClick={() => handleFinish(true)}
              className="flex-1 py-2 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/30 transition-all cursor-pointer hover:scale-[1.02]"
            >
              <Maximize2 size={13} />
              <span>Enter Full Screen</span>
            </button>
            <button
              onClick={() => handleFinish(false)}
              className="py-2 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              Continue
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="text-[11px] text-gray-500 text-center">
        Piyush Zanzad &bull; macOS Interactive Portfolio
      </div>
    </div>
  );
}
