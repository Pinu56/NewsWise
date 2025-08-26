'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing a news article,
 * including summarization and reliability assessment.
 *
 * - analyzeArticle - A function that takes news article content and returns a summary and reliability score.
 * - AnalyzeArticleInput - The input type for the analyzeArticle function.
 * - AnalyzeArticleOutput - The return type for the analyzeArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeArticleInputSchema = z.object({
  articleContent: z.string().describe('The full content of the news article to be analyzed.'),
});
export type AnalyzeArticleInput = z.infer<typeof AnalyzeArticleInputSchema>;

const AnalyzeArticleOutputSchema = z.object({
    summary: z.string().describe('A concise summary of the news article.'),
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
export type AnalyzeArticleOutput = z.infer<typeof AnalyzeArticleOutputSchema>;

export async function analyzeArticle(
  input: AnalyzeArticleInput
): Promise<AnalyzeArticleOutput> {
  return analyzeArticleFlow(input);
}

const analyzeArticlePrompt = ai.definePrompt({
  name: 'analyzeArticlePrompt',
  input: {schema: AnalyzeArticleInputSchema},
  output: {schema: AnalyzeArticleOutputSchema},
  prompt: `You are an AI expert in news analysis. Analyze the following news article. Provide a concise summary and a reliability score between 0 and 1, where 1 is the most reliable. Explain your reasoning for the given score.\n\nArticle Content: {{{articleContent}}}`,
});

const analyzeArticleFlow = ai.defineFlow(
  {
    name: 'analyzeArticleFlow',
    inputSchema: AnalyzeArticleInputSchema,
    outputSchema: AnalyzeArticleOutputSchema,
  },
  async input => {
    const {output} = await analyzeArticlePrompt(input);
    return output!;
  }
);
