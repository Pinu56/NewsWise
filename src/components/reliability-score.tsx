'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ShieldCheck } from 'lucide-react';

interface ReliabilityScoreProps {
  score: number;
  reasoning: string;
}

export default function ReliabilityScore({ score, reasoning }: ReliabilityScoreProps) {
  const percentage = Math.round(score * 100);
  let scoreColor = 'bg-green-500';
  let scoreText = 'High Reliability';
  if (percentage < 75) {
    scoreColor = 'bg-yellow-500';
    scoreText = 'Medium Reliability';
  }
  if (percentage < 40) {
    scoreColor = 'bg-red-500';
    scoreText = 'Low Reliability';
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl flex items-center gap-2">
          <ShieldCheck className="text-primary" />
          Reliability Score
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-2">
          <span className="font-bold text-2xl font-headline text-primary">
            {percentage}%
          </span>
          <span className="font-semibold text-sm">{scoreText}</span>
        </div>
        <Progress value={percentage} indicatorClassName={scoreColor} />
        <Accordion type="single" collapsible className="w-full mt-4">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-sm">View AI Reasoning</AccordionTrigger>
            <AccordionContent className="text-xs text-muted-foreground">
              {reasoning}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
