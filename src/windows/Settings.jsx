import React, { useState } from 'react';
import { Monitor, Image as ImageIcon, Sliders, CheckCircle } from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

const wallpaperOptions = [
  { id: 'ventura', name: 'Ventura Sunset', color: 'from-[#ff5e62] to-[#7f00ff]', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200' },
  { id: 'sonoma', name: 'Sonoma Green', color: 'from-[#00c6ff] to-[#00f2fe]', url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=200' },
  { id: 'sequoia', name: 'Sequoia Night', color: 'from-[#0f172a] via-[#1e1b4b] to-[#581c87]', url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=200' },
  { id: 'dark', name: 'Dark', color: 'from-zinc-950 via-black to-zinc-900', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=200' },
];

export default function Settings() {
  const { 
    theme, 
    setTheme, 
    wallpaper, 
    setWallpaper, 
    reducedMotion, 
    setReducedMotion 
  } = useOSStore();

  const [activeTab, setActiveTab] = useState('appearance');
  const isDarkMode = theme === 'dark';

  const menuItems = [
    { id: 'appearance', name: 'Appearance', icon: <Monitor size={15} /> },
    { id: 'wallpapers', name: 'Wallpaper', icon: <ImageIcon size={15} /> },
    { id: 'accessibility', name: 'Accessibility', icon: <Sliders size={15} /> },
  ];

  return (
    <div className="flex-1 flex min-h-0 select-none">
      {/* Sidebar Panel */}
      <div className={`w-14 sm:w-48 shrink-0 flex flex-col p-2 sm:p-3 border-r ${
        isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-100/50'
      }`}>
        <span className={`text-[10px] font-bold uppercase tracking-wider px-1 sm:px-2.5 mb-2 block truncate ${
          isDarkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <span className="hidden sm:inline">System Settings</span>
        </span>
        <div className="flex flex-col space-y-0.5">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={item.name}
              className={`w-full text-left px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center sm:justify-start gap-2.5 transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white'
                  : isDarkMode
                  ? 'text-gray-300 hover:bg-white/5'
                  : 'text-gray-700 hover:bg-black/5'
              }`}
            >
              {item.icon}
              <span className="hidden sm:inline truncate">{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Settings content */}
      <div className={`flex-1 overflow-auto p-6 flex flex-col ${
        isDarkMode ? 'bg-zinc-950/20' : 'bg-white/40'
      }`}>
        {activeTab === 'appearance' && (
          <div className="flex flex-col gap-4 animate-fade-in text-left">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 my-0 mb-1">Appearance</h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">Select your preferred system theme layout:</p>

            <div className="flex gap-4 mt-2.5">
              {/* Light Mode Picker */}
              <button 
                onClick={() => setTheme('light')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                  theme === 'light'
                    ? 'border-blue-500 bg-blue-500/10 shadow-sm'
                    : isDarkMode
                    ? 'border-white/5 hover:bg-white/5'
                    : 'border-slate-300 bg-white hover:bg-slate-50 shadow-sm'
                }`}
              >
                <div className="w-24 h-16 rounded bg-gray-100 border border-slate-300 flex items-center justify-center text-slate-800 shadow-sm">
                  <span className="text-[10px] font-bold">Light mode</span>
                </div>
                {theme === 'light' && <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1"><CheckCircle size={10} /> Selected</span>}
              </button>

              {/* Dark Mode Picker */}
              <button 
                onClick={() => setTheme('dark')}
                className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                  theme === 'dark'
                    ? 'border-blue-500 bg-blue-500/10 shadow-sm'
                    : isDarkMode
                    ? 'border-white/5 hover:bg-white/5'
                    : 'border-slate-300 bg-white hover:bg-slate-50 shadow-sm'
                }`}
              >
                <div className="w-24 h-16 rounded bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-300 shadow-sm">
                  <span className="text-[10px] font-bold">Dark mode</span>
                </div>
                {theme === 'dark' && <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1"><CheckCircle size={10} /> Selected</span>}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'wallpapers' && (
          <div className="flex flex-col gap-4 animate-fade-in text-left">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 my-0 mb-1">Desktop Wallpaper</h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">Choose from abstract gradient themes or official styles:</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-2">
              {wallpaperOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setWallpaper(opt.id)}
                  className={`p-2 rounded-xl border text-left flex gap-3 items-center transition-all ${
                    wallpaper === opt.id || (opt.id === 'dark' && wallpaper === 'monterey')
                      ? 'border-blue-500 bg-blue-500/10 shadow-sm'
                      : isDarkMode
                      ? 'border-white/5 hover:bg-white/5'
                      : 'border-slate-200 bg-white hover:bg-slate-50 shadow-sm'
                  }`}
                >
                  <div className={`w-14 h-10 rounded-lg overflow-hidden relative shadow-sm border shrink-0 ${
                    opt.id === 'dark' ? 'border-zinc-700 bg-black' : 'border-black/10'
                  }`}>
                    {opt.id === 'dark' ? (
                      <div className="w-full h-full bg-gradient-to-br from-zinc-950 via-[#0a0a0c] to-black flex items-center justify-center p-1">
                        <div className="w-full h-full rounded border border-white/10 bg-black flex items-center justify-center shadow-inner">
                          <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-700" />
                        </div>
                      </div>
                    ) : (
                      <img src={opt.url} alt={opt.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex flex-col truncate">
                    <span className="text-[11px] font-semibold text-gray-900 dark:text-gray-100 truncate">{opt.name}</span>
                    {(wallpaper === opt.id || (opt.id === 'dark' && wallpaper === 'monterey')) && (
                      <span className="text-[9px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wider mt-0.5">Active</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'accessibility' && (
          <div className="flex flex-col gap-4 animate-fade-in text-left">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 my-0 mb-1">Accessibility</h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">Configure visual helpers and animations parameters:</p>

            <div className={`p-4 rounded-xl border flex items-center justify-between mt-2 ${
              isDarkMode ? 'bg-zinc-900/40 border-white/5' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold text-gray-900 dark:text-white">Reduce Motion</span>
                <span className="text-[10px] text-gray-600 dark:text-gray-400">Disables wallpaper parallax, fades window entries, and limits scale speeds.</span>
              </div>
              <input 
                type="checkbox"
                checked={reducedMotion}
                onChange={(e) => setReducedMotion(e.target.checked)}
                className="w-4.5 h-4.5 rounded accent-blue-600 cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
