import { Newspaper } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 font-headline text-lg font-bold">
      <Newspaper className="h-6 w-6 text-primary" />
      <span>NewsWise</span>
    </div>
  );
}
