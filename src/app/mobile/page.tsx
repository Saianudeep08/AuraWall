"use client";

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { WallpaperCard } from '@/components/WallpaperCard';
import { FilterToggle } from '@/components/FilterToggle';
import { mockWallpapers } from '@/lib/mock-data';
import { Smartphone } from 'lucide-react';

export default function MobilePage() {
  const [filter, setFilter] = useState('all');
  
  const mobileWallpapers = mockWallpapers.filter(wp => wp.deviceType === 'mobile');
  const filteredWallpapers = filter === 'all' 
    ? mobileWallpapers 
    : mobileWallpapers.filter(wp => wp.format === filter);

  return (
    <div className="min-h-screen pt-24 pb-12">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <Smartphone className="w-6 h-6" />
              </div>
              <h1 className="text-3xl font-headline font-bold uppercase tracking-wide">Mobile <span className="text-accent">Canvas</span></h1>
            </div>
            <p className="text-muted-foreground">High-definition portrait wallpapers for your handheld devices.</p>
          </div>
          
          <FilterToggle value={filter} onValueChange={setFilter} />
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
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
