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

  // Mock marketplace listings
  const listings = [
    {
      id: '1',
      title: 'Enterprise CRM Solution',
      description: 'Complete customer relationship management platform for large enterprises.',
      category: 'software',
      price: 299,
      currency: 'USD',
      vendor: 'TechCorp Solutions',
      rating: 4.8,
      reviews: 124,
      featured: true,
    },
    {
      id: '2',
      title: 'Cloud Infrastructure Package',
      description: 'Scalable cloud infrastructure with 24/7 support and monitoring.',
      category: 'infrastructure',
      price: 499,
      currency: 'USD',
      vendor: 'CloudPro',
      rating: 4.9,
      reviews: 89,
      featured: true,
    },
    {
      id: '3',
      title: 'Marketing Automation Suite',
      description: 'Automate your marketing campaigns and boost conversion rates.',
      category: 'marketing',
      price: 199,
      currency: 'USD',
      vendor: 'MarketGenius',
      rating: 4.7,
      reviews: 156,
      featured: false,
    },
    {
      id: '4',
      title: 'Data Analytics Dashboard',
      description: 'Real-time analytics and insights for data-driven decisions.',
      category: 'analytics',
      price: 349,
      currency: 'USD',
      vendor: 'DataViz Pro',
      rating: 4.6,
      reviews: 203,
      featured: false,
    },
    {
      id: '5',
      title: 'Security Audit Service',
      description: 'Comprehensive security assessment and compliance reporting.',
      category: 'security',
      price: 599,
      currency: 'USD',
      vendor: 'SecureNet',
      rating: 5.0,
      reviews: 67,
      featured: true,
    },
    {
      id: '6',
      title: 'API Integration Service',
      description: 'Seamless integration with popular business tools and platforms.',
      category: 'integration',
      price: 249,
      currency: 'USD',
      vendor: 'ConnectHub',
      rating: 4.5,
      reviews: 98,
      featured: false,
    },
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
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(20,184,166,0.1),transparent_70%)]" />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-primary-500/30 mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-400 font-medium">Marketplace</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="text-gradient">Marketplace</span>
            </h1>
            <p className="text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
              Discover solutions, services, and tools from verified vendors and partners.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 relative">
        <div className="container-custom">
          <Card bordered className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-dark-500 w-5 h-5 z-10" />
                  <Input
                    type="text"
                    placeholder="Search marketplace..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-dark-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 glass border border-dark-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-white bg-dark-900/50"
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

      {/* Listings Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="mb-6">
            <p className="text-dark-400">
              Showing {filteredListings.length} {filteredListings.length === 1 ? 'result' : 'results'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing, index) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover glow gradient bordered className="h-full flex flex-col">
                  {listing.featured && (
                    <span className="inline-flex items-center space-x-1 px-3 py-1 bg-gradient-primary text-white text-xs font-semibold rounded-full mb-3 w-fit">
                      <Sparkles className="w-3 h-3" />
                      <span>Featured</span>
                    </span>
                  )}
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {listing.title}
                  </h3>
                  <p className="text-dark-400 mb-4 flex-grow">{listing.description}</p>
                  <div className="flex items-center mb-4">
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
                      {listing.rating} ({listing.reviews} reviews)
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-dark-800/50">
                    <div>
                      <p className="text-2xl font-bold text-white">
                        {formatCurrency(listing.price, listing.currency)}
                      </p>
                      <p className="text-sm text-dark-400">{listing.vendor}</p>
                    </div>
                    {listing.featured ? (
                      <Link to={`/marketplace/${listing.id}`}>
                        <Button variant="gradient" size="sm">
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </Link>
                    ) : (
                      <Button variant="outline" size="sm" disabled>
                        <ShoppingCart className="w-4 h-4 mr-2" />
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

