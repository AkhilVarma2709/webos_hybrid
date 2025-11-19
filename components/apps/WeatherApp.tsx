import React from 'react';
import { CloudSun, CloudRain, Wind, Droplets } from 'lucide-react';

const WeatherApp: React.FC = () => {
  return (
    <div className="h-full bg-gradient-to-b from-blue-400 to-blue-600 text-white p-6 flex flex-col">
       <div className="text-center mt-4">
          <h2 className="text-xl font-medium">San Francisco</h2>
          <h1 className="text-7xl font-thin mt-2">72°</h1>
          <p className="text-blue-100 mt-1">Partly Cloudy</p>
          <div className="flex justify-center gap-2 mt-2 text-sm text-blue-100">
             <span>H:76°</span>
             <span>L:62°</span>
          </div>
       </div>

       <div className="mt-12 bg-white/10 backdrop-blur-md rounded-2xl p-4">
          <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
             <div className="flex items-center gap-2">
                <CloudSun size={20} />
                <span className="text-sm">Hourly Forecast</span>
             </div>
          </div>
          <div className="flex justify-between text-sm">
             <div className="flex flex-col items-center gap-2">
                <span>Now</span>
                <CloudSun size={16} />
                <span>72°</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <span>1PM</span>
                <CloudSun size={16} />
                <span>74°</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <span>2PM</span>
                <CloudSun size={16} />
                <span>75°</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <span>3PM</span>
                <CloudRain size={16} />
                <span>71°</span>
             </div>
          </div>
       </div>

       <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-white/10 rounded-xl p-3 flex flex-col gap-1">
             <div className="flex items-center gap-1 text-xs text-blue-100"><Wind size={12} /> Wind</div>
             <span className="text-xl">8 mph</span>
          </div>
          <div className="bg-white/10 rounded-xl p-3 flex flex-col gap-1">
             <div className="flex items-center gap-1 text-xs text-blue-100"><Droplets size={12} /> Humidity</div>
             <span className="text-xl">45%</span>
          </div>
       </div>
    </div>
  );
};

export default WeatherApp;
