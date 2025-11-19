import React, { useEffect, useRef, useState } from 'react';
import { Camera, Video, AlertCircle } from 'lucide-react';

const CameraApp: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function setupCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        setError('Camera access denied or not available.');
      }
    }
    setupCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col h-full bg-black relative">
      {error ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 gap-4">
          <AlertCircle size={48} />
          <p>{error}</p>
        </div>
      ) : (
        <div className="flex-1 relative overflow-hidden flex items-center justify-center">
           <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="h-full w-full object-cover"
          />
        </div>
      )}
      
      {/* Camera Controls Overlay */}
      <div className="h-20 bg-black/50 backdrop-blur-md absolute bottom-0 w-full flex items-center justify-center gap-12 text-white">
         <button className="p-2 rounded-full bg-gray-800/80 hover:bg-gray-700 transition-colors">
            <Video size={24} />
         </button>
         <button className="w-16 h-16 rounded-full border-4 border-white bg-white/20 hover:bg-white/40 transition-all active:scale-90"></button>
         <button className="p-2 rounded-full bg-gray-800/80 hover:bg-gray-700 transition-colors">
            <Camera size={24} />
         </button>
      </div>
    </div>
  );
};

export default CameraApp;
