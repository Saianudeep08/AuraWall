import { Wallpaper } from './types';
import { PlaceHolderImages } from './placeholder-images';

export const mockWallpapers: Wallpaper[] = [
  {
    id: '1',
    title: 'Cyberpunk Neon',
    deviceType: 'mobile',
    format: 'lively',
    fileUrl: PlaceHolderImages[0].imageUrl,
    createdAt: Date.now() - 100000,
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Minimal Peaks',
    deviceType: 'pc',
    format: 'normal',
    fileUrl: PlaceHolderImages[1].imageUrl,
    createdAt: Date.now() - 200000,
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Cosmic Drift',
    deviceType: 'mobile',
    format: 'lively',
    fileUrl: PlaceHolderImages[2].imageUrl,
    createdAt: Date.now() - 300000,
    isFeatured: false,
  },
  {
    id: '4',
    title: 'Zen River',
    deviceType: 'pc',
    format: 'normal',
    fileUrl: PlaceHolderImages[3].imageUrl,
    createdAt: Date.now() - 400000,
    isFeatured: true,
  },
  {
    id: '5',
    title: 'Synthwave Sky',
    deviceType: 'pc',
    format: 'lively',
    fileUrl: PlaceHolderImages[4].imageUrl,
    createdAt: Date.now() - 500000,
    isFeatured: false,
  }
];
