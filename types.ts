export interface ProductTraits {
  ph: number;           // 1-14: 산성도 (Low: Acidic, High: Alkaline)
  chemical: number;     // 0-10: 주요 화학성분 강도/함량 (Low: Natural/Mild, High: Potent/Clinical)
  irritation: number;   // 0-10: 자극도 (Low: Hypoallergenic, High: Active/Peeling)
  moisture: number;     // 0-10: 보습력 (Low: Light/Matte, High: Heavy/Rich)
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  imageUrl: string;
  description: string;
  traits: ProductTraits;
  score?: number; // Similarity score for ranking
}

export interface UserPreference {
  ph: number;
  chemical: number;
  irritation: number;
  moisture: number;
}