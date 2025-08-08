
"use client";

import InstallationAssistant from "@/components/installation-assistant";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export default function Home() {
  const [credits, setCredits] = useState(10);
  const { toast } = useToast();
  const router = useRouter();


  const handleCreditConsumption = () => {
    setCredits((prevCredits) => (prevCredits > 0 ? prevCredits - 1 : 0));
  };

  const handleBuyCredits = async () => {
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.details || 'Ocorreu um erro ao tentar comprar créditos.');
      }

      const { sessionId } = await response.json();

      const stripe = await stripePromise;

      if (stripe) {
        await stripe.redirectToCheckout({ sessionId });
      } else {
        toast({
          title: "Erro",
          description: "Não foi possível conectar ao Stripe.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error buying credits:", error);
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    }
  };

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
