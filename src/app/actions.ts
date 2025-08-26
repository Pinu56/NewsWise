'use server';

import { analyzeArticle } from '@/ai/flows/analyze-article';
import { fetchUserNewsFeed } from '@/ai/flows/fetch-user-news-feed';
import { type Article } from '@/lib/types';

interface AiAnalysisResult {
  summary: string;
  reliabilityScore: number;
  reasoning: string;
}

export async function getAiAnalysis(
  articleContent: string
): Promise<AiAnalysisResult | { error: string }> {
  try {
    const result = await analyzeArticle({ articleContent });

    if (!result.summary || result.reliabilityScore === undefined) {
        throw new Error('AI analysis failed to return complete data.');
    }

    return {
      summary: result.summary,
      reliabilityScore: result.reliabilityScore,
      reasoning: result.reasoning,
    };
  } catch (error) {
    console.error('Error in AI analysis:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      error: `Failed to perform AI analysis on the article. Please try again later. Details: ${errorMessage}`,
    };
  }
}


export async function getAiPersonalizedFeed(
  preferredTopics: Article['topic'][] = []
): Promise<Article[] | { error: string }> {
  try {
    const result = await fetchUserNewsFeed({ preferredTopics });
    return result.articles;
  } catch (error) {
    console.error('Error fetching personalized feed:', error);
    return {
      error: 'Failed to fetch your personalized news feed. Please try again later.',
    };
  }
}
