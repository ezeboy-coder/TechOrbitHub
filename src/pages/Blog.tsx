import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { formatDate } from '@/utils/format'

export const Blog = () => {
  const posts = [
    {
      id: '1',
      title: 'The Future of Enterprise Collaboration',
      slug: 'future-of-enterprise-collaboration',
      excerpt: 'Exploring how modern collaboration tools are transforming the way businesses work together.',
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
      excerpt: 'Best practices for building and maintaining strong partnerships with your vendors.',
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
      excerpt: 'A comprehensive guide to navigating digital transformation in your organization.',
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
      excerpt: 'Essential security measures every B2B platform should implement to protect data.',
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
      excerpt: 'Key principles for designing solutions that grow with your business.',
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
      excerpt: 'How analytics and data insights can transform your business strategy.',
      author: 'James Wilson',
      publishedAt: '2023-12-15',
      tags: ['Analytics', 'Data', 'Strategy'],
      readTime: '9 min read',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">Blog</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Insights & </span>
              <span className="text-gradient">ideas</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              Insights, guides, and updates from the TechOrbitHub team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card hover bordered className="h-full flex flex-col group">
                  <div className="w-full h-44 rounded-xl mb-4 overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 to-transparent" />
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-primary-500/10 text-primary-400 text-[11px] font-medium rounded-md border border-primary-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-dark-400 text-sm mb-5 flex-grow leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                    <div className="flex items-center space-x-3 text-xs text-dark-400">
                      <div className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(post.publishedAt)}
                      </div>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-primary-400 hover:text-primary-300 text-xs font-medium flex items-center"
                    >
                      Read
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <Card gradient bordered className="p-10 text-center">
              <BookOpen className="w-8 h-8 text-primary-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Stay updated</h2>
              <p className="text-dark-400 text-sm mb-6">
                Subscribe to get the latest insights delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/30 text-white placeholder:text-dark-500 text-sm"
                />
                <button className="px-5 py-2.5 bg-gradient-primary text-white rounded-xl hover:shadow-glow transition-all text-sm font-medium">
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
