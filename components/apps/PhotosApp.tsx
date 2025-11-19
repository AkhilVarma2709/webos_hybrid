import React from 'react';

const PhotosApp: React.FC = () => {
  const images = [
    "https://picsum.photos/400/300?random=1",
    "https://picsum.photos/400/300?random=2",
    "https://picsum.photos/400/300?random=3",
    "https://picsum.photos/400/300?random=4",
    "https://picsum.photos/400/300?random=5",
    "https://picsum.photos/400/300?random=6",
  ];

  return (
    <div className="h-full bg-black text-white p-4 overflow-y-auto">
       <h2 className="text-2xl font-bold mb-4 px-2">Gallery</h2>
       <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((src, i) => (
             <div key={i} className="break-inside-avoid rounded-xl overflow-hidden hover:opacity-90 transition-opacity cursor-pointer">
                <img src={src} alt="Gallery Item" className="w-full h-auto" />
             </div>
          ))}
       </div>
    </div>
  );
};

export default PhotosApp;
