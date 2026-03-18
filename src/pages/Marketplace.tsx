import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Filter, Star, ShoppingCart, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/utils/format'

export const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const listings = [
    { id: '1', title: 'Enterprise CRM Solution', description: 'Complete customer relationship management platform for large enterprises.', category: 'software', price: 299, currency: 'USD', vendor: 'TechCorp Solutions', rating: 4.8, reviews: 124, featured: true },
    { id: '2', title: 'Cloud Infrastructure Package', description: 'Scalable cloud infrastructure with 24/7 support and monitoring.', category: 'infrastructure', price: 499, currency: 'USD', vendor: 'CloudPro', rating: 4.9, reviews: 89, featured: true },
    { id: '3', title: 'Marketing Automation Suite', description: 'Automate your marketing campaigns and boost conversion rates.', category: 'marketing', price: 199, currency: 'USD', vendor: 'MarketGenius', rating: 4.7, reviews: 156, featured: false },
    { id: '4', title: 'Data Analytics Dashboard', description: 'Real-time analytics and insights for data-driven decisions.', category: 'analytics', price: 349, currency: 'USD', vendor: 'DataViz Pro', rating: 4.6, reviews: 203, featured: false },
    { id: '5', title: 'Security Audit Service', description: 'Comprehensive security assessment and compliance reporting.', category: 'security', price: 599, currency: 'USD', vendor: 'SecureNet', rating: 5.0, reviews: 67, featured: true },
    { id: '6', title: 'API Integration Service', description: 'Seamless integration with popular business tools and platforms.', category: 'integration', price: 249, currency: 'USD', vendor: 'ConnectHub', rating: 4.5, reviews: 98, featured: false },
  ]

  const categories = ['all', 'software', 'infrastructure', 'marketing', 'analytics', 'security', 'integration']

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || listing.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">Marketplace</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Discover </span>
              <span className="text-gradient">solutions</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              Browse verified tools and services from our trusted partner ecosystem.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="py-6 relative">
        <div className="container-custom">
          <Card bordered className="p-5">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-dark-500 w-4 h-4 z-10" />
                <Input
                  type="text"
                  placeholder="Search marketplace..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-dark-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-white text-sm"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-dark-900">
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16">
        <div className="container-custom">
          <p className="text-dark-400 text-sm mb-6">
            Showing {filteredListings.length} {filteredListings.length === 1 ? 'result' : 'results'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredListings.map((listing, index) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card hover bordered className="h-full flex flex-col">
                  {listing.featured && (
                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 bg-primary-500 text-white text-[11px] font-semibold rounded-md mb-3 w-fit">
                      <Sparkles className="w-3 h-3" />
                      <span>Featured</span>
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-white mb-1.5">{listing.title}</h3>
                  <p className="text-dark-400 text-sm mb-4 flex-grow">{listing.description}</p>
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(listing.rating) ? 'text-yellow-400 fill-current' : 'text-dark-700'}`} />
                      ))}
                    </div>
                    <span className="ml-2 text-xs text-dark-400">
                      {listing.rating} ({listing.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                    <div>
                      <p className="text-xl font-bold text-white">{formatCurrency(listing.price, listing.currency)}</p>
                      <p className="text-xs text-dark-500">{listing.vendor}</p>
                    </div>
                    {listing.featured ? (
                      <Link to={`/marketplace/${listing.id}`}>
                        <Button variant="gradient" size="sm">
                          <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
                          View
                        </Button>
                      </Link>
                    ) : (
                      <Button variant="outline" size="sm" disabled>
                        <ShoppingCart className="w-3.5 h-3.5 mr-1.5" />
                        View
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
