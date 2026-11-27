import React, { useState } from 'react';
import { Sparkles, FileText, Download, CheckCircle, RefreshCw } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';

export default function ResumeBuilder() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const [formData, setFormData] = useState({
    name: 'Piyush Zanzad',
    role: 'Computer Science Student',
    email: 'piyush@example.com',
    skills: 'React, Node.js, C++, Python, Data Structures',
    experience: 'Web Dev Intern at TechCorp. Built internal dashboards.',
    summary: 'Detail-oriented Computer Science Engineering student passionate about full stack development.'
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState('modern');

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        summary: 'Aspiring Software Engineer with expertise in building responsive web applications. Proven record of developing scalable backend services with Node.js and interactive 3D visualizations with React Three Fiber.',
        experience: '• Engineered high-performance internal web utilities using React and Tailwind CSS, improving page load speeds by 24%.\n• Designed and documented microservices architecture with Express.js and MongoDB.\n• Collaborated in an agile team environment to deploy changes via CI/CD pipelines.'
      }));
      setIsGenerating(false);
    }, 1500);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-0 select-none">
      {/* Settings & Inputs Pane */}
      <div className={`w-full md:w-80 border-b md:border-b-0 md:border-r p-4.5 flex flex-col gap-4 overflow-y-auto shrink-0 ${
        isDarkMode ? 'border-white/5 bg-zinc-950/20' : 'border-black/5 bg-white/40'
      }`}>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Project 2 Showcase</span>
          <h2 className="text-sm font-bold text-gray-900 dark:text-white my-0.5">AI Resume Builder</h2>
          <span className="text-[10px] text-gray-600 dark:text-gray-400 font-mono">React, Node, Gemini API</span>
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-3">
          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">Edit Details</span>
          
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-700 dark:text-gray-300 font-medium">Full Name</label>
            <input 
              name="name" 
              value={formData.name} 
              onChange={handleInputChange}
              className={`px-2 py-1 rounded text-xs border focus:outline-none focus:border-purple-500 ${
                isDarkMode ? 'bg-black/20 border-white/5 text-white' : 'bg-white border-slate-300 text-gray-900 shadow-sm'
              }`}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-700 dark:text-gray-300 font-medium">Target Role</label>
            <input 
              name="role" 
              value={formData.role} 
              onChange={handleInputChange}
              className={`px-2 py-1 rounded text-xs border focus:outline-none focus:border-purple-500 ${
                isDarkMode ? 'bg-black/20 border-white/5 text-white' : 'bg-white border-slate-300 text-gray-900 shadow-sm'
              }`}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-700 dark:text-gray-300 font-medium">Professional Summary</label>
            <textarea 
              name="summary" 
              value={formData.summary} 
              onChange={handleInputChange}
              rows={2}
              className={`px-2 py-1 rounded text-xs border focus:outline-none focus:border-purple-500 font-sans resize-none ${
                isDarkMode ? 'bg-black/20 border-white/5 text-white' : 'bg-white border-slate-300 text-gray-900 shadow-sm'
              }`}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-700 dark:text-gray-300 font-medium">Work Experience / Project Prompt</label>
            <textarea 
              name="experience" 
              value={formData.experience} 
              onChange={handleInputChange}
              rows={3}
              className={`px-2 py-1 rounded text-xs border focus:outline-none focus:border-purple-500 font-sans resize-none ${
                isDarkMode ? 'bg-black/20 border-white/5 text-white' : 'bg-white border-slate-300 text-gray-900 shadow-sm'
              }`}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-700 dark:text-gray-300 font-medium">Skills Badges</label>
            <input 
              name="skills" 
              value={formData.skills} 
              onChange={handleInputChange}
              className={`px-2 py-1 rounded text-xs border focus:outline-none focus:border-purple-500 ${
                isDarkMode ? 'bg-black/20 border-white/5 text-white' : 'bg-white border-slate-300 text-gray-900 shadow-sm'
              }`}
            />
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <RefreshCw size={12} className="animate-spin" /> Optimizing Summary...
            </>
          ) : (
            <>
              <Sparkles size={12} /> Generate with Gemini AI
            </>
          )}
        </button>

        {/* Template Selector */}
        <div className="flex flex-col gap-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">Choose Template</span>
          <div className="flex gap-2">
            {['modern', 'minimal', 'classic'].map((temp) => (
              <button 
                key={temp}
                onClick={() => setActiveTemplate(temp)}
                className={`flex-1 py-1 rounded text-[10px] uppercase font-bold border transition-colors ${
                  activeTemplate === temp
                    ? 'border-purple-500 bg-purple-500/10 text-purple-600 dark:text-purple-400'
                    : isDarkMode
                    ? 'border-white/5 hover:bg-white/5 text-gray-400'
                    : 'border-black/5 hover:bg-black/5 text-gray-600'
                }`}
              >
                {temp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live PDF Preview Pane */}
      <div className="flex-1 overflow-auto p-6 bg-slate-900/50 flex justify-center items-start">
        <div className={`w-full max-w-[500px] aspect-[1/1.414] bg-white rounded-xl shadow-2xl p-6 flex flex-col text-slate-800 ${
          activeTemplate === 'minimal' ? 'border-t-4 border-slate-700' : activeTemplate === 'classic' ? 'border-t-4 border-blue-900' : 'border-t-4 border-purple-600'
        }`}>
          {/* Resume Header */}
          <div className="flex flex-col items-center border-b pb-4 mb-4 text-center">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight my-0 leading-none">{formData.name}</h1>
            <p className="text-xs text-purple-600 font-semibold mt-1.5 uppercase tracking-wider">{formData.role}</p>
            <span className="text-[9px] text-slate-400 mt-1">{formData.email} | Nagpur, MH, India | github.com/piyush-zanzad</span>
          </div>

          {/* Resume Sections */}
          <div className="flex flex-col gap-4 flex-1 overflow-y-auto no-scrollbar pr-0.5">
            {/* Section: Summary */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wide text-purple-700 border-b border-purple-100 pb-0.5">Professional Summary</span>
              <p className="text-[10px] text-slate-600 leading-normal font-medium">{formData.summary}</p>
            </div>

            {/* Section: Work Experience */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wide text-purple-700 border-b border-purple-100 pb-0.5">Experience & Projects</span>
              <div className="flex justify-between items-start mt-1">
                <span className="text-[10px] font-bold text-slate-800">Software Projects</span>
                <span className="text-[9px] text-slate-400">Present</span>
              </div>
              <p className="text-[9px] text-slate-600 leading-relaxed font-mono whitespace-pre-wrap mt-0.5">{formData.experience}</p>
            </div>

            {/* Section: Skills */}
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wide text-purple-700 border-b border-purple-100 pb-0.5">Skills</span>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {formData.skills.split(',').map((skill, idx) => (
                  <span key={idx} className="bg-purple-50 text-purple-700 text-[9px] font-semibold px-2 py-0.5 rounded-full border border-purple-100">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer controls inside template */}
          <div className="border-t pt-4 flex justify-between items-center text-[9px] text-slate-400 shrink-0">
            <span className="flex items-center gap-1 font-medium"><CheckCircle size={10} className="text-emerald-500" /> Auto-saved</span>
            <button className="flex items-center gap-1 hover:text-purple-600 font-semibold">
              <Download size={10} /> Export PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
