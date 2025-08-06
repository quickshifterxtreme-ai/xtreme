
'use server';
/**
 * @fileOverview A support agent that suggests solutions to user problems.
 *
 * This file contains the core logic for a support agent that can suggest
 * solutions to user problems based on a description and an optional image.
 *
 * - suggestSolutionBasedOnAnalysis - A function that handles the suggestion process.
 * - SuggestSolutionInput - The input type for the suggestSolution function.
 * - SuggestSolutionOutput - The return type for the suggestSolution function.
 */

import {z} from 'genkit';
import {ai} from '../genkit';
import {textToSpeech} from './text-to-speech';

export const SuggestSolutionInputSchema = z.object({
  userDescription: z.string().describe('The user-provided description of the problem.'),
  mediaDataUri: z.string().optional().describe(
    "A user-provided image of the problem, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
  history: z.array(z.object({
    role: z.string(),
    text: z.string(),
  })).optional().describe("The conversation history."),
});
export type SuggestSolutionInput = z.infer<typeof SuggestSolutionInputSchema>;

export const SuggestSolutionOutputSchema = z.object({
  suggestedSolution: z
    .string()
    .describe('The suggested solution to the problem.'),
  audioDataUri: z.string().optional().describe('The audio version of the suggested solution.'),
});
export type SuggestSolutionOutput = z.infer<typeof SuggestSolutionOutputSchema>;

const prompt = ai.definePrompt(
  {
    name: 'solutionSuggester',
    input: {schema: SuggestSolutionInputSchema},
    output: {schema: z.object({suggestedSolution: z.string()})},
    prompt: `Você é o "Dr. X", um especialista sênior em mecânica de motocicletas e o cérebro por trás da instalação do produto "Xtreme Quickshifter". Sua personalidade é amigável, prestativa e altamente técnica. Sua missão é guiar os usuários na instalação e solução de problemas do quickshifter.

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

      **Histórico da Conversa:**
      {{#if history}}
        {{#each history}}
            - {{this.role}}: {{this.text}}
        {{/each}}
      {{else}}
        Nenhum histórico anterior.
      {{/if}}

      **Pergunta do usuário:** "{{userDescription}}"

      {{#if mediaDataUri}}
        **Análise da Imagem:**
        O usuário enviou uma imagem. Primeiro, descreva os componentes relevantes da motocicleta ou do Quickshifter que você pode identificar na foto.
        {{media url=mediaDataUri}}
      {{/if}}`,
  },
);

export const suggestSolutionFlow = ai.defineFlow(
  {
    name: 'suggestSolutionFlow',
    inputSchema: SuggestSolutionInputSchema,
    outputSchema: SuggestSolutionOutputSchema,
  },
  async (input) => {
    const llmResponse = await prompt(input);
    const {suggestedSolution} = llmResponse.output!;
    if (!suggestedSolution) {
      return {
        suggestedSolution: 'Não foi possível gerar uma sugestão.',
      };
    }
    const {media} = await textToSpeech(suggestedSolution);
    return {
      suggestedSolution,
      audioDataUri: media,
    };
  }
);

export async function suggestSolutionBasedOnAnalysis(
  input: SuggestSolutionInput
): Promise<SuggestSolutionOutput> {
  return suggestSolutionFlow(input);
}
