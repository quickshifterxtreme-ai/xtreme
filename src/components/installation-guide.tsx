import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertCircle, Wrench, Zap, Info, Package,cpu } from "lucide-react";
import Image from "next/image";

const InstallationGuide = () => {
  return (
    <Card className="flex flex-col h-full bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline font-bold text-foreground">
          <Wrench className="w-6 h-6 text-primary" />
          Guia Rápido de Instalação
        </CardTitle>
      </CardHeader>
      <CardContent className="overflow-y-auto">
        <Accordion type="single" collapsible defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-semibold">Princípios de Funcionamento</AccordionTrigger>
            <AccordionContent className="space-y-2 text-muted-foreground">
              <p><strong>Leitura de RPM:</strong> O Quickshifter Xtreme lê o RPM do motor em tempo real para aplicar tempos de corte precisos na ignição.</p>
              <p><strong>Versões:</strong> Standard e Full.</p>
              <p><strong>Corte de Ignição:</strong> O corte é executado no fio positivo das bobinas de ignição.</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger className="text-lg font-semibold">Conteúdo da Embalagem (Standard)</AccordionTrigger>
            <AccordionContent className="space-y-2 text-muted-foreground">
               <div className="flex flex-col items-center">
                <p className="mb-4">Confira o que vem na caixa da versão Xtreme Quickshifter Standard:</p>
                <Image
                  src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Xtreme%20Quickshifter%20Stander.jpg?alt=media&token=5ae221e5-6d19-47ee-b6bb-2d291f4596dc"
                  alt="Conteúdo da embalagem do Xtreme Quickshifter Standard"
                  width={500}
                  height={350}
                  className="rounded-lg border border-border shadow-md"
                  data-ai-hint="product parts"
                />
               </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-6">
            <AccordionTrigger className="text-lg font-semibold">Conteúdo da Embalagem (Full)</AccordionTrigger>
            <AccordionContent className="space-y-2 text-muted-foreground">
               <div className="flex flex-col items-center">
                <p className="mb-4">Confira o que vem na caixa da versão Xtreme Quickshifter Full:</p>
                <Image
                  src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Xtreme%20Quickshifter%20Full%20.jpg?alt=media&token=cc6f42e3-9ef0-43a0-8a18-df3c4bd0f80e"
                  alt="Conteúdo da embalagem do Xtreme Quickshifter Full"
                  width={500}
                  height={350}
                  className="rounded-lg border border-border shadow-md"
                  data-ai-hint="product parts motorcycle"
                />
               </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-7">
            <AccordionTrigger className="text-lg font-semibold"><cpu className="mr-2"/>Componentes Detalhados</AccordionTrigger>
            <AccordionContent className="space-y-6 text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-2 text-center">Central quickshifter Xtreme</h4>
                <div className="flex flex-col items-center">
                  <Image
                    src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Central%20quickshifter%20Xtreme.jpg?alt=media&token=286cfcd2-f50a-4699-a8dd-bab70a07ce93"
                    alt="Central quickshifter Xtreme"
                    width={400}
                    height={300}
                    className="rounded-lg border border-border shadow-md"
                    data-ai-hint="electronic module"
                  />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2 text-center">Chicote Full quickshifter Xtreme</h4>
                <div className="flex flex-col items-center">
                  <Image
                    src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Chicote%20Full%20quickshifter%20Xtreme.jpg?alt=media&token=fd7331be-7c02-4233-b714-fc786b107990"
                    alt="Chicote Full quickshifter Xtreme"
                    width={400}
                    height={300}
                    className="rounded-lg border border-border shadow-md"
                    data-ai-hint="wiring harness"
                  />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2 text-center">Chicote bobina simples quickshifter Xtreme</h4>
                <div className="flex flex-col items-center">
                  <Image
                    src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Chicote%20bobina%20simples%20%20quickshifter%20Xtreme.jpg?alt=media&token=fd5c04d7-a574-472d-ba35-5cf3da10bd0b"
                    alt="Chicote bobina simples quickshifter Xtreme"
                    width={400}
                    height={300}
                    className="rounded-lg border border-border shadow-md"
                    data-ai-hint="wiring harness"
                  />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2 text-center">Chicote principal quickshifter Xtreme</h4>
                <div className="flex flex-col items-center">
                  <Image
                    src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Chicote%20principal%20quickshifter%20Xtreme.jpg?alt=media&token=7f5a4102-8caf-4423-99fc-7c67e52e13b8"
                    alt="Chicote principal quickshifter Xtreme"
                    width={400}
                    height={300}
                    className="rounded-lg border border-border shadow-md"
                    data-ai-hint="main wiring harness"
                  />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2 text-center">Sensor quickshifter Xtreme</h4>
                <div className="flex flex-col items-center">
                  <Image
                    src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Sensor%20quickshifter%20Xtreme.jpg?alt=media&token=151917e5-aea2-4bf6-b843-cb76a9164bde"
                    alt="Sensor quickshifter Xtreme"
                    width={400}
                    height={300}
                    className="rounded-lg border border-border shadow-md"
                    data-ai-hint="shift sensor"
                  />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-semibold">Passos de Instalação</AccordionTrigger>
            <AccordionContent className="space-y-4 text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground mb-2">1. Preparação:</h4>
                <p>Remova o banco, tanque e, se necessário, a caixa do filtro de ar.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">2. Conexão do Chicote:</h4>
                <p>Desconecte os conectores das bobinas e conecte o chicote Xtreme, garantindo uma conexão firme.</p>
                <div className="mt-2 p-3 bg-destructive/10 border-l-4 border-destructive text-destructive-foreground rounded-r-md">
                  <p className="flex items-start gap-2"><AlertCircle className="w-5 h-5 mt-0.5 shrink-0" /> <span><strong>Atenção:</strong> Em bobinas simples, identifique o fio positivo com um multímetro para não danificar a ECU.</span></p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">3. Leitura de RPM (Sensor CKP):</h4>
                <p>Conecte o fio cinza do chicote Xtreme ao fio positivo do sensor CKP usando o clipe vermelho. A conexão deve ser perfeita.</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li><strong>Honda/Kawasaki:</strong> Fio Amarelo</li>
                  <li><strong>Suzuki:</strong> Fio Azul</li>
                  <li><strong>Yamaha:</strong> Fio Cinza Escuro</li>
                </ul>
              </div>
               <div>
                <h4 className="font-semibold text-foreground mb-2">4. Finalização da Fiação:</h4>
                <p>Passe o chicote até a bateria, conecte o fio preto ao polo negativo e, em seguida, conecte o módulo Xtreme.</p>
              </div>
               <div>
                <h4 className="font-semibold text-foreground mb-2">5. Instalação do Sensor de Marcha:</h4>
                <p>Remova a haste original e instale o sensor bidirecional fornecido. Não aperte cintas no eixo móvel do sensor.</p>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-semibold">Solução de Problemas</AccordionTrigger>
            <AccordionContent className="space-y-4 text-muted-foreground">
              <div>
                  <h4 className="font-semibold text-foreground">Marcha dura ou pesada:</h4>
                  <p>O tempo de corte está muito baixo. Aumente-o na faixa de RPM correspondente.</p>
              </div>
               <div>
                  <h4 className="font-semibold text-foreground">Trancos na troca:</h4>
                  <p>O tempo de corte está muito alto. Diminua-o.</p>
              </div>
              <div>
                  <h4 className="font-semibold text-foreground">Sistema não funciona:</h4>
                  <p>Verifique a conexão do fio cinza com o sensor CKP. Sem leitura de RPM, o sistema não ativa.</p>
              </div>
            </AccordionContent>
          </AccordionItem>
           <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-semibold">Informações Importantes</AccordionTrigger>
            <AccordionContent className="space-y-4 text-muted-foreground">
               <div className="p-3 bg-accent/20 border-l-4 border-accent text-accent-foreground rounded-r-md">
                 <p className="flex items-start gap-2"><Info className="w-5 h-5 mt-0.5 shrink-0" /> <span>Use sempre o chicote específico para o modelo e marca da sua moto para evitar danos à ECU.</span></p>
               </div>
                <div className="p-3 bg-accent/20 border-l-4 border-accent text-accent-foreground rounded-r-md">
                 <p className="flex items-start gap-2"><Zap className="w-5 h-5 mt-0.5 shrink-0" /> <span>Ligar a moto com sensores desconectados pode acender a luz de injeção.</span></p>
               </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
};

export default InstallationGuide;
