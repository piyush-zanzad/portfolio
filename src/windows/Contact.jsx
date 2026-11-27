import React, { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle, Info, MessageSquare, Terminal as TermIcon, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useOSStore } from '../store/useOSStore';

const initialPiyushMessages = [
  { id: 'p1', sender: 'piyush', text: 'Hey there! Thanks for visiting my macOS portfolio desktop.', time: '10:02 AM' },
  { id: 'p2', sender: 'piyush', text: 'You can write a message here to contact me directly. Please fill in your name and email so I can write back!', time: '10:03 AM' }
];

const initialGithubMessages = [
  { id: 'g1', sender: 'github', text: '🤖 GitHub Bot: Hello! I am Piyush\'s automated code synchronizer bot.', time: '10:04 AM' },
  { id: 'g2', sender: 'github', text: 'You can query my code databases using these quick query prompts below!', time: '10:05 AM' }
];

export default function Contact() {
  const { theme } = useOSStore();
  const isDarkMode = theme === 'dark';

  const [activeContact, setActiveContact] = useState('piyush'); // 'piyush' | 'github'
  const [piyushMessages, setPiyushMessages] = useState(initialPiyushMessages);
  const [githubMessages, setGithubMessages] = useState(initialGithubMessages);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [piyushMessages, githubMessages, activeContact, isSending]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !text.trim() || isSending) {
      alert('Please fill out Name, Email, and Message fields!');
      return;
    }

    setIsSending(true);

    // 1. User Message bubbles
    const userMsg = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: `Name: ${name}\nEmail: ${email}\n\nMessage: ${text}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setPiyushMessages((prev) => [...prev, userMsg]);
    
    const messageContent = text; // Keep a copy of text before resetting
    setText('');

    const apiKey = import.meta.env.VITE_WEB3FORMS_KEY;

    try {
      if (apiKey && apiKey !== 'YOUR_ACCESS_KEY_HERE') {
        // Send actual email using Web3Forms
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: apiKey,
            name: name,
            email: email,
            message: messageContent,
            subject: `Portfolio Contact from ${name}`
          })
        });
        
        const data = await response.json();
        
        if (data.success) {
          const replyMsg = {
            id: 'reply-' + Date.now(),
            sender: 'piyush',
            text: `Thanks for the message, ${name}! Your email was successfully sent! I will write back to you at "${email}" as soon as possible.`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setPiyushMessages((prev) => [...prev, replyMsg]);
          
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 }
          });
        } else {
          const failMsg = {
            id: 'reply-' + Date.now(),
            sender: 'piyush',
            text: `Oops! The mail delivery service returned an error: ${data.message || 'Unknown error'}. Please try again later or contact me directly on LinkedIn.`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          };
          setPiyushMessages((prev) => [...prev, failMsg]);
        }
      } else {
        // Mock fallback if API key is missing
        console.log("Mock Email Sent:", { name, email, message: messageContent });
        
        await new Promise((resolve) => setTimeout(resolve, 1200));

        const warningMsg = {
          id: 'reply-warn-' + Date.now(),
          sender: 'piyush',
          text: `⚠️ [System Notification]: Your message was mock-sent! To receive actual emails from this form, please generate a free access key at https://web3forms.com and add it as VITE_WEB3FORMS_KEY in your .env file.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setPiyushMessages((prev) => [...prev, warningMsg]);
        
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    } catch (err) {
      console.error(err);
      const errorMsg = {
        id: 'reply-err-' + Date.now(),
        sender: 'piyush',
        text: `Error sending message: ${err.message}. Please check your connection and try again.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setPiyushMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsSending(false);
    }
  };

  const handleGithubQuery = async (queryType) => {
    if (isSending) return;
    setIsSending(true);

    let userQueryText = "";
    let botReplyText = "";

    if (queryType === 'repos') {
      userQueryText = "Show Piyush's primary project repositories";
      botReplyText = `🤖 GitHub Bot: Here are Piyush's primary project repositories:

1. 🕹️ **Interactive 3D Rubik's Cube Solver**:
   • Tech Stack: React, Three.js, React Three Fiber, GSAP, cube.js.
   • Features: 3D render grid, scramble logging, and automated solve timelines.
   • Live Demo: [cube-solverr.netlify.app](https://cube-solverr.netlify.app/)
   • GitHub: [piyush-zanzad/cube-solver](https://github.com/piyush-zanzad/cube-solver)

2. 🔬 **Hair & Scalp Analyzer**:
   • Tech Stack: React, TypeScript, Python, PyTorch, OpenCV.
   • Features: Real-time webcam quality inspection, Norwood/Ludwig deep learning, Grad-CAM visual heatmaps.
   • GitHub: [piyush-zanzad/hair-scalp-analyzer](https://github.com/piyush-zanzad/hair-scalp-analyzer)

3. 🏋️‍♂️ **Macros & Workout Tracker**:
   • Tech Stack: React, Vite, GSAP, Tailwind CSS.
   • Features: Daily macro/calorie calculations, gym split logger, streak calendar.
   • Live Demo: [macros-workout-tracker-zeta.vercel.app](https://macros-workout-tracker-zeta.vercel.app/)
   • GitHub: [piyush-zanzad/macros-workout-tracker](https://github.com/piyush-zanzad/macros-workout-tracker)

4. ❌ **Tic Tac Toe Arena**:
   • Tech Stack: React, JavaScript, Minimax AI.
   • Features: Optimal Minimax decision algorithm with instant counter-moves.
   • GitHub: [piyush-zanzad/multiplayer-tic-tac-toe](https://github.com/piyush-zanzad/multiplayer-tic-tac-toe)`;
    } else if (queryType === 'stack') {
      userQueryText = "Get Piyush's technology stack setup";
      botReplyText = `🤖 GitHub Bot: Core technology stack profile configuration:

• 💻 **Programming Languages**: C++, Python, JavaScript (ES6+), SQL
• 🎨 **Frontend & 3D Web**: React, Three.js, React Three Fiber, Tailwind CSS, Vite, Lucide React, GSAP, cube.js
• ⚙️ **Backend & APIs**: Node.js, FastAPI, Uvicorn, Express.js, Pydantic v2, Python-Multipart
• 🧠 **AI & Machine Learning**: PyTorch, OpenCV, NumPy, Pillow
• 🗄️ **Databases & ORM**: PostgreSQL, MongoDB, MySQL, SQLAlchemy
• 🧰 **Developer Tools**: Git, GitHub, VS Code`;
    }

    const userMsg = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: userQueryText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setGithubMessages((prev) => [...prev, userMsg]);

    // Simulate thinking dot delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const botMsg = {
      id: 'bot-' + Date.now(),
      sender: 'github',
      text: botReplyText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setGithubMessages((prev) => [...prev, botMsg]);
    setIsSending(false);
  };

  const activeMessages = activeContact === 'piyush' ? piyushMessages : githubMessages;
  const activeTitle = activeContact === 'piyush' ? 'Piyush Zanzad' : 'GitHub Bot';

  return (
    <div className="flex-1 flex min-h-0 select-none">
      {/* Sidebar - Contacts list */}
      <div className={`w-48 shrink-0 flex flex-col border-r ${
        isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-100/50'
      }`}>
        <div className="p-3 border-b border-white/5 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-800 dark:text-gray-200">Messages</span>
        </div>
        
        <div className="flex-1 overflow-y-auto p-1.5 flex flex-col gap-1">
          {/* Piyush Contact item */}
          <div 
            onClick={() => setActiveContact('piyush')}
            className={`p-2 rounded-lg flex items-center gap-2.5 cursor-pointer transition-colors ${
              activeContact === 'piyush'
                ? 'bg-blue-600 text-white font-bold'
                : isDarkMode
                ? 'hover:bg-white/5 text-gray-300'
                : 'hover:bg-black/5 text-gray-700'
            }`}
          >
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-[10px] ${
              activeContact === 'piyush' ? 'bg-white/20 text-white' : 'bg-blue-600 text-white'
            }`}>
              PZ
            </div>
            <div className="flex flex-col truncate">
              <span className="text-xs truncate">Piyush Zanzad</span>
              <span className={`text-[9px] truncate ${activeContact === 'piyush' ? 'text-white/80' : 'text-blue-500'}`}>Active Now</span>
            </div>
          </div>

          {/* GitHub Bot Contact item */}
          <div 
            onClick={() => setActiveContact('github')}
            className={`p-2 rounded-lg flex items-center gap-2.5 cursor-pointer transition-colors ${
              activeContact === 'github'
                ? 'bg-blue-600 text-white font-bold'
                : isDarkMode
                ? 'hover:bg-white/5 text-gray-300'
                : 'hover:bg-black/5 text-gray-700'
            }`}
          >
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-[10px] ${
              activeContact === 'github' ? 'bg-white/20 text-white' : 'bg-zinc-700 text-white'
            }`}>
              GH
            </div>
            <div className="flex flex-col truncate">
              <span className="text-xs truncate">GitHub Bot</span>
              <span className={`text-[9px] truncate ${activeContact === 'github' ? 'text-white/80' : 'text-green-500 font-semibold'}`}>Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main chat window */}
      <div className={`flex-1 flex flex-col min-h-0 ${
        isDarkMode ? 'bg-zinc-950/20' : 'bg-white/40'
      }`}>
        {/* Chat partner header */}
        <div className={`h-11 px-4 flex items-center justify-between border-b shrink-0 ${
          isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-50/50'
        }`}>
          <span className="text-xs font-bold text-gray-900 dark:text-gray-100">To: {activeTitle}</span>
          <span className="text-[9px] text-blue-600 dark:text-blue-400 font-semibold bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">iMessage</span>
        </div>

        {/* Message Bubble Feed */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {activeMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div 
                key={msg.id}
                className={`flex flex-col max-w-[80%] ${
                  isUser ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <div 
                  className={`p-3 rounded-2xl text-xs font-medium leading-relaxed shadow-sm whitespace-pre-wrap select-text ${
                    isUser 
                      ? 'bg-blue-600 text-white rounded-br-sm' 
                      : isDarkMode
                      ? 'bg-zinc-800 text-gray-200 rounded-bl-sm border border-white/5'
                      : 'bg-white text-gray-900 rounded-bl-sm border border-slate-200 shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[8px] text-gray-500 dark:text-gray-400 mt-1 font-semibold">{msg.time}</span>
              </div>
            );
          })}
          {isSending && (
            <div className="self-start flex flex-col items-start gap-1">
              <div className={`p-2.5 rounded-2xl text-xs font-medium rounded-bl-sm border flex items-center gap-1.5 ${
                isDarkMode ? 'bg-zinc-800 border-white/5 text-gray-400' : 'bg-white border-slate-200 text-gray-700 shadow-sm'
              }`}>
                <div className="flex gap-0.5">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
                Typing...
              </div>
            </div>
          )}
          <div ref={messagesEndRef}></div>
        </div>

        {/* Dynamic footer interface based on active contact */}
        {activeContact === 'piyush' ? (
          /* Piyush Contact form input */
          <form onSubmit={handleSendMessage} className={`p-3 border-t flex flex-col gap-2 shrink-0 ${
            isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-50/50'
          }`}>
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="text" 
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`px-2.5 py-1.5 rounded-xl text-xs border focus:outline-none focus:border-blue-500 ${
                  isDarkMode ? 'bg-zinc-900/60 border-white/5 text-white' : 'bg-white border-slate-300 text-gray-900 placeholder:text-gray-400 shadow-sm'
                }`}
              />
              <input 
                type="email" 
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`px-2.5 py-1.5 rounded-xl text-xs border focus:outline-none focus:border-blue-500 ${
                  isDarkMode ? 'bg-zinc-900/60 border-white/5 text-white' : 'bg-white border-slate-300 text-gray-900 placeholder:text-gray-400 shadow-sm'
                }`}
              />
            </div>

            <div className="flex gap-2 items-center">
              <input 
                type="text"
                placeholder="Write a message..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className={`flex-1 px-3 py-1.5 rounded-xl text-xs border focus:outline-none focus:border-blue-500 ${
                  isDarkMode ? 'bg-zinc-900/60 border-white/5 text-white' : 'bg-white border-slate-300 text-gray-900 placeholder:text-gray-400 shadow-sm'
                }`}
              />
              <button 
                type="submit"
                disabled={isSending}
                className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
              >
                <Send size={13} />
              </button>
            </div>
          </form>
        ) : (
          /* GitHub Bot interactive prompt buttons */
          <div className={`p-3 border-t flex flex-col gap-2 shrink-0 ${
            isDarkMode ? 'border-white/5 bg-black/10' : 'border-black/5 bg-gray-50/50'
          }`}>
            <span className="text-[9px] font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">Ask GitHub Integration Bot</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => handleGithubQuery('repos')}
                disabled={isSending}
                className="px-3.5 py-2 rounded-xl text-[10px] font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5 shadow disabled:opacity-50 cursor-pointer"
              >
                <TermIcon size={12} /> List Repositories
              </button>
              <button
                onClick={() => handleGithubQuery('stack')}
                disabled={isSending}
                className="px-3.5 py-2 rounded-xl text-[10px] font-bold bg-purple-600 hover:bg-purple-700 text-white flex items-center gap-1.5 shadow disabled:opacity-50 cursor-pointer"
              >
                <Cpu size={12} /> Get Tech Stack
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
