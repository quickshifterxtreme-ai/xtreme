import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertCircle, Wrench, Zap, Info, Package,cpu, AlertTriangle, Power, Settings, Bike, Tool, Cable } from "lucide-react";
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
          <AccordionItem value="item-8">
            <AccordionTrigger className="text-lg font-bold text-primary">Guia de Instalação: Do Zero ao Xtreme</AccordionTrigger>
            <AccordionContent className="space-y-8 text-muted-foreground">

              {/* ETAPA 1 */}
              <div className="space-y-4 p-4 border-l-4 border-primary rounded-r-lg bg-card/50">
                <h3 className="font-headline text-xl font-bold text-foreground flex items-center gap-2"><span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-mono text-lg">1</span>Preparação e Segurança</h3>
                <p>Esta é a fase mais importante. Uma boa preparação garante uma instalação tranquila e segura.</p>
                
                <div className="flex items-start gap-2">
                  <Bike className="w-6 h-6 mt-1 text-primary shrink-0"/>
                  <div>
                    <h4 className="font-semibold text-foreground">Estacione em Local Seguro:</h4>
                    <p>Coloque a sua moto num local plano e estável, de preferência usando um cavalete central ou um suporte de corrida para garantir que ela não tombe.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Tool className="w-6 h-6 mt-1 text-primary shrink-0"/>
                  <div>
                    <h4 className="font-semibold text-foreground">Reúna as Ferramentas:</h4>
                    <p>Tenha em mãos as ferramentas básicas: chaves Allen, chaves de boca ou soquetes, alicates e um multímetro (essencial para alguns modelos).</p>
                  </div>
                </div>
                
                <div className="p-3 bg-destructive/10 border-l-4 border-destructive text-destructive-foreground rounded-r-md">
                  <p className="flex items-start gap-2"><AlertTriangle className="w-6 h-6 mt-0.5 shrink-0" /> <span><strong>Segurança Primeiro: Desligue a Bateria!</strong> Antes de tocar em qualquer fio, desconecte o terminal <strong>negativo (-)</strong> da bateria da sua moto. Isto previne curtos-circuitos que podem danificar componentes eletrónicos caros.</span></p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground">Acesso aos Componentes:</h4>
                  <p>Para aceder aos locais de instalação, você precisará de remover algumas peças. Com calma, remova:</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    <li>Banco do piloto e do passageiro.</li>
                    <li>Tanque de combustível (consulte o manual da sua moto para o procedimento correto).</li>
                    <li>Caixa do filtro de ar (se necessário para alcançar as bobinas de ignição).</li>
                  </ul>
                  <p className="mt-2 text-sm"><strong>Dica:</strong> Guarde os parafusos e peças pequenas em recipientes etiquetados para não se perder na hora de montar.</p>
                </div>
              </div>

              {/* ETAPA 2 */}
              <div className="space-y-4 p-4 border-l-4 border-primary rounded-r-lg bg-card/50">
                <h3 className="font-headline text-xl font-bold text-foreground flex items-center gap-2"><span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-mono text-lg">2</span>Instalando o Cérebro: A Central Xtreme</h3>
                 <p>A central é o cérebro do sistema. Ela processa a informação e comanda o corte de ignição.</p>
                <div className="flex flex-col items-center gap-4 md:flex-row">
                    <div className="flex-1">
                        <h4 className="font-semibold text-foreground">Escolha do Local:</h4>
                        <p>Encontre um local seguro para fixar a central. O ideal é debaixo do banco do passageiro, longe de calor excessivo e da água. Use a fita de velcro dupla-face fornecida para a fixar.</p>
                        <h4 className="font-semibold text-foreground mt-4">O que é a Central?</h4>
                        <p>É um pequeno computador que lê a rotação do motor e o sinal do sensor de marcha. Com base nisso, ele corta a energia das velas por uma fração de segundo, aliviando a carga na caixa de velocidades e permitindo que a próxima marcha engate suavemente.</p>
                    </div>
                    <Image
                      src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Central%20quickshifter%20Xtreme.jpg?alt=media&token=286cfcd2-f50a-4699-a8dd-bab70a07ce93"
                      alt="Central quickshifter Xtreme"
                      width={200}
                      height={150}
                      className="rounded-lg border border-border shadow-md"
                      data-ai-hint="electronic module"
                    />
                </div>
              </div>

              {/* ETAPA 3 */}
              <div className="space-y-4 p-4 border-l-4 border-primary rounded-r-lg bg-card/50">
                <h3 className="font-headline text-xl font-bold text-foreground flex items-center gap-2"><span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-mono text-lg">3</span>Conectando o Sistema Nervoso: O Chicote</h3>
                <p>O chicote é como o sistema nervoso, ligando o cérebro (central) aos músculos (bobinas) e aos sentidos (sensores).</p>
                
                <div className="flex flex-col items-center gap-4">
                  <Image
                    src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Chicote%20principal%20quickshifter%20Xtreme.jpg?alt=media&token=7f5a4102-8caf-4423-99fc-7c67e52e13b8"
                    alt="Chicote principal quickshifter Xtreme"
                    width={300}
                    height={200}
                    className="rounded-lg border border-border shadow-md"
                    data-ai-hint="main wiring harness"
                  />
                  <p className="text-sm text-center">Este é o seu chicote principal. Ele tem vários conectores que vamos ligar agora.</p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground flex items-center gap-2"><Cable className="w-5 h-5 text-primary"/>Conexão com as Bobinas de Ignição</h4>
                  <p>As bobinas transformam a baixa voltagem da bateria em alta voltagem para criar a faísca nas velas. É aqui que o "corte" acontece.</p>
                  <p className="mt-2">Localize as bobinas da sua moto (geralmente em cima do motor). Desconecte os conectores originais e insira os conectores do chicote Xtreme. Eles são "plug-and-play", ou seja, só encaixam da maneira certa. Use o chicote correspondente à sua moto (ex: Chicote Full para 4 cilindros).</p>
                   <div className="mt-2 p-3 bg-destructive/10 border-l-4 border-destructive text-destructive-foreground rounded-r-md">
                     <p className="flex items-start gap-2"><AlertTriangle className="w-6 h-6 mt-0.5 shrink-0" /> <span><strong>ATENÇÃO MÁXIMA - RISCO DE DANO PERMANENTE:</strong> Em motos com bobinas simples (um fio por bobina), é <strong>obrigatório</strong> usar um multímetro para identificar qual é o fio positivo (+). Conectar no fio errado pode <strong>queimar a ECU (o computador central da moto)</strong>. Se não souber fazer isto, peça ajuda a um profissional.</span></p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground flex items-center gap-2"><Power className="w-5 h-5 text-primary"/>Conexão de Alimentação</h4>
                  <p>O chicote precisa de energia para funcionar. Passe o fio preto com o terminal em anel até à bateria e conecte-o ao polo <strong>negativo (-)</strong>. O fio vermelho deve ser ligado a uma fonte de 12V que só é ativada quando a chave da moto está ligada (pós-chave). Um bom local é o fio de alimentação da luz de presença traseira.</p>
                </div>
              </div>

               {/* ETAPA 4 */}
              <div className="space-y-4 p-4 border-l-4 border-primary rounded-r-lg bg-card/50">
                <h3 className="font-headline text-xl font-bold text-foreground flex items-center gap-2"><span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-mono text-lg">4</span>Leitura de RPM: O Pulso do Motor</h3>
                <p>Para o quickshifter saber a hora certa de cortar, ele precisa de saber a que velocidade o motor está a girar (RPM). Esta informação vem do Sensor de Posição do Virabrequim (CKP).</p>

                <p>Localize o sensor CKP na sua moto (consulte o manual se necessário). Você precisa de conectar o <strong>fio cinza</strong> do chicote Xtreme ao fio de sinal <strong>positivo (+)</strong> deste sensor.</p>

                <div className="p-3 bg-accent/20 border-l-4 border-accent text-accent-foreground rounded-r-md">
                  <p className="flex items-start gap-2"><Info className="w-5 h-5 mt-0.5 shrink-0" /> <span><strong>Guia de Cores do Fio do Sensor CKP:</strong> Para facilitar, aqui estão as cores mais comuns. Confirme sempre que possível.</span></p>
                   <ul className="list-disc list-inside mt-2 space-y-1 font-semibold">
                    <li><strong>Honda / Kawasaki:</strong> Fio Amarelo</li>
                    <li><strong>Suzuki:</strong> Fio Azul</li>
                    <li><strong>Yamaha:</strong> Fio Cinza Escuro</li>
                  </ul>
                </div>
                <p>Use o conector "vampiro" vermelho fornecido para fazer esta ligação sem precisar de cortar o fio original. Uma conexão mal feita aqui é a principal causa de o sistema não funcionar.</p>
              </div>

               {/* ETAPA 5 */}
              <div className="space-y-4 p-4 border-l-4 border-primary rounded-r-lg bg-card/50">
                <h3 className="font-headline text-xl font-bold text-foreground flex items-center gap-2"><span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-mono text-lg">5</span>O Toque Final: O Sensor de Marcha</h3>
                <p>Este sensor informa a central de que você está a acionar o pedal de câmbio. É a peça que sente a sua intenção de trocar de marcha.</p>
                <div className="flex flex-col items-center gap-4 md:flex-row">
                     <Image
                      src="https://firebasestorage.googleapis.com/v0/b/xtreme-quickshifter-ai-assist.firebasestorage.app/o/Sensor%20quickshifter%20Xtreme.jpg?alt=media&token=151917e5-aea2-4bf6-b843-cb76a9164bde"
                      alt="Sensor quickshifter Xtreme"
                      width={200}
                      height={150}
                      className="rounded-lg border border-border shadow-md"
                      data-ai-hint="shift sensor"
                    />
                    <div className="flex-1">
                        <p>Remova a haste de metal original que liga o seu pedal de câmbio à caixa de velocidades. Instale o <strong>Sensor Xtreme</strong> no seu lugar. Ele é bidirecional, o que significa que funciona tanto para subir quanto para descer marchas.</p>
                        <p className="mt-2">Use as porcas e contraporcas fornecidas para ajustar o comprimento, de modo que o pedal de câmbio fique numa altura confortável para você.</p>
                        <p className="mt-2">Passe o fio do sensor de forma segura até à central e conecte-o.</p>
                    </div>
                </div>
                 <div className="mt-4 p-3 bg-destructive/10 border-l-4 border-destructive text-destructive-foreground rounded-r-md">
                     <p className="flex items-start gap-2"><AlertTriangle className="w-6 h-6 mt-0.5 shrink-0" /> <span><strong>Cuidado:</strong> Não aperte abraçadeiras de nylon ("enforca-gato") no eixo móvel (a parte que se move) do sensor. Isso irá danificá-lo e impedir o seu funcionamento.</span></p>
                  </div>
              </div>

               {/* ETAPA 6 */}
              <div className="space-y-4 p-4 border-l-4 border-primary rounded-r-lg bg-card/50">
                <h3 className="font-headline text-xl font-bold text-foreground flex items-center gap-2"><span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-mono text-lg">6</span>Verificação e Configuração</h3>
                <p>Chegou a hora da verdade!</p>

                <ol className="list-decimal list-inside space-y-2">
                  <li><strong>Organize os Fios:</strong> Antes de fechar tudo, organize os fios e prenda-os com abraçadeiras de nylon, longe de partes quentes (como o motor e o escape) ou móveis (como a corrente).</li>
                  <li><strong>Reconecte a Bateria:</strong> Conecte novamente o terminal negativo (-) da bateria.</li>
                  <li><strong>Ligue a Moto:</strong> Ligue a ignição e depois o motor. Verifique se não há luzes de erro no painel.</li>
                   <li><strong>Conecte-se via Bluetooth:</strong> Abra o aplicativo Xtreme no seu smartphone e conecte-se à central.</li>
                  <li><strong>Configure os Tempos de Corte:</strong> Comece com os tempos de corte padrão. Dê uma volta com a moto e ajuste conforme necessário (veja a secção de Solução de Problemas).</li>
                  <li><strong>Remonte a Moto:</strong> Se tudo estiver a funcionar, pode reinstalar a caixa de ar, o tanque e os bancos.</li>
                </ol>

                <p className="font-bold text-center text-foreground text-lg mt-6">Parabéns, você instalou o seu Xtreme Quickshifter!</p>

              </div>

            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-semibold">Solução de Problemas</AccordionTrigger>
            <AccordionContent className="space-y-4 text-muted-foreground">
              <div>
                  <h4 className="font-semibold text-foreground">Marcha dura ou pesada:</h4>
                  <p>O tempo de corte está muito baixo. Aumente-o na faixa de RPM correspondente através do aplicativo.</p>
              </div>
               <div>
                  <h4 className="font-semibold text-foreground">Trancos na troca:</h4>
                  <p>O tempo de corte está muito alto. Diminua-o através do aplicativo.</p>
              </div>
              <div>
                  <h4 className="font-semibold text-foreground">Sistema não funciona:</h4>
                  <p>A causa mais comum é uma má conexão do fio cinza com o sensor CKP. Verifique se o clipe está bem fixado e a fazer contacto. Sem a leitura de RPM, o sistema não ativa o corte.</p>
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
                 <p className="flex items-start gap-2"><Zap className="w-5 h-5 mt-0.5 shrink-0" /> <span>Ligar a moto com sensores desconectados pode acender a luz de injeção. Se isso acontecer, basta reconectar tudo e a luz deverá apagar-se após alguns ciclos de funcionamento.</span></p>
               </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
};

export default InstallationGuide;
