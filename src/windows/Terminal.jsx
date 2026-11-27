import React, { useState, useRef, useEffect } from 'react';
import { useOSStore } from '../store/useOSStore';

export default function Terminal() {
  const { openWindow, theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'output', text: 'Last login: ' + new Date().toDateString() + ' on ttys001' },
    { type: 'output', text: 'Type "help" to see all available commands.' }
  ]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll on new entries
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Focus input on container click
  const handleContainerClick = () => {
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = Math.min(historyIndex + 1, commandHistory.length - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  const executeCommand = () => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    const cmd = trimmedInput.toLowerCase().split(' ')[0];
    const newHistory = [...history, { type: 'input', text: trimmedInput }];
    setCommandHistory([...commandHistory, trimmedInput]);
    setHistoryIndex(-1);

    let output = '';

    switch (cmd) {
      case 'help':
        output = `Supported commands:
  about       - Finder-style profile overview
  skills      - Lists skills and core technologies
  projects    - Summary of development projects
  education   - Timeline of education and CGPA
  resume      - Opens resume preview/download options
  github      - Opens Piyush's GitHub profile
  linkedin    - Opens Piyush's LinkedIn profile
  contact     - Displays contact credentials
  clear       - Clears terminal history`;
        break;
      case 'about':
        output = `Name: Piyush Zanzad
Role: B.Tech Computer Science (IoT) Engineering Student
College: G. H. Raisoni College of Engineering, Nagpur
CGPA: 8.81 / 10
Expected Graduation: 2027
Location: Nagpur, Maharashtra, India
Email: piyushzanzad1@gmail.com | Phone: +91-7757866886

Summary:
I'm a Computer Science and Engineering undergraduate specializing in IoT. I'm passionate about building interactive web applications, solving real-world problems through technology, and exploring the possibilities of modern software development.

I work with technologies like React, JavaScript, Node.js, C++, Python, and MongoDB, with hands-on experience in full-stack development, 3D web experiences, and AI-powered applications.

I enjoy turning ideas into functional, user-friendly products, experimenting with new technologies, and continuously improving my problem-solving skills. I've also gained industry experience through an internship at Codec Technologies.

Currently, I'm focused on strengthening my software development skills, building impactful projects, and exploring opportunities to grow as a developer.`;
        break;
      case 'skills':
        output = `Programming:
  - C++, Python, JavaScript, SQL

Frontend & 3D:
  - React, Three.js, React Three Fiber, Tailwind CSS, Vite, GSAP, cube.js, Lucide React

Backend & APIs:
  - Node.js, FastAPI, Uvicorn, Express.js, Pydantic v2, Python-Multipart

AI / Machine Learning:
  - PyTorch, OpenCV, NumPy, Pillow

Databases & ORM:
  - PostgreSQL, MongoDB, MySQL, SQLAlchemy

Tools & Version Control:
  - Git, GitHub, VS Code`;
        break;
      case 'projects':
        output = `Projects Overview:
  1. Interactive 3D Rubik's Cube Solver (React, Three.js, R3F, GSAP)
  2. Hair & Scalp Analyzer (React, TypeScript, Python, PyTorch)
  3. Macros & Workout Tracker (React, Vite, GSAP, Tailwind CSS)
  4. Multiplayer Tic Tac Toe (Node.js, Express, Socket.io)

Type "about" or click Finder Folders for full walkthrough.`;
        break;
      case 'education':
        output = `Education:
  - B.Tech in Computer Science (IoT) Engineering
    G. H. Raisoni College of Engineering, Nagpur | 2023 - Expected 2027
    CGPA: 8.81 / 10
  - Higher Secondary Certificate (HSC) – State Board | 2023 (66.83%)
    Shri Mathuradas Mohota College of Science, Nagpur
  - Secondary School Certificate (SSC) – State Board | 2021 (83.2%)
    Sanjuba High School, Nagpur`;
        break;
      case 'resume':
        output = 'Opening Resume Preview App...';
        setTimeout(() => openWindow('resume'), 600);
        break;
      case 'github':
        output = 'Opening github.com/piyush-zanzad...';
        window.open('https://github.com/piyush-zanzad', '_blank');
        break;
      case 'linkedin':
        output = 'Opening linkedin.com/in/piyush-zanzad...';
        window.open('https://linkedin.com/in/piyush-zanzad', '_blank');
        break;
      case 'contact':
        output = `Email: your-email@example.com
GitHub: github.com/piyush-zanzad
LinkedIn: linkedin.com/in/your-profile

Use the Messages app inside dock to write an instant contact message!`;
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        output = `zsh: command not found: ${cmd}. Type "help" to see available commands.`;
    }

    setHistory([...newHistory, { type: 'output', text: output }]);
    setInput('');
  };

  return (
    <div 
      onClick={handleContainerClick}
      className="flex-1 flex flex-col p-4 bg-zinc-950 font-mono text-xs overflow-y-auto cursor-text text-zinc-100 min-h-0 select-text"
    >
      <div className="flex-1 flex flex-col gap-1.5 leading-normal">
        {history.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap">
            {line.type === 'input' ? (
              <span className="text-[#3b82f6]">
                piyush-macbook:~ piyush$ <span className="text-white font-medium">{line.text}</span>
              </span>
            ) : (
              <span className="text-[#22c55e]">{line.text}</span>
            )}
          </div>
        ))}
        {/* Active prompt row */}
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <span className="text-[#3b82f6]">piyush-macbook:~ piyush$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none focus:ring-0 p-0 text-white font-medium"
            autoFocus
            autoComplete="off"
            spellCheck="false"
          />
        </div>
        <div ref={terminalEndRef}></div>
      </div>
    </div>
  );
}
