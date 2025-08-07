/**
 * @fileOverview Defines the data schemas for the text-to-speech AI flow.
 *
 * - textToSpeechInputSchema - The Zod schema for the text-to-speech input.
 * - TextToSpeechInput - The TypeScript type for the text-to-speech input.
 * - textToSpeechOutputSchema - The Zod schema for the text-to-speech output.
 * - TextToSpeechOutput - The TypeScript type for the text-to-speech output.
 */

import {z} from 'zod';

export const textToSpeechInputSchema = z.object({
  text: z.string().describe('The text to be converted to speech.'),
});
export type TextToSpeechInput = z.infer<typeof textToSpeechInputSchema>;

export const textToSpeechOutputSchema = z.object({
  audio: z
    .string()
    .describe(
      "The generated audio as a data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'."
    ),
});
export type TextToSpeechOutput = z.infer<typeof textToSpeechOutputSchema>;
