import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export const Partners = () => {
  const partners = [
    {
      id: '1',
      name: 'TechCorp Solutions',
      logo: 'TC',
      description: 'Leading provider of enterprise software solutions.',
      website: 'https://techcorp.com',
      category: 'Technology',
    },
    {
      id: '2',
      name: 'CloudPro',
      logo: 'CP',
      description: 'Cloud infrastructure and managed services.',
      website: 'https://cloudpro.com',
      category: 'Cloud Services',
    },
    {
      id: '3',
      name: 'DataViz Pro',
      logo: 'DV',
      description: 'Advanced analytics and business intelligence.',
      website: 'https://datavizpro.com',
      category: 'Analytics',
    },
    {
      id: '4',
      name: 'SecureNet',
      logo: 'SN',
      description: 'Enterprise security and compliance solutions.',
      website: 'https://securenet.com',
      category: 'Security',
    },
    {
      id: '5',
      name: 'MarketGenius',
      logo: 'MG',
      description: 'Marketing automation and campaign management.',
      website: 'https://marketgenius.com',
      category: 'Marketing',
    },
    {
      id: '6',
      name: 'ConnectHub',
      logo: 'CH',
      description: 'API integration and connectivity solutions.',
      website: 'https://connecthub.com',
      category: 'Integration',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Partners</h1>
            <p className="text-xl text-primary-100">
              Trusted partners working together to deliver exceptional solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-primary-600 font-bold text-xl">{partner.logo}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">{partner.name}</h3>
                      <p className="text-sm text-primary-600">{partner.category}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-4">{partner.description}</p>
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Visit Website
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="py-20 bg-slate-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Become a Partner
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Join our partner program and grow your business with FirmBridge.
            </p>
            <a href="/contact">
              <button className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                Contact Us
              </button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

