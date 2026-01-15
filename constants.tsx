
import { Product, StoryStep } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Kareli Gold Pure Powder',
    description: 'The standard of purity. Sun-dried and hand-ground in Kareli, MP.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=800&auto=format&fit=crop',
    category: 'powder',
    benefits: ['Chemical-free', 'Rich in Iron', 'Natural Detox'],
    stock: 100
  },
  {
    id: 'p2',
    name: 'Ginger Spice Immunity Jaggery',
    description: 'Ancient Ayurvedic blend of ginger and Kareli jaggery.',
    price: 220,
    image: 'https://images.unsplash.com/photo-1599307734110-388a1005f0de?q=80&w=800&auto=format&fit=crop',
    category: 'spiced',
    benefits: ['Digestion Aid', 'Anti-inflammatory', 'Winter Essential'],
    stock: 50
  },
  {
    id: 'p3',
    name: 'Shahi Cardamom Jaggery',
    description: 'Infused with premium Elaichi for an aromatic dessert experience.',
    price: 250,
    image: 'https://images.unsplash.com/photo-1632734185124-b2090875955a?q=80&w=800&auto=format&fit=crop',
    category: 'spiced',
    benefits: ['Rich Aroma', 'Mouth Freshener', 'Antioxidant'],
    stock: 45
  },
  {
    id: 'p4',
    name: 'Traditional Block (Bheli)',
    description: 'Large blocks of pure jaggery for traditional Indian cooking.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1620912189865-1e8a33da4c5e?q=80&w=800&auto=format&fit=crop',
    category: 'block',
    benefits: ['Traditional Processing', 'Long Shelf Life', 'Unrefined'],
    stock: 80
  }
];

export const HERITAGE_STORY: StoryStep[] = [
  {
    id: 1,
    title: "The Fields of Kareli",
    text: "Our journey begins in the lush fields of Kareli, Madhya Pradesh, where the world's best sugarcane grows in mineral-rich soil.",
    imagePrompt: "A vibrant folk-style vector illustration of a lush sugarcane farm in rural India, bright sun, blue sky, colorful agriculture."
  },
  {
    id: 2,
    title: "Crushing with Care",
    text: "Fresh sugarcane is harvested and crushed to extract 100% natural juice, with zero chemicals added at the source.",
    imagePrompt: "A colorful vector illustration of traditional sugarcane juice extraction in an Indian village, wooden bullock mill, vibrant traditional colors."
  },
  {
    id: 3,
    title: "The Golden Kadhai",
    text: "The juice is boiled in massive iron 'Kadhais' by master craftsmen, naturally clarifying it without harmful sulphurs.",
    imagePrompt: "A beautiful vector illustration of a large iron kadhai boiling golden liquid over fire, master craftsman stirring, steam, warm golden hues."
  },
  {
    id: 4,
    title: "From Farm to Home",
    text: "The result is the purest golden jaggery powder, packed with love and health for your family.",
    imagePrompt: "A colorful vector illustration of golden jaggery powder being filled into a traditional pot, happy Indian family in background, vibrant folk art style."
  }
];
