import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowLeft, BookOpen } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { formatDate } from '@/utils/format'

export const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>()

  // Mock blog post data - in real app, fetch from API
  const blogPosts: Record<string, any> = {
    'future-of-enterprise-collaboration': {
      id: '1',
      title: 'The Future of Enterprise Collaboration',
      slug: 'future-of-enterprise-collaboration',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=600&fit=crop',
      content: `
      <p class="mb-6 text-dark-300 leading-relaxed text-lg">Enterprise collaboration has evolved dramatically over the past decade. What once required physical meetings and lengthy email chains can now be accomplished in real-time through modern digital platforms.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">The Evolution of Collaboration Tools</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Traditional collaboration methods are giving way to integrated platforms that combine communication, project management, and file sharing into seamless workflows. These tools enable teams to work together regardless of geographic location, time zone, or device.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Key Benefits of Modern Collaboration</h2>
      <ul class="list-none space-y-3 mb-6">
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Real-time communication and feedback</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Centralized document management</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Improved transparency and accountability</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Enhanced productivity through automation</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Better decision-making with shared insights</span>
        </li>
      </ul>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Looking Ahead</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">As we look to the future, we can expect to see even more advanced features like AI-powered insights, predictive analytics, and deeper integrations with business systems. The goal is to make collaboration so seamless that it becomes second nature.</p>
      
      <p class="mb-6 text-dark-300 leading-relaxed">At FirmBridge, we're committed to staying at the forefront of these innovations, ensuring our platform continues to evolve with the needs of modern enterprises.</p>
    `,
      author: 'Sarah Johnson',
      authorAvatar: undefined,
      publishedAt: '2024-01-15',
      tags: ['Collaboration', 'Enterprise', 'Technology'],
      readTime: '5 min read',
    },
    'improve-vendor-relationships': {
      id: '2',
      title: '5 Ways to Improve Your Vendor Relationships',
      slug: 'improve-vendor-relationships',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop',
      content: `
      <p class="mb-6 text-dark-300 leading-relaxed text-lg">Building strong vendor relationships is crucial for business success. Here are five proven strategies to enhance your partnerships.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">1. Clear Communication</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Establish open lines of communication from the start. Regular check-ins and transparent discussions build trust.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">2. Mutual Respect</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Treat vendors as partners, not just suppliers. Value their expertise and contributions to your business.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">3. Fair Contracts</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Create contracts that benefit both parties. Fair terms lead to long-term, successful partnerships.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">4. Timely Payments</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Pay invoices on time. This simple act shows respect and builds goodwill.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">5. Collaborative Problem-Solving</h2>
      <p class="mb-6 text-dark-300 leading-relaxed">Work together to solve challenges. A collaborative approach strengthens relationships and leads to better outcomes.</p>
    `,
      author: 'Michael Chen',
      publishedAt: '2024-01-10',
      tags: ['Vendors', 'Partnerships', 'Business'],
      readTime: '7 min read',
    },
    'digital-transformation-guide': {
      id: '3',
      title: 'Digital Transformation: A Complete Guide',
      slug: 'digital-transformation-guide',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop',
      content: `
      <p class="mb-6 text-dark-300 leading-relaxed text-lg">Digital transformation is reshaping how businesses operate. This comprehensive guide will help you navigate the journey.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Understanding Digital Transformation</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Digital transformation involves integrating digital technology into all areas of your business, fundamentally changing how you operate and deliver value.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Key Steps to Success</h2>
      <ul class="list-none space-y-3 mb-6">
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Assess your current state</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Define clear objectives</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Choose the right technology</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Train your team</span>
        </li>
        <li class="flex items-start">
          <span class="w-2 h-2 bg-gradient-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
          <span class="text-dark-300">Measure and iterate</span>
        </li>
      </ul>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Common Challenges</h2>
      <p class="mb-6 text-dark-300 leading-relaxed">Resistance to change, budget constraints, and lack of expertise are common challenges. Address these proactively for successful transformation.</p>
    `,
      author: 'Emily Rodriguez',
      publishedAt: '2024-01-05',
      tags: ['Digital Transformation', 'Strategy', 'Innovation'],
      readTime: '10 min read',
    },
    'security-best-practices-b2b': {
      id: '4',
      title: 'Security Best Practices for B2B Platforms',
      slug: 'security-best-practices-b2b',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&h=600&fit=crop',
      content: `
      <p class="mb-6 text-dark-300 leading-relaxed text-lg">Security is paramount for B2B platforms. Here are essential practices to protect your platform and user data.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Encryption</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Implement end-to-end encryption for all data transmissions. Use strong encryption algorithms and keep them updated.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Authentication & Authorization</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Use multi-factor authentication and implement role-based access control to ensure users only access what they need.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Regular Audits</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Conduct regular security audits and vulnerability assessments. Stay compliant with industry standards.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Data Backup</h2>
      <p class="mb-6 text-dark-300 leading-relaxed">Maintain regular backups and have a disaster recovery plan in place. Test your recovery procedures regularly.</p>
    `,
      author: 'David Kim',
      publishedAt: '2023-12-28',
      tags: ['Security', 'B2B', 'Compliance'],
      readTime: '6 min read',
    },
    'building-scalable-solutions': {
      id: '5',
      title: 'Building Scalable Business Solutions',
      slug: 'building-scalable-solutions',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=600&fit=crop',
      content: `
      <p class="mb-6 text-dark-300 leading-relaxed text-lg">Scalability is key to long-term business success. Learn how to design solutions that grow with your business.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Architecture Principles</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Design with scalability in mind from the start. Use microservices, cloud infrastructure, and modular architecture.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Performance Optimization</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Optimize for performance early. Use caching, load balancing, and efficient database queries.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Monitoring & Analytics</h2>
      <p class="mb-6 text-dark-300 leading-relaxed">Implement comprehensive monitoring to track performance and identify bottlenecks before they become problems.</p>
    `,
      author: 'Lisa Anderson',
      publishedAt: '2023-12-20',
      tags: ['Architecture', 'Scalability', 'Development'],
      readTime: '8 min read',
    },
    'data-driven-decision-making': {
      id: '6',
      title: 'The Power of Data-Driven Decision Making',
      slug: 'data-driven-decision-making',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop',
      content: `
      <p class="mb-6 text-dark-300 leading-relaxed text-lg">Data-driven decision making transforms businesses by replacing intuition with insights. Here's how to leverage data effectively.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Collecting Quality Data</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Start with quality data collection. Ensure data accuracy, completeness, and relevance to your business goals.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Analytics Tools</h2>
      <p class="mb-4 text-dark-300 leading-relaxed">Invest in the right analytics tools. Choose platforms that provide actionable insights and integrate with your systems.</p>
      
      <h2 class="text-3xl font-bold text-white mb-4 mt-8">Building a Data Culture</h2>
      <p class="mb-6 text-dark-300 leading-relaxed">Foster a data-driven culture where decisions are backed by evidence. Train your team to interpret and act on data insights.</p>
    `,
      author: 'James Wilson',
      publishedAt: '2023-12-15',
      tags: ['Analytics', 'Data', 'Strategy'],
      readTime: '9 min read',
    },
  }

  const post = blogPosts[slug || 'future-of-enterprise-collaboration'] || blogPosts['future-of-enterprise-collaboration']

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
              to="/blog"
              className="inline-flex items-center text-primary-400 hover:text-primary-300 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
            
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-primary-500/30 mb-6">
              <BookOpen className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-400 font-medium">Blog Post</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center space-x-6 text-dark-300">
              <div className="flex items-center">
                <User className="w-5 h-5 mr-2" />
                {post.author}
              </div>
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                {formatDate(post.publishedAt)}
              </div>
              <div className="text-dark-400">
                {post.readTime}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-8">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="w-full h-96 rounded-2xl overflow-hidden relative">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary-500/20 text-primary-400 text-sm font-medium rounded-full border border-primary-500/30"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Card gradient bordered className="p-8 md:p-12">
              <article
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
