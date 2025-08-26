'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Search, Info } from 'lucide-react';
import { type Article } from '@/lib/types';
import { ArticleCard } from '@/components/article-card';
import useLocalStorage from '@/hooks/use-local-storage';
import { getAiPersonalizedFeed } from '@/app/actions';
import { Skeleton } from './ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

interface NewsFeedClientProps {
  articles: Article[];
}

const allTopics: Article['topic'][] = ['Technology', 'Politics', 'Business', 'Health', 'World'];

export default function NewsFeedClient({ articles: initialArticles }: NewsFeedClientProps) {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [savedArticleIds, setSavedArticleIds] = useLocalStorage<string[]>('saved-articles', []);
  const [preferredTopics] = useLocalStorage<Article['topic'][]>('preferred-topics', allTopics);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const preferredTopicsString = useMemo(() => preferredTopics.join(','), [preferredTopics]);

  useEffect(() => {
    async function fetchPersonalizedFeed() {
      if (!isClient) return;
      setIsLoading(true);
      const topics = preferredTopicsString.split(',').filter(Boolean) as Article['topic'][];
      const result = await getAiPersonalizedFeed(topics);
      if (!('error' in result)) {
        setArticles(result);
      } else {
        console.error(result.error)
      }
      setIsLoading(false);
    }
    fetchPersonalizedFeed();
  }, [preferredTopicsString, isClient]);

  const filteredArticles = useMemo(() => {
    if (!isClient) return [];
    return articles
      .filter((article) => {
        const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTopic = selectedTopic === 'all' || article.topic === selectedTopic;
        const matchesSaved = !showSavedOnly || savedArticleIds.includes(article.id);
        return matchesSearch && matchesTopic && matchesSaved;
      });
  }, [searchTerm, selectedTopic, articles, showSavedOnly, savedArticleIds, isClient]);

  const toggleSaveArticle = (articleId: string) => {
    setSavedArticleIds(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : [...prev, articleId]
    );
  };
  
  if (!isClient) {
    return (
       <div className="flex-1 overflow-y-auto p-4">
        <div className="p-4 bg-card/50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Skeleton className="h-10 w-full col-span-1 lg:col-span-2" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-4">
          {Array.from({ length: 8 }).map((_, i) => (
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
    )
  }

  return (
    <>
      <div className="p-4 bg-card/50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative col-span-1 lg:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedTopic} onValueChange={setSelectedTopic}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by topic" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Topics</SelectItem>
              {allTopics.map(topic => (
                <SelectItem key={topic} value={topic}>{topic}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center space-x-2 justify-center bg-background p-2 rounded-md border">
            <Switch id="saved-filter" checked={showSavedOnly} onCheckedChange={setShowSavedOnly} />
            <Label htmlFor="saved-filter">Show Saved Only</Label>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className="h-[160px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </div>
              ))}
            </div>
        ) : filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredArticles.map((article) => (
              <ArticleCard 
                key={article.id} 
                article={article} 
                isSaved={savedArticleIds.includes(article.id)}
                onToggleSave={toggleSaveArticle}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
             <Alert className="max-w-md">
                <Info className="h-4 w-4" />
                <AlertTitle>No Articles Found</AlertTitle>
                <AlertDescription>
                  Try adjusting your search or filter criteria. You can also change your preferred topics in settings.
                </AlertDescription>
              </Alert>
          </div>
        )}
      </div>
    </>
  );
}
