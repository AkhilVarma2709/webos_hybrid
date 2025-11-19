import React, { useState } from 'react';
import { INITIAL_FILE_SYSTEM } from '../../constants';
import { FileSystemItem } from '../../types';
import { Folder, FileText, Image, ChevronRight, ChevronLeft } from 'lucide-react';

const FilesApp: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string[]>(['root']);
  
  // Helper to find folder by ID from nested structure
  const findFolder = (items: FileSystemItem[], id: string): FileSystemItem | undefined => {
    for (const item of items) {
      if (item.id === id) return item;
      if (item.children) {
        const found = findFolder(item.children, id);
        if (found) return found;
      }
    }
    return undefined;
  };

  const currentFolderId = currentPath[currentPath.length - 1];
  const currentFolder = findFolder(INITIAL_FILE_SYSTEM, currentFolderId);

  const handleNavigate = (item: FileSystemItem) => {
    if (item.type === 'folder') {
      setCurrentPath([...currentPath, item.id]);
    }
  };

  const goBack = () => {
    if (currentPath.length > 1) {
      setCurrentPath(currentPath.slice(0, -1));
    }
  };

  return (
    <div className="h-full flex flex-col bg-white text-gray-900">
      {/* Toolbar */}
      <div className="h-12 border-b flex items-center px-4 gap-4 bg-gray-50">
        <div className="flex gap-2">
          <button 
            onClick={goBack} 
            disabled={currentPath.length <= 1}
            className="p-1 rounded hover:bg-gray-200 disabled:opacity-30"
          >
            <ChevronLeft />
          </button>
        </div>
        <div className="text-sm font-mono bg-white border px-3 py-1 rounded flex-1">
           /{currentPath.map(id => {
             const folder = findFolder(INITIAL_FILE_SYSTEM, id);
             return folder ? folder.name : id;
           }).join('/')}
        </div>
      </div>

      {/* Grid View */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
          {currentFolder?.children?.map(item => (
            <button
              key={item.id}
              onDoubleClick={() => handleNavigate(item)}
              className="flex flex-col items-center gap-2 p-4 hover:bg-blue-50 rounded-xl transition-colors group focus:bg-blue-100 outline-none"
            >
               <div className="w-12 h-12 flex items-center justify-center text-blue-500 transition-transform group-hover:scale-110">
                 {item.type === 'folder' && <Folder size={48} className="fill-blue-500" />}
                 {item.type === 'text' && <FileText size={40} className="text-gray-500" />}
                 {item.type === 'image' && <Image size={40} className="text-purple-500" />}
               </div>
               <span className="text-xs text-center truncate w-full select-none">{item.name}</span>
            </button>
          ))}
          {(!currentFolder?.children || currentFolder.children.length === 0) && (
            <div className="col-span-full text-center text-gray-400 mt-10">Folder is empty</div>
          )}
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="h-6 bg-gray-50 border-t px-4 flex items-center text-[10px] text-gray-500">
         {currentFolder?.children?.length || 0} items
      </div>
    </div>
  );
};

export default FilesApp;
