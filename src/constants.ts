import { Furniture, Theme } from "./types";

export const THEMES: { id: Theme; name: string; description: string; image: string }[] = [
  { 
    id: 'modern', 
    name: 'Modern', 
    description: 'Clean lines, bold colors, and a focus on function.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'minimalist', 
    name: 'Minimalist', 
    description: 'Simplicity, neutral palettes, and essential elements.', 
    image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'scandinavian', 
    name: 'Scandinavian', 
    description: 'Light, airy, and centered on organic materials.', 
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'industrial', 
    name: 'Industrial', 
    description: 'Raw materials, exposed structural elements, and grit.', 
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecde9d7?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'luxury', 
    name: 'Luxury', 
    description: 'Opulence, rich textures, and dramatic lighting.', 
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800'
  },
  { 
    id: 'boho', 
    name: 'Boho', 
    description: 'Eclectic, colorful, and layer-heavy natural textures.', 
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800'
  },
];

export const MOCK_FURNITURE: Furniture[] = [
  {
    id: 'f1',
    name: 'Nordic Cloud Sofa',
    category: 'sofa',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400',
    dimensions: '220 x 95 x 85 cm',
    material: 'Linen, Oak',
    color: 'Mist Gray',
    description: 'A plush, deep-seated sofa designed for ultimate relaxation with a clean Scandinavian silhouette.',
    vendor: 'NordicLiving',
    availability: 'in-stock',
    estDelivery: '3-5 Days'
  },
  {
    id: 'f2',
    name: 'Obelisk Coffee Table',
    category: 'table',
    price: 450,
    image: 'https://images.unsplash.com/photo-1565791380713-1756b9a05343?auto=format&fit=crop&q=80&w=400',
    dimensions: '100 x 100 x 35 cm',
    material: 'Concrete, Glass',
    color: 'Ash',
    description: 'Minimalist industrial centerpiece with a raw concrete base and clear tempered glass top.',
    vendor: 'IndustrialForm',
    availability: 'in-stock',
    estDelivery: '1 Week'
  },
  {
    id: 'f3',
    name: 'Aura Floor Lamp',
    category: 'lighting',
    price: 320,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=400',
    dimensions: '180 cm Height',
    material: 'Brass, Marble',
    color: 'Gold',
    description: 'Elegant arching lamp that provides soft, ambient lighting for any modern living space.',
    vendor: 'Luminara',
    availability: 'in-stock',
    estDelivery: '2-4 Days'
  },
  {
    id: 'f4',
    name: 'Velvet Emerald Chair',
    category: 'chair',
    price: 580,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=400',
    dimensions: '80 x 75 x 90 cm',
    material: 'Velvet, Brass',
    color: 'Emerald',
    description: 'A statement accent chair wrapped in premium Italian velvet with slender brass legs.',
    vendor: 'LuxDecor',
    availability: 'in-stock',
    estDelivery: '5-7 Days'
  },
];
