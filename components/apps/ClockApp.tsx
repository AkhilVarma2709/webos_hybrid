import React, { useState, useEffect } from 'react';

const ClockApp: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-full bg-black text-white p-6 flex flex-col items-center justify-center">
        <div className="w-48 h-48 rounded-full border-4 border-orange-500 relative flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.3)]">
            {/* Hour Hand */}
            <div 
              className="absolute w-1.5 h-16 bg-white rounded-full origin-bottom bottom-1/2 left-1/2 -translate-x-1/2"
              style={{ transform: `translateX(-50%) rotate(${(time.getHours() % 12) * 30 + time.getMinutes() * 0.5}deg)` }}
            />
            {/* Minute Hand */}
            <div 
              className="absolute w-1 h-20 bg-gray-300 rounded-full origin-bottom bottom-1/2 left-1/2 -translate-x-1/2"
              style={{ transform: `translateX(-50%) rotate(${time.getMinutes() * 6}deg)` }}
            />
            {/* Second Hand */}
            <div 
              className="absolute w-0.5 h-20 bg-orange-500 rounded-full origin-bottom bottom-1/2 left-1/2 -translate-x-1/2"
              style={{ transform: `translateX(-50%) rotate(${time.getSeconds() * 6}deg)` }}
            />
            <div className="w-3 h-3 bg-orange-500 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        
        <div className="mt-8 text-center">
           <h1 className="text-5xl font-mono tracking-widest">
              {time.toLocaleTimeString([], { hour12: false })}
           </h1>
           <p className="text-gray-400 mt-2 text-sm uppercase tracking-widest">
              {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric'})}
           </p>
        </div>
    </div>
  );
};

export default ClockApp;
