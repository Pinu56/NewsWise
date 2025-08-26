'use client';

import { useState, useEffect } from 'react';
import { articles as mockArticles } from '@/lib/mock-data';
import { ArticleCard } from '@/components/article-card';
import useLocalStorage from '@/hooks/use-local-storage';
import { type Article } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function SavedArticlesPage() {
  const [savedArticleIds, setSavedArticleIds] = useLocalStorage<string[]>('saved-articles', []);
  const [savedArticles, setSavedArticles] = useState<Article[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  useEffect(() => {
    if (isMounted) {
        const filtered = mockArticles.filter(article => savedArticleIds.includes(article.id));
        setSavedArticles(filtered);
    }
  }, [savedArticleIds, isMounted]);

  const toggleSaveArticle = (articleId: string) => {
    setSavedArticleIds(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };
  
  if (!isMounted) {
      return (
        <div className="flex flex-col h-full">
            <header className="p-4 border-b">
                <h1 className="text-3xl font-bold font-headline">Saved Articles</h1>
                <p className="text-muted-foreground">Your collection of articles to read later.</p>
            </header>
            <div className="flex-1 overflow-y-auto p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex flex-col space-y-3">
                    <Skeleton className="h-[160px] w-full rounded-xl" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                    </div>
                ))}
                </div>
            </div>
        </div>
      );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-3xl font-bold font-headline">Saved Articles</h1>
        <p className="text-muted-foreground">Your collection of articles to read later.</p>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        {savedArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                isSaved={true}
                onToggleSave={toggleSaveArticle}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-2xl font-semibold font-headline">No Saved Articles</h2>
            <p className="text-muted-foreground mt-2">
              You haven't saved any articles yet. Click the bookmark icon on an article to save it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
