
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'powder' | 'spiced' | 'block';
  benefits: string[];
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export type ViewState = 'home' | 'shop' | 'cart' | 'checkout' | 'recipe-ai' | 'heritage';

export interface Recipe {
  title: string;
  ingredients: string[];
  instructions: string[];
  cookTime: string;
}

export interface StoryStep {
  id: number;
  title: string;
  text: string;
  imagePrompt: string;
  imageUrl?: string;
}
