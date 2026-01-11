
import { Store, Category, City } from './types';

export const CATEGORIES: Category[] = [
  { id: 'fashion', name: 'Fashion', icon: '👕', color: 'bg-pink-100 text-pink-700' },
  { id: 'beauty', name: 'Beauty', icon: '💄', color: 'bg-purple-100 text-purple-700' },
  { id: 'home', name: 'Home & Living', icon: '🏠', color: 'bg-amber-100 text-amber-700' },
  { id: 'electronics', name: 'Electronics', icon: '🎧', color: 'bg-blue-100 text-blue-700' },
  { id: 'food', name: 'Food & Drink', icon: '🍕', color: 'bg-orange-100 text-orange-700' },
  { id: 'gifts', name: 'Gifts', icon: '🎁', color: 'bg-red-100 text-red-700' },
];

export const CITIES: City[] = [
  { id: 'new-york', name: 'New York', country: 'USA', image: 'https://picsum.photos/seed/nyc/800/400' },
  { id: 'london', name: 'London', country: 'UK', image: 'https://picsum.photos/seed/london/800/400' },
  { id: 'mumbai', name: 'Mumbai', country: 'India', image: 'https://picsum.photos/seed/mumbai/800/400' },
  { id: 'bangalore', name: 'Bangalore', country: 'India', image: 'https://picsum.photos/seed/bangalore/800/400' },
  { id: 'dubai', name: 'Dubai', country: 'UAE', image: 'https://picsum.photos/seed/dubai/800/400' },
];

export const MOCK_STORES: Store[] = [
  {
    id: '1',
    name: 'The Artisan Collective',
    slug: 'artisan-collective',
    description: 'Handcrafted home decor and sustainable living essentials from local New York makers.',
    city: 'New York',
    category: 'Home & Living',
    logoUrl: 'https://picsum.photos/seed/store1/100/100',
    shopifyUrl: 'https://artisan-collective-demo.myshopify.com',
    isFeatured: true,
    rating: 4.8,
    tags: ['Sustainable', 'Handmade']
  },
  {
    id: '2',
    name: 'Urban Threads',
    slug: 'urban-threads',
    description: 'Modern minimalist fashion curated for the London street scene.',
    city: 'London',
    category: 'Fashion',
    logoUrl: 'https://picsum.photos/seed/store2/100/100',
    shopifyUrl: 'https://urban-threads-demo.myshopify.com',
    isFeatured: true,
    rating: 4.5,
    tags: ['Minimalist', 'Streetwear']
  },
  {
    id: '3',
    name: 'Spice Route Gourmet',
    slug: 'spice-route',
    description: 'Authentic Indian spices and ready-to-cook meal kits delivered from Mumbai.',
    city: 'Mumbai',
    category: 'Food & Drink',
    logoUrl: 'https://picsum.photos/seed/store3/100/100',
    shopifyUrl: 'https://spice-route-demo.myshopify.com',
    isFeatured: false,
    rating: 4.9,
    tags: ['Gourmet', 'Spices']
  },
  {
    id: '4',
    name: 'Bloom & Glow',
    slug: 'bloom-glow',
    description: 'Organic skincare and wellness products made in Bangalore.',
    city: 'Bangalore',
    category: 'Beauty',
    logoUrl: 'https://picsum.photos/seed/store4/100/100',
    shopifyUrl: 'https://bloom-glow-demo.myshopify.com',
    isFeatured: false,
    rating: 4.7,
    tags: ['Organic', 'Skincare']
  },
  {
    id: '5',
    name: 'Desert Tech',
    slug: 'desert-tech',
    description: 'Premium electronics and smart home accessories based in Dubai.',
    city: 'Dubai',
    category: 'Electronics',
    logoUrl: 'https://picsum.photos/seed/store5/100/100',
    shopifyUrl: 'https://desert-tech-demo.myshopify.com',
    isFeatured: true,
    rating: 4.6,
    tags: ['Premium', 'Tech']
  },
  {
    id: '6',
    name: 'Eco Chic',
    slug: 'eco-chic',
    description: 'Environmentally friendly apparel for conscious shoppers in New York.',
    city: 'New York',
    category: 'Fashion',
    logoUrl: 'https://picsum.photos/seed/store6/100/100',
    shopifyUrl: 'https://eco-chic-demo.myshopify.com',
    isFeatured: false,
    rating: 4.4,
    tags: ['Eco-friendly', 'Apparel']
  }
];
