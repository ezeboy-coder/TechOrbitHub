import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Star, ShoppingCart, Check, Clock, Shield, Users, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/utils/format'

// Mock detailed marketplace data
const marketplaceData: Record<string, any> = {
  '1': {
    id: '1',
    title: 'Enterprise CRM Solution',
    description: 'Complete customer relationship management platform for large enterprises.',
    fullDescription: 'Our Enterprise CRM Solution is a comprehensive platform designed to help large organizations manage customer relationships, sales pipelines, and marketing campaigns all in one place. Built with scalability and security in mind, it integrates seamlessly with your existing business tools.',
    category: 'software',
    price: 299,
    currency: 'USD',
    vendor: 'TechCorp Solutions',
    vendorDescription: 'Leading provider of enterprise software solutions with over 10 years of experience.',
    rating: 4.8,
    reviews: 124,
    featured: true,
    features: [
      'Advanced contact management',
      'Sales pipeline tracking',
      'Marketing automation',
      'Custom reporting and analytics',
      'API integrations',
      'Mobile app access',
      '24/7 customer support',
      'Data encryption and security',
    ],
    specifications: {
      'Deployment': 'Cloud-based',
      'Users': 'Unlimited',
      'Storage': '1TB included',
      'Support': '24/7 Priority',
      'Updates': 'Monthly',
    },
  },
  '2': {
    id: '2',
    title: 'Cloud Infrastructure Package',
    description: 'Scalable cloud infrastructure with 24/7 support and monitoring.',
    fullDescription: 'Our Cloud Infrastructure Package provides enterprise-grade cloud hosting with automatic scaling, comprehensive monitoring, and dedicated support. Perfect for businesses that need reliable, scalable infrastructure without the complexity.',
    category: 'infrastructure',
    price: 499,
    currency: 'USD',
    vendor: 'CloudPro',
    vendorDescription: 'Trusted cloud infrastructure provider serving businesses worldwide.',
    rating: 4.9,
    reviews: 89,
    featured: true,
    features: [
      'Auto-scaling infrastructure',
      '99.9% uptime SLA',
      'Real-time monitoring',
      'DDoS protection',
      'Backup and disaster recovery',
      'Multi-region deployment',
      'Dedicated support team',
      'Compliance certifications',
    ],
    specifications: {
      'Uptime SLA': '99.9%',
      'Regions': 'Global',
      'Support': '24/7 Dedicated',
      'Backups': 'Daily',
      'Compliance': 'SOC 2, ISO 27001',
    },
  },
  '5': {
    id: '5',
    title: 'Security Audit Service',
    description: 'Comprehensive security assessment and compliance reporting.',
    fullDescription: 'Our Security Audit Service provides thorough security assessments, vulnerability scanning, and compliance reporting. Our team of certified security experts will identify risks and provide actionable recommendations to strengthen your security posture.',
    category: 'security',
    price: 599,
    currency: 'USD',
    vendor: 'SecureNet',
    vendorDescription: 'Cybersecurity experts specializing in enterprise security assessments.',
    rating: 5.0,
    reviews: 67,
    featured: true,
    features: [
      'Comprehensive security assessment',
      'Vulnerability scanning',
      'Penetration testing',
      'Compliance reporting',
      'Risk analysis',
      'Remediation recommendations',
      'Follow-up consultations',
      'Certified security experts',
    ],
    specifications: {
      'Duration': '2-4 weeks',
      'Team Size': '3-5 experts',
      'Report': 'Detailed PDF',
      'Follow-up': 'Included',
      'Certifications': 'CISSP, CEH',
    },
  },
}

export const MarketplaceDetail = () => {
  const { id } = useParams<{ id: string }>()

  if (!id || !marketplaceData[id]) {
    return <Navigate to="/marketplace" replace />
  }

  const listing = marketplaceData[id]

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.1),transparent_70%)]" />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              to="/marketplace"
              className="inline-flex items-center text-primary-400 hover:text-primary-300 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Marketplace
            </Link>
            
            {listing.featured && (
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-primary-500/30 mb-6">
                <Sparkles className="w-4 h-4 text-primary-400" />
                <span className="text-sm text-primary-400 font-medium">Featured Solution</span>
              </div>
            )}
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {listing.title}
            </h1>
            <p className="text-xl text-dark-300 max-w-3xl leading-relaxed">
              {listing.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Description */}
              <Card gradient bordered>
                <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
                <p className="text-dark-300 leading-relaxed text-lg">
                  {listing.fullDescription}
                </p>
              </Card>

              {/* Features */}
              <Card gradient bordered>
                <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {listing.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-primary-400 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-dark-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Specifications */}
              <Card gradient bordered>
                <h2 className="text-2xl font-bold text-white mb-6">Specifications</h2>
                <div className="space-y-4">
                  {Object.entries(listing.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-3 border-b border-dark-800/50 last:border-0">
                      <span className="text-dark-400 font-medium">{key}</span>
                      <span className="text-white">{value as string}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Pricing Card */}
                <Card gradient bordered glow>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-white mb-2">
                      {formatCurrency(listing.price, listing.currency)}
                    </div>
                    <p className="text-dark-400">per month</p>
                  </div>

                  <div className="flex items-center justify-center mb-6">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(listing.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-dark-600'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-dark-300">
                      {listing.rating} ({listing.reviews} reviews)
                    </span>
                  </div>

                  <Button variant="gradient" className="w-full mb-4" size="lg">
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Get Started
                  </Button>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center text-dark-400">
                      <Clock className="w-4 h-4 mr-2 text-primary-400" />
                      <span>Setup in 24 hours</span>
                    </div>
                    <div className="flex items-center text-dark-400">
                      <Shield className="w-4 h-4 mr-2 text-primary-400" />
                      <span>Secure & Compliant</span>
                    </div>
                    <div className="flex items-center text-dark-400">
                      <Users className="w-4 h-4 mr-2 text-primary-400" />
                      <span>Dedicated Support</span>
                    </div>
                  </div>
                </Card>

                {/* Vendor Info */}
                <Card gradient bordered>
                  <h3 className="text-xl font-bold text-white mb-4">Vendor</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-lg font-semibold text-white mb-1">
                        {listing.vendor}
                      </p>
                      <p className="text-sm text-dark-400">
                        {listing.vendorDescription}
                      </p>
                    </div>
                    <div className="flex items-center pt-3 border-t border-dark-800/50">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(listing.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-dark-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-dark-400">
                        {listing.rating} rating
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

