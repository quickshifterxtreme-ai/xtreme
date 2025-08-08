
"use client";

import InstallationAssistant from "@/components/installation-assistant";
import IntroVideo from "@/components/intro-video";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [credits, setCredits] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const { toast } = useToast();

  const handleCreditConsumption = () => {
    setCredits((prevCredits) => (prevCredits > 0 ? prevCredits - 1 : 0));
  };

  const handleBuyCredits = () => {
    setCredits((prevCredits) => prevCredits + 10);
    toast({
      title: "Créditos Adicionados!",
      description: "Você recebeu 10 créditos para usar no chat.",
    });
  };

  if (showIntro) {
    return <IntroVideo onFinished={() => setShowIntro(false)} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="p-4 sm:p-6 lg:p-8 flex items-center justify-between gap-4 border-b border-border">
        <Image 
          src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/logotipo2.png?alt=media&token=008f15c8-3e09-423e-bd98-e545d5c3e830"
          alt="XtremeShift Assistente IA Logo"
          width={200}
          height={40}
          priority
        />
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-muted-foreground">{credits} Créditos</span>
          </div>
          <Button onClick={handleBuyCredits}>Comprar Créditos</Button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <InstallationAssistant 
          credits={credits}
          onCreditConsumed={handleCreditConsumption}
          onBuyCredits={handleBuyCredits}
        />
      </main>
    </div>
  );
}
