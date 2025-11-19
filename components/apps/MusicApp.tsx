import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music as MusicIcon } from 'lucide-react';

const MusicApp: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  return (
    <div className="h-full bg-gradient-to-br from-red-900 to-black text-white flex flex-col items-center p-8">
       <div className="w-full aspect-square bg-gray-800 rounded-xl shadow-2xl mb-8 flex items-center justify-center overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-red-500/20 to-transparent" />
          <MusicIcon size={80} className="text-white/20 group-hover:scale-110 transition-transform duration-700" />
       </div>
       
       <div className="w-full mb-8">
          <h2 className="text-2xl font-bold">Neon Nights</h2>
          <p className="text-white/60">Synthwave Collective</p>
       </div>

       {/* Progress Bar */}
       <div className="w-full h-1 bg-white/10 rounded-full mb-2 overflow-hidden">
          <div className="h-full bg-red-500 w-1/3 relative">
             <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow" />
          </div>
       </div>
       <div className="w-full flex justify-between text-xs text-white/40 mb-8">
          <span>1:20</span>
          <span>3:45</span>
       </div>

       {/* Controls */}
       <div className="flex items-center gap-8">
          <button className="text-white/70 hover:text-white"><SkipBack size={28} /></button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
             {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" className="ml-1" />}
          </button>
          <button className="text-white/70 hover:text-white"><SkipForward size={28} /></button>
       </div>
    </div>
  );
};

export default MusicApp;
