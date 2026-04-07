export interface Property {
  id: number;
  title: string;
  price: number;
  type: string;
  status: string;
  location: string;
  beds: number;
  baths: number;
  area: number;
  floor: number | null;
  furnished: boolean;
  featured: boolean;
  ownerEmail: string;
  ownerName: string;
  ownerPhone: string;
  image: string;
  images: string[];
  desc: string;
  title_en?: string;
  desc_en?: string;
  amenities: string[];
}

export interface User {
  name: string;
  email: string;
  role: 'admin' | 'owner' | 'buyer';
}

export interface Owner {
  email: string;
  name: string;
  phone: string;
  joined: string;
  avatar: string;
  bio: string;
}

export type Page = 'home' | 'properties' | 'detail' | 'favorites' | 'profile' | 'about' | 'contact' | 'auth' | 'owner-dash' | 'admin-dash';

export type Language = 'ar' | 'en';
