export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface Gift {
  id: string;
  name: string;
  image?: string; // URL to image
  rarity: Rarity;
  description?: string;
}
