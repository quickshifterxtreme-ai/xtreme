/**
 * @fileoverview This file contains the Genkit flow for converting text to speech.
 * It defines a flow that takes a text input and returns the corresponding audio as a data URI.
 */
'use server';

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';
import wav from 'wav';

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

/**
 * Converts PCM audio data to a WAV file format and returns it as a Base64 encoded string.
 * @param pcmData The PCM audio data as a Buffer.
 * @returns A promise that resolves to the Base64 encoded WAV audio string.
 */
async function toWav(pcmData: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels: 1,
      sampleRate: 24000,
      bitDepth: 16,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', (d) => bufs.push(d));
    writer.on('end', () => {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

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

    // Convert the returned PCM audio data to WAV format.
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(audioBuffer);

    // Return the audio as a data URI.
    return {
      audioSrc: `data:audio/wav;base64,${wavBase64}`,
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
