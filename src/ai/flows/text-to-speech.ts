
/**
 * @fileOverview A Genkit flow for converting text to speech using Google's generative AI models.
 *
 * - textToSpeech - A function that handles the text-to-speech conversion process.
 */
'use server';

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {
  TextToSpeechInput,
  textToSpeechInputSchema,
  TextToSpeechOutput,
  textToSpeechOutputSchema,
} from '@/ai/schemas/text-to-speech';
import wav from 'wav';
import { z } from 'zod';

/**
 * Converts PCM audio data to WAV format and returns it as a Base64 string.
 * @param pcmData The raw PCM audio data as a Buffer.
 * @param channels The number of audio channels.
 * @param rate The sample rate of the audio.
 * @param sampleWidth The sample width in bytes.
 * @returns A promise that resolves to the Base64-encoded WAV audio data.
 */
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', (chunk) => bufs.push(chunk));
    writer.on('end', () => resolve(Buffer.concat(bufs).toString('base64')));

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
    const {media} = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            // Corrected voice to a supported male voice for pt-BR
            prebuiltVoiceConfig: {voiceName: 'br-male'},
          },
        },
      },
      prompt: text,
    });

    if (!media) {
      throw new Error('No audio data returned from the AI model.');
    }

    // The audio data is a base64 string within a data URI.
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    const wavBase64 = await toWav(audioBuffer);

    return {
      audio: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);

/**
 * An exported wrapper function that calls the text-to-speech flow.
 * @param input The text to be converted to speech.
 * @returns The generated audio as a data URI.
 */
export async function textToSpeech(
  input: TextToSpeechInput
): Promise<TextToSpeechOutput> {
  return textToSpeechFlow(input);
}
