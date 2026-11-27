import React, { useState } from 'react';
import { 
  User, 
  GraduationCap, 
  MapPin, 
  Mail, 
  Heart, 
  Compass, 
  Award,
  BookOpen,
  Utensils,
  Gamepad2
} from 'lucide-react';

const Github = ({ size = 18, className = "" }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 18, className = "" }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

import { useOSStore } from '../store/useOSStore';

export default function About() {
  const { theme } = useOSStore();
  const [activeTab, setActiveTab] = useState('profile');

  const isDarkMode = theme === 'dark';

  const menuItems = [
    { id: 'profile', name: 'Profile Summary', icon: <User size={16} /> },
    { id: 'education', name: 'Education & Timeline', icon: <GraduationCap size={16} /> },
    { id: 'interests', name: 'Interests & Hobbies', icon: <Heart size={16} /> },
    { id: 'socials', name: 'Social & Connections', icon: <Compass size={16} /> },
  ];

  return (
    <div className="flex-1 flex min-h-0">
      {/* Sidebar (Finder Left Pane) */}
      <div className={`w-14 sm:w-48 shrink-0 flex flex-col p-2 sm:p-3 border-r ${
        isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-100/50'
      }`}>
        <span className={`text-[10px] font-bold uppercase tracking-wider px-1 sm:px-2.5 mb-2 block truncate ${
          isDarkMode ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <span className="hidden sm:inline">Categories</span>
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

      {/* Main Panel (Finder Right Content) */}
      <div className={`flex-1 overflow-auto p-6 flex flex-col ${
        isDarkMode ? 'bg-zinc-950/20' : 'bg-white/40'
      }`}>
        {activeTab === 'profile' && (
          <div className="flex flex-col gap-5 animate-fade-in">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              {/* Profile Image Avatar (Placeholder style) */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white text-3xl font-bold border border-blue-400/30 shadow-lg shrink-0">
                PZ
              </div>
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white my-0">
                  Piyush Zanzad
                </h1>
                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mt-0.5">
                  B.Tech Computer Science (IoT) Engineering Student
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2.5 text-xs text-gray-700 dark:text-gray-300 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} className="text-blue-500" /> Nagpur, Maharashtra, India
                  </span>
                  <span className="flex items-center gap-1">
                    <GraduationCap size={13} className="text-blue-500" /> G.H. Raisoni College of Engineering
                  </span>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-black/5 dark:bg-white/10"></div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center ${
                isDarkMode ? 'bg-zinc-900/40 border-white/5' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Current CGPA</span>
                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">8.81</span>
              </div>
              <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center ${
                isDarkMode ? 'bg-zinc-900/40 border-white/5' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Graduation</span>
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">2027</span>
              </div>
              <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center ${
                isDarkMode ? 'bg-zinc-900/40 border-white/5' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">Primary Role</span>
                <span className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1 leading-snug">Full Stack Developer</span>
              </div>
            </div>

            {/* Bio Section */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">Bio</span>
              <div className="space-y-2.5 text-xs leading-relaxed text-gray-700 dark:text-gray-300">
                <p>
                  I'm a Computer Science and Engineering undergraduate specializing in IoT. I'm passionate about building interactive web applications, solving real-world problems through technology, and exploring the possibilities of modern software development.
                </p>
                <p>
                  I work with technologies like React, JavaScript, Node.js, C++, Python, and MongoDB, with hands-on experience in full-stack development, 3D web experiences, and AI-powered applications.
                </p>
                <p>
                  I enjoy turning ideas into functional, user-friendly products, experimenting with new technologies, and continuously improving my problem-solving skills. I've also gained industry experience through an internship at Codec Technologies.
                </p>
                <p>
                  Currently, I'm focused on strengthening my software development skills, building impactful projects, and exploring opportunities to grow as a developer.
                </p>
              </div>
            </div>

            {/* Technical Skills Pill Badges */}
            <div className="flex flex-col gap-2.5 pt-2 border-t border-black/5 dark:border-white/5">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                Technical Skills
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  'React',
                  'Three.js',
                  'React Three Fiber',
                  'Tailwind CSS',
                  'Vite',
                  'Lucide React',
                  'Node.js',
                  'FastAPI',
                  'Uvicorn',
                  'Pydantic v2',
                  'Python-Multipart',
                  'GSAP',
                  'cube.js',
                  'PyTorch',
                  'OpenCV',
                  'NumPy',
                  'Pillow',
                  'Git',
                  'GitHub',
                  'PostgreSQL',
                  'SQL',
                  'MongoDB',
                  'SQLAlchemy',
                  'C++',
                  'JavaScript',
                  'Python'
                ].map((skill, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all cursor-default select-none hover:scale-105 ${
                      isDarkMode
                        ? 'bg-zinc-800/90 text-gray-200 border-white/10 hover:border-white/30 hover:bg-zinc-700/90 shadow-sm'
                        : 'bg-white text-slate-800 border-slate-300 hover:border-slate-400 hover:bg-slate-100 shadow-sm'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'education' && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 my-0 mb-2">Education Timeline</h2>
            
            <div className="relative border-l border-blue-500/30 ml-2 pl-6 flex flex-col gap-6.5">
              {/* Timeline item 1 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-blue-600 border border-white dark:border-zinc-900 flex items-center justify-center z-10 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-gray-900 dark:text-white">G. H. Raisoni College of Engineering, Nagpur</h3>
                    <p className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold mt-0.5">B.Tech. in Computer Science (IoT) Engineering</p>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 mt-1">CGPA: 8.81 / 10</p>
                  </div>
                  <span className="text-[10px] font-semibold text-gray-700 dark:text-gray-300 shrink-0 uppercase tracking-wider bg-black/5 dark:bg-white/10 px-2 py-0.5 rounded-md">Expected 2027</span>
                </div>
              </div>

              {/* Timeline item 2 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-500 border border-white dark:border-zinc-900 flex items-center justify-center z-10 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-gray-900 dark:text-white">Shri Mathuradas Mohota College of Science, Nagpur</h3>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 mt-0.5">Higher Secondary Certificate (HSC) – State Board (66.83%)</p>
                  </div>
                  <span className="text-[10px] font-semibold text-gray-700 dark:text-gray-300 shrink-0 uppercase tracking-wider bg-black/5 dark:bg-white/10 px-2 py-0.5 rounded-md">2023</span>
                </div>
              </div>

              {/* Timeline item 3 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-500 border border-white dark:border-zinc-900 flex items-center justify-center z-10 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-xs font-bold text-gray-900 dark:text-white">Sanjuba High School, Nagpur</h3>
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 mt-0.5">Secondary School Certificate (SSC) – State Board (83.2%)</p>
                  </div>
                  <span className="text-[10px] font-semibold text-gray-700 dark:text-gray-300 shrink-0 uppercase tracking-wider bg-black/5 dark:bg-white/10 px-2 py-0.5 rounded-md">2021</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'interests' && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 my-0 mb-1">Interests & Domains</h2>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-2">
              Areas of computer science I actively pursue, research, and build projects in:
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { title: 'Full Stack Development', desc: 'Building responsive Web Apps with modern tools (MERN, NextJS, Tailwind CSS).' },
                { title: 'Artificial Intelligence', desc: 'Working with LLMs, Gemini APIs, prompt engineering, and context-aware tools.' },
                { title: 'UI/UX Design', desc: 'Designing slick, intuitive micro-animations, glassmorphic styles, and layout flow.' },
                { title: 'Problem Solving', desc: 'Solving logic challenges, DSA problems, optimization in C++ and JavaScript.' }
              ].map((interest, idx) => (
                <div 
                  key={idx} 
                  className={`p-3.5 rounded-xl border flex flex-col gap-1 transition-all hover:-translate-y-0.5 ${
                    isDarkMode ? 'bg-zinc-900/30 border-white/5' : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <span className="text-xs font-bold text-gray-900 dark:text-white">{interest.title}</span>
                  <span className="text-[11px] text-gray-600 dark:text-gray-300 leading-normal">{interest.desc}</span>
                </div>
              ))}
            </div>

            {/* Beyond the Code Section */}
            <div className="flex flex-col gap-3 pt-3 border-t border-black/5 dark:border-white/5">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 my-0 mb-1">Beyond the Code</h2>
                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                  Personal hobbies and creative outlets I enjoy when away from the screen:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    title: 'Cooking',
                    icon: <Utensils size={15} className="text-amber-500" />,
                    desc: 'Experimenting with recipes, flavors, and culinary techniques as a creative and refreshing craft.'
                  },
                  {
                    title: 'Gaming',
                    icon: <Gamepad2 size={15} className="text-purple-500" />,
                    desc: 'Strategy games, PC gaming, immersive storytelling, and relaxing with friends.'
                  }
                ].map((hobby, idx) => (
                  <div 
                    key={idx} 
                    className={`p-3.5 rounded-xl border flex flex-col gap-1 transition-all hover:-translate-y-0.5 ${
                      isDarkMode ? 'bg-zinc-900/30 border-white/5' : 'bg-white border-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {hobby.icon}
                      <span className="text-xs font-bold text-gray-900 dark:text-white">{hobby.title}</span>
                    </div>
                    <span className="text-[11px] text-gray-600 dark:text-gray-300 leading-normal">{hobby.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'socials' && (
          <div className="flex flex-col gap-4 animate-fade-in">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 dark:text-gray-200 my-0 mb-1">Connect with Me</h2>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
              I am open to internships, freelance, or junior engineering roles. Connect with me across these channels:
            </p>

            <div className="flex flex-col gap-2.5 max-w-md">
              <a 
                href="https://github.com/piyush-zanzad" 
                target="_blank" 
                rel="noreferrer"
                className={`p-3 rounded-xl border flex items-center justify-between transition-colors ${
                  isDarkMode ? 'bg-zinc-900/30 border-white/5 hover:bg-zinc-800/40' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Github size={18} className="text-[#333] dark:text-white" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-900 dark:text-white">GitHub</span>
                    <span className="text-[10px] text-gray-600 dark:text-gray-400">github.com/piyush-zanzad</span>
                  </div>
                </div>
                <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold hover:underline">Follow</span>
              </a>

              <a 
                href="https://linkedin.com/in/piyush-zanzad" 
                target="_blank" 
                rel="noreferrer"
                className={`p-3 rounded-xl border flex items-center justify-between transition-colors ${
                  isDarkMode ? 'bg-zinc-900/30 border-white/5 hover:bg-zinc-800/40' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Linkedin size={18} className="text-[#0a66c2]" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-900 dark:text-white">LinkedIn</span>
                    <span className="text-[10px] text-gray-600 dark:text-gray-400">linkedin.com/in/piyush-zanzad</span>
                  </div>
                </div>
                <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold hover:underline">Connect</span>
              </a>

              <div 
                className={`p-3 rounded-xl border flex items-center justify-between ${
                  isDarkMode ? 'bg-zinc-900/30 border-white/5' : 'bg-white border-slate-200 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-rose-500" />
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-900 dark:text-white">Email</span>
                    <span className="text-[10px] text-gray-600 dark:text-gray-400">piyushzanzad1@gmail.com</span>
                  </div>
                </div>
                <a 
                  href="mailto:piyushzanzad1@gmail.com"
                  className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                  Write Mail
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
