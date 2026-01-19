
export interface Outfit {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  prompt: string;
}

export interface TryOnResult {
  imageUrl: string;
  outfitId: string;
  outfitName?: string;
  outfitCategory?: string;
  timestamp: number;
  score?: number; // Alignment score for feedback
}
