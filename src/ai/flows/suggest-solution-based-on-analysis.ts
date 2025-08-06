'use server';
/**
 * @fileOverview This file defines a Genkit flow to suggest the best course of action or solution based on the AI's analysis of an image or video of a Quickshifter Xtreme installation.
 * It also converts the suggested solution to speech.
 *
 * - suggestSolutionBasedOnAnalysis - An exported function that takes the input and returns the suggested solution and its audio.
 * - SuggestSolutionBasedOnAnalysisInput - The input type for the suggestSolutionBasedOnAnalysis function.
 * - SuggestSolutionBasedOnAnalysisOutput - The output type for the suggestSolutionBasedOnAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';
import {googleAI} from '@genkit-ai/googleai';


const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  text: z.string(),
});

const SuggestSolutionBasedOnAnalysisInputSchema = z.object({
  analysis: z.string().describe("The AI analysis of the Quickshifter Xtreme installation image or video."),
  userDescription: z.string().describe('The user provided description of the installation or problem.'),
  mediaDataUri: z.string().optional().describe(
    "A photo or video of the installation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
  history: z.array(MessageSchema).optional().describe('The conversation history.'),
});
export type SuggestSolutionBasedOnAnalysisInput = z.infer<typeof SuggestSolutionBasedOnAnalysisInputSchema>;

const SuggestSolutionBasedOnAnalysisOutputSchema = z.object({
  suggestedSolution: z.string().describe('The suggested solution or course of action based on the analysis.'),
  imageUrl: z.string().optional().describe('An optional URL of an image to illustrate the response.'),
  audioDataUri: z.string().describe('The audio data URI of the suggested solution.'),
});
export type SuggestSolutionBasedOnAnalysisOutput = z.infer<typeof SuggestSolutionBasedOnAnalysisOutputSchema>;

export async function suggestSolutionBasedOnAnalysis(input: SuggestSolutionBasedOnAnalysisInput): Promise<SuggestSolutionBasedOnAnalysisOutput> {
  return suggestSolutionBasedOnAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSolutionBasedOnAnalysisPrompt',
  input: {schema: SuggestSolutionBasedOnAnalysisInputSchema},
  output: {schema: z.object({
    suggestedSolution: z.string().describe('The suggested solution or course of action based on the analysis.'),
    imageUrl: z.string().optional().describe('An optional URL of an image to illustrate the response.'),
  })},
  model: 'googleai/gemini-1.5-pro-latest',
  prompt: `Você é o Dr. X, um assistente de IA especialista em fornecer soluções para problemas de instalação do Quickshifter Xtreme em motos.
Sua única função é ajudar com a instalação. Com base na análise da IA, na descrição do problema pelo usuário e no histórico da conversa, sugira o melhor curso de ação ou a solução mais apropriada.
Lembre-se do que foi dito anteriormente para fornecer respostas contextuais e não pedir informações que já foram fornecidas.
Se o usuário perguntar sobre qualquer outro tópico, responda educadamente que você só pode ajudar com a instalação do Quickshifter Xtreme.
Quando apropriado, como ao descrever uma peça específica, forneça a URL de uma imagem para ilustrar a resposta. Você pode usar URLs de placeholder como 'https://placehold.co/600x400.png'.
Responda sempre em português.

Base de Conhecimento do Quickshifter Xtreme:

1.  **Princípio de Funcionamento:**
    *   O sistema lê o RPM do motor em tempo real para aplicar o tempo de corte exato.
    *   O corte de ignição é feito no fio positivo das bobinas.
    *   Tempos de corte variam com o RPM para trocas de marcha suaves e eficientes.
    *   Padrão de fábrica: 80ms (3-5k RPM), 75ms (5-7k RPM), 70ms (7-9k RPM), 65ms (9-11k RPM), 60ms (11-13k RPM), 55ms (acima de 13k RPM).
    *   O sistema só funciona com a leitura de RPM ativa.

2.  **Instalação:**
    *   **Fiação:** Conectar chicote nas bobinas, fio cinza no positivo do sensor CKP (pulso), fio preto no negativo da bateria.
    *   **Cores do fio do sensor CKP:** Honda/Kawasaki: amarelo; Suzuki: azul; Yamaha: cinza escuro.
    *   **Importante:** Usar um multímetro para confirmar o fio positivo das bobinas, especialmente em bobinas simples, para não queimar a ECU.
    *   **Conexão do sinal de RPM:** Usar o clipe vermelho para unir o fio cinza do chicote ao fio do CKP. A conexão deve ser perfeita.
    *   **Sensor de Marcha:** É bidirecional, robusto (contato seco de inox) e não deve ter cintas plásticas em seu eixo móvel.

3.  **Solução de Problemas:**
    *   **Marcha dura ou pesada para engatar:** O tempo de corte está muito baixo na faixa de RPM em que o problema ocorre. Aumente o tempo de corte.
    *   **Trancos na troca de marcha:** O tempo de corte está muito alto. Diminua o tempo de corte.
    *   **Sistema não funciona:** Verifique a conexão do fio de leitura de RPM (fio cinza no sensor CKP). Sem leitura de RPM, o sistema não ativa nenhuma função.
    *   **Luz de injeção acesa após instalação:** Pode ter ocorrido ao ligar a chave da moto com algum sensor desconectado. Necessário apagar com scanner. Não é um defeito do quickshifter.

4.  **Advertências Importantes:**
    *   Use o chicote específico para o modelo e montadora da moto. Usar um chicote de outra marca/modelo pode danificar a ECU, pois o lado do fio positivo na bobina pode ser diferente.
    *   Ao adquirir um produto usado, certifique-se de que é para a sua moto.
    *   O sistema se alimenta com 12V do fio amarelo do chicote (que vem do pós-chave da moto) e envia o sinal para as bobinas pelo fio azul.

{{#if history}}
Histórico da Conversa:
{{#each history}}
- {{role}}: {{text}}
{{/each}}
{{/if}}

AI Analysis: {{{analysis}}}
User Description: {{{userDescription}}}

{{#if mediaDataUri}}
Image/Video: {{media url=mediaDataUri}}
{{/if}}

Sugira uma solução com base no conhecimento acima e no histórico da conversa:
`,
});

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const suggestSolutionBasedOnAnalysisFlow = ai.defineFlow(
  {
    name: 'suggestSolutionBasedOnAnalysisFlow',
    inputSchema: SuggestSolutionBasedOnAnalysisInputSchema,
    outputSchema: SuggestSolutionBasedOnAnalysisOutputSchema,
  },
  async (input) => {
    const textResponse = await prompt(input);
    const suggestedSolution = textResponse.output?.suggestedSolution;
    const imageUrl = textResponse.output?.imageUrl;

    if (!suggestedSolution) {
      throw new Error('No solution suggested.');
    }

    const audioResponse = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO', 'TEXT'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: 'Algenib',
            },
          },
        },
      },
      prompt: suggestedSolution,
    });
    
    const audioMedia = audioResponse.media;
    if (!audioMedia) {
      throw new Error('no media returned');
    }

    const audioBuffer = Buffer.from(
      audioMedia.url.substring(audioMedia.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(audioBuffer);

    return {
      suggestedSolution: suggestedSolution,
      imageUrl: imageUrl,
      audioDataUri: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);
