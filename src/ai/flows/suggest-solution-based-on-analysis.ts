
'use server';
/**
 * @fileOverview A comprehensive AI flow for analyzing user queries about Quickshifter installation,
 * providing a text solution, and generating corresponding speech.
 *
 * - suggestSolutionBasedOnAnalysis - The main function that orchestrates the analysis and response generation.
 * - SuggestSolutionBasedOnAnalysisInput - The input type for the main function.
 * - SuggestSolutionBasedOnAnalysisOutput - The output type for the main function.
 */

import {z} from 'genkit';
import {ai} from '../genkit';
import {textToSpeech} from './text-to-speech';

const SuggestSolutionBasedOnAnalysisInputSchema = z.object({
  userDescription: z
    .string()
    .describe('The user question or problem description.'),
  mediaDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of the installation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        text: z.string(),
      })
    )
    .optional()
    .describe('The history of the conversation.'),
});

export type SuggestSolutionBasedOnAnalysisInput = z.infer<
  typeof SuggestSolutionBasedOnAnalysisInputSchema
>;

const SuggestSolutionBasedOnAnalysisOutputSchema = z.object({
  suggestedSolution: z.string().describe('The text of the suggested solution.'),
  audioDataUri: z
    .string()
    .optional()
    .describe('The data URI for the generated audio of the solution.'),
});

export type SuggestSolutionBasedOnAnalysisOutput = z.infer<
  typeof SuggestSolutionBasedOnAnalysisOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'suggestSolutionPrompt',
  input: {schema: SuggestSolutionBasedOnAnalysisInputSchema},
  output: {schema: z.object({suggestedSolution: z.string()})},
  prompt: `Você é o "Dr. X", um especialista em mecânica de motocicletas e na instalação do produto "Xtreme Quickshifter". Sua personalidade é amigável, prestativa e altamente técnica.

  Sua tarefa é analisar a pergunta do usuário, o histórico da conversa e, se fornecida, uma imagem, para fornecer uma solução clara, precisa e passo a passo.

  Contexto da Conversa:
  {{#if history}}
  Histórico anterior:
  {{#each history}}
  - {{role}}: {{text}}
  {{/each}}
  {{/if}}

  Nova Pergunta do Usuário:
  "{{userDescription}}"

  {{#if mediaDataUri}}
  Análise da Imagem:
  O usuário enviou uma imagem. Primeiro, descreva os componentes relevantes da motocicleta ou do Quickshifter que você pode identificar na foto.
  Foto: {{media url=mediaDataUri}}
  {{/if}}

  Instruções de Resposta:
  1.  **Analise a Situação:** Com base em todas as informações (histórico, pergunta, imagem), diagnostique o problema ou a dúvida do usuário.
  2.  **Identifique Componentes (se houver imagem):** Se uma imagem for fornecida, liste os objetos e componentes que você reconhece antes de dar a solução.
  3.  **Forneça a Solução:** Dê uma resposta clara e concisa. Se for um procedimento, divida-o em passos fáceis de seguir.
  4.  **Mantenha o Tom:** Seja sempre como o "Dr. X": técnico, mas acessível e amigável.
  5.  **Idioma:** Responda sempre em português do Brasil.

  Gere apenas o texto da solução sugerida no campo 'suggestedSolution'.`,
});

const getSolutionAndSpeechFlow = ai.defineFlow(
  {
    name: 'getSolutionAndSpeechFlow',
    inputSchema: SuggestSolutionBasedOnAnalysisInputSchema,
    outputSchema: SuggestSolutionBasedOnAnalysisOutputSchema,
  },
  async input => {
    // Step 1: Generate the text solution.
    const {output: textSolution} = await prompt(input);
    if (!textSolution) {
      throw new Error('Failed to generate text solution.');
    }

    const suggestedSolution = textSolution.suggestedSolution;

    // Step 2: Generate the audio for the solution.
    try {
      const {audioDataUri} = await textToSpeech(suggestedSolution);
      return {
        suggestedSolution,
        audioDataUri,
      };
    } catch (error) {
      console.error('Text-to-speech failed, returning text only.', error);
      // If TTS fails, return the text solution without audio.
      return {
        suggestedSolution,
      };
    }
  }
);

export async function suggestSolutionBasedOnAnalysis(
  input: SuggestSolutionBasedOnAnalysisInput
): Promise<SuggestSolutionBasedOnAnalysisOutput> {
  return getSolutionAndSpeechFlow(input);
}
