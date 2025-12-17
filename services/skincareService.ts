import { Product, ProductTraits, UserPreference } from '../types';

// Helper to generate random number between min and max
const randomScore = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

// Mock Brands and Names for generation
const BRANDS = [
  "Innisfree", "Laneige", "The Ordinary", "Dr. Jart+", "Aesop", 
  "La Roche-Posay", "CeraVe", "Sulwhasoo", "Kiehl's", "Etude House",
  "COSRX", "Missha", "Nature Republic", "SkinCeuticals", "Neutrogena",
  "Bioderma", "Avene", "Vichy", "Eucerin", "Clinique"
];

const ADJECTIVES = [
  "Hydrating", "Calming", "Intense", "Daily", "Gentle", 
  "Revitalizing", "Deep", "Pure", "Essential", "Advanced",
  "Balancing", "Repairing", "Glow", "Clear", "Soothing",
  "Radiant", "Nourishing", "Refreshing", "Protecting", "Anti-aging"
];

const TYPES = ["Toner", "Serum", "Cream", "Lotion", "Essence", "Ampoule", "Cleanser", "Mask", "Oil", "Mist"];

// Extensive list of high-quality skincare images from Unsplash
const SKINCARE_IMAGES = [
  "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1556228552-523de5029107?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1571781926291-280584775a2f?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1556228720-19273573c091?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1629198781646-9f4c39b2e596?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1567721913486-6585f069b332?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1612817288484-9691c6e67a10?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1556228722-0d32529bc2a4?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1551269905-592f70b7d27e?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1566958769312-8250ab222665?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1615396899839-999285317829?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1596704017235-dca235489fce?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1580870055505-6a163a755d49?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1631729371661-5975e523315a?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1611080541599-8c6dbde6edb8?auto=format&fit=crop&w=500&q=80"
];

// Generate 200 Mock Products
export const generateProducts = (): Product[] => {
  const products: Product[] = [];
  
  for (let i = 0; i < 200; i++) {
    const brand = BRANDS[i % BRANDS.length];
    const type = TYPES[i % TYPES.length];
    const adjective = ADJECTIVES[i % ADJECTIVES.length];
    
    // Create somewhat realistic trait profiles based on type
    let traits: ProductTraits = {
      ph: randomScore(3, 11), // Extended pH range closer to realistic extremes (3-11) within 1-14 scale
      chemical: randomScore(0, 10),
      irritation: randomScore(0, 10),
      moisture: randomScore(0, 10)
    };

    // Adjust traits slightly based on product type for realism
    if (type === "Cream") traits.moisture = randomScore(7, 10);
    if (type === "Toner") traits.moisture = randomScore(2, 6);
    if (brand === "The Ordinary") {
        traits.chemical = randomScore(7, 10); // Known for actives
        traits.irritation = randomScore(4, 8);
    }
    if (brand === "CeraVe") {
        traits.irritation = randomScore(0, 2); // Known for gentle
        traits.ph = 5; // Balanced
    }

    products.push({
      id: `prod-${i}`,
      brand: brand,
      name: `${adjective} ${type} ${randomScore(1, 99)}`,
      price: randomScore(15000, 85000),
      // Use predefined skincare images
      imageUrl: SKINCARE_IMAGES[i % SKINCARE_IMAGES.length],
      description: `A ${adjective.toLowerCase()} ${type.toLowerCase()} designed to balance your skin barrier.`,
      traits: traits
    });
  }
  return products;
};

// Cosine Similarity Algorithm
export const calculateCosineSimilarity = (vecA: number[], vecB: number[]): number => {
  if (vecA.length !== vecB.length) return 0;

  const dotProduct = vecA.reduce((sum, val, i) => sum + val * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, val) => sum + val * val, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, val) => sum + val * val, 0));

  if (magnitudeA === 0 || magnitudeB === 0) return 0;

  return dotProduct / (magnitudeA * magnitudeB);
};

export const getRecommendations = (userPref: UserPreference, allProducts: Product[]): Product[] => {
  const userVector = [userPref.ph, userPref.chemical, userPref.irritation, userPref.moisture];

  const scoredProducts = allProducts.map(product => {
    const productVector = [product.traits.ph, product.traits.chemical, product.traits.irritation, product.traits.moisture];
    const similarity = calculateCosineSimilarity(userVector, productVector);
    return { ...product, score: similarity };
  });

  // Sort by score descending and take top 20
  return scoredProducts.sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 20);
};