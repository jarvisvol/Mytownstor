
export interface Store {
  id: string;
  name: string;
  slug: string;
  description: string;
  city: string;
  category: string;
  logoUrl: string;
  shopifyUrl: string;
  isFeatured: boolean;
  rating: number;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface City {
  id: string;
  name: string;
  country: string;
  image: string;
}

export enum Page {
  Home = 'home',
  Search = 'search',
  MerchantOnboarding = 'onboarding',
  About = 'about'
}
