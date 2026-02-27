"use client";

import Image from 'next/image';
import { Download, Monitor, Smartphone, Zap, Cloud } from 'lucide-react';
import { Wallpaper } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface WallpaperCardProps {
  wallpaper: Wallpaper;
}

export function WallpaperCard({ wallpaper }: WallpaperCardProps) {
  const isPC = wallpaper.deviceType === 'pc';

  const handleDownload = async () => {
    try {
      // Fetch the image as a blob to force download
      const response = await fetch(wallpaper.fileUrl, { mode: 'cors' });
      if (!response.ok) throw new Error('Download failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      // Clean filename from title
      const fileName = `${wallpaper.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
      link.download = fileName;
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Cleanup
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Forced download failed, falling back to new tab:', error);
      // Fallback: Open in new tab if blob download is blocked by CORS or other issues
      window.open(wallpaper.fileUrl, '_blank');
    }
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
              variant="default" 
              className="h-9 w-9 rounded-full shadow-lg bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={(e) => {
                e.preventDefault();
                handleDownload();
              }}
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
