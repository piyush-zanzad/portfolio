import React, { useEffect, useRef } from 'react';
import { X, BellOff, Info, CheckCircle2 } from 'lucide-react';
import { useOSStore } from '../store/useOSStore';

export default function Notifications() {
  const { 
    notificationsOpen, 
    setNotificationsOpen, 
    notifications, 
    removeNotification, 
    clearAllNotifications, 
    theme 
  } = useOSStore();

  const panelRef = useRef(null);
  const isDarkMode = theme === 'dark';

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(event) {
      // Allow clicking clock inside menu bar without triggering close
      const dateBtn = event.target.closest('button');
      const isDateClick = dateBtn && dateBtn.innerText && (dateBtn.innerText.includes(':') || dateBtn.innerText.includes('AM') || dateBtn.innerText.includes('PM'));
      
      if (panelRef.current && !panelRef.current.contains(event.target) && !isDateClick) {
        setNotificationsOpen(false);
      }
    }
    if (notificationsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [notificationsOpen]);

  if (!notificationsOpen) return null;

  return (
    <div 
      ref={panelRef}
      className={`fixed top-10 right-0 bottom-0 w-80 z-[9999] shadow-2xl flex flex-col p-4 border-l transition-transform duration-300 backdrop-blur-3xl animate-slide-in ${
        isDarkMode 
          ? 'bg-zinc-950/75 border-white/5 text-white shadow-black/60' 
          : 'bg-white/75 border-black/5 text-gray-800 shadow-black/15'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-black/5 dark:border-white/5 shrink-0">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-blue-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100">Notification Center</span>
        </div>
        
        <div className="flex gap-2">
          {notifications.length > 0 && (
            <button 
              onClick={clearAllNotifications}
              className="text-[9px] font-bold text-red-500 hover:underline cursor-pointer"
            >
              Clear All
            </button>
          )}
          <button 
            onClick={() => setNotificationsOpen(false)}
            className="p-0.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-gray-500 dark:text-gray-400 cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Notifications list feed */}
      <div className="flex-1 overflow-y-auto py-4 flex flex-col gap-3.5 pr-0.5">
        {notifications.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-gray-400 select-none">
            <BellOff size={22} className="text-gray-500 mb-2" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">No Notifications</span>
            <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-1 max-w-[150px]">New alerts or messages will appear here.</span>
          </div>
        ) : (
          notifications.map((n) => (
            <div 
              key={n.id}
              className={`p-3 rounded-xl border flex flex-col gap-1.5 relative group shadow-sm ${
                isDarkMode ? 'bg-zinc-900/60 border-white/5' : 'bg-white border-slate-200'
              }`}
            >
              <button
                onClick={() => removeNotification(n.id)}
                className="absolute top-2.5 right-2.5 p-0.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <X size={10} />
              </button>

              <div className="flex justify-between items-center pr-4">
                <span className="text-[11px] font-bold text-gray-900 dark:text-white truncate">{n.title}</span>
                <span className="text-[8px] text-gray-500 dark:text-gray-400 font-semibold shrink-0">{n.time}</span>
              </div>
              <p className="text-[10px] text-gray-700 dark:text-gray-300 leading-normal font-medium">{n.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
