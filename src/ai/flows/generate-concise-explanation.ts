// src/ai/flows/generate-concise-explanation.ts
'use server';

/**
 * @fileOverview Generates a clear and concise explanation of a deep learning concept.
 *
 * - generateConciseExplanation - A function that generates the explanation.
 * - GenerateConciseExplanationInput - The input type for the generateConciseExplanation function.
 * - GenerateConciseExplanationOutput - The return type for the generateConciseExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConciseExplanationInputSchema = z.object({
  concept: z.string().describe('The deep learning concept to explain.'),
});
export type GenerateConciseExplanationInput = z.infer<typeof GenerateConciseExplanationInputSchema>;

const GenerateConciseExplanationOutputSchema = z.object({
  explanation: z.string().describe('A clear and concise explanation of the concept.'),
});
export type GenerateConciseExplanationOutput = z.infer<typeof GenerateConciseExplanationOutputSchema>;

export async function generateConciseExplanation(
  input: GenerateConciseExplanationInput
): Promise<GenerateConciseExplanationOutput> {
  return generateConciseExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConciseExplanationPrompt',
  input: {schema: GenerateConciseExplanationInputSchema},
  output: {schema: GenerateConciseExplanationOutputSchema},
  prompt: `You are an expert in deep learning. Provide a clear and concise explanation of the following concept: {{{concept}}}. Focus on the core ideas and avoid unnecessary jargon.`,
});

const generateConciseExplanationFlow = ai.defineFlow(
  {
    name: 'generateConciseExplanationFlow',
    inputSchema: GenerateConciseExplanationInputSchema,
    outputSchema: GenerateConciseExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
