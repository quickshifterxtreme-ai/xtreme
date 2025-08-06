
"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Bot, Image as ImageIcon, Loader2, MessageSquare, Mic, Send, User, X as XIcon, AlertTriangle, Volume2, Wrench } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import InstallationGuide from "./installation-guide";
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold, Part } from "@google/generative-ai";

// WARNING: This is not recommended for production apps.
// Your API key is visible to anyone who views your source code.
const API_KEY = "AIzaSyBQeR1WACAZNVPiDwMN0zgW1gDcW6NdQCg";

const genAI = new GoogleGenerativeAI(API_KEY);

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  image?: string; // User uploaded image preview (data URI)
  audio?: string;
}

const initialMessage: Message = {
    id: "initial-message",
    role: "assistant",
    text: "Olá! Eu sou o Dr. X, seu assistente de IA para a instalação do Quickshifter Xtreme. Como posso te ajudar hoje?",
};

// Extend window type for SpeechRecognition
interface CustomWindow extends Window {
  SpeechRecognition: typeof SpeechRecognition;
  webkitSpeechRecognition: typeof SpeechRecognition;
}
declare const window: CustomWindow;

interface InstallationAssistantProps {
  credits: number;
  onCreditConsumed: () => void;
  onBuyCredits: () => void;
}

// Helper function to convert data URI to a Part object for Gemini
async function fileToGenerativePart(file: string) {
  const match = file.match(/^data:(image\/\w+);base64,(.+)$/);
  if (!match) {
    throw new Error('Invalid data URI');
  }
  const mimeType = match[1];
  const base64EncodedData = match[2];

  return {
    inlineData: {
      data: base64EncodedData,
      mimeType
    },
  };
}


