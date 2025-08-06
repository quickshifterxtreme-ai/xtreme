
import {NextResponse} from 'next/server';

// This is the URL of your deployed Cloud Function.
const CLOUD_FUNCTION_URL = 'https://us-central1-xtreme-quickshifter-ai-assist.cloudfunctions.net/suggestSolution';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Forward the request from the client to your Cloud Function
    const gcfResponse = await fetch(CLOUD_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    // Check if the request to the Cloud Function was successful
    if (!gcfResponse.ok) {
      const errorText = await gcfResponse.text();
      console.error('Error from Cloud Function:', errorText);
      return NextResponse.json(
        {error: `Error from Cloud Function: ${gcfResponse.statusText}`},
        {status: gcfResponse.status}
      );
    }

    // Parse the JSON response from the Cloud Function
    const data = await gcfResponse.json();

    // Send the response back to the client
    return NextResponse.json(data);

  } catch (error) {
    console.error('Error in proxy API route:', error);
    if (error instanceof Error) {
        return NextResponse.json({error: error.message}, {status: 500});
    }
    return NextResponse.json({error: 'An unknown error occurred in the proxy.' }, {status: 500});
  }
}
