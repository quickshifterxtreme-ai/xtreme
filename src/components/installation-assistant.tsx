"use client";

import { analyzeInstallationImage } from "@/ai/flows/analyze-installation-image";
import { suggestSolutionBasedOnAnalysis } from "@/ai/flows/suggest-solution-based-on-analysis";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { ArrowUp, Bot, Image as ImageIcon, Loader2, User, X as XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  image?: string;
}

export default function InstallationAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [credits, setCredits] = useState(5);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleImageSelect = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
    event.target.value = "";
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !imagePreview) return;

    if (credits <= 0) {
      toast({
        variant: "destructive",
        title: "Créditos esgotados",
        description: "Por favor, compre mais créditos para continuar.",
      });
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input,
      image: imagePreview || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setCredits((prev) => prev - 1);
    setInput("");
    setImagePreview(null);
    setIsLoading(true);

    try {
      let solution: { suggestedSolution: string };

      if (userMessage.image) {
        const analysisResult = await analyzeInstallationImage({ photoDataUri: userMessage.image });
        solution = await suggestSolutionBasedOnAnalysis({
          analysis: analysisResult.analysisResult,
          userDescription: userMessage.text,
          mediaDataUri: userMessage.image,
        });
      } else {
        solution = await suggestSolutionBasedOnAnalysis({
          analysis: "Nenhuma imagem fornecida.",
          userDescription: userMessage.text,
        });
      }
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: solution.suggestedSolution,
      };
      setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
      console.error("AI error:", error);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: "Desculpe, ocorreu um erro ao processar seu pedido. O engenheiro foi notificado. Por favor, tente novamente mais tarde.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto h-screen bg-card shadow-2xl rounded-lg my-4">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
            <Bot className="w-8 h-8 text-primary"/>
            <h1 className="text-xl md:text-2xl font-headline font-bold text-foreground">Assistente de Instalação IA</h1>
        </div>
        <div className="flex items-center gap-4">
            <div className="text-right">
                <p className="font-bold text-foreground">{credits}</p>
                <p className="text-xs text-muted-foreground">Créditos</p>
            </div>
            <Button variant="outline" size="sm" onClick={() => toast({ title: "Funcionalidade em breve", description: "A compra de créditos estará disponível em breve." })}>
                Comprar
            </Button>
        </div>
      </header>

      <ScrollArea className="flex-1 p-6">
        <div className="flex flex-col gap-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-start gap-4",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role === "assistant" && (
                <Avatar className="w-10 h-10 border-2 border-primary">
                  <AvatarFallback><Bot /></AvatarFallback>
                </Avatar>
              )}
              <Card className={cn("max-w-md shadow-md", message.role === "user" ? "bg-primary text-primary-foreground" : "bg-background")}>
                <CardContent className="p-4">
                  {message.image && (
                     <div className="mb-2">
                        <Image
                            data-ai-hint="motorcycle engine"
                            src={message.image}
                            alt="Foto da instalação"
                            width={300}
                            height={300}
                            className="rounded-lg object-cover"
                        />
                     </div>
                  )}
                  <p className="whitespace-pre-wrap">{message.text}</p>
                </CardContent>
              </Card>
              {message.role === "user" && (
                <Avatar className="w-10 h-10">
                   <AvatarFallback><User /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4 justify-start">
               <Avatar className="w-10 h-10 border-2 border-primary">
                  <AvatarFallback><Bot /></AvatarFallback>
                </Avatar>
                <Card className="max-w-md bg-background shadow-md">
                  <CardContent className="p-4 flex items-center justify-center">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  </CardContent>
                </Card>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>
      
      <footer className="p-4 border-t border-border bg-background rounded-b-lg">
        {imagePreview && (
          <div className="p-2">
              <div className="relative w-20">
                  <Image src={imagePreview} alt="Preview" width={80} height={80} className="rounded-md object-cover" />
                  <Button type="button" variant="destructive" size="icon" onClick={() => setImagePreview(null)} className="absolute -top-2 -right-2 h-6 w-6 rounded-full">
                      <XIcon className="h-4 w-4" />
                  </Button>
              </div>
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Button type="button" variant="outline" size="icon" onClick={handleImageSelect} disabled={isLoading}>
            <ImageIcon className="w-5 h-5" />
            <span className="sr-only">Upload Image</span>
          </Button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          
          <Input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Digite sua dúvida aqui..."
            autoComplete="off"
            disabled={isLoading}
            className="flex-1"
          />
          
          <Button type="submit" size="icon" disabled={isLoading || (!input.trim() && !imagePreview)}>
            <ArrowUp className="w-5 h-5" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </footer>
    </div>
  );
}
