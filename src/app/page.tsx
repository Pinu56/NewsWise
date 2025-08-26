import { articles } from '@/lib/mock-data';
import NewsFeedClient from '@/components/news-feed-client';
import { type Article } from '@/lib/types';

export default function Home() {
  // In a real app, you would fetch this data from an API
  const newsArticles: Article[] = articles;

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-3xl font-bold font-headline">News Feed</h1>
        <p className="text-muted-foreground">Stay informed with the latest articles.</p>
      </header>
      <NewsFeedClient articles={newsArticles} />
    </div>
  );
}
