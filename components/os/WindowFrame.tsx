import React, { useRef, useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { WindowState, AppID } from '../../types';
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react';
import { APP_REGISTRY } from '../../context/OSContext';

interface Props {
  windowState: WindowState;
}

const WindowFrame: React.FC<Props> = ({ windowState }) => {
  const { id, appId, isMinimized, isMaximized, zIndex, position, size, title } = windowState;
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, moveWindow, activeWindowId } = useOS();
  const config = APP_REGISTRY[appId];
  const AppContent = config.component;

  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const isActive = activeWindowId === id;

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMaximized) return;
    e.preventDefault(); // Prevent text selection
    focusWindow(id);
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragOffset.x;
        const newY = e.clientY - dragOffset.y;
        moveWindow(id, newX, newY);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset, id, moveWindow]);

  if (isMinimized) return null;

  return (
    <div
      ref={windowRef}
      className={`absolute flex flex-col bg-gray-900/90 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl overflow-hidden transition-all duration-200 ease-out ${isActive ? 'shadow-[0_0_40px_rgba(0,0,0,0.5)] border-white/20' : 'opacity-90'}`}
      style={{
        zIndex,
        left: isMaximized ? 0 : position.x,
        top: isMaximized ? 0 : position.y,
        width: isMaximized ? '100%' : size.width,
        height: isMaximized ? '100%' : size.height,
        borderRadius: isMaximized ? 0 : undefined,
        transition: isDragging ? 'none' : 'all 0.2s ease-out'
      }}
      onMouseDown={() => focusWindow(id)}
    >
      {/* Title Bar */}
      <div 
        className="h-10 min-h-[40px] flex items-center justify-between px-4 bg-white/5 border-b border-white/5 select-none"
        onMouseDown={handleMouseDown}
        onDoubleClick={() => maximizeWindow(id)}
      >
        <div className="flex items-center space-x-2 flex-1">
          <config.icon size={16} className="text-white/70" />
          <span className="text-xs font-medium text-white/80">{title}</span>
        </div>
        
        <div className="flex items-center space-x-2">
           <button onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }} className="p-1.5 hover:bg-white/10 rounded-md text-white/70 hover:text-white transition-colors">
             <Minus size={14} />
           </button>
           <button onClick={(e) => { e.stopPropagation(); maximizeWindow(id); }} className="p-1.5 hover:bg-white/10 rounded-md text-white/70 hover:text-white transition-colors">
             {isMaximized ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
           </button>
           <button onClick={(e) => { e.stopPropagation(); closeWindow(id); }} className="p-1.5 hover:bg-red-500 rounded-md text-white/70 hover:text-white transition-colors group">
             <X size={14} />
           </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative bg-gray-900/50">
         <AppContent windowId={id} />
      </div>
      
      {/* Resize Handle (Simplified: Bottom Right Corner) */}
      {!isMaximized && (
         <div 
           className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-50 opacity-0 hover:opacity-100"
           // Resize logic would go here, simplified for this prompt to fixed sizes or full screen
           // but draggable logic could be reused similarly
         />
      )}
    </div>
  );
};

export default WindowFrame;
