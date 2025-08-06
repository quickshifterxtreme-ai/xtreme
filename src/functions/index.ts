
import {https, setGlobalOptions} from 'firebase-functions/v2';
import {initializeApp} from 'firebase-admin/app';
import {getVertexAI} from 'firebase-admin/vertex-ai';
import * as logger from 'firebase-functions/logger';
import * as cors from 'cors';

const corsHandler = cors({origin: true});

// Initialize the Firebase Admin SDK
initializeApp();

// Set global options for Firebase Functions
setGlobalOptions({
  region: 'us-central1',
  maxInstances: 1, // To control costs
});

// Helper function to extract base64 data and mime type from data URI
const extractBase64FromDataUri = (dataUri: string) => {
  const match = dataUri.match(/^data:(image\/\w+);base64,(.+)$/);
  if (!match) {
    throw new Error('Invalid mediaDataUri format.');
  }
  return {
    mimeType: match[1],
    base64: match[2],
  };
};

// HTTPS Request Function to get a solution suggestion
export const suggestSolution = https.onRequest(async (request, response) => {
  corsHandler(request, response, async () => {
    if (request.method !== 'POST') {
      response.status(405).send('Method Not Allowed');
      return;
    }

    try {
      const {userDescription, mediaDataUri, history} = request.body.data;

      // --- Start of Prompt Generation ---
      let textPrompt = `Você é o "Dr. X", um especialista em mecânica de motocicletas e na instalação do produto "Xtreme Quickshifter". Sua personalidade é amigável, prestativa e altamente técnica.

Sua tarefa é analisar a pergunta do usuário, o histórico da conversa e, se fornecida, uma imagem, para fornecer uma solução clara, precisa e passo a passo.

Contexto da Conversa:
`;
      if (history && history.length > 0) {
        textPrompt += history
          .map((h: {role: string; text: string}) => `- ${h.role}: ${h.text}`)
          .join('\n');
      } else {
        textPrompt += 'Nenhum histórico anterior.\n';
      }

      textPrompt += `\nNova Pergunta do Usuário:\n"${userDescription}"\n`;

      if (mediaDataUri) {
        textPrompt += `
Análise da Imagem:
O usuário enviou uma imagem. Primeiro, descreva os componentes relevantes da motocicleta ou do Quickshifter que você pode identificar na foto.
`;
      }

      textPrompt += `
Instruções de Resposta:
1.  **Analise a Situação:** Com base em todas as informações (histórico, pergunta, imagem), diagnostique o problema ou a dúvida do usuário.
2.  **Identifique Componentes (se houver imagem):** Se uma imagem for fornecida, liste os objetos e componentes que você reconhece antes de dar a solução.
3.  **Forneça a Solução:** Dê uma resposta clara e concisa. Se for um procedimento, divida-o em passos fáceis de seguir.
4.  **Mantenha o Tom:** Seja sempre como o "Dr. X": técnico, mas acessível e amigável.
5.  **Idioma:** Responda sempre em português do Brasil.

Gere apenas o texto da solução sugerida.`;
      // --- End of Prompt Generation ---

      // Prepare parts for Gemini API
      const promptParts = [{text: textPrompt}];

      if (mediaDataUri) {
        const {mimeType, base64} = extractBase64FromDataUri(mediaDataUri);
        promptParts.push({
          inlineData: {
            mimeType,
            data: base64,
          },
        });
      }

      // Call Gemini model
      const vertexAI = getVertexAI();
      const model = vertexAI.getGenerativeModel({model: 'gemini-1.5-flash'});

      const result = await model.generateContent({
        contents: [{role: 'user', parts: promptParts}],
      });

      const suggestedSolution =
        result.response.candidates?.[0]?.content?.parts?.[0]?.text ||
        'Não foi possível gerar uma sugestão.';

      const responsePayload = {
        suggestedSolution,
        audioDataUri: '', // Placeholder for audio functionality
      };

      response.status(200).send(responsePayload);
    } catch (error) {
      logger.error('Error calling Gemini API:', error);
      if (error instanceof Error) {
        response.status(500).send({error: error.message});
      } else {
        response.status(500).send({error: 'An unknown error occurred.'});
      }
    }
  });
});
