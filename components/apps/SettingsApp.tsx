import React from 'react';
import { useOS } from '../../context/OSContext';
import { Monitor, Moon, Sun, Volume2, Wifi, Lock } from 'lucide-react';
import { WALLPAPERS } from '../../constants';

const SettingsApp: React.FC = () => {
  const { theme, setTheme, wallpaper, setWallpaper, volume, setVolume, brightness, setBrightness } = useOS();

  return (
    <div className="h-full flex bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-white transition-colors">
      {/* Sidebar */}
      <div className="w-48 border-r border-gray-200 dark:border-white/10 p-4 flex flex-col gap-2">
        <h2 className="font-bold px-2 mb-4">Settings</h2>
        <div className="flex items-center gap-2 p-2 bg-blue-500/10 text-blue-500 rounded-lg font-medium">
          <Monitor size={18} /> Display
        </div>
        <div className="flex items-center gap-2 p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg cursor-pointer">
          <Volume2 size={18} /> Sound
        </div>
        <div className="flex items-center gap-2 p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg cursor-pointer">
          <Wifi size={18} /> Network
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        
        {/* Appearance */}
        <section className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Appearance</h3>
          
          <div className="bg-white dark:bg-white/5 rounded-xl p-4 shadow-sm mb-4">
            <h4 className="font-medium mb-3">Theme</h4>
            <div className="flex gap-4">
              <button 
                onClick={() => setTheme('light')}
                className={`flex-1 p-4 rounded-lg border-2 flex flex-col items-center gap-2 ${theme === 'light' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-transparent bg-gray-100 dark:bg-white/5'}`}
              >
                 <Sun size={24} />
                 <span>Light</span>
              </button>
              <button 
                onClick={() => setTheme('dark')}
                className={`flex-1 p-4 rounded-lg border-2 flex flex-col items-center gap-2 ${theme === 'dark' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-transparent bg-gray-100 dark:bg-white/5'}`}
              >
                 <Moon size={24} />
                 <span>Dark</span>
              </button>
            </div>
          </div>

           <div className="bg-white dark:bg-white/5 rounded-xl p-4 shadow-sm">
            <h4 className="font-medium mb-3">Wallpaper</h4>
            <div className="grid grid-cols-2 gap-4">
              {WALLPAPERS.map((wp, idx) => (
                <button 
                  key={idx}
                  onClick={() => setWallpaper(wp)}
                  className={`relative aspect-video rounded-lg overflow-hidden border-2 ${wallpaper === wp ? 'border-blue-500' : 'border-transparent'}`}
                >
                  <img src={wp} alt="wallpaper" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Sliders */}
         <section>
          <h3 className="text-xl font-semibold mb-4">System</h3>
           <div className="bg-white dark:bg-white/5 rounded-xl p-4 shadow-sm space-y-6">
             <div>
                <div className="flex justify-between mb-2">
                   <span className="flex items-center gap-2"><Sun size={16}/> Brightness</span>
                   <span>{brightness}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={brightness} 
                  onChange={(e) => setBrightness(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
             </div>
             <div>
                <div className="flex justify-between mb-2">
                   <span className="flex items-center gap-2"><Volume2 size={16}/> Volume</span>
                   <span>{volume}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" 
                  value={volume} 
                  onChange={(e) => setVolume(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
             </div>
           </div>
         </section>
      </div>
    </div>
  );
};

export default SettingsApp;
