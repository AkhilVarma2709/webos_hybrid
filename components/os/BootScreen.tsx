import React from 'react';
import { Command } from 'lucide-react';

const BootScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center text-white">
      <div className="animate-pulse">
        <Command size={80} className="text-white mb-8" />
      </div>
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full bg-white animate-[width_2s_ease-in-out_forwards] w-0"></div>
      </div>
      <p className="mt-4 text-gray-500 font-mono text-sm">Booting WebOS...</p>
    </div>
  );
};

export default BootScreen;
