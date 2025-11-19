import React, { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { Lock, ArrowRight } from 'lucide-react';

const LockScreen: React.FC = () => {
  const { unlock, wallpaper } = useOS();
  const [time, setTime] = useState(new Date());
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlock = (e?: React.FormEvent) => {
    if(e) e.preventDefault();
    if (password === '1234' || password === '') {
      unlock();
    } else {
      setError(true);
      setPassword('');
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-40 bg-cover bg-center flex flex-col items-center justify-between py-20 text-white transition-all duration-500"
      style={{ backgroundImage: `url(${wallpaper})` }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>
      
      <div className="relative z-10 flex flex-col items-center mt-10">
        <Lock className="mb-4 opacity-80" size={24} />
        <h1 className="text-8xl font-thin tracking-tighter">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
        </h1>
        <h2 className="text-xl font-light mt-2">
          {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
        </h2>
      </div>

      <div className="relative z-10 w-full max-w-xs flex flex-col items-center">
         <form onSubmit={handleUnlock} className="w-full relative">
           <input
             type="password"
             value={password}
             onChange={(e) => setPassword(e.target.value)}
             placeholder="Enter Password"
             className={`w-full bg-white/20 border ${error ? 'border-red-500 animate-shake' : 'border-white/30'} backdrop-blur-md rounded-full px-6 py-3 text-center outline-none focus:bg-white/30 transition-all placeholder-white/50`}
             autoFocus
           />
           <button 
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/20 hover:bg-white/40 transition-colors"
           >
             <ArrowRight size={16} />
           </button>
         </form>
         <p className="text-xs text-white/50 mt-4">Hint: 1234 or empty</p>
      </div>
    </div>
  );
};

export default LockScreen;
