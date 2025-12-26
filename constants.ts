import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Minimalist Wireless Headphones',
    price: 129.99,
    category: 'Electronics',
    rating: 4.8,
    reviewCount: 342,
    image: 'https://picsum.photos/400/400?random=1',
    description: 'Experience crystal clear sound with active noise cancellation and a 30-hour battery life. Designed for comfort and style.',
    features: ['Active Noise Cancellation', '30-hour battery', 'USB-C Charging', 'Bluetooth 5.2']
  },
  {
    id: '2',
    name: 'Urban Everyday Backpack',
    price: 89.50,
    category: 'Accessories',
    rating: 4.6,
    reviewCount: 128,
    image: 'https://picsum.photos/400/400?random=2',
    description: 'Water-resistant, durable, and packed with compartments. The perfect companion for your daily commute or weekend getaway.',
    features: ['Water-resistant', 'Laptop compartment', '20L Capacity', 'Ergonomic straps']
  },
  {
    id: '3',
    name: 'Smart Fitness Tracker',
    price: 59.99,
    category: 'Electronics',
    rating: 4.5,
    reviewCount: 890,
    image: 'https://picsum.photos/400/400?random=3',
    description: 'Track your steps, heart rate, and sleep quality. Syncs seamlessly with your smartphone to keep you motivated.',
    features: ['Heart Rate Monitor', 'Sleep Tracking', 'Waterproof', '7-day battery']
  },
  {
    id: '4',
    name: 'Premium Cotton Crewneck',
    price: 35.00,
    category: 'Apparel',
    rating: 4.7,
    reviewCount: 56,
    image: 'https://picsum.photos/400/400?random=4',
    description: 'Made from 100% organic cotton. Soft, breathable, and designed for a relaxed fit. Available in multiple earthy tones.',
    features: ['100% Organic Cotton', 'Pre-shrunk', 'Relaxed fit', 'Eco-friendly dye']
  },
  {
    id: '5',
    name: 'Ceramic Pour-Over Set',
    price: 45.00,
    category: 'Home',
    rating: 4.9,
    reviewCount: 210,
    image: 'https://picsum.photos/400/400?random=5',
    description: 'Elevate your morning ritual. Hand-glazed ceramic dripper and server for the perfect cup of coffee every time.',
    features: ['Hand-glazed', 'Dishwasher safe', 'Heat retention', 'Includes filters']
  },
  {
    id: '6',
    name: 'Mechanical Keyboard 65%',
    price: 149.00,
    category: 'Electronics',
    rating: 4.8,
    reviewCount: 112,
    image: 'https://picsum.photos/400/400?random=6',
    description: 'Tactile switches, RGB backlighting, and a compact layout. Built for typists and gamers who demand precision.',
    features: ['Hot-swappable', 'RGB Lighting', 'PBT Keycaps', 'Aluminum frame']
  }
];

export const CATEGORIES = ['All', 'Electronics', 'Apparel', 'Accessories', 'Home'];
