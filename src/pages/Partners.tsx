import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const Partners = () => {
  const partners = [
    { id: '1', name: 'TechCorp Solutions', logo: 'TC', description: 'Leading provider of enterprise software solutions.', website: 'https://techcorp.com', category: 'Technology' },
    { id: '2', name: 'CloudPro', logo: 'CP', description: 'Cloud infrastructure and managed services.', website: 'https://cloudpro.com', category: 'Cloud Services' },
    { id: '3', name: 'DataViz Pro', logo: 'DV', description: 'Advanced analytics and business intelligence.', website: 'https://datavizpro.com', category: 'Analytics' },
    { id: '4', name: 'SecureNet', logo: 'SN', description: 'Enterprise security and compliance solutions.', website: 'https://securenet.com', category: 'Security' },
    { id: '5', name: 'MarketGenius', logo: 'MG', description: 'Marketing automation and campaign management.', website: 'https://marketgenius.com', category: 'Marketing' },
    { id: '6', name: 'ConnectHub', logo: 'CH', description: 'API integration and connectivity solutions.', website: 'https://connecthub.com', category: 'Integration' },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-accent-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">Partners</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Our trusted </span>
              <span className="text-gradient">partners</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              We collaborate with industry-leading companies to deliver the best solutions
              for our clients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card hover bordered className="h-full">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/15 to-accent-500/15 border border-white/[0.06] flex items-center justify-center mr-4">
                      <span className="text-primary-400 font-bold text-sm">{partner.logo}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{partner.name}</h3>
                      <p className="text-xs text-primary-400 font-medium">{partner.category}</p>
                    </div>
                  </div>
                  <p className="text-dark-400 text-[15px] mb-4">{partner.description}</p>
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-primary-400 hover:text-primary-300 font-medium transition-colors"
                  >
                    Visit Website
                    <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Card gradient bordered className="p-10 md:p-14">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Become a partner
              </h2>
              <p className="text-dark-400 mb-8 max-w-md mx-auto">
                Join our partner ecosystem and grow your business with TechOrbitHub.
              </p>
              <Link to="/contact">
                <Button variant="gradient" size="lg" className="group">
                  Apply Now
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
