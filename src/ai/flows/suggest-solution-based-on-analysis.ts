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
  analysis: z.string().describe('The AI analysis of the Quickshifter Xtreme installation image or video.'),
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
  prompt: `You are an AI assistant specializing in providing solutions for Quickshifter Xtreme installation issues. Based on the AI analysis and the user's description of the problem, suggest the best course of action or the most appropriate solution.

AI Analysis: {{{analysis}}}
User Description: {{{userDescription}}}

{{#if mediaDataUri}}
Image/Video: {{media url=mediaDataUri}}
{{/if}}

Suggest a solution:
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
