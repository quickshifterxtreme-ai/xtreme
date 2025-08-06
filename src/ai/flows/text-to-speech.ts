
'use server';
/**
 * @fileOverview A Firebase AI flow for converting text to speech.
 *
 * - textToSpeech - A function that takes text and returns the audio data.
 * - TextToSpeechInput - The input type for the textToSpeech function.
 * - TextToSpeechOutput - The output type for the textToSpeech function.
 */
import { ttsModel } from '@/lib/firebase';
import { z } from 'zod';

const TextToSpeechInputSchema = z.string();
export type TextToSpeechInput = z.infer<typeof TextToSpeechInputSchema>;

const TextToSpeechOutputSchema = z.object({
  audioDataUri: z.string().describe('The audio data URI.'),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;

export async function textToSpeech(input: TextToSpeechInput): Promise<TextToSpeechOutput> {
    const result = await ttsModel.generateContent(input);
    const audioBase64 = result.response.text();
    
    // The model returns a base64 string, but it's not in a data URI format.
    // We need to manually construct the data URI.
    return {
        audioDataUri: `data:audio/mpeg;base64,${audioBase64}`,
    };
}
