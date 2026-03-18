import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Star, ShoppingCart, Check, Clock, Shield, Users, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/utils/format'

const marketplaceData: Record<string, any> = {
  '1': {
    id: '1', title: 'Enterprise CRM Solution', description: 'Complete customer relationship management platform for large enterprises.',
    fullDescription: 'Our Enterprise CRM Solution is a comprehensive platform designed to help large organizations manage customer relationships, sales pipelines, and marketing campaigns all in one place. Built with scalability and security in mind, it integrates seamlessly with your existing business tools.',
    category: 'software', price: 299, currency: 'USD', vendor: 'TechCorp Solutions',
    vendorDescription: 'Leading provider of enterprise software solutions with over 10 years of experience.',
    rating: 4.8, reviews: 124, featured: true,
    features: ['Advanced contact management', 'Sales pipeline tracking', 'Marketing automation', 'Custom reporting and analytics', 'API integrations', 'Mobile app access', '24/7 customer support', 'Data encryption and security'],
    specifications: { Deployment: 'Cloud-based', Users: 'Unlimited', Storage: '1TB included', Support: '24/7 Priority', Updates: 'Monthly' },
  },
  '2': {
    id: '2', title: 'Cloud Infrastructure Package', description: 'Scalable cloud infrastructure with 24/7 support and monitoring.',
    fullDescription: 'Our Cloud Infrastructure Package provides enterprise-grade cloud hosting with automatic scaling, comprehensive monitoring, and dedicated support. Perfect for businesses that need reliable, scalable infrastructure without the complexity.',
    category: 'infrastructure', price: 499, currency: 'USD', vendor: 'CloudPro',
    vendorDescription: 'Trusted cloud infrastructure provider serving businesses worldwide.',
    rating: 4.9, reviews: 89, featured: true,
    features: ['Auto-scaling infrastructure', '99.9% uptime SLA', 'Real-time monitoring', 'DDoS protection', 'Backup and disaster recovery', 'Multi-region deployment', 'Dedicated support team', 'Compliance certifications'],
    specifications: { 'Uptime SLA': '99.9%', Regions: 'Global', Support: '24/7 Dedicated', Backups: 'Daily', Compliance: 'SOC 2, ISO 27001' },
  },
  '5': {
    id: '5', title: 'Security Audit Service', description: 'Comprehensive security assessment and compliance reporting.',
    fullDescription: 'Our Security Audit Service provides thorough security assessments, vulnerability scanning, and compliance reporting. Our team of certified security experts will identify risks and provide actionable recommendations.',
    category: 'security', price: 599, currency: 'USD', vendor: 'SecureNet',
    vendorDescription: 'Cybersecurity experts specializing in enterprise security assessments.',
    rating: 5.0, reviews: 67, featured: true,
    features: ['Comprehensive security assessment', 'Vulnerability scanning', 'Penetration testing', 'Compliance reporting', 'Risk analysis', 'Remediation recommendations', 'Follow-up consultations', 'Certified security experts'],
    specifications: { Duration: '2-4 weeks', 'Team Size': '3-5 experts', Report: 'Detailed PDF', 'Follow-up': 'Included', Certifications: 'CISSP, CEH' },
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
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/marketplace" className="inline-flex items-center text-primary-400 hover:text-primary-300 mb-5 text-sm transition-colors">
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
              Back to Marketplace
            </Link>
            {listing.featured && (
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-5">
                <Sparkles className="w-3.5 h-3.5 text-primary-400" />
                <span className="text-xs text-primary-400 font-medium">Featured Solution</span>
              </div>
            )}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-3 tracking-tight">{listing.title}</h1>
            <p className="text-lg text-dark-400 max-w-2xl leading-relaxed">{listing.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              <Card bordered>
                <h2 className="text-xl font-bold text-white mb-3">Overview</h2>
                <p className="text-dark-300 leading-relaxed">{listing.fullDescription}</p>
              </Card>
              <Card bordered>
                <h2 className="text-xl font-bold text-white mb-5">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {listing.features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-start">
                      <Check className="w-4 h-4 text-primary-400 mr-2.5 flex-shrink-0 mt-0.5" />
                      <span className="text-dark-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
              <Card bordered>
                <h2 className="text-xl font-bold text-white mb-5">Specifications</h2>
                <div className="space-y-3">
                  {Object.entries(listing.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-2.5 border-b border-white/[0.06] last:border-0">
                      <span className="text-dark-400 text-sm">{key}</span>
                      <span className="text-white text-sm font-medium">{value as string}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-5">
                <Card bordered glow>
                  <div className="text-center mb-5">
                    <div className="text-3xl font-extrabold text-white mb-1">{formatCurrency(listing.price, listing.currency)}</div>
                    <p className="text-dark-400 text-sm">per month</p>
                  </div>
                  <div className="flex items-center justify-center mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(listing.rating) ? 'text-yellow-400 fill-current' : 'text-dark-700'}`} />
                    ))}
                    <span className="ml-2 text-xs text-dark-300">{listing.rating} ({listing.reviews})</span>
                  </div>
                  <Button variant="gradient" className="w-full mb-4" size="lg">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Get Started
                  </Button>
                  <div className="space-y-2.5 text-sm">
                    {[
                      { icon: <Clock className="w-3.5 h-3.5" />, text: 'Setup in 24 hours' },
                      { icon: <Shield className="w-3.5 h-3.5" />, text: 'Secure & Compliant' },
                      { icon: <Users className="w-3.5 h-3.5" />, text: 'Dedicated Support' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center text-dark-400">
                        <span className="text-primary-400 mr-2">{item.icon}</span>
                        {item.text}
                      </div>
                    ))}
                  </div>
                </Card>
                <Card bordered>
                  <h3 className="text-lg font-bold text-white mb-3">Vendor</h3>
                  <p className="text-sm font-semibold text-white mb-1">{listing.vendor}</p>
                  <p className="text-xs text-dark-400 mb-3">{listing.vendorDescription}</p>
                  <div className="flex items-center pt-3 border-t border-white/[0.06]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(listing.rating) ? 'text-yellow-400 fill-current' : 'text-dark-700'}`} />
                    ))}
                    <span className="ml-2 text-xs text-dark-400">{listing.rating} rating</span>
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
