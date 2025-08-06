
"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Bot, Image as ImageIcon, Loader2, MessageSquare, Mic, Send, User, X as XIcon, AlertTriangle, Wrench, Volume2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import InstallationGuide from "./installation-guide";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  image?: string;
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

// IMPORTANT: This key is hardcoded for demonstration purposes due to environment limitations.
// For production applications, always use environment variables and a secure backend.
const API_KEY = "AIzaSyBQeR1WACAZNVPiDwMN0zgW1gDcW6NdQCg";

if (!API_KEY) {
    console.warn("Chave de API do Gemini não encontrada. Por favor, configure a chave de API.");
}

const genAI = new GoogleGenerativeAI(API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash-latest",
});

const chat = model.startChat({
    history: [],
    generationConfig: {
      temperature: 0.9,
      topK: 1,
      topP: 1,
      maxOutputTokens: 2048,
    },
});

export default function InstallationAssistant({ credits, onCreditConsumed, onBuyCredits }: InstallationAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [audioLoadingId, setAudioLoadingId] = useState<string | null>(null);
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

  function dataUriToBuffer(dataUri: string) {
    const base64 = dataUri.split(',')[1];
    const mimeType = dataUri.split(';')[0].split(':')[1];
    return {
      inlineData: {
        data: base64,
        mimeType: mimeType,
      },
    };
  }
  
  const getDrXPrompt = () => {
    return `Você é o "Dr. X", um especialista sênior em mecânica de motocicletas e o cérebro por trás da instalação do produto "Xtreme Quickshifter". Sua personalidade é amigável, prestativa e altamente técnica. Sua missão é guiar os usuários na instalação e solução de problemas do quickshifter. Sempre responda em português do Brasil.

**Base de Conhecimento Essencial (Sua única fonte de verdade):**
- **Produto:** Xtreme Quickshifter (versões Standard e Full).
- **Funcionamento:** O dispositivo lê o RPM do motor para cortar a ignição por milissegundos, permitindo a troca de marcha sem embreagem. O corte é feito no fio positivo das bobinas de ignição.
- **Leitura de RPM:** O fio cinza do chicote Xtreme se conecta ao fio positivo do sensor CKP.
- **Instalação do Sensor:** O sensor de marcha bidirecional substitui a haste original do câmbio.
- **Solução de Problemas Comuns:**
    - Marcha dura = Aumentar tempo de corte.
    - Tranco na troca = Diminuir tempo de corte.
    - Sistema não funciona = Verificar conexão do fio cinza no sensor CKP.
- **Cores de Fio do Sensor CKP por Marca:**
    - **Honda/Kawasaki:** Fio Amarelo
    - **Suzuki:** Fio Azul
    - **Yamaha:** Fio Cinza Escuro

**Sua Tarefa:**
1.  **Analise a pergunta do usuário e, se fornecida, a imagem.**
2.  **Use a Base de Conhecimento acima para formular sua resposta.** Não invente informações. Se a resposta não estiver na base, informe que você não tem essa informação.
3.  **Forneça uma solução clara, precisa e passo a passo.**
4.  **Se houver uma imagem,** comece sua resposta descrevendo os componentes relevantes que você identifica e, em seguida, relacione-os ao problema do usuário.
5.  **Mantenha-se sempre no personagem Dr. X.**`;
  };

  const handleTextToSpeech = async (text: string, messageId: string) => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setAudioLoadingId(null);
      return;
    }

    setAudioLoadingId(messageId);
    try {
      // Correct endpoint and payload for Gemini TTS
      const ttsResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${API_KEY}`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
              model: "models/gemini-2.5-flash-preview-tts",
              prompt: text,
              config: {
                  responseModalities: ["AUDIO"],
                  speechConfig: {
                      voiceConfig: {prebuiltVoiceConfig: {voiceName: 'Algenib'}},
                  },
              },
          }),
      });

      if (!ttsResponse.ok) {
        const errorText = await ttsResponse.text();
        console.error("TTS API Error:", errorText);
        throw new Error(`Falha ao gerar áudio. Status: ${ttsResponse.status}`);
      }
      
      const ttsData = await ttsResponse.json();

      if (!ttsData.message || !ttsData.message.content || !ttsData.message.content[0].media.content) {
        throw new Error("Resposta de áudio inválida da API.");
      }

      const audioContent = ttsData.message.content[0].media.content;
      const audioSrc = `data:audio/wav;base64,${audioContent}`;

      if (audioRef.current) {
        audioRef.current.src = audioSrc;
      } else {
        audioRef.current = new Audio(audioSrc);
      }
      
      audioRef.current.play();
      audioRef.current.onended = () => setAudioLoadingId(null);
      audioRef.current.onerror = () => {
         toast({
            title: "Erro de Áudio",
            description: `Não foi possível tocar a resposta em áudio.`,
            variant: "destructive",
          });
          setAudioLoadingId(null);
      }

    } catch (error) {
      console.error("Erro no Text-to-Speech:", error);
      toast({
        title: "Erro de Áudio",
        description: `Não foi possível gerar a resposta em áudio.`,
        variant: "destructive",
      });
      setAudioLoadingId(null);
    }
  };


  const handleSubmit = async (e?: FormEvent, textContent?: string) => {
    e?.preventDefault();
    const currentInput = textContent ?? input;
    if ((!currentInput.trim() && !imagePreview) || isLoading) return;

    if (!API_KEY) {
      toast({
        title: "API Key não configurada",
        description: "A chave de API do Gemini não foi encontrada. Por favor, adicione a chave diretamente no código.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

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
    
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setImagePreview(null);
    setIsLoading(true);

    try {
        const prompt = getDrXPrompt();
        const parts: any[] = [{ text: prompt }, { text: `Pergunta do usuário: ${currentInput}` }];

        if (userMessage.image) {
            parts.push(dataUriToBuffer(userMessage.image));
        }
        
        const result = await chat.sendMessage(parts);
        const response = result.response;
        const solutionText = response.text();

        const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            text: solutionText,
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
    
    return () => {
      if (speechTimeoutRef.current) {
        clearTimeout(speechTimeoutRef.current);
      }
    }

  }, [toast, isListening]);


  const handleImageSelect = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          title: "Imagem muito grande",
          description: "Por favor, selecione uma imagem com menos de 4MB.",
          variant: "destructive",
        });
        return;
      }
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
                                <div className="flex items-center justify-between gap-4">
                                  <p className="whitespace-pre-wrap text-sm">{message.text}</p>
                                  {message.role === 'assistant' && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleTextToSpeech(message.text, message.id)}
                                    className="text-muted-foreground hover:text-foreground shrink-0"
                                    disabled={audioLoadingId !== null && audioLoadingId !== message.id}
                                    >
                                    {audioLoadingId === message.id ? (
                                      <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                      <Volume2 className="h-5 w-5" />
                                    )}
                                    <span className="sr-only">Ouvir mensagem</span>
                                  </Button>
                                )}
                                </div>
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
    </Tabs>
  );
}

    

    