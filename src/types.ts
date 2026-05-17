export type Theme = 'modern' | 'minimalist' | 'luxury' | 'scandinavian' | 'industrial' | 'boho' | 'corporate';

export interface Furniture {
  id: string;
  name: string;
  category: 'chair' | 'table' | 'sofa' | 'bed' | 'lighting' | 'decor';
  price: number;
  image: string;
  dimensions: string;
  material: string;
  color: string;
  description: string;
  vendor: string;
  availability: 'in-stock' | 'out-of-stock';
  estDelivery: string;
}

export interface DesignProject {
  id: string;
  name: string;
  lastEdited: string;
  thumbnail: string;
  theme: Theme;
  items: Array<{
    furnitureId: string;
    position: [number, number, number];
    rotation: [number, number, number];
  }>;
}

export interface UserProfile {
  name: string;
  email: string;
  savedProjects: DesignProject[];
  preferences: {
    styles: Theme[];
    budgetRange: [number, number];
  };
}
