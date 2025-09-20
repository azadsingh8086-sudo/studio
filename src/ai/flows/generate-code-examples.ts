'use server';

/**
 * @fileOverview Code example generation flow for deep learning concepts.
 *
 * - generateCodeExample - A function that generates code examples for a given deep learning concept.
 * - GenerateCodeExampleInput - The input type for the generateCodeExample function.
 * - GenerateCodeExampleOutput - The return type for the generateCodeExample function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCodeExampleInputSchema = z.object({
  concept: z.string().describe('The deep learning concept to generate a code example for.'),
  language: z.string().describe('The programming language for the code example (e.g., Python, JavaScript).'),
  library: z.string().describe('The deep learning library or framework to use (e.g., TensorFlow, PyTorch).'),
});
export type GenerateCodeExampleInput = z.infer<typeof GenerateCodeExampleInputSchema>;

const GenerateCodeExampleOutputSchema = z.object({
  codeExample: z.string().describe('The generated code example demonstrating the concept.'),
});
export type GenerateCodeExampleOutput = z.infer<typeof GenerateCodeExampleOutputSchema>;

export async function generateCodeExample(input: GenerateCodeExampleInput): Promise<GenerateCodeExampleOutput> {
  return generateCodeExampleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeExamplePrompt',
  input: {schema: GenerateCodeExampleInputSchema},
  output: {schema: GenerateCodeExampleOutputSchema},
  prompt: `You are an expert in deep learning and code generation.

  Generate a code example that demonstrates the use of the following deep learning concept:
  {{concept}}

  The code example should be in the following language:
  {{language}}

  The code example should use the following deep learning library or framework:
  {{library}}

  Make sure the code is runnable, and that the libraries are imported at the beginning of the program. Provide the code example without additional explanations other than comments in the code.
  `,
});

const generateCodeExampleFlow = ai.defineFlow(
  {
    name: 'generateCodeExampleFlow',
    inputSchema: GenerateCodeExampleInputSchema,
    outputSchema: GenerateCodeExampleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
