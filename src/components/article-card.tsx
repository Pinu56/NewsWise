'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bookmark } from 'lucide-react';
import { type Article } from '@/lib/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ArticleCardProps {
  article: Article;
  isSaved: boolean;
  onToggleSave: (articleId: string) => void;
}

export function ArticleCard({ article, isSaved, onToggleSave }: ArticleCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl">
      <Link href={`/article/${article.id}`} className="block">
        <CardHeader className="pb-2">
            <Badge variant="secondary" className="w-fit mb-2">{article.topic}</Badge>
            <CardTitle className="font-headline text-lg leading-tight hover:text-primary transition-colors">
              {article.title}
            </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-40 rounded-md overflow-hidden mb-4">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={article.data_ai_hint}
            />
          </div>
        </CardContent>
      </Link>
      <CardFooter className="flex justify-between items-center mt-auto pt-0 p-4">
        <div className="text-xs text-muted-foreground">
          <p className="font-semibold">{article.source}</p>
          <p>{format(new Date(article.publicationDate), 'MMM d, yyyy')}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(article.id);
          }}
          aria-label={isSaved ? 'Unsave article' : 'Save article'}
        >
          <Bookmark className={cn('h-5 w-5', isSaved ? 'fill-primary text-primary' : 'text-muted-foreground')} />
        </Button>
      </CardFooter>
    </Card>
  );
}
