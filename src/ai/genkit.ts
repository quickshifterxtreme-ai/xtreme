/**
 * @fileoverview This file initializes the Genkit AI plugin with the Google AI provider.
 * It configures the Genkit instance to use the Gemini 1.5 Flash model by default and exports the configured AI instance.
 */
'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI({
      apiVersion: 'v1beta',
    }),
  ],
});
