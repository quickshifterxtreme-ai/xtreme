/**
 * @fileoverview This file contains the Genkit flow for converting text to speech.
 * It defines a flow that takes a text input and returns the corresponding audio as a data URI.
 */
'use server';

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

// Define the input schema for the text-to-speech flow.
export const textToSpeechInputSchema = z.object({
  text: z.string(),
});
export type TextToSpeechInput = z.infer<typeof textToSpeechInputSchema>;

// Define the output schema for the text-to-speech flow.
export const textToSpeechOutputSchema = z.object({
  audioSrc: z.string(),
});
export type TextToSpeechOutput = z.infer<typeof textToSpeechOutputSchema>;

const textToSpeechFlow = ai.defineFlow(
  {
    name: 'textToSpeechFlow',
    inputSchema: textToSpeechInputSchema,
    outputSchema: textToSpeechOutputSchema,
  },
  async ({text}) => {
    // Generate the audio content using the specified TTS model.
    const {media} = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: text,
    });

    if (!media?.url) {
      throw new Error('No audio content returned from the API.');
    }

    // Return the audio as a data URI. The API returns MP3 audio in a base64-encoded data URI.
    return {
      audioSrc: media.url,
    };
  }
);

/**
 * Wrapper function to invoke the text-to-speech flow.
 * @param input The text to convert to speech.
 * @returns A promise that resolves to the audio source as a data URI.
 */
export async function textToSpeech(
  input: TextToSpeechInput
): Promise<TextToSpeechOutput> {
  return textToSpeechFlow(input);
}
