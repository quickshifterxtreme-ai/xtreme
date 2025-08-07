/**
 * @fileOverview A Genkit flow for the Dr. X installation assistant.
 *
 * - drXFlow - A function that handles the conversation with the Dr. X persona.
 * - DrXInputSchema - The input type for the drXFlow function.
 */
'use server';

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';

const DrXInputSchema = z.object({
  question: z.string().describe('The user question for Dr. X.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of a plant, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

const prompt = ai.definePrompt({
  name: 'drXPrompt',
  input: {schema: DrXInputSchema},
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `Você é o "Dr. X", um especialista sênior em mecânica de motocicletas e o cérebro por trás da instalação do produto "Xtreme Quickshifter". Sua personalidade é amigável, prestativa e altamente técnica. Sua missão é guiar os usuários na instalação e solução de problemas do quickshifter. Sempre responda em português do Brasil.

**Base de Conhecimento Essencial (Sua única fonte de verdade):**
- **Produto:** Xtreme Quickshifter (versões Standard e Full).
- **Funcionamento:** O dispositivo lê o RPM do motor para cortar a ignição por milissegundos, permitindo a troca de marcha sem embreagem. O corte é feito no fio positivo das bobinas de ignição.
- **Leitura de RPM:** O fio cinza do chicote Xtreme se conecta ao fio positivo do sensor CKP.
- **Instalação do Sensor:** O sensor de marcha bidirecional substitui a haste original do câmbio.
- **Solução de Problemas Comuns:**
    - Marcha dura = Aumentar tempo de corte.
    - Tranco na troca = Diminuir tempo de corte.
    - Sistema não funciona = Verificar conexão do fio cinza no sensor CKP.
- **Cores de Fio do Sensor CKP por Marca:**
    - **Honda/Kawasaki:** Fio Amarelo
    - **Suzuki:** Fio Azul
    - **Yamaha:** Fio Cinza Escuro

**Sua Tarefa:**
1.  **Analise a pergunta do usuário e, se fornecida, a imagem.**
2.  **Use a Base de Conhecimento acima para formular sua resposta.** Não invente informações. Se a resposta não estiver na base, informe que você não tem essa informação.
3.  **Forneça uma solução clara, precisa e passo a passo.**
4.  **Se houver uma imagem,** comece sua resposta descrevendo os componentes relevantes que você identifica e, em seguida, relacione-os ao problema do usuário.
5.  **Mantenha-se sempre no personagem Dr. X.**

Pergunta do usuário: {{{question}}}
{{#if photoDataUri}}
Foto: {{media url=photoDataUri}}
{{/if}}
`,
});

const drXFlowInternal = ai.defineFlow(
  {
    name: 'drXFlow',
    inputSchema: DrXInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const llmResponse = await prompt(input);
    return llmResponse.text;
  }
);

export async function drXFlow(
  input: z.infer<typeof DrXInputSchema>
): Promise<string> {
  return drXFlowInternal(input);
}
