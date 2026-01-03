
export interface HikingSpot {
  id: string;
  name: string;
  region: string;
  distance: string;
  duration: string;
  difficulty: '简单' | '中等' | '挑战';
  highlights: string[];
  description: string;
  childFriendlyReasons: string[];
  experience: string; // 小红书风格的心得体会
  rating: number; // 推荐星级 1-5
  imageUrls: string[]; // 更改为支持多张图片
}

export interface PlantInfo {
  name: string;
  scientificName: string;
  description: string;
  funFact: string; // For kids
}

export enum TabType {
  DISCOVER = 'discover',
  PLANT_ID = 'plant_id',
  TIPS = 'tips'
}
