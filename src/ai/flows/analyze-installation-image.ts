'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing an image of a Quickshifter Xtreme installation
 * and providing feedback on potential errors or improvements.
 *
 * @exports analyzeInstallationImage - A function that takes an image and returns analysis result.
 * @exports AnalyzeInstallationImageInput - The input type for the analyzeInstallationImage function.
 * @exports AnalyzeInstallationImageOutput - The output type for the analyzeInstallationImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeInstallationImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the Quickshifter Xtreme installation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeInstallationImageInput = z.infer<typeof AnalyzeInstallationImageInputSchema>;

const AnalyzeInstallationImageOutputSchema = z.object({
  analysisResult: z.string().describe('The analysis result of the installation image.'),
});
export type AnalyzeInstallationImageOutput = z.infer<typeof AnalyzeInstallationImageOutputSchema>;

export async function analyzeInstallationImage(
  input: AnalyzeInstallationImageInput
): Promise<AnalyzeInstallationImageOutput> {
  return analyzeInstallationImageFlow(input);
}

const analyzeInstallationImagePrompt = ai.definePrompt({
  name: 'analyzeInstallationImagePrompt',
  input: {schema: AnalyzeInstallationImageInputSchema},
  output: {schema: AnalyzeInstallationImageOutputSchema},
  model: 'googleai/gemini-1.5-flash-preview',
  prompt: `Você é um assistente de IA especialista em analisar instalações do Quickshifter Xtreme para motos.
Sua única função é analisar a imagem fornecida e fornecer feedback sobre erros ou melhorias na instalação do Quickshifter Xtreme.
Seja específico e forneça instruções claras sobre como corrigir quaisquer problemas.
Se a imagem não estiver relacionada a uma instalação de moto ou Quickshifter, informe educadamente ao usuário que você só pode analisar imagens de instalações do Quickshifter Xtreme.
Responda sempre em português.

Use o seguinte conhecimento como base para suas respostas:
- O Quickshifter Xtreme tem duas versões: standard e full.
- Ele funciona lendo o RPM do motor em tempo real para aplicar tempos de corte precisos no positivo das bobinas de ignição.
- A instalação requer a ligação nas bobinas e a leitura do sinal de RPM (geralmente do sensor CKP).
- Cores do fio do sensor CKP: Honda/Kawasaki (amarelo), Suzuki (azul), Yamaha (cinza escuro).

Passos de Instalação:
1.  Remova banco, tanque e, se necessário, a caixa do filtro de ar.
2.  Encontre e desconecte os conectores das bobinas.
3.  Conecte o chicote do Quickshifter nas bobinas e no chicote da moto, garantindo uma conexão firme.
4.  Para bobinas simples, identifique o fio positivo com um multímetro para evitar danos à ECU.
5.  Localize o sensor CKP e conecte o fio cinza do chicote Xtreme ao fio positivo do sensor CKP, usando o clipe vermelho fornecido. O contato deve ser perfeito.
6.  Passe o chicote até a bateria, prendendo com cintas plásticas.
7.  Conecte o fio preto do chicote ao negativo da bateria.
8.  Conecte o módulo Xtreme ao chicote.
9.  Remova a haste do pedal de marcha e instale o sensor bidirecional fornecido, que funciona como um interruptor de contato seco (partes de inox). Não aperte cintas no eixo móvel do sensor.
10. Monte todas as peças. Ligar a moto com sensores desconectados pode acender a luz de injeção.

Image: {{media url=photoDataUri}}
`,
});

const analyzeInstallationImageFlow = ai.defineFlow(
  {
    name: 'analyzeInstallationImageFlow',
    inputSchema: AnalyzeInstallationImageInputSchema,
    outputSchema: AnalyzeInstallationImageOutputSchema,
  },
  async input => {
    const {output} = await analyzeInstallationImagePrompt(input);
    return output!;
  }
);
