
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
        src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Cria%C3%A7%C3%A3o_de_V%C3%ADdeo_de_Logo_com_Motos.mp4?alt=media&token=d99b7655-f840-44e0-909f-c905c26720bc"
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
