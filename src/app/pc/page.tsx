"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { WallpaperCard } from '@/components/WallpaperCard';
import { FilterToggle } from '@/components/FilterToggle';
import { mockWallpapers } from '@/lib/mock-data';
import { Monitor } from 'lucide-react';

export default function PCPage() {
  const [filter, setFilter] = useState('all');
  
  const pcWallpapers = mockWallpapers.filter(wp => wp.deviceType === 'pc');
  const filteredWallpapers = filter === 'all' 
    ? pcWallpapers 
    : pcWallpapers.filter(wp => wp.format === filter);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <Monitor className="w-6 h-6" />
              </div>
              <h1 className="text-3xl font-headline font-bold uppercase tracking-wide">Desktop <span className="text-accent">Visions</span></h1>
            </div>
            <p className="text-muted-foreground">Ultra-wide and standard aspect ratio wallpapers for your workstation.</p>
          </div>
          
          <FilterToggle value={filter} onValueChange={setFilter} />
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWallpapers.map((wp) => (
            <WallpaperCard key={wp.id} wallpaper={wp} />
          ))}
        </div>

        {filteredWallpapers.length === 0 && (
          <div className="text-center py-20 bg-secondary/20 rounded-2xl border border-dashed border-border">
            <p className="text-muted-foreground">No wallpapers found matching this filter.</p>
          </div>
        )}
      </main>
    </div>
  );
}
