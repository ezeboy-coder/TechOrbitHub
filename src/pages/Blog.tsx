import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { formatDate } from '@/utils/format'

export const Blog = () => {
  // Mock blog posts
  const posts = [
    {
      id: '1',
      title: 'The Future of Enterprise Collaboration',
      slug: 'future-of-enterprise-collaboration',
      excerpt:
        'Exploring how modern collaboration tools are transforming the way businesses work together.',
      author: 'Sarah Johnson',
      publishedAt: '2024-01-15',
      tags: ['Collaboration', 'Enterprise', 'Technology'],
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
    },
    {
      id: '2',
      title: '5 Ways to Improve Your Vendor Relationships',
      slug: 'improve-vendor-relationships',
      excerpt:
        'Best practices for building and maintaining strong partnerships with your vendors.',
      author: 'Michael Chen',
      publishedAt: '2024-01-10',
      tags: ['Vendors', 'Partnerships', 'Business'],
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    },
    {
      id: '3',
      title: 'Digital Transformation: A Complete Guide',
      slug: 'digital-transformation-guide',
      excerpt:
        'A comprehensive guide to navigating digital transformation in your organization.',
      author: 'Emily Rodriguez',
      publishedAt: '2024-01-05',
      tags: ['Digital Transformation', 'Strategy', 'Innovation'],
      readTime: '10 min read',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
    },
    {
      id: '4',
      title: 'Security Best Practices for B2B Platforms',
      slug: 'security-best-practices-b2b',
      excerpt:
        'Essential security measures every B2B platform should implement to protect data.',
      author: 'David Kim',
      publishedAt: '2023-12-28',
      tags: ['Security', 'B2B', 'Compliance'],
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop',
    },
    {
      id: '5',
      title: 'Building Scalable Business Solutions',
      slug: 'building-scalable-solutions',
      excerpt:
        'Key principles for designing solutions that grow with your business.',
      author: 'Lisa Anderson',
      publishedAt: '2023-12-20',
      tags: ['Architecture', 'Scalability', 'Development'],
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    },
    {
      id: '6',
      title: 'The Power of Data-Driven Decision Making',
      slug: 'data-driven-decision-making',
      excerpt:
        'How analytics and data insights can transform your business strategy.',
      author: 'James Wilson',
      publishedAt: '2023-12-15',
      tags: ['Analytics', 'Data', 'Strategy'],
      readTime: '9 min read',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    },
  ]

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
              <BookOpen className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-400 font-medium">Blog & Insights</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="text-gradient">Blog</span>
            </h1>
            <p className="text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
              Insights, tips, and updates from the FirmBridge team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover glow gradient bordered className="h-full flex flex-col group">
                  <div className="mb-4">
                    <div className="w-full h-48 rounded-xl mb-4 overflow-hidden relative">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent" />
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-primary-500/20 text-primary-400 text-xs font-medium rounded-full border border-primary-500/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-primary-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-dark-400 mb-6 flex-grow leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-dark-800/50">
                    <div className="flex items-center space-x-4 text-sm text-dark-400">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1.5" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1.5" />
                        {formatDate(post.publishedAt)}
                      </div>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-primary-400 hover:text-primary-300 font-medium flex items-center group-hover:translate-x-1 transition-transform"
                    >
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                  <div className="mt-3 text-xs text-dark-500">
                    {post.readTime}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-b from-transparent via-dark-900/50 to-transparent">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Card gradient bordered glow className="p-12 text-center">
              <BookOpen className="w-12 h-12 text-primary-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-white mb-4">
                Stay Updated
              </h2>
              <p className="text-lg text-dark-300 mb-8">
                Subscribe to our newsletter to get the latest insights and updates delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 glass border border-dark-800/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 text-white placeholder:text-dark-500"
                />
                <button className="px-6 py-3 bg-gradient-primary text-white rounded-xl hover:shadow-glow transition-all font-medium">
                  Subscribe
                </button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
