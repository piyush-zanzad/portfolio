import React, { useState } from 'react';
import { useOSStore } from '../store/useOSStore';
import { Search, X, CheckCircle2 } from 'lucide-react';

const technologies = [
  { id: 'react', name: 'React', icon: '⚛️', level: 'Advanced', desc: 'Used for single page applications, interactive states, virtual DOMs, and 3D fiber renders.' },
  { id: 'node', name: 'Node.js', icon: '🟢', level: 'Intermediate', desc: 'Powering servers, API endpoints, Websockets (Socket.io), and automation scripts.' },
  { id: 'mongodb', name: 'MongoDB', icon: '🍃', level: 'Intermediate', desc: 'NoSQL collections, cluster aggregations, transactions, and JSON schemas.' },
  { id: 'javascript', name: 'JavaScript', icon: '💛', level: 'Advanced', desc: 'Core ES6+, closures, asynchronous operations, DOM integrations.' },
  { id: 'python', name: 'Python', icon: '🐍', level: 'Intermediate', desc: 'Data structures, algorithm validations, basic AI integrations, scripting.' },
  { id: 'git', name: 'Git', icon: '🔀', level: 'Advanced', desc: 'Branch management, pull requests, cherry-picking, and remote repository syncs.' },
  { id: 'github', name: 'GitHub', icon: '🐙', level: 'Advanced', desc: 'Deployments, action runners, team worktrees, issues management.' },
  { id: 'tailwind', name: 'Tailwind CSS', icon: '🎨', level: 'Advanced', desc: 'Rapid utility styling, custom configuration files, flex/grid systems, and themes.' },
  { id: 'threejs', name: 'Three.js / R3F', icon: '📐', level: 'Intermediate', desc: '3D scene rendering, lighting setup, raycasting, camera rigs, and GSAP mesh animations.' }
];

export default function Launchpad() {
  const { launchpadOpen, toggleLaunchpad, theme } = useOSStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState(null);

  if (!launchpadOpen) return null;

  const filteredTech = technologies.filter((tech) =>
    tech.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isDarkMode = theme === 'dark';

  return (
    <div 
      onClick={() => { setSelectedTech(null); toggleLaunchpad(); }}
      className={`fixed inset-0 z-[99999] backdrop-blur-3xl flex flex-col items-center p-8 select-none ${
        isDarkMode ? 'bg-zinc-950/80 text-white' : 'bg-white/80 text-gray-800'
      }`}
    >
      {/* Search Bar */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[280px] relative mt-8 flex items-center"
      >
        <Search size={14} className="absolute left-3.5 text-gray-400" />
        <input
          type="text"
          placeholder="Search Launchpad"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full pl-9 pr-4 py-1 rounded-lg text-xs outline-none focus:ring-1 focus:ring-blue-500 border ${
            isDarkMode ? 'bg-zinc-900/60 border-zinc-800 text-white' : 'bg-white border-slate-300 text-gray-900 shadow-sm'
          }`}
          autoFocus
        />
      </div>

      {/* Technologies Grid */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="flex-1 w-full max-w-4xl grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-y-12 gap-x-8 mt-14 content-start items-center justify-items-center overflow-y-auto pr-2"
      >
        {filteredTech.map((tech) => (
          <button
            key={tech.id}
            onClick={() => setSelectedTech(tech)}
            className="flex flex-col items-center gap-2 group transition-transform active:scale-95 duration-100 cursor-pointer"
          >
            {/* Round Glass tech logo */}
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow border transition-all group-hover:scale-105 group-hover:shadow-md ${
              isDarkMode ? 'bg-zinc-900/70 border-white/5' : 'bg-white border-slate-200'
            }`}>
              {tech.icon}
            </div>
            <span className="text-[11px] font-semibold tracking-wide text-gray-900 dark:text-gray-100">{tech.name}</span>
          </button>
        ))}
      </div>

      {/* Tech Description Modal card */}
      {selectedTech && (
        <div 
          onClick={(e) => { e.stopPropagation(); setSelectedTech(null); }}
          className="absolute inset-0 z-[100000] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[380px] rounded-2xl border p-5 shadow-2xl flex flex-col gap-4 relative animate-fade-in ${
              isDarkMode ? 'bg-zinc-900 border-white/10 text-white shadow-black/80' : 'bg-white border-slate-200 text-gray-900'
            }`}
          >
            {/* Close */}
            <button 
              onClick={() => setSelectedTech(null)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 cursor-pointer"
            >
              <X size={15} />
            </button>

            <div className="flex gap-4 items-center">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow border ${
                isDarkMode ? 'bg-zinc-950 border-white/5' : 'bg-slate-50 border-slate-200'
              }`}>
                {selectedTech.icon}
              </div>
              <div className="flex flex-col">
                <h2 className="text-base font-bold my-0 leading-none">{selectedTech.name}</h2>
                <span className="text-[10px] text-blue-500 font-bold uppercase tracking-wider mt-1.5 flex items-center gap-1">
                  <CheckCircle2 size={11} className="text-emerald-500" /> {selectedTech.level} Proficiency
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">
              {selectedTech.desc}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
