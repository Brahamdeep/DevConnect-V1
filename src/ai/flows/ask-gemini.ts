// src/ai/flows/ask-gemini.ts
'use server';

/**
 * @fileOverview A flow for answering development-related questions using Gemini.
 *
 * - askGemini - A function that handles the question answering process.
 * - AskGeminiInput - The input type for the askGemini function.
 * - AskGeminiOutput - The return type for the askGemini function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskGeminiInputSchema = z.object({
  query: z.string().describe('The development-related question to ask Gemini.'),
});
export type AskGeminiInput = z.infer<typeof AskGeminiInputSchema>;

const AskGeminiOutputSchema = z.object({
  answer: z.string().describe('The answer to the development-related question.'),
});
export type AskGeminiOutput = z.infer<typeof AskGeminiOutputSchema>;

export async function askGemini(input: AskGeminiInput): Promise<AskGeminiOutput> {
  return askGeminiFlow(input);
}

const askGeminiPrompt = ai.definePrompt({
  name: 'askGeminiPrompt',
  input: {schema: AskGeminiInputSchema},
  output: {schema: AskGeminiOutputSchema},
  prompt: `You are a helpful AI assistant that answers questions related to software development.

  Question: {{{query}}}
  Answer:`, 
});

const askGeminiFlow = ai.defineFlow(
  {
    name: 'askGeminiFlow',
    inputSchema: AskGeminiInputSchema,
    outputSchema: AskGeminiOutputSchema,
  },
  async input => {
    const {output} = await askGeminiPrompt(input);
    return output!;
  }
);
