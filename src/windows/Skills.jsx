import React, { useState, useEffect } from 'react';
import { 
  LineChart, 
  Line, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell
} from 'recharts';
import { useOSStore } from '../store/useOSStore';

// Initial Process data for Skills
const cpuProcesses = [
  { pid: 3410, name: 'C++ Compiler', cpu: 92, threads: 8, memory: '1.2 GB', user: 'piyush' },
  { pid: 1042, name: 'JavaScript Engine', cpu: 88, threads: 12, memory: '840 MB', user: 'piyush' },
  { pid: 8521, name: 'React Development Server', cpu: 85, threads: 14, memory: '1.4 GB', user: 'piyush' },
  { pid: 4890, name: 'Node.js Cluster', cpu: 78, threads: 6, memory: '720 MB', user: 'piyush' },
  { pid: 2195, name: 'Python Core Interpreter', cpu: 70, threads: 4, memory: '410 MB', user: 'piyush' },
];

const memoryProcesses = [
  { pid: 8521, name: 'React (Frontend Framework)', size: '1.4 GB', type: 'Framework' },
  { pid: 4501, name: 'HTML5 Render Pipeline', size: '200 MB', type: 'Markup' },
  { pid: 4502, name: 'CSS3 / Tailwind Core Compiler', size: '320 MB', type: 'Styling' },
];

const diskProcesses = [
  { pid: 1109, name: 'MongoDB Server daemon', read: '1.8 MB/s', write: '400 KB/s', database: 'NoSQL' },
  { pid: 1110, name: 'MySQL Relational Service', read: '1.2 MB/s', write: '100 KB/s', database: 'SQL' },
  { pid: 5410, name: 'Git Version Control daemon', read: '500 KB/s', write: '5.2 MB/s', tool: 'VCS' },
  { pid: 5411, name: 'VS Code Editor process', read: '12.4 MB/s', write: '2.5 MB/s', tool: 'IDE' }
];

