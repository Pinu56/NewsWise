'use server';

import { assessArticleReliability } from '@/ai/flows/assess-article-reliability';
import { summarizeArticle } from '@/ai/flows/summarize-article';

interface AiAnalysisResult {
  summary: string;
  reliabilityScore: number;
  reasoning: string;
}

export async function getAiAnalysis(
  articleContent: string
): Promise<AiAnalysisResult | { error: string }> {
  try {
    const [summaryResult, reliabilityResult] = await Promise.all([
      summarizeArticle({ articleContent }),
      assessArticleReliability({ articleContent }),
    ]);

    if (!summaryResult.summary || !reliabilityResult.reliabilityScore) {
        throw new Error('AI analysis failed to return complete data.');
    }

    return {
      summary: summaryResult.summary,
      reliabilityScore: reliabilityResult.reliabilityScore,
      reasoning: reliabilityResult.reasoning,
    };
  } catch (error) {
    console.error('Error in AI analysis:', error);
    return {
      error: 'Failed to perform AI analysis on the article. Please try again later.',
    };
  }
}
