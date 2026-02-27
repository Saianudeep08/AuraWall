"use client";

import Image from 'next/image';
import { Download, Monitor, Smartphone, Zap, Cloud } from 'lucide-react';
import { Wallpaper } from '@/lib/types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface WallpaperCardProps {
  wallpaper: Wallpaper;
}

export function WallpaperCard({ wallpaper }: WallpaperCardProps) {
  const isPC = wallpaper.deviceType === 'pc';

  const handleDownload = () => {
    // In a real app with Firebase Storage, this would be a direct download link
    window.open(wallpaper.fileUrl, '_blank');
  };

  return (
    <div className="group relative overflow-hidden rounded-xl bg-card border border-border transition-all hover:border-accent/50 aura-glow-hover">
      <div className={`relative ${isPC ? 'aspect-video' : 'aspect-[9/16]'} overflow-hidden`}>
        <Image
          src={wallpaper.fileUrl}
          alt={wallpaper.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 wallpaper-card-gradient opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-headline font-semibold text-white truncate mr-2">
              {wallpaper.title}
            </h3>
            <Button 
              size="icon" 
              variant="accent" 
              className="h-9 w-9 rounded-full shadow-lg"
              onClick={handleDownload}
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <Badge variant="secondary" className="bg-background/60 backdrop-blur-md border-none text-[10px] py-0 px-1.5 h-6 flex items-center gap-1">
            {isPC ? <Monitor className="w-3 h-3" /> : <Smartphone className="w-3 h-3" />}
            {wallpaper.deviceType.toUpperCase()}
          </Badge>
          <Badge variant="secondary" className="bg-background/60 backdrop-blur-md border-none text-[10px] py-0 px-1.5 h-6 flex items-center gap-1">
            {wallpaper.format === 'lively' ? <Zap className="w-3 h-3 text-accent" /> : <Cloud className="w-3 h-3" />}
            {wallpaper.format.toUpperCase()}
          </Badge>
        </div>
      </div>
    </div>
  );
}
