export interface TravelPackage {
  id: number;
  title: string;
  duration: string;
  imageUrl: string;
  priceFrom: number;
  locations: string[];
  tag?: string;
}

export enum PackageCategory {
  National = 'national',
  International = 'international',
}