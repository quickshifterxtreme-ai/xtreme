import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cog, ShieldCheck, Wrench, Zap } from "lucide-react";
import InstallationAssistant from "@/components/installation-assistant";

const installationSteps = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      title: "Passo 1: Preparação",
      content: "Certifique-se de que o veículo esteja desligado, em uma superfície plana e com o freio de mão acionado. Reúna as ferramentas necessárias.",
    },
    {
      icon: <Cog className="w-5 h-5 text-primary" />,
      title: "Passo 2: Localize as Bobinas de Ignição",
      content: "Localize e acesse as bobinas de ignição do seu veículo.",
    },
    {
      icon: <Zap className="w-5 h-5 text-primary" />,
      title: "Passo 3: Conecte o Chicote do Quickshifter",
      content: "Conecte o chicote principal do Quickshifter Xtreme conforme o manual.",
    },
    {
      icon: <Wrench className="w-5 h-5 text-primary" />,
      title: "Passo 4: Instalação do Sensor",
      content: "Instale o sensor do Quickshifter na haste do câmbio.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      title: "Passo 5: Verificações Finais e Testes",
      content: "Verifique todas as conexões e realize testes para garantir o funcionamento.",
    },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="p-4 sm:p-6 lg:p-8 flex items-center justify-between gap-4 border-b border-border">
        <h1 className="text-xl font-bold font-headline text-foreground">
          <span className="text-primary">XtremeShift</span> Assistente IA
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm text-muted-foreground">5 Créditos</span>
          </div>
          <Button>Comprar Créditos</Button>
        </div>
      </header>

      <main className="w-full max-w-4xl mx-auto p-4 md:p-6 lg:p-8 flex flex-col items-center gap-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold font-headline text-primary">Quickshifter Xtreme</h2>
          <p className="mt-2 text-muted-foreground">
            Seu Assistente de Instalação Alimentado por IA. Obtenha orientação passo a passo, resolva dúvidas e analise sua configuração com nossa IA especialista.
          </p>
        </div>
        
        <div className="w-full">
            <InstallationAssistant />
        </div>
        
        <div className="w-full">
            <Card className="bg-card">
              <CardHeader className="items-center">
                <CardTitle className="font-headline text-2xl text-foreground">Guia de Instalação Passo a Passo</CardTitle>
                <p className="text-muted-foreground">Siga as etapas abaixo para instalar seu Quickshifter.</p>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {installationSteps.map((step, index) => (
                    <AccordionItem value={`item-${index + 1}`} key={index}>
                      <AccordionTrigger>
                        <div className="flex items-center gap-4">
                            {step.icon}
                            <span className="font-semibold text-lg">{step.title}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pl-12 text-muted-foreground">
                        {step.content}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
