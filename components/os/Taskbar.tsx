import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { APP_REGISTRY } from '../../context/OSContext';
import { AppID } from '../../types';
import { Wifi, Battery, Volume2, Search, LayoutGrid } from 'lucide-react';

const Taskbar: React.FC = () => {
  const { windows, launchApp, activeWindowId, minimizeWindow, focusWindow, isLocked } = useOS();
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  const pinnedApps = [AppID.BROWSER, AppID.FILES, AppID.NOTES, AppID.SETTINGS, AppID.PHOTOS];
  
  // Get running apps that aren't pinned
  const runningUnpinned = Array.from(new Set(windows.map(w => w.appId)))
    .filter(id => !pinnedApps.includes(id as AppID));

  const handleAppClick = (appId: AppID) => {
    const openWindow = windows.find(w => w.appId === appId);
    if (openWindow) {
      if (openWindow.id === activeWindowId && !openWindow.isMinimized) {
        minimizeWindow(openWindow.id);
      } else {
        focusWindow(openWindow.id);
      }
    } else {
      launchApp(appId);
    }
  };

  if (isLocked) return null;

  return (
    <>
      {/* Start Menu (Simulated as a popover) */}
      {startMenuOpen && (
        <div 
          className="absolute bottom-16 left-4 w-80 bg-gray-900/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-4 z-50 animate-in slide-in-from-bottom-10 duration-200 fade-in"
          onClick={(e) => e.stopPropagation()}
        >
           <div className="relative mb-4">
              <Search className="absolute left-3 top-2.5 text-white/40" size={18} />
              <input 
                type="text" 
                placeholder="Search apps..." 
                className="w-full bg-white/10 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm text-white placeholder-white/40 outline-none focus:bg-white/20 transition-colors"
              />
           </div>
           
           <div className="grid grid-cols-4 gap-4">
              {Object.values(APP_REGISTRY).map((app) => (
                <button 
                  key={app.id}
                  onClick={() => {
                    launchApp(app.id as AppID);
                    setStartMenuOpen(false);
                  }}
                  className="flex flex-col items-center gap-2 p-2 hover:bg-white/10 rounded-xl transition-colors"
                >
                  <div className={`p-3 rounded-xl ${app.color} text-white shadow-lg`}>
                    <app.icon size={20} />
                  </div>
                  <span className="text-[10px] text-white/80">{app.title}</span>
                </button>
              ))}
           </div>
        </div>
      )}

      {/* Taskbar */}
      <div className="absolute bottom-0 left-0 right-0 h-14 bg-gray-900/60 backdrop-blur-xl border-t border-white/10 flex items-center justify-between px-4 z-50">
        
        {/* Start Button */}
        <div className="flex items-center gap-2">
            <button 
              onClick={() => setStartMenuOpen(!startMenuOpen)}
              className={`p-2 rounded-lg hover:bg-white/10 transition-colors ${startMenuOpen ? 'bg-white/20' : ''}`}
            >
              <LayoutGrid size={20} className="text-white" />
            </button>
        </div>

        {/* Dock Apps */}
        <div className="flex items-center gap-2 h-full px-4">
          {[...pinnedApps, ...runningUnpinned].map((appId) => {
            const app = APP_REGISTRY[appId as AppID];
            const isOpen = windows.some(w => w.appId === appId);
            const isActive = windows.some(w => w.appId === appId && w.id === activeWindowId);

            return (
              <button
                key={appId}
                onClick={() => handleAppClick(appId as AppID)}
                className="group relative flex flex-col items-center justify-center p-1.5 rounded-xl hover:bg-white/10 transition-all active:scale-95 w-10 h-10"
              >
                <div className={`w-full h-full rounded-lg ${app.color} flex items-center justify-center shadow-lg`}>
                   <app.icon size={18} className="text-white" />
                </div>
                
                {/* Indicators */}
                {isOpen && (
                  <div className={`absolute -bottom-1 w-1 h-1 rounded-full bg-white transition-all ${isActive ? 'w-3 bg-blue-400' : 'opacity-50'}`} />
                )}
              </button>
            );
          })}
        </div>

        {/* System Tray */}
        <div className="flex items-center gap-4 text-white/80 text-xs">
           <div className="flex items-center gap-2 hover:bg-white/10 px-2 py-1 rounded-lg cursor-pointer transition-colors">
              <Wifi size={16} />
           </div>
           <div className="flex items-center gap-2 hover:bg-white/10 px-2 py-1 rounded-lg cursor-pointer transition-colors">
              <Volume2 size={16} />
           </div>
           <div className="flex items-center gap-2 hover:bg-white/10 px-2 py-1 rounded-lg cursor-pointer transition-colors">
              <Battery size={16} />
              <span>100%</span>
           </div>
           <div className="flex flex-col items-end px-2 cursor-pointer hover:bg-white/10 rounded-lg transition-colors py-0.5">
              <span className="font-medium">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
              <span className="text-[10px] opacity-60">
                {new Date().toLocaleDateString()}
              </span>
           </div>
        </div>
      </div>

      {/* Invisible overlay to close start menu */}
      {startMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setStartMenuOpen(false)} />
      )}
    </>
  );
};

export default Taskbar;
