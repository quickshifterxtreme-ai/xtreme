/**
 * @fileoverview API route handler for the text-to-speech functionality.
 * This file exposes a POST endpoint that takes text and returns the corresponding audio.
 */

import {textToSpeech} from '@/ai/flows/text-to-speech';
import {NextResponse} from 'next/server';

export async function POST(req: Request) {
  try {
    const {text} = await req.json();

    if (!text) {
      return NextResponse.json(
        {error: 'Text input is required.'},
        {status: 400}
      );
    }

    const result = await textToSpeech({text});

    return NextResponse.json(result);
  } catch (error) {
    console.error('TTS API Error:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return NextResponse.json({error: errorMessage}, {status: 500});
  }
}
