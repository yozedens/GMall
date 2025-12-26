export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
