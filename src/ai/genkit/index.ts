
'use server';
import {genkit, type Plugin} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import {firebase} from 'genkit/firebase';

const firebasePlugin = firebase();

export const ai = genkit({
  plugins: [
    googleAI({
      apiVersion: 'v1beta',
    }),
    firebasePlugin,
  ],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});
