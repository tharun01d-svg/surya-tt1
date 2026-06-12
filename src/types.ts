export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Black & Grey' | 'Realism' | 'Fine Line' | 'Traditional' | 'Custom Art';
  image: string;
  client: string;
  artist: string;
  size: string;
  hours: number;
}

export interface TrustStat {
  value: string;
  label: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  tattooCategory: string;
  quote: string;
  rating: number;
  avatar: string;
  tattooImage: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  details?: string;
}

export interface BookingRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  idea: string;
  placement: string;
  budget: string;
  preferredDate: string;
  createdAt: string;
  status: 'Pending Review' | 'Accepted' | 'Completed';
}
