export interface PortfolioItem {
  id: string;
  clientName: string;
  furnitureType: string;
  dimensions: {
    length: number;
    width: number;
    height: number;
    unit: 'inches' | 'feet' | 'cm';
  };
  woodType: string;
  volume: number;
  estimatedPrice: number;
  date: string;
  imageUrl?: string;
}

export const WOOD_TYPES = [
  { name: 'Teak (Sagan)', density: 0.66, pricePerUnit: 2500 }, // Price per cubic foot (INR)
  { name: 'Rosewood (Sheesham)', density: 0.85, pricePerUnit: 1800 },
  { name: 'Oak', density: 0.75, pricePerUnit: 1500 },
  { name: 'Mahogany', density: 0.50, pricePerUnit: 2000 },
  { name: 'Sal Wood', density: 0.88, pricePerUnit: 1200 },
  { name: 'Plywood (General)', density: 0.55, pricePerUnit: 80 }, // per sq ft / mm equivalent
];

export const FURNITURE_CATEGORIES = [
  'Bed', 'Sofa', 'Cabinet', 'Dining Table', 'Chair', 'Wardrobe', 'Door', 'Office Desk'
];

export const CATEGORY_IMAGES: Record<string, string> = {
  'Bed': 'https://images.unsplash.com/photo-1505693419148-ad30b42217c0?auto=format&fit=crop&q=80&w=800',
  'Sofa': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
  'Cabinet': 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800',
  'Dining Table': 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800',
  'Chair': 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800',
  'Wardrobe': 'https://images.unsplash.com/photo-1558997519-83ec8963df15?auto=format&fit=crop&q=80&w=800',
  'Door': 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=800',
  'Office Desk': 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800',
};
