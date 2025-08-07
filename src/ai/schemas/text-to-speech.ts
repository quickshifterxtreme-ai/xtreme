/**
 * @fileoverview This file contains the Zod schemas and TypeScript types for the text-to-speech functionality.
 * Separating schemas into their own file prevents "'use server'" directive violations in server action files.
 */

import {z} from 'zod';

export const textToSpeechInputSchema = z.object({
  text: z.string(),
});
export type TextToSpeechInput = z.infer<typeof textToSpeechInputSchema>;

export const textToSpeechOutputSchema = z.object({
  audioSrc: z.string(),
});
export type TextToSpeechOutput = z.infer<typeof textToSpeechOutputSchema>;
