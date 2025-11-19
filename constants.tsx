import { 
  Calculator, 
  Globe, 
  StickyNote, 
  Settings, 
  Camera, 
  FolderOpen, 
  Image as ImageIcon, 
  Music, 
  CloudSun, 
  Clock 
} from 'lucide-react';
import { AppID, FileSystemItem } from './types';

export const WALLPAPERS = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=3200&q=80",
  "https://images.unsplash.com/photo-1477346611705-65d1883cee1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=3200&q=80",
  "https://images.unsplash.com/photo-1519681393798-3828fb4090bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=3200&q=80",
  "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=3200&q=80",
];

// Default file system
export const INITIAL_FILE_SYSTEM: FileSystemItem[] = [
  {
    id: 'root',
    name: 'Root',
    type: 'folder',
    parentId: null,
    children: [
      {
        id: 'documents',
        name: 'Documents',
        type: 'folder',
        parentId: 'root',
        children: [
          { id: 'resume', name: 'Resume.txt', type: 'text', content: 'Software Engineer with 10 years of experience...', parentId: 'documents' },
          { id: 'project', name: 'Project_Ideas.txt', type: 'text', content: '1. WebOS in React\n2. AI Chatbot\n3. Weather App', parentId: 'documents' }
        ]
      },
      {
        id: 'pictures',
        name: 'Pictures',
        type: 'folder',
        parentId: 'root',
        children: [
          { id: 'img1', name: 'Mountain.jpg', type: 'image', content: 'https://picsum.photos/800/600', parentId: 'pictures' },
          { id: 'img2', name: 'Ocean.jpg', type: 'image', content: 'https://picsum.photos/800/601', parentId: 'pictures' }
        ]
      }
    ]
  }
];