import { create } from 'zustand';

const defaultWindowPositions = {
  about: { x: 80, y: 80, width: 750, height: 520, isMaximized: false },
  projects: { x: 120, y: 100, width: 800, height: 500, isMaximized: false },
  rubiks: { x: 180, y: 60, width: 850, height: 620, isMaximized: false },
  resumebuilder: { x: 200, y: 100, width: 850, height: 580, isMaximized: false },
  finance: { x: 220, y: 120, width: 900, height: 600, isMaximized: false },
  tictactoe: { x: 240, y: 140, width: 620, height: 520, isMaximized: false },
  skills: { x: 140, y: 120, width: 820, height: 560, isMaximized: false },
  terminal: { x: 100, y: 150, width: 720, height: 460, isMaximized: false },
  resume: { x: 160, y: 60, width: 760, height: 660, isMaximized: false },
  gallery: { x: 180, y: 110, width: 850, height: 580, isMaximized: false },
  contact: { x: 200, y: 130, width: 680, height: 520, isMaximized: false },
  safari: { x: 100, y: 70, width: 880, height: 580, isMaximized: false },
  weather: { x: 220, y: 90, width: 780, height: 540, isMaximized: false },
  settings: { x: 250, y: 150, width: 720, height: 480, isMaximized: false },
};

// Initial states for each window
const initialWindows = {};
Object.keys(defaultWindowPositions).forEach((id) => {
  initialWindows[id] = {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: defaultWindowPositions[id].x, y: defaultWindowPositions[id].y },
    size: { width: defaultWindowPositions[id].width, height: defaultWindowPositions[id].height },
    zIndex: 10,
  };
});

