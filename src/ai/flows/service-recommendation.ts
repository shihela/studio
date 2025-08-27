'use server';

/**
 * @fileOverview Provides service recommendations based on user-stated problems.
 *
 * - recommendService - A function that recommends a service based on the user's problem.
 * - RecommendServiceInput - The input type for the recommendService function.
 * - RecommendServiceOutput - The return type for the recommendService function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendServiceInputSchema = z.object({
  problemDescription: z
    .string()
    .describe('A description of the user\u0027s business problem.'),
});
export type RecommendServiceInput = z.infer<typeof RecommendServiceInputSchema>;

const RecommendServiceOutputSchema = z.object({
  serviceRecommendation: z.string().describe('The recommended service for the user\u0027s problem.'),
  justification: z.string().describe('The justification for the recommended service.'),
});
export type RecommendServiceOutput = z.infer<typeof RecommendServiceOutputSchema>;

export async function recommendService(input: RecommendServiceInput): Promise<RecommendServiceOutput> {
  return recommendServiceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendServicePrompt',
  input: {schema: RecommendServiceInputSchema},
  output: {schema: RecommendServiceOutputSchema},
  prompt: `You are Yukdigitalz Assist, a helpful assistant for Yukdigitalz.com. A user has described their business problem to you, and you need to recommend a service that can help them solve it. You should also provide a brief justification for your recommendation.\n\nProblem Description: {{{problemDescription}}}`,
});

const recommendServiceFlow = ai.defineFlow(
  {
    name: 'recommendServiceFlow',
    inputSchema: RecommendServiceInputSchema,
    outputSchema: RecommendServiceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
