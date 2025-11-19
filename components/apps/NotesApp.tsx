import React, { useState, useEffect } from 'react';
import { Save, Trash } from 'lucide-react';

const NotesApp: React.FC = () => {
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('os-notes-app');
    if (saved) setNotes(saved);
  }, []);

  const saveNote = () => {
    localStorage.setItem('os-notes-app', notes);
  };

  return (
    <div className="flex flex-col h-full bg-yellow-50 text-gray-800 font-sans">
      <div className="h-10 border-b border-yellow-200 flex items-center px-4 justify-between bg-yellow-100/50">
         <span className="font-semibold text-sm text-yellow-800">My Notes</span>
         <div className="flex gap-2">
            <button onClick={() => setNotes('')} className="p-1.5 hover:bg-yellow-200 rounded text-yellow-800">
               <Trash size={16} />
            </button>
            <button onClick={saveNote} className="p-1.5 hover:bg-yellow-200 rounded text-yellow-800">
               <Save size={16} />
            </button>
         </div>
      </div>
      <textarea 
        className="flex-1 p-4 bg-transparent resize-none focus:outline-none w-full h-full leading-relaxed"
        placeholder="Type your notes here..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
    </div>
  );
};

export default NotesApp;