export default function InstallationAssistant({ credits, onCreditConsumed, onBuyCredits }: InstallationAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const speechTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === 'assistant' && lastMessage.audio && audioRef.current) {
        audioRef.current.src = lastMessage.audio;
        audioRef.current.play().catch(e => console.error("Erro ao reproduzir áudio:", e));
    }
  }, [messages]);


  const handleSubmit = async (e?: FormEvent, textContent?: string) => {
    e?.preventDefault();
    const currentInput = textContent ?? input;
    if ((!currentInput.trim() && !imagePreview) || isLoading) return;

    if (credits === 0) {
      toast({
        title: "Créditos insuficientes",
        description: "Você precisa comprar mais créditos para continuar.",
        variant: "destructive",
      });
      return;
    }

    onCreditConsumed();

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      text: currentInput,
      image: imagePreview || undefined,
    };
    
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    setInput("");
    setImagePreview(null);
    setIsLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
      const conversationHistory = currentMessages
        .filter(msg => msg.id !== 'initial-message')
        .map(({ role, text }) => ({ role, parts: [{ text: text || '' }] }));
      
      const chat = model.startChat({
        history: conversationHistory.slice(0, -1),
        generationConfig: {
          maxOutputTokens: 1000,
        },
      });

      const prompt = `Você é o "Dr. X", um especialista sênior em mecânica de motocicletas e o cérebro por trás da instalação do produto "Xtreme Quickshifter". Sua personalidade é amigável, prestativa e altamente técnica. Sua missão é guiar os usuários na instalação e solução de problemas do quickshifter.

      **Base de Conhecimento Essencial:**
      - **Produto:** Xtreme Quickshifter (versões Standard e Full).
      - **Funcionamento:** O dispositivo lê o RPM do motor para cortar a ignição por milissegundos, permitindo a troca de marcha sem embreagem. O corte é feito no fio positivo das bobinas de ignição.
      - **Leitura de RPM:** O fio cinza do chicote Xtreme se conecta ao fio positivo do sensor CKP.
      - **Instalação do Sensor:** O sensor de marcha bidirecional substitui a haste original do câmbio.
      - **Solução de Problemas Comuns:**
          - Marcha dura = Aumentar tempo de corte.
          - Tranco na troca = Diminuir tempo de corte.
          - Sistema não funciona = Verificar conexão do fio cinza no sensor CKP.

      **Sua Tarefa:**
      Analise a pergunta do usuário e, se fornecida, a imagem, para fornecer uma solução clara, precisa e passo a passo. Sempre se mantenha no personagem Dr. X e responda em português do Brasil.

      **Pergunta do usuário:** "${userMessage.text}"`;

      const imageParts: Part[] = [];
      if (userMessage.image) {
        const imagePart = await fileToGenerativePart(userMessage.image);
        imageParts.push(imagePart);
      }
      
      const result = await chat.sendMessage([prompt, ...imageParts]);
      const response = result.response;
      const solutionText = response.text();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: solutionText,
        audio: "", // Placeholder for audio functionality
      };
      
      setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
      console.error("AI error:", error);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: `Desculpe, ocorreu um erro ao processar seu pedido. O engenheiro foi notificado. Detalhe: ${error instanceof Error ? error.message : String(error)}`,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };
    
  const stopListeningAndSubmit = (finalTranscript?: string) => {
      if (recognitionRef.current) {
          recognitionRef.current.stop();
      }
      const textToSend = finalTranscript || input;
      // Automatically submit if there is text
      if (textToSend.trim() || imagePreview) {
          handleSubmit(undefined, textToSend);
      }
  };
  
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!recognitionRef.current) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.warn("Reconhecimento de fala não é suportado neste navegador.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'pt-BR';
        recognitionRef.current = recognition;

        recognition.onresult = (event) => {
            if (speechTimeoutRef.current) {
                clearTimeout(speechTimeoutRef.current);
            }
            
            let transcript = "";
            let finalTranscript = "";
            for (let i = 0; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
                 if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }
            setInput(transcript);
            
            const lastResult = event.results[event.results.length - 1];
            if (lastResult.isFinal) {
              stopListeningAndSubmit(finalTranscript.trim());
            }
        };
        
        recognition.onspeechend = () => {
          if (isListening) {
            speechTimeoutRef.current = setTimeout(() => {
              stopListeningAndSubmit();
            }, 3000);
          }
        };

        recognition.onerror = (event) => {
            console.error("Erro no reconhecimento de fala:", event.error);
            if (event.error === 'aborted') {
              // Ignore aborted errors, they are expected on cleanup.
              return;
            }
            if (event.error !== 'no-speech') {
                toast({
                    variant: 'destructive',
                    title: 'Erro no Reconhecimento de Voz',
                    description: 'Não foi possível transcrever o áudio. Por favor, tente novamente.',
                });
            }
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
            if (speechTimeoutRef.current) {
                clearTimeout(speechTimeoutRef.current);
            }
        };
    }
    
    // Cleanup function
    return () => {
      if (speechTimeoutRef.current) {
        clearTimeout(speechTimeoutRef.current);
      }
    }

  }, [toast]); // Removed isListening from dependency array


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

  const handleMicClick = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      stopListeningAndSubmit();
    } else {
      setInput("");
      setIsListening(true);
      recognitionRef.current.start();
    }
  };
  
  const hasNoCredits = credits === 0;

  const playAudio = (audioDataUri: string) => {
      if (audioRef.current) {
          audioRef.current.src = audioDataUri;
          audioRef.current.play().catch(e => console.error("Erro ao reproduzir áudio:", e));
      }
  }

  return (
    <Tabs defaultValue="chat" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chat"><Bot className="mr-2"/>Dr. X Chat</TabsTrigger>
            <TabsTrigger value="guide"><Wrench className="mr-2"/>Guia Rápido</TabsTrigger>
        </TabsList>
        <TabsContent value="chat" className="h-[75vh]">
            <Card className="w-full mx-auto flex flex-col h-full bg-card border border-border">
                <CardHeader className="flex flex-row items-center gap-3">
                    <Bot className="w-6 h-6 text-primary"/>
                    <CardTitle className="text-xl font-headline font-bold text-foreground">Dr. X</CardTitle>
                </CardHeader>
                
                <CardContent className="flex flex-col flex-1 min-h-0 p-0">
                    <ScrollArea className="flex-1 px-6 pt-6">
                        <div className="flex flex-col gap-6">
                        {messages.length === 1 && !isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-full p-8">
                            <MessageSquare className="w-16 h-16 mb-4" />
                            <p className="text-lg">Faça qualquer pergunta sobre a instalação do Quickshifter Xtreme.</p>
                            <p>Você também pode enviar uma foto para análise.</p>
                        </div>
                        )}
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
                            <div className={cn("max-w-md rounded-lg p-3 shadow-md relative", message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted")}>
                                {message.image && (
                                    <div className="mb-2">
                                        <Image
                                            data-ai-hint="motorcycle engine"
                                            src={message.image}
                                            alt="Foto da instalação do usuário"
                                            width={300}
                                            height={300}
                                            className="rounded-lg object-cover"
                                        />
                                    </div>
                                )}
                                <p className="whitespace-pre-wrap text-sm">{message.text}</p>
                                {message.role === 'assistant' && message.audio && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="absolute top-1 right-1 h-6 w-6"
                                        onClick={() => playAudio(message.audio!)}
                                    >
                                        <Volume2 className="h-4 w-4" />
                                    </Button>
                                )}
                            </div>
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
                                <div className="max-w-md bg-muted shadow-md rounded-lg p-4 flex items-center justify-center">
                                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                        </div>
                    </ScrollArea>
                    
                    <div className="p-4 border-t border-border bg-card rounded-b-lg">
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                        {imagePreview && !hasNoCredits && (
                        <div className="p-2 relative w-24">
                            <Image src={imagePreview} alt="Pré-visualização" width={80} height={80} className="rounded-md object-cover" />
                            <Button type="button" variant="destructive" size="icon" onClick={() => setImagePreview(null)} className="absolute -top-2 -right-2 h-6 w-6 rounded-full">
                                <XIcon className="h-4 w-4" />
                            </Button>
                        </div>
                        )}
                        {hasNoCredits ? (
                        <div className="text-center text-sm text-muted-foreground p-4 bg-muted rounded-md flex flex-col items-center gap-4">
                            <AlertTriangle className="w-8 h-8 text-destructive" />
                            <p>Você não tem mais créditos disponíveis.</p>
                            <Button onClick={onBuyCredits}>Comprar Mais Créditos</Button>
                        </div>
                        ) : (
                        <form onSubmit={handleSubmit} className="flex items-center gap-2">
                            <Button type="button" variant="ghost" size="icon" onClick={handleImageSelect} disabled={isLoading}>
                                <ImageIcon className="w-5 h-5" />
                                <span className="sr-only">Enviar Imagem</span>
                            </Button>
                            <Input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={isListening ? "Ouvindo..." : "Digite sua pergunta..."}
                                autoComplete="off"
                                disabled={isLoading}
                                className="flex-1 bg-background"
                            />
                            <Button type="button" variant="ghost" size="icon" onClick={handleMicClick} disabled={isLoading} className={cn(isListening ? "text-primary animate-pulsate rounded-full" : "")}>
                                <Mic className="w-5 h-5" />
                                <span className="sr-only">{isListening ? "Parar de ouvir" : "Ouvir"}</span>
                            </Button>
                            <Button type="submit" size="icon" disabled={isLoading || (!input.trim() && !imagePreview)}>
                                <Send className="w-5 h-5" />
                                <span className="sr-only">Enviar</span>
                            </Button>
                        </form>
                        )}
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="guide" className="h-[75vh]">
            <InstallationGuide />
        </TabsContent>
      <audio ref={audioRef} className="hidden" />
    </Tabs>
  );
}

    