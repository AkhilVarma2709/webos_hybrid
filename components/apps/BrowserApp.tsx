import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RefreshCw, Search } from 'lucide-react';

const BrowserApp: React.FC = () => {
  const [url, setUrl] = useState('https://www.wikipedia.org/');
  const [inputUrl, setInputUrl] = useState('https://www.wikipedia.org/');
  const [iframeUrl, setIframeUrl] = useState('https://www.wikipedia.org/');

  const navigate = (e: React.FormEvent) => {
    e.preventDefault();
    let target = inputUrl;
    if (!target.startsWith('http')) {
      target = `https://${target}`;
    }
    setIframeUrl(target);
    setUrl(target);
  };

  return (
    <div className="flex flex-col h-full bg-gray-100 text-black">
      <div className="h-12 bg-gray-200 flex items-center px-4 gap-4 border-b border-gray-300">
        <div className="flex gap-2 text-gray-600">
          <button className="hover:text-black"><ArrowLeft size={18} /></button>
          <button className="hover:text-black"><ArrowRight size={18} /></button>
          <button className="hover:text-black" onClick={() => setIframeUrl(url)}><RefreshCw size={18} /></button>
        </div>
        <form onSubmit={navigate} className="flex-1 relative">
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            className="w-full h-8 pl-8 pr-4 rounded-lg border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <Search size={14} className="absolute left-2.5 top-2 text-gray-400" />
        </form>
      </div>
      <div className="flex-1 relative bg-white">
        <iframe
          src={iframeUrl}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          title="Browser"
        />
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center bg-white/50 z-0" style={{ display: 'none' }}>
           {/* Fallback if iframe blocked */}
           <p>Content cannot be displayed due to X-Frame-Options.</p>
        </div>
      </div>
    </div>
  );
};

export default BrowserApp;
