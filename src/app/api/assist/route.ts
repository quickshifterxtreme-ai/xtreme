
import {NextResponse} from 'next/server';

// This is the URL of your deployed Cloud Function.
const CLOUD_FUNCTION_URL = 'https://us-central1-xtreme-quickshifter-ai-assist.cloudfunctions.net/suggestSolution';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Forward the request from the client to your Cloud Function
    // The body needs to be wrapped in a 'data' object for https.onRequest functions
    // when called from a client SDK, but since we are proxying, we do it manually.
    const gcfResponse = await fetch(CLOUD_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: body }),
    });

    // Check if the request to the Cloud Function was successful
    if (!gcfResponse.ok) {
      const errorText = await gcfResponse.text();
      let errorMessage = `Error from Cloud Function: ${gcfResponse.statusText}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch (e) {
        // Not a JSON error, use the text
        errorMessage = errorText || errorMessage;
      }
       console.error('Error from Cloud Function:', errorMessage);
      return NextResponse.json(
        {error: errorMessage},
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
