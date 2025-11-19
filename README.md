# WebOS Hybrid

A fully functional operating system interface designed to run in the browser. This project combines the visual elegance of iOS, the flexibility of Android, and the window management functionality of Windows into a single, cohesive experience.

## 🌟 Features

### Desktop Environment
- **Taskbar/Dock Hybrid:** Combines pinned apps and running applications with a Start menu.
- **Window Management:** Drag, resize, minimize, maximize, and close windows.
- **System Tray:** Functional clock, quick settings toggles, and indicators.
- **Lock Screen:** Secure entry with password protection (default: `1234`).
- **Boot Animation:** Realistic startup sequence.

### Built-in Applications
- **Calculator:** Fully functional standard calculator.
- **Browser:** Simulated web browser with iframe support.
- **Camera:** Real-time webcam feed using the `getUserMedia` API.
- **Notes:** Text editor with local storage persistence.
- **Files:** Hierarchical file system simulation.
- **Settings:** Theme toggles (Dark/Light), wallpaper selection, and system sliders.
- **Photos:** Gallery viewer.
- **Music:** Interactive music player UI.
- **Weather:** Live weather widget simulation.
- **Clock:** Real-time analog clock.

## 🎨 Design

- **Glassmorphism:** Extensive use of backdrop-blur and translucent layers.
- **Animations:** Smooth transitions for opening apps, window manipulation, and boot sequences.
- **Responsive:** Adapts to different screen sizes (though optimized for desktop).

## 🛠 Technologies

- **React 19:** Core UI library.
- **TypeScript:** Type safety and structured code.
- **Tailwind CSS:** Utility-first styling for rapid UI development.
- **Lucide React:** Consistent and beautiful iconography.
- **Context API:** Global state management for windowing and OS status.

## 🚀 Getting Started

1. Open `index.html` in a modern web browser.
2. Wait for the boot sequence to complete.
3. Unlock the screen (Password: `1234` or leave empty).
4. Launch apps from the desktop or the start menu (grid icon in taskbar).

## 📁 Project Structure

- `index.html`: Entry point with CDN links.
- `App.tsx`: Main layout controller.
- `context/OSContext.tsx`: Global state (Window manager, settings, etc.).
- `components/os/`: System components (Taskbar, WindowFrame, LockScreen).
- `components/apps/`: Individual application components.
- `constants.tsx`: Asset links and initial data.