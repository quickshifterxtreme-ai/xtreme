
'use client';

import { useEffect, useRef, useState } from 'react';

interface IntroVideoProps {
  onFinished: () => void;
}

export default function IntroVideo({ onFinished }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fadeOut, setFadeOut] = useState(false);

  const handleVideoEnd = () => {
    setFadeOut(true);
    setTimeout(() => {
      onFinished();
    }, 500); 
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <video
        ref={videoRef}
        src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/xtreme%20x%20(Story).mp4?alt=media&token=2186af3c-d981-4bf4-ad1e-86e1d3cda75c"
        playsInline
        autoPlay
        muted
        onEnded={handleVideoEnd}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
