
'use server';
import {genkit, type Plugin} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import {firebase} from 'genkit/firebase';

const firebasePlugin = firebase();

const plugins: Plugin<any>[] = [
  googleAI({
    apiVersion: 'v1beta',
  }),
];

if (firebasePlugin) {
  plugins.push(firebasePlugin);
}

export const ai = genkit({
  plugins: plugins,
  flowStateStore: 'firebase',
  traceStore: 'firebase',
  enableTracingAndMetrics: true,
});
