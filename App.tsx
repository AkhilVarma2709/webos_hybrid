import React from 'react';
import { OSProvider, useOS } from './context/OSContext';
import BootScreen from './components/os/BootScreen';
import LockScreen from './components/os/LockScreen';
import Taskbar from './components/os/Taskbar';
import WindowFrame from './components/os/WindowFrame';
import { APP_REGISTRY } from './context/OSContext';
import { AppID } from './types';

const DesktopEnvironment: React.FC = () => {
  const { 
    windows, 
    isBooting, 
    isLocked, 
    wallpaper,
    activeWindowId,
    focusWindow,
    launchApp
  } = useOS();

  if (isBooting) {
    return <BootScreen />;
  }

  if (isLocked) {
    return <LockScreen />;
  }

  const handleDesktopClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      // Clicked on background
      if (activeWindowId) focusWindow(''); 
    }
  };

  // Desktop Icons
  const desktopApps = [AppID.FILES, AppID.BROWSER, AppID.NOTES, AppID.PHOTOS];

  return (
    <div 
      className="h-screen w-screen overflow-hidden relative bg-cover bg-center select-none"
      style={{ backgroundImage: `url(${wallpaper})` }}
      onClick={handleDesktopClick}
    >
      {/* Dim layer for readability */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Desktop Grid (Icons) */}
      <div className="absolute top-4 left-4 flex flex-col gap-6 z-10">
         {desktopApps.map(id => {
           const app = APP_REGISTRY[id];
           return (
             <button 
               key={id} 
               onDoubleClick={() => launchApp(id)}
               className="group flex flex-col items-center gap-1 w-20 p-2 rounded-lg hover:bg-white/10 transition-colors"
             >
                <div className={`w-14 h-14 rounded-xl ${app.color} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform`}>
                   <app.icon size={32} className="text-white" />
                </div>
                <span className="text-xs text-white font-medium drop-shadow-md">{app.title}</span>
             </button>
           )
         })}
      </div>

      {/* Windows */}
      {windows.map((win) => (
        <WindowFrame key={win.id} windowState={win} />
      ))}

      {/* Taskbar */}
      <Taskbar />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <OSProvider>
      <DesktopEnvironment />
    </OSProvider>
  );
};

export default App;
