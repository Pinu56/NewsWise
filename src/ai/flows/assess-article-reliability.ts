'use server';

/**
 * @fileOverview This file defines a Genkit flow for assessing the reliability of a news article.
 *
 * - assessArticleReliability -  A function that takes news article content as input and returns a reliability score.
 * - AssessArticleReliabilityInput - The input type for the assessArticleReliability function.
 * - AssessArticleReliabilityOutput - The return type for the assessArticleReliability function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessArticleReliabilityInputSchema = z.object({
  articleContent: z.string().describe('The full content of the news article to be assessed.'),
});
export type AssessArticleReliabilityInput = z.infer<typeof AssessArticleReliabilityInputSchema>;

const AssessArticleReliabilityOutputSchema = z.object({
  reliabilityScore: z
    .number()
    .min(0)
    .max(1)
    .describe(
      'A score between 0 and 1 representing the reliability of the article. 1 is most reliable.'
    ),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the given reliability score.'),
});
export type AssessArticleReliabilityOutput = z.infer<typeof AssessArticleReliabilityOutputSchema>;

export async function assessArticleReliability(
  input: AssessArticleReliabilityInput
): Promise<AssessArticleReliabilityOutput> {
  return assessArticleReliabilityFlow(input);
}

const assessArticleReliabilityPrompt = ai.definePrompt({
  name: 'assessArticleReliabilityPrompt',
  input: {schema: AssessArticleReliabilityInputSchema},
  output: {schema: AssessArticleReliabilityOutputSchema},
  prompt: `You are an AI expert in detecting fake news. Analyze the following news article and provide a reliability score between 0 and 1, where 1 is the most reliable. Explain your reasoning for the given score.\n\nArticle Content: {{{articleContent}}}`,
});

const assessArticleReliabilityFlow = ai.defineFlow(
  {
    name: 'assessArticleReliabilityFlow',
    inputSchema: AssessArticleReliabilityInputSchema,
    outputSchema: AssessArticleReliabilityOutputSchema,
  },
  async input => {
    const {output} = await assessArticleReliabilityPrompt(input);
    return output!;
  }
);
