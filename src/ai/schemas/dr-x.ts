/**
 * @fileOverview Defines the data schemas for the Dr. X AI flow.
 */

import {z} from 'zod';

export const DrXInputSchema = z.object({
  question: z.string().describe('The user question for Dr. X.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of the installation, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DrXInput = z.infer<typeof DrXInputSchema>;


export const DrXOutputSchema = z.object({
  text: z.string().describe('The text response from Dr. X.'),
  audio: z
    .string()
    .optional()
    .describe(
      "The generated audio as a data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'."
    ),
});
export type DrXOutput = z.infer<typeof DrXOutputSchema>;
