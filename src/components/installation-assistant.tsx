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
import { Bot, ChevronDown, ChevronUp, Image as ImageIcon, Loader2, Send, User, X as XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  image?: string;
}

export default function InstallationAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      role: 'assistant',
      text: "Olá! Eu sou o Dr. X, seu Assistente de Instalação IA do Quickshifter Xtreme. Estou aqui para te ajudar em cada passo. Para começarmos com segurança, por favor, certifique-se de que seu veículo está desligado, em uma superfície plana e com o freio de mão acionado. Você já preparou o veículo?"
    }
  ]);
  const [input, setInput] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [credits, setCredits] = useState(5);
  const [isOpen, setIsOpen] = useState(true);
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
    <div className="fixed inset-0 z-20 flex justify-center items-end p-4 pointer-events-none">
      <Card className={cn("pointer-events-auto w-full max-w-2xl h-[85vh] flex flex-col transition-all duration-300", isOpen ? "h-[85vh]" : "h-auto")}>
        <div className="flex flex-col w-full h-full bg-card shadow-2xl rounded-lg overflow-hidden">
            <header className="flex items-center justify-between p-4 border-b border-border cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <div className="flex items-center gap-3">
                    <Bot className="w-8 h-8 text-primary"/>
                    <h1 className="text-xl md:text-2xl font-headline font-bold text-foreground">Dr. X</h1>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                        <span className="font-bold text-primary">{credits}</span>
                        <span className="text-sm text-primary/80">créditos</span>
                    </div>
                    <Button variant="ghost" size="icon">
                        {isOpen ? <ChevronDown className="w-6 h-6" /> : <ChevronUp className="w-6 h-6" />}
                    </Button>
                </div>
            </header>

            <div className={cn("flex flex-col flex-1 min-h-0", isOpen ? "block" : "hidden")}>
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
                            <Avatar className="w-10 h-10 border-2 border-primary bg-background">
                            <AvatarFallback><Bot className="text-primary"/></AvatarFallback>
                            </Avatar>
                        )}
                        <Card className={cn("max-w-md shadow-md", message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted")}>
                            <CardContent className="p-3">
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
                            <p className="whitespace-pre-wrap text-sm">{message.text}</p>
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
                        <Avatar className="w-10 h-10 border-2 border-primary bg-background">
                            <AvatarFallback><Bot className="text-primary" /></AvatarFallback>
                            </Avatar>
                            <Card className="max-w-md bg-muted shadow-md">
                            <CardContent className="p-4 flex items-center justify-center">
                                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                            </CardContent>
                            </Card>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                    </div>
                </ScrollArea>
                
                <footer className="p-4 border-t border-border bg-card rounded-b-lg">
                    {imagePreview && (
                    <div className="p-2 relative w-24">
                        <Image src={imagePreview} alt="Pré-visualização" width={80} height={80} className="rounded-md object-cover" />
                        <Button type="button" variant="destructive" size="icon" onClick={() => setImagePreview(null)} className="absolute top-0 right-0 h-6 w-6 rounded-full">
                            <XIcon className="h-4 w-4" />
                        </Button>
                    </div>
                    )}
                    <form onSubmit={handleSubmit} className="flex items-center gap-2 relative">
                    <Button type="button" variant="ghost" size="icon" onClick={handleImageSelect} disabled={isLoading} className="text-muted-foreground">
                        <ImageIcon className="w-5 h-5" />
                        <span className="sr-only">Enviar Imagem</span>
                    </Button>
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                    
                    <Input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Faça uma pergunta ou descreva sua foto..."
                        autoComplete="off"
                        disabled={isLoading}
                        className="flex-1 bg-background pr-12"
                    />
                    
                    <Button type="submit" size="icon" disabled={isLoading || (!input.trim() && !imagePreview)} className="absolute right-1 bg-primary hover:bg-primary/90">
                        <Send className="w-5 h-5" />
                        <span className="sr-only">Enviar</span>
                    </Button>
                    </form>
                </footer>
            </div>
        </div>
      </Card>
    </div>
  );
}