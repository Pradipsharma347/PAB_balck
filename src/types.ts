export type UserRole = 'admin' | 'user';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  role: UserRole;
  createdAt: any; // Firestore Timestamp
}

export interface Service {
  id?: string;
  title: string;
  description: string;
  startingPrice: number;
  processSteps: string[];
  benefits: string[];
  icon: string;
}

export interface Portfolio {
  id?: string;
  title: string;
  description: string;
  imageUrl: string;
  techStack: string[];
  category: string;
  link?: string;
}

export interface BlogPost {
  id?: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorId: string;
  publishedAt: any;
  featuredImage: string;
}

export interface PricingPlan {
  id?: string;
  name: string;
  price: string;
  features: string[];
  isRecommended: boolean;
  buttonText: string;
}

export interface Testimonial {
  id?: string;
  name: string;
  company: string;
  content: string;
  avatarUrl: string;
  rating: number;
}

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  message: string;
  submittedAt: any;
}

export interface NewsletterSubscriber {
  id?: string;
  email: string;
  subscribedAt: any;
}