export default function Skills() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';
  const [activeTab, setActiveTab] = useState('cpu');
  const [cpuHistory, setCpuHistory] = useState([
    { time: 1, usage: 45 },
    { time: 2, usage: 60 },
    { time: 3, usage: 55 },
    { time: 4, usage: 70 },
    { time: 5, usage: 82 },
    { time: 6, usage: 65 },
    { time: 7, usage: 78 }
  ]);

  // Live simulation: Update the CPU history graph over time
  useEffect(() => {
    const timer = setInterval(() => {
      setCpuHistory((prev) => {
        const nextTime = prev[prev.length - 1].time + 1;
        const nextUsage = Math.min(Math.max(50 + Math.floor(Math.random() * 40), 30), 100);
        const newArr = [...prev.slice(1), { time: nextTime, usage: nextUsage }];
        return newArr;
      });
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const memoryChartData = [
    { name: 'App Memory (Frontend)', value: 1920, color: '#10b981' },
    { name: 'System Cache', value: 800, color: '#6366f1' },
    { name: 'Wired Memory (Core)', value: 500, color: '#ef4444' },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0 select-none">
      {/* Activity Monitor Header Menu Options */}
      <div className={`h-11 px-4 flex items-center gap-3 border-b shrink-0 ${
        isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-50/70'
      }`}>
        {['cpu', 'memory', 'disk'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-colors ${
              activeTab === tab
                ? 'bg-blue-600 text-white shadow-sm'
                : isDarkMode
                ? 'text-gray-300 hover:bg-white/5'
                : 'text-gray-700 hover:bg-black/5'
            }`}
          >
            {tab === 'cpu' ? 'CPU (Programming)' : tab === 'memory' ? 'Memory (Frontend)' : 'Disk / Tools (Backend)'}
          </button>
        ))}
      </div>

      {/* Grid Process List Table */}
      <div className="flex-1 overflow-auto min-h-0">
        <table className="w-full text-left border-collapse text-[11px]">
          <thead>
            <tr className={`border-b font-semibold sticky top-0 backdrop-blur-md z-10 ${
              isDarkMode ? 'border-white/5 bg-zinc-900 text-gray-400' : 'border-slate-200 bg-slate-100 text-gray-700'
            }`}>
              <th className="p-2.5">Process Name</th>
              <th className="p-2.5">PID</th>
              {activeTab === 'cpu' && (
                <>
                  <th className="p-2.5">CPU % (Proficiency)</th>
                  <th className="p-2.5">Threads</th>
                  <th className="p-2.5">Memory</th>
                </>
              )}
              {activeTab === 'memory' && (
                <>
                  <th className="p-2.5">Memory Usage</th>
                  <th className="p-2.5">Type</th>
                </>
              )}
              {activeTab === 'disk' && (
                <>
                  <th className="p-2.5">Read Bandwidth</th>
                  <th className="p-2.5">Write Bandwidth</th>
                  <th className="p-2.5">Database / Category</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {activeTab === 'cpu' && cpuProcesses.map((proc, idx) => (
              <tr key={idx} className={`border-b ${isDarkMode ? 'border-white/5 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'}`}>
                <td className="p-2.5 font-bold text-gray-900 dark:text-gray-100">{proc.name}</td>
                <td className="p-2.5 text-gray-600 dark:text-gray-400 font-mono">{proc.pid}</td>
                <td className="p-2.5 text-blue-600 dark:text-blue-400 font-bold font-mono">{proc.cpu}%</td>
                <td className="p-2.5 font-mono text-gray-700 dark:text-gray-300">{proc.threads}</td>
                <td className="p-2.5 font-mono text-gray-700 dark:text-gray-300">{proc.memory}</td>
              </tr>
            ))}

            {activeTab === 'memory' && memoryProcesses.map((proc, idx) => (
              <tr key={idx} className={`border-b ${isDarkMode ? 'border-white/5 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'}`}>
                <td className="p-2.5 font-bold text-gray-900 dark:text-gray-100">{proc.name}</td>
                <td className="p-2.5 text-gray-600 dark:text-gray-400 font-mono">{proc.pid}</td>
                <td className="p-2.5 text-emerald-600 dark:text-emerald-400 font-bold font-mono">{proc.size}</td>
                <td className="p-2.5 font-medium text-gray-700 dark:text-gray-300">{proc.type}</td>
              </tr>
            ))}

            {activeTab === 'disk' && diskProcesses.map((proc, idx) => (
              <tr key={idx} className={`border-b ${isDarkMode ? 'border-white/5 hover:bg-white/5' : 'border-black/5 hover:bg-black/5'}`}>
                <td className="p-2.5 font-bold text-gray-900 dark:text-gray-100">{proc.name}</td>
                <td className="p-2.5 text-gray-600 dark:text-gray-400 font-mono">{proc.pid}</td>
                <td className="p-2.5 text-indigo-600 dark:text-indigo-400 font-bold font-mono">{proc.read}</td>
                <td className="p-2.5 text-rose-600 dark:text-rose-400 font-bold font-mono">{proc.write}</td>
                <td className="p-2.5 font-medium text-gray-700 dark:text-gray-300">{proc.database || proc.tool}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Resource Stats Footer Panel */}
      <div className={`h-40 border-t p-4 flex gap-6 shrink-0 ${
        isDarkMode ? 'border-white/5 bg-zinc-950/45' : 'border-black/5 bg-gray-50/70'
      }`}>
        {activeTab === 'cpu' && (
          <>
            {/* CPU live waveform history */}
            <div className="flex-1 flex flex-col gap-1.5 h-full">
              <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase">CPU History (Active Load)</span>
              <div className="flex-1 border rounded overflow-hidden p-1 bg-black/5 dark:bg-black/10 border-black/5 dark:border-white/5 text-[8px] font-mono">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={cpuHistory}>
                    <Line 
                      type="monotone" 
                      dataKey="usage" 
                      stroke="#2563eb" 
                      strokeWidth={2} 
                      dot={false}
                      isAnimationActive={false} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Overall stats list */}
            <div className="w-60 flex flex-col justify-center gap-1.5 text-[10px] font-semibold text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>System load:</span>
                <span className="text-gray-900 dark:text-gray-200">14.2%</span>
              </div>
              <div className="flex justify-between">
                <span>Developer active thread count:</span>
                <span className="text-gray-900 dark:text-gray-200">44</span>
              </div>
              <div className="flex justify-between">
                <span>Total Skill Processes:</span>
                <span className="text-gray-900 dark:text-gray-200">12</span>
              </div>
            </div>
          </>
        )}

        {activeTab === 'memory' && (
          <>
            {/* Memory pressure donut chart */}
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={memoryChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={22}
                      outerRadius={38}
                      dataKey="value"
                    >
                      {memoryChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[8px] font-bold text-gray-600 dark:text-gray-400 uppercase">Pressure</span>
                  <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 leading-none mt-0.5">Low</span>
                </div>
              </div>

              {/* Legends */}
              <div className="flex flex-col gap-1.5 text-[9px] text-gray-600 dark:text-gray-400 font-semibold">
                {memoryChartData.map((item, idx) => (
                  <span key={idx} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }}></span>
                    {item.name}: {item.value} MB
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'disk' && (
          <div className="flex-1 flex flex-col justify-center gap-2 text-[10px] text-gray-600 dark:text-gray-400 font-semibold">
            <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 uppercase pb-1 border-b border-black/5 dark:border-white/5">Storage & Packages System Metrics</span>
            <div className="grid grid-cols-2 gap-x-8 gap-y-1.5">
              <div className="flex justify-between">
                <span>Disk Reads (MERN Stack):</span>
                <span className="text-emerald-500 font-bold">15.9 MB/s</span>
              </div>
              <div className="flex justify-between">
                <span>Disk Writes (Git Commit):</span>
                <span className="text-rose-500 font-bold">8.1 MB/s</span>
              </div>
              <div className="flex justify-between">
                <span>Tools I/O Load:</span>
                <span className="text-gray-900 dark:text-gray-200">Normal</span>
              </div>
              <div className="flex justify-between">
                <span>Data Cache Hits:</span>
                <span className="text-blue-500 font-bold">98.4%</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
