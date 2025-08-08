
'use client';

import { Play } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

interface IntroVideoProps {
  onFinished: () => void;
}

export default function IntroVideo({ onFinished }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPlayButton, setShowPlayButton] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          // Remove o atributo muted para tentar tocar com som
          videoRef.current.muted = false;
          await videoRef.current.play();
        } catch (error) {
          console.error("Erro ao tentar reproduzir o vídeo automaticamente:", error);
          // Se o autoplay com som falhar, mostramos o botão de play
          setShowPlayButton(true);
        }
      }
    };
    playVideo();
  }, []);

  const handleManualPlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setShowPlayButton(false);
    }
  };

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
        src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/V%C3%ADdeo%20do%20WhatsApp%20de%202025-08-08%20%C3%A0(s)%2004.38.52_517819e1.mp4?alt=media&token=15a81dd2-6526-4851-a4f8-f9e6f8f53abb"
        playsInline
        onEnded={handleVideoEnd}
        className="w-full h-full object-contain"
        // O som é controlado via script para tentar o autoplay
      />
      {showPlayButton && (
        <button
          onClick={handleManualPlay}
          className="absolute z-10 flex items-center justify-center w-24 h-24 bg-white/20 rounded-full backdrop-blur-sm transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-white/50"
          aria-label="Reproduzir vídeo de introdução"
        >
          <Play className="w-12 h-12 text-white fill-white" />
        </button>
      )}
    </div>
  );
}