export const useOSStore = create((set, get) => {
  // Load initial settings from localStorage if available
  const savedTheme = localStorage.getItem('mac-portfolio-theme') || 'dark';
  const savedWallpaper = localStorage.getItem('mac-portfolio-wallpaper') || 'ventura';
  const savedMotion = localStorage.getItem('mac-portfolio-reduced-motion') === 'true';

  // Apply initial theme class to HTML node
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  return {
    windows: initialWindows,
    activeWindow: null,
    maxZIndex: 10,
    theme: savedTheme,
    wallpaper: savedWallpaper,
    reducedMotion: savedMotion,
    launchpadOpen: false,
    spotlightOpen: false,
    notificationsOpen: false,
    wifiOn: true,
    batteryLevel: 87,
    batteryCharging: false,
    notifications: [
      {
        id: 'welcome',
        title: 'Welcome to macOS Portfolio',
        text: 'Click the Dock icons or double-click folders to explore Piyush\'s portfolio!',
        time: 'Just now',
      },
      {
        id: 'update',
        title: 'Portfolio v2.0 Live',
        text: 'Enjoy dynamic 3D elements, dynamic theme updates, and real terminal simulation.',
        time: '5m ago',
      }
    ],

    setTheme: (theme) => {
      localStorage.setItem('mac-portfolio-theme', theme);
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      set({ theme });
    },

    setWallpaper: (wallpaper) => {
      localStorage.setItem('mac-portfolio-wallpaper', wallpaper);
      set({ wallpaper });
    },

    setReducedMotion: (reducedMotion) => {
      localStorage.setItem('mac-portfolio-reduced-motion', String(reducedMotion));
      set({ reducedMotion });
    },

    openWindow: (id) => {
      const { windows, maxZIndex } = get();
      const newZIndex = maxZIndex + 1;
      
      const currentWin = windows[id];
      const screenW = typeof window !== 'undefined' ? window.innerWidth : 1440;
      const screenH = typeof window !== 'undefined' ? window.innerHeight : 900;
      const isMobile = screenW < 768;

      let pos = currentWin?.position ? { ...currentWin.position } : { x: 80, y: 80 };
      if (isMobile) {
        pos = { x: 0, y: 40 };
      } else if (currentWin) {
        const winW = Math.min(currentWin.size.width, screenW - 16);
        const winH = Math.min(currentWin.size.height, screenH - 96);
        if (pos.x + winW > screenW - 8 || pos.x < 8) {
          pos.x = Math.max(8, Math.floor((screenW - winW) / 2));
        }
        if (pos.y + winH > screenH - 64 || pos.y < 40) {
          pos.y = Math.max(40, Math.floor((screenH - winH) / 2) - 10);
        }
      }

      set({
        windows: {
          ...windows,
          [id]: {
            ...windows[id],
            isOpen: true,
            isMinimized: false,
            position: pos,
            zIndex: newZIndex,
          },
        },
        activeWindow: id,
        maxZIndex: newZIndex,
        launchpadOpen: false, // Close launchpad when app opens
        spotlightOpen: false, // Close spotlight when app opens
      });
    },

    closeWindow: (id) => {
      const { windows } = get();
      
      // Determine new active window
      const openWindows = Object.entries(windows)
        .filter(([winId, win]) => win.isOpen && winId !== id && !win.isMinimized)
        .sort((a, b) => b[1].zIndex - a[1].zIndex);
      
      const newActive = openWindows.length > 0 ? openWindows[0][0] : null;

      set({
        windows: {
          ...windows,
          [id]: {
            ...windows[id],
            isOpen: false,
          },
        },
        activeWindow: newActive,
      });
    },

    minimizeWindow: (id) => {
      const { windows } = get();
      
      // Find new active window
      const openWindows = Object.entries(windows)
        .filter(([winId, win]) => win.isOpen && winId !== id && !win.isMinimized)
        .sort((a, b) => b[1].zIndex - a[1].zIndex);
      
      const newActive = openWindows.length > 0 ? openWindows[0][0] : null;

      set({
        windows: {
          ...windows,
          [id]: {
            ...windows[id],
            isMinimized: true,
          },
        },
        activeWindow: newActive,
      });
    },

    toggleMaximizeWindow: (id) => {
      const { windows } = get();
      set({
        windows: {
          ...windows,
          [id]: {
            ...windows[id],
            isMaximized: !windows[id].isMaximized,
          },
        },
      });
      get().focusWindow(id);
    },

    focusWindow: (id) => {
      const { windows, maxZIndex, activeWindow } = get();
      if (activeWindow === id && windows[id].zIndex === maxZIndex) return;

      const newZIndex = maxZIndex + 1;
      set({
        windows: {
          ...windows,
          [id]: {
            ...windows[id],
            isOpen: true,
            isMinimized: false,
            zIndex: newZIndex,
          },
        },
        activeWindow: id,
        maxZIndex: newZIndex,
      });
    },

    updateWindowPosition: (id, x, y) => {
      const { windows } = get();
      set({
        windows: {
          ...windows,
          [id]: {
            ...windows[id],
            position: { x, y },
          },
        },
      });
    },

    updateWindowSize: (id, width, height) => {
      const { windows } = get();
      set({
        windows: {
          ...windows,
          [id]: {
            ...windows[id],
            size: { width, height },
          },
        },
      });
    },

    resetWindowPosition: (id) => {
      const { windows } = get();
      set({
        windows: {
          ...windows,
          [id]: {
            ...windows[id],
            position: { x: defaultWindowPositions[id].x, y: defaultWindowPositions[id].y },
            size: { width: defaultWindowPositions[id].width, height: defaultWindowPositions[id].height },
            isMaximized: false,
          },
        },
      });
    },

    toggleLaunchpad: () => set((state) => ({ launchpadOpen: !state.launchpadOpen, spotlightOpen: false, notificationsOpen: false })),
    setLaunchpad: (isOpen) => set({ launchpadOpen: isOpen }),
    toggleSpotlight: () => set((state) => ({ spotlightOpen: !state.spotlightOpen, launchpadOpen: false })),
    setSpotlight: (isOpen) => set({ spotlightOpen: isOpen }),
    toggleNotifications: () => set((state) => ({ notificationsOpen: !state.notificationsOpen })),
    setNotificationsOpen: (isOpen) => set({ notificationsOpen: isOpen }),

    toggleWiFi: () => set((state) => ({ wifiOn: !state.wifiOn })),
    toggleCharging: () => set((state) => ({ batteryCharging: !state.batteryCharging })),
    setBatteryLevel: (level) => set({ batteryLevel: level }),

    addNotification: (title, text) => {
      const newNotif = {
        id: Date.now().toString(),
        title,
        text,
        time: 'Just now',
      };
      set((state) => ({
        notifications: [newNotif, ...state.notifications],
      }));
    },

    removeNotification: (id) => set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
    
    clearAllNotifications: () => set({ notifications: [] }),
  };
});
