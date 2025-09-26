import { Wind } from 'lucide-react';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 text-foreground ${className}`}>
      <div className="bg-primary text-primary-foreground p-2 rounded-full">
        <Wind className="h-6 w-6" />
      </div>
      <span className="text-xl font-headline font-bold hidden sm:inline-block">
        ActiveStyle
      </span>
    </Link>
  );
}
