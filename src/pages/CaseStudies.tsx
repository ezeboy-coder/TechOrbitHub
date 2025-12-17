import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export const CaseStudies = () => {
  const caseStudies = [
    {
      id: '1',
      title: 'Transforming Retail Operations with Cloud Solutions',
      slug: 'retail-cloud-transformation',
      excerpt:
        'How a major retail chain improved efficiency and reduced costs by 40% through cloud migration.',
      client: 'RetailCorp',
      industry: 'Retail',
      results: ['40% cost reduction', '60% faster operations', '99.9% uptime'],
      publishedAt: '2024-01-10',
    },
    {
      id: '2',
      title: 'Healthcare Data Management Revolution',
      slug: 'healthcare-data-management',
      excerpt:
        'A healthcare network streamlined patient data management and improved care coordination.',
      client: 'HealthNet',
      industry: 'Healthcare',
      results: ['50% faster data access', 'Improved patient satisfaction', 'HIPAA compliant'],
      publishedAt: '2023-12-15',
    },
    {
      id: '3',
      title: 'Manufacturing Efficiency Through Automation',
      slug: 'manufacturing-automation',
      excerpt:
        'A manufacturing company increased production capacity by 35% with automated workflows.',
      client: 'ManufacturePro',
      industry: 'Manufacturing',
      results: ['35% production increase', 'Reduced errors by 80%', 'Lower operational costs'],
      publishedAt: '2023-11-20',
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Case Studies</h1>
            <p className="text-xl text-primary-100">
              Real success stories from businesses using FirmBridge solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="h-full flex flex-col">
                  <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg mb-4" />
                  <div className="mb-2">
                    <span className="text-sm text-primary-600 font-medium">
                      {study.industry}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {study.title}
                  </h3>
                  <p className="text-slate-600 mb-4 flex-grow">{study.excerpt}</p>
                  <div className="mb-4">
                    <div className="flex items-center mb-2">
                      <TrendingUp className="w-4 h-4 text-primary-600 mr-2" />
                      <span className="text-sm font-semibold text-slate-900">Key Results:</span>
                    </div>
                    <ul className="space-y-1">
                      {study.results.map((result, idx) => (
                        <li key={idx} className="text-sm text-slate-600 flex items-center">
                          <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                    <span className="text-sm text-slate-500">{study.client}</span>
                    <Link
                      to={`/case-studies/${study.slug}`}
                      className="text-primary-600 hover:text-primary-700 font-medium flex items-center"
                    >
                      Read Case Study
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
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

