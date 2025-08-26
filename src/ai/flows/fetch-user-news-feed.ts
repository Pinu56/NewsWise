'use server';

/**
 * @fileOverview A news article fetching AI agent that retrieves articles based on user preferences.
 *
 * - fetchUserNewsFeed - A function that fetches news articles based on preferred topics.
 * - FetchUserNewsFeedInput - The input type for the fetchUserNewsFeed function.
 * - FetchUserNewsFeedOutput - The return type for the fetchUserNewsFeed function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { articles } from '@/lib/mock-data';
import { Article } from '@/lib/types';

const ArticleSchema = z.object({
  id: z.string(),
  title: z.string(),
  source: z.string(),
  publicationDate: z.string(),
  imageUrl: z.string(),
  content: z.string(),
  topic: z.enum(['Technology', 'Politics', 'Business', 'Health', 'World']),
});

const FetchUserNewsFeedInputSchema = z.object({
  preferredTopics: z.array(z.string()).describe('A list of topics the user is interested in.'),
});
export type FetchUserNewsFeedInput = z.infer<typeof FetchUserNewsFeedInputSchema>;

const FetchUserNewsFeedOutputSchema = z.object({
  articles: z.array(ArticleSchema).describe('A list of news articles matching the user\'s preferences.'),
});
export type FetchUserNewsFeedOutput = z.infer<typeof FetchUserNewsFeedOutputSchema>;

export async function fetchUserNewsFeed(input: FetchUserNewsFeedInput): Promise<FetchUserNewsFeedOutput> {
  return fetchUserNewsFeedFlow(input);
}

const fetchUserNewsFeedFlow = ai.defineFlow(
  {
    name: 'fetchUserNewsFeedFlow',
    inputSchema: FetchUserNewsFeedInputSchema,
    outputSchema: FetchUserNewsFeedOutputSchema,
  },
  async ({ preferredTopics }) => {
    // In a real application, you might use the topics to query a database or external API.
    // Here, we'll filter the mock data.
    // If no topics are provided, or the array is empty, return all articles.
    const filteredArticles = (preferredTopics && preferredTopics.length > 0)
      ? articles.filter(article => preferredTopics.includes(article.topic))
      : articles;
    
    // We can also add some "AI flair" here by sorting or curating the list.
    // For now, we'll just return the filtered list.
    const sortedArticles = filteredArticles.sort((a, b) => 
        new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()
    );

    return { articles: sortedArticles };
  }
);
