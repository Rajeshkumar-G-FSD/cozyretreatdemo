export interface Project {
  id: string;
  title: string;
  location: string;
  category: 'Living' | 'Kitchen' | 'Bath' | 'Retreat' | 'Full Residence';
  image: string;
  cornerClass?: string;
  description: string;
  scope: string;
  timeline: string;
  sqft: string;
  materialPalette: string[];
  clientQuote?: string;
  gallery: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: 'sparkles' | 'archive' | 'sliders' | 'monitor';
  image: string;
  detailedScope: string[];
  deliverables: string[];
  investmentRange: string;
  turnaroundTime: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  avatar: string;
  projectTitle?: string;
  rating?: number;
  date?: string;
  tags?: string[];
  source?: 'google';
}

export interface ProcessStep {
  number: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  duration: string;
  iconName: 'eye' | 'pen' | 'edit-3' | 'briefcase' | 'heart';
}

export interface ConsultationFormData {
  serviceType: string;
  spaceType: string;
  squareFootage: string;
  budgetRange: string;
  preferredTimeline: string;
  fullName: string;
  email: string;
  phone: string;
  cityState: string;
  projectNotes: string;
  inspirationKeywords: string[];
}

export interface StyleQuizQuestion {
  id: number;
  title: string;
  subtitle: string;
  options: {
    id: string;
    label: string;
    desc: string;
    archetype: 'earthy-minimalist' | 'organic-modern' | 'japandi-warmth' | 'mediterranean-sanctuary';
    imageBg?: string;
  }[];
}

export interface StyleResult {
  title: string;
  tagline: string;
  description: string;
  materials: string[];
  recommendedColors: string[];
  heroImage: string;
  recommendedService: string;
}

export interface FacilityCategory {
  id: string;
  label: string;
  iconName: 'facilities' | 'view' | 'pets' | 'timing' | 'amenities' | 'services' | 'seating' | 'transfers';
  items: string[];
}

export interface RoomCategory {
  id: string;
  name: string;
  description: string;
  iconName: 'deluxe' | 'executive' | 'family' | 'villa';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  image: string;
  author: string;
}
