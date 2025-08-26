'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import useLocalStorage from '@/hooks/use-local-storage';
import { type Article } from '@/lib/types';

const allTopics: Article['topic'][] = ['Technology', 'Politics', 'Business', 'Health', 'World'];

export default function SettingsPage() {
  const [preferredTopics, setPreferredTopics] = useLocalStorage<Article['topic'][]>('preferred-topics', allTopics);

  const handleTopicChange = (topic: Article['topic'], checked: boolean) => {
    setPreferredTopics(prev => 
      checked ? [...prev, topic] : prev.filter(t => t !== topic)
    );
  };

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">Personalize your news feed experience.</p>
      </header>

      <div className="flex-1 overflow-y-auto p-4">
        <Card>
          <CardHeader>
            <CardTitle>Preferred Topics</CardTitle>
            <CardDescription>
              Select the topics you're interested in to tailor your news feed.
              (This feature is for demonstration and does not currently filter the feed.)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {allTopics.map(topic => (
                <div key={topic} className="flex items-center space-x-2">
                  <Checkbox
                    id={topic}
                    checked={preferredTopics.includes(topic)}
                    onCheckedChange={(checked) => handleTopicChange(topic, !!checked)}
                  />
                  <Label htmlFor={topic} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {topic}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
