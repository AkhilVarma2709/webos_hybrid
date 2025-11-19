import { ReactNode } from 'react';

export enum AppID {
  CALCULATOR = 'calculator',
  BROWSER = 'browser',
  NOTES = 'notes',
  SETTINGS = 'settings',
  CAMERA = 'camera',
  FILES = 'files',
  PHOTOS = 'photos',
  MUSIC = 'music',
  WEATHER = 'weather',
  CLOCK = 'clock',
}

export interface WindowState {
  id: string;
  appId: AppID;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface AppConfig {
  id: AppID;
  title: string;
  icon: React.FC<any>; // Lucide icon component
  color: string;
  component: React.FC<any>;
  defaultSize: { width: number; height: number };
}

export interface FileSystemItem {
  id: string;
  name: string;
  type: 'folder' | 'file' | 'image' | 'text';
  content?: string; // For text files or image URLs
  children?: FileSystemItem[];
  parentId: string | null;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: number;
  appId: AppID;
}
