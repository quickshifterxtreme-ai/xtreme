/**
 * @fileoverview This file defines the API route for handling text-to-speech requests.
 * It receives text from the client, invokes the Genkit text-to-speech flow, and returns the generated audio.
 */
'use server';

import {textToSpeech} from '@/ai/flows/text-to-speech';
import {NextRequest, NextResponse} from 'next/server';
import {z} from 'zod';

const textToSpeechInputSchema = z.object({
  text: z.string(),
});

export async function POST(req: NextRequest) {
  // Validate the request body against the input schema.
  const validationResult = textToSpeechInputSchema.safeParse(await req.json());
  if (!validationResult.success) {
    return NextResponse.json(validationResult.error, {status: 400});
  }

  try {
    // Run the text-to-speech flow with the validated input.
    const result = await textToSpeech(validationResult.data);
    return NextResponse.json(result);
  } catch (error: any) {
    // Handle any errors that occur during the flow execution.
    console.error('Error in text-to-speech flow:', error);
    return NextResponse.json(
      {error: error.message || 'Failed to process text-to-speech request.'},
      {status: 500}
    );
  }
}
