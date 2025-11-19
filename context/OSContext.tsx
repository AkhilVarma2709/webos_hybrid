import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppID, WindowState, Notification, AppConfig } from '../types';
import { Globe, StickyNote, Settings, Camera, FolderOpen, Image as ImageIcon, Music, CloudSun, Clock, Calculator } from 'lucide-react';

// Import App Components (Mocked for now, implemented later)
import CalculatorApp from '../components/apps/CalculatorApp';
import BrowserApp from '../components/apps/BrowserApp';
import NotesApp from '../components/apps/NotesApp';
import SettingsApp from '../components/apps/SettingsApp';
import CameraApp from '../components/apps/CameraApp';
import FilesApp from '../components/apps/FilesApp';
import PhotosApp from '../components/apps/PhotosApp';
import MusicApp from '../components/apps/MusicApp';
import WeatherApp from '../components/apps/WeatherApp';
import ClockApp from '../components/apps/ClockApp';

interface OSContextType {
  windows: WindowState[];
  activeWindowId: string | null;
  isLocked: boolean;
  isBooting: boolean;
  wallpaper: string;
  theme: 'dark' | 'light';
  volume: number;
  brightness: number;
  notifications: Notification[];
  
  // Actions
  launchApp: (appId: AppID) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, width: number, height: number) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setWallpaper: (url: string) => void;
  unlock: () => void;
  addNotification: (n: Omit<Notification, 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  setVolume: (v: number) => void;
  setBrightness: (v: number) => void;
}

const OSContext = createContext<OSContextType | undefined>(undefined);

// App Registry
export const APP_REGISTRY: Record<AppID, AppConfig> = {
  [AppID.CALCULATOR]: { id: AppID.CALCULATOR, title: 'Calculator', icon: Calculator, color: 'bg-orange-500', component: CalculatorApp, defaultSize: { width: 320, height: 480 } },
  [AppID.BROWSER]: { id: AppID.BROWSER, title: 'Safari', icon: Globe, color: 'bg-blue-500', component: BrowserApp, defaultSize: { width: 800, height: 600 } },
  [AppID.NOTES]: { id: AppID.NOTES, title: 'Notes', icon: StickyNote, color: 'bg-yellow-400', component: NotesApp, defaultSize: { width: 400, height: 500 } },
  [AppID.SETTINGS]: { id: AppID.SETTINGS, title: 'Settings', icon: Settings, color: 'bg-gray-500', component: SettingsApp, defaultSize: { width: 600, height: 500 } },
  [AppID.CAMERA]: { id: AppID.CAMERA, title: 'Camera', icon: Camera, color: 'bg-gray-800', component: CameraApp, defaultSize: { width: 640, height: 480 } },
  [AppID.FILES]: { id: AppID.FILES, title: 'Files', icon: FolderOpen, color: 'bg-blue-400', component: FilesApp, defaultSize: { width: 700, height: 500 } },
  [AppID.PHOTOS]: { id: AppID.PHOTOS, title: 'Photos', icon: ImageIcon, color: 'bg-purple-500', component: PhotosApp, defaultSize: { width: 800, height: 600 } },
  [AppID.MUSIC]: { id: AppID.MUSIC, title: 'Music', icon: Music, color: 'bg-red-500', component: MusicApp, defaultSize: { width: 350, height: 500 } },
  [AppID.WEATHER]: { id: AppID.WEATHER, title: 'Weather', icon: CloudSun, color: 'bg-blue-300', component: WeatherApp, defaultSize: { width: 350, height: 450 } },
  [AppID.CLOCK]: { id: AppID.CLOCK, title: 'Clock', icon: Clock, color: 'bg-black', component: ClockApp, defaultSize: { width: 350, height: 550 } },
};

export const OSProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(true);
  const [isBooting, setIsBooting] = useState(true);
  const [wallpaper, setWallpaper] = useState("https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=3200&q=80");
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [volume, setVolume] = useState(75);
  const [brightness, setBrightness] = useState(100);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Boot sequence
  useEffect(() => {
    setTimeout(() => setIsBooting(false), 2500); // 2.5s boot time
  }, []);

  const focusWindow = (id: string) => {
    setActiveWindowId(id);
    setWindows(prev => prev.map(w => ({
      ...w,
      zIndex: w.id === id ? Math.max(...prev.map(p => p.zIndex)) + 1 : w.zIndex
    })));
  };

  const launchApp = (appId: AppID) => {
    const config = APP_REGISTRY[appId];
    const existingWindow = windows.find(w => w.appId === appId && !w.isMinimized); // Simple single instance check per app type for simplicity, or allow multiple
    
    // For this OS, let's allow multiple notes/browsers, but maybe single settings
    // To keep it simple, we'll just create a new window every time
    const id = `${appId}-${Date.now()}`;
    const newWindow: WindowState = {
      id,
      appId,
      title: config.title,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: windows.length + 1,
      position: { x: 50 + (windows.length * 20), y: 50 + (windows.length * 20) },
      size: config.defaultSize,
    };
    setWindows([...windows, newWindow]);
    setActiveWindowId(id);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) setActiveWindowId(null);
  };

  const minimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    setActiveWindowId(null);
  };

  const maximizeWindow = (id: string) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
    focusWindow(id);
  };

  const moveWindow = (id: string, x: number, y: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, position: { x, y }, isMaximized: false } : w));
  };

  const resizeWindow = (id: string, width: number, height: number) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, size: { width, height }, isMaximized: false } : w));
  };

  const unlock = () => setIsLocked(false);

  const addNotification = (n: Omit<Notification, 'id' | 'timestamp'>) => {
    const id = Date.now().toString();
    const newNotif = { ...n, id, timestamp: Date.now() };
    setNotifications(prev => [newNotif, ...prev]);
    setTimeout(() => removeNotification(id), 5000);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <OSContext.Provider value={{
      windows,
      activeWindowId,
      isLocked,
      isBooting,
      wallpaper,
      theme,
      volume,
      brightness,
      notifications,
      launchApp,
      closeWindow,
      minimizeWindow,
      maximizeWindow,
      focusWindow,
      moveWindow,
      resizeWindow,
      setTheme,
      setWallpaper,
      unlock,
      addNotification,
      removeNotification,
      setVolume,
      setBrightness
    }}>
      {children}
    </OSContext.Provider>
  );
};

export const useOS = () => {
  const context = useContext(OSContext);
  if (!context) throw new Error('useOS must be used within OSProvider');
  return context;
};