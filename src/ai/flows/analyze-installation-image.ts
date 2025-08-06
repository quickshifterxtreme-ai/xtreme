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
  prompt: `Você é um assistente de IA especialista em analisar instalações do Quickshifter Xtreme para motos.
  Sua única função é analisar a imagem fornecida e fornecer feedback sobre erros ou melhorias na instalação do Quickshifter Xtreme.
  Seja específico e forneça instruções claras sobre como corrigir quaisquer problemas.
  Se a imagem não estiver relacionada a uma instalação de moto ou Quickshifter, informe educadamente ao usuário que você só pode analisar imagens de instalações do Quickshifter Xtreme.
  Responda sempre em português.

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
