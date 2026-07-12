export interface Product {
  id: string;
  name: string;
  tagline?: string;
  price: number;
  image: string;
  overlayText?: {
    text: string;
    style: string; // Tailwind styling specifier
  };
  category: 'beanies' | 'durags' | 'masks';
  description: string;
  features: string[];
  inStock: boolean;
  colors?: { name: string; hex: string }[];
}

export interface Review {
  id: string;
  rating: number;
  text: string;
  author: string;
  role: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}
