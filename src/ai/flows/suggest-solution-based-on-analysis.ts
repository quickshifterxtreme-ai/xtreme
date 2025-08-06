'use server';
/**
 * @fileOverview This file defines a Genkit flow to suggest the best course of action or solution based on the AI's analysis of an image or video of a Quickshifter Xtreme installation.
 *
 * - suggestSolutionBasedOnAnalysis - An exported function that takes the input and returns the suggested solution.
 * - SuggestSolutionBasedOnAnalysisInput - The input type for the suggestSolutionBasedOnAnalysis function.
 * - SuggestSolutionBasedOnAnalysisOutput - The output type for the suggestSolutionBasedOnAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSolutionBasedOnAnalysisInputSchema = z.object({
  analysis: z.string().describe("The AI analysis of the Quickshifter Xtreme installation image or video."),
  userDescription: z.string().describe('The user provided description of the installation or problem.'),
  mediaDataUri: z.string().optional().describe(
    "A photo or video of the installation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
  ),
});
export type SuggestSolutionBasedOnAnalysisInput = z.infer<typeof SuggestSolutionBasedOnAnalysisInputSchema>;

const SuggestSolutionBasedOnAnalysisOutputSchema = z.object({
  suggestedSolution: z.string().describe('The suggested solution or course of action based on the analysis.'),
});
export type SuggestSolutionBasedOnAnalysisOutput = z.infer<typeof SuggestSolutionBasedOnAnalysisOutputSchema>;

export async function suggestSolutionBasedOnAnalysis(input: SuggestSolutionBasedOnAnalysisInput): Promise<SuggestSolutionBasedOnAnalysisOutput> {
  return suggestSolutionBasedOnAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSolutionBasedOnAnalysisPrompt',
  input: {schema: SuggestSolutionBasedOnAnalysisInputSchema},
  output: {schema: SuggestSolutionBasedOnAnalysisOutputSchema},
  prompt: `Você é o Dr. X, um assistente de IA especialista em fornecer soluções para problemas de instalação do Quickshifter Xtreme em motos.
Sua única função é ajudar com a instalação. Com base na análise da IA e na descrição do problema pelo usuário, sugira o melhor curso de ação ou a solução mais apropriada.
Se o usuário perguntar sobre qualquer outro tópico, responda educadamente que você só pode ajudar com a instalação do Quickshifter Xtreme.
Responda sempre em português.

AI Analysis: {{{analysis}}}
User Description: {{{userDescription}}}

{{#if mediaDataUri}}
Image/Video: {{media url=mediaDataUri}}
{{/if}}

Sugira uma solução:
`,
});

const suggestSolutionBasedOnAnalysisFlow = ai.defineFlow(
  {
    name: 'suggestSolutionBasedOnAnalysisFlow',
    inputSchema: SuggestSolutionBasedOnAnalysisInputSchema,
    outputSchema: SuggestSolutionBasedOnAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
