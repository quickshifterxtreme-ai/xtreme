
import { suggestSolutionBasedOnAnalysis } from '@/ai/flows/suggest-solution-based-on-analysis';
import {NextResponse} from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = await suggestSolutionBasedOnAnalysis(body);

    return NextResponse.json(result);

  } catch (error) {
    console.error('Error in proxy API route:', error);
    if (error instanceof Error) {
        return NextResponse.json({error: error.message}, {status: 500});
    }
    return NextResponse.json({error: 'An unknown error occurred in the proxy.' }, {status: 500});
  }
}
