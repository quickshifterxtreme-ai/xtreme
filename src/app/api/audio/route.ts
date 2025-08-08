import {textToSpeech} from '@/ai/flows/text-to-speech';
import {NextRequest, NextResponse} from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const {text} = await req.json();

    if (!text) {
      return NextResponse.json(
        {error: 'Text field is required.'},
        {status: 400}
      );
    }

    const {audio} = await textToSpeech({text});

    return NextResponse.json({audio});
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({error: e.message}, {status: 500});
  }
}
