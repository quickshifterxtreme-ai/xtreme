/**
 * @fileOverview This file defines the Zod schemas and TypeScript types for the text-to-speech functionality.
 *
 * - textToSpeechInputSchema - The Zod schema for the input of the text-to-speech flow.
 * - TextToSpeechInput - The TypeScript type inferred from the input schema.
 * - textToSpeechOutputSchema - The Zod schema for the output of the text-to-speech flow.
 * - TextToSpeechOutput - The TypeScript type inferred from the output schema.
 */

import {z} from 'zod';

// Schema for the input of the text-to-speech flow.
export const textToSpeechInputSchema = z.object({
  text: z.string().describe('The text to be converted to speech.'),
});

// Type for the input of the text-to-speech flow.
export type TextToSpeechInput = z.infer<typeof textToSpeechInputSchema>;

// Schema for the output of the text-to-speech flow.
export const textToSpeechOutputSchema = z.object({
  audio: z
    .string()
    .describe(
      "The generated audio as a data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'"
    ),
});

// Type for the output of the text-to-speech flow.
export type TextToSpeechOutput = z.infer<typeof textToSpeechOutputSchema>;
