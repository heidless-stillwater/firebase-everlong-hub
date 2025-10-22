import type { FC } from 'react';
import { Music2 } from 'lucide-react';

export const Logo: FC = () => {
  return (
    <div className="flex items-center gap-2">
      <Music2 className="h-6 w-6 text-primary" />
      <h1 className="font-headline text-xl font-bold">Everlong Hub</h1>
    </div>
  );
};
