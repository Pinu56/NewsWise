import NewsFeedClient from '@/components/news-feed-client';
import { getAiPersonalizedFeed } from './actions';

export default async function Home() {
  const personalizedArticles = await getAiPersonalizedFeed();

  if ('error' in personalizedArticles) {
    return (
      <div className="flex flex-col h-full items-center justify-center">
        <div className="p-4 border-b text-center">
          <h1 className="text-3xl font-bold font-headline">News Feed</h1>
          <p className="text-muted-foreground">Stay informed with the latest articles.</p>
        </div>
        <div className="flex-1 flex items-center justify-center text-center p-4">
           <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-lg p-4">
              <h2 className="font-bold">Error fetching personalized feed</h2>
              <p>{personalizedArticles.error}</p>
           </div>
        </div>
      </div>
    );
  }


  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-3xl font-bold font-headline">Your Personalized News Feed</h1>
        <p className="text-muted-foreground">Articles tailored to your preferred topics.</p>
      </header>
      <NewsFeedClient articles={personalizedArticles} />
    </div>
  );
}
