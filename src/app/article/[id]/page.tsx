import { notFound } from 'next/navigation';
import Image from 'next/image';
import { articles } from '@/lib/mock-data';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getAiAnalysis } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import ArticleSummary from '@/components/article-summary';
import ReliabilityScore from '@/components/reliability-score';
import { Badge } from '@/components/ui/badge';

export default async function ArticlePage({ params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === params.id);

  if (!article) {
    notFound();
  }

  const aiResult = await getAiAnalysis(article.content);

  return (
    <div className="h-full overflow-y-auto">
      <div className="container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <Badge variant="secondary" className="mb-4">{article.topic}</Badge>
            <h1 className="font-headline text-3xl md:text-5xl font-bold mb-4">{article.title}</h1>
            <div className="text-muted-foreground text-sm">
              <span>By {article.source}</span> &middot;{' '}
              <span>Published on {format(new Date(article.publicationDate), 'MMMM d, yyyy')}</span>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <main className="md:col-span-2">
              <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden mb-8 shadow-lg">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint={article.data_ai_hint}
                />
              </div>

              <article className="prose prose-lg max-w-none text-foreground font-body leading-relaxed">
                {article.content.split('\\n\\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </article>
            </main>

            <aside className="md:col-span-1 space-y-6">
              {'error' in aiResult ? (
                <Alert variant="destructive">
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>AI Analysis Error</AlertTitle>
                  <AlertDescription>{aiResult.error}</AlertDescription>
                </Alert>
              ) : (
                <>
                  <ReliabilityScore
                    score={aiResult.reliabilityScore}
                    reasoning={aiResult.reasoning}
                  />
                  <ArticleSummary summary={aiResult.summary} />
                </>
              )}

              <Card>
                <CardHeader>
                  <CardTitle className="font-headline text-xl">Article Details</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p><strong>Source:</strong> {article.source}</p>
                  <p><strong>Published:</strong> {format(new Date(article.publicationDate), 'MMM d, yyyy')}</p>
                  <p><strong>Topic:</strong> {article.topic}</p>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
