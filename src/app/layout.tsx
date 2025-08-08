
"use client";

import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { useState } from 'react';
import IntroVideo from '@/components/intro-video';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroFinish = () => {
    setShowIntro(false);
  };

  if (showIntro) {
    return (
        <html lang="pt-BR" className="dark">
            <head>
              <link rel="icon" href="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/favicon.png?alt=media&token=8fad0b03-9dd2-475b-9c96-3c3c86eaad5f" type="image/png" />
            </head>
            <body className='bg-black'>
                <IntroVideo onFinished={handleIntroFinish} />
            </body>
        </html>
    )
  }

  return (
    <html lang="pt-BR" className="dark">
      <head>
        <title>Xtreme Quickshifter AI Assist</title>
        <meta name="description" content="Seu assistente de IA para instalação do Quickshifter Xtreme." />
        <link rel="icon" href="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/favicon.png?alt=media&token=8fad0b03-9dd2-475b-9c96-3c3c86eaad5f" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
