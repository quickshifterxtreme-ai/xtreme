import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";
import InstallationAssistant from "@/components/installation-assistant";

const installationSteps = [
    {
      title: "Segurança em Primeiro Lugar",
      content: "Certifique-se de que o veículo esteja desligado, em uma superfície plana e com o freio de mão acionado.",
    },
    {
      title: "Ferramentas Necessárias",
      content: "Reúna as ferramentas necessárias: chave de fenda, alicate, etc.",
    },
    {
      title: "Acesso às Bobinas de Ignição",
      content: "Localize e acesse as bobinas de ignição do seu veículo.",
    },
    {
      title: "Conexão do Chicote Principal",
      content: "Conecte o chicote principal do Quickshifter Xtreme.",
    },
    {
      title: "Instalação do Sensor",
      content: "Instale o sensor do Quickshifter na haste do câmbio.",
    },
    {
      title: "Finalização e Testes",
      content: "Verifique todas as conexões e realize testes para garantir o funcionamento.",
    },
];


export default function Home() {
  return (
    <div className="min-h-screen bg-black text-foreground">
      <div className="flex flex-col min-h-screen">
        <header className="p-4 sm:p-6 lg:p-8 flex items-center gap-4 border-b border-border">
          <X className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline text-primary">Xtreme Quickshifter AI Assist</h1>
        </header>

        <div className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <main className="w-full">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-foreground">Guia de Instalação</CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {installationSteps.map((step, index) => (
                      <AccordionItem value={`item-${index + 1}`} key={index}>
                        <AccordionTrigger>
                          <div className="flex items-center gap-4">
                              <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-primary text-primary font-bold">
                                  {index + 1}
                              </div>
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
            </main>

            <aside className="w-full lg:sticky lg:top-8">
              <InstallationAssistant />
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
