export type DeviceType = 'mobile' | 'pc';
export type Format = 'lively' | 'normal';

export interface Wallpaper {
  id: string;
  title: string;
  deviceType: DeviceType;
  format: Format;
  fileUrl: string;
  createdAt: number;
  isFeatured: boolean;
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
}
