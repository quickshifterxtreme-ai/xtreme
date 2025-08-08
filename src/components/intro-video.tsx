
'use client';

import { useState } from 'react';

interface IntroVideoProps {
  onFinished: () => void;
}

export default function IntroVideo({ onFinished }: IntroVideoProps) {
  const [fadeOut, setFadeOut] = useState(false);

  const handleVideoEnd = () => {
    setFadeOut(true);
    // Aguarda a animação de fade-out terminar antes de chamar onFinished
    setTimeout(() => {
      onFinished();
    }, 500); // 500ms de duração do fade-out
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <video
        src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/V%C3%ADdeo%20do%20WhatsApp%20de%202025-08-08%20%C3%A0(s)%2004.38.52_517819e1.mp4?alt=media&token=15a81dd2-6526-4851-a4f8-f9e6f8f53abb"
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
