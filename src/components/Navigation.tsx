import Link from 'next/link';
import { Monitor, Smartphone, LayoutGrid, ShieldCheck } from 'lucide-react';

export function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border h-16 flex items-center px-4 md:px-8">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center aura-glow group-hover:bg-accent transition-colors">
            <LayoutGrid className="w-5 h-5 text-white" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">Aura<span className="text-accent">Wall</span></span>
        </Link>

        <div className="flex items-center gap-1 md:gap-6">
          <Link href="/mobile" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-secondary transition-colors text-sm font-medium">
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">Mobile</span>
          </Link>
          <Link href="/pc" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-secondary transition-colors text-sm font-medium">
            <Monitor className="w-4 h-4" />
            <span className="hidden sm:inline">PC</span>
          </Link>
          <Link href="/studio" className="flex items-center gap-2 px-3 py-2 rounded-md bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-all text-sm font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Studio</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
