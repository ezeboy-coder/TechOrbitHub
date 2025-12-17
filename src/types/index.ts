// User types
export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'user' | 'partner'
  avatar?: string
}

// Auth types
export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  token: string | null
}

// Blog types
export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  authorAvatar?: string
  publishedAt: string
  image?: string
  tags: string[]
}

// Marketplace types
export interface MarketplaceListing {
  id: string
  title: string
  description: string
  category: string
  price: number
  currency: string
  image?: string
  vendor: string
  rating: number
  reviews: number
  featured: boolean
}

// Case Study types
export interface CaseStudy {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  client: string
  industry: string
  image?: string
  results: string[]
  publishedAt: string
}

// Service types
export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
}

// Partner types
export interface Partner {
  id: string
  name: string
  logo: string
  description: string
  website: string
  category: string
}

// Pricing types
export interface PricingPlan {
  id: string
  name: string
  price: number
  period: 'monthly' | 'yearly'
  features: string[]
  popular?: boolean
  cta: string
}

