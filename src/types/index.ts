// TypeScript Interfaces for Yuva Tech AI Automations Marketplace

export interface Profile {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  createdAt?: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  categoryId?: string;
  categoryName?: string;
  rating: number;
  demoUrl?: string;
  downloadUrl?: string;
  features: string[];
  thumbnailUrl?: string;
  createdAt?: string;
}

export interface Order {
  id: string;
  userId: string;
  totalAmount: number;
  status: 'pending' | 'completed' | 'failed';
  paymentId?: string;
  gateway?: 'stripe' | 'razorpay';
  createdAt: string;
  productTitle?: string; // Derived field
}

export interface Review {
  id: string;
  userId: string;
  userName?: string;
  userAvatar?: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  discountPercent: number;
  expiryDate: string;
  isActive: boolean;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: 'starter' | 'growth' | 'agency' | 'enterprise';
  status: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  company?: string;
  bookingDate: string;
  bookingTime: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  formAnswers: Record<string, any>;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company?: string;
  businessType?: string;
  challenges: string[];
  answers: Record<string, any>;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  imageUrl?: string;
  author: string;
  category: string;
  publishedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface Affiliate {
  id: string;
  userId: string;
  referralCode: string;
  balance: number;
  referralsCount: number;
  createdAt: string;
}

export interface TicketMessage {
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  status: 'open' | 'pending' | 'closed';
  priority: 'low' | 'medium' | 'high';
  messages: TicketMessage[];
  createdAt: string;
}

export interface Integration {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  category: string;
  description?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  client: string;
  logoUrl?: string;
  metrics: {
    revenueGrowth?: string;
    timeSaved?: string;
    leadsGenerated?: string;
    roi?: string;
  };
  beforeText?: string;
  afterText?: string;
  videoUrl?: string;
  createdAt?: string;
}
