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
      excerpt: 'How a major retail chain improved efficiency and reduced costs by 40% through cloud migration.',
      client: 'RetailCorp',
      industry: 'Retail',
      results: ['40% cost reduction', '60% faster operations', '99.9% uptime'],
    },
    {
      id: '2',
      title: 'Healthcare Data Management Revolution',
      slug: 'healthcare-data-management',
      excerpt: 'A healthcare network streamlined patient data management and improved care coordination.',
      client: 'HealthNet',
      industry: 'Healthcare',
      results: ['50% faster data access', 'Improved patient satisfaction', 'HIPAA compliant'],
    },
    {
      id: '3',
      title: 'Manufacturing Efficiency Through Automation',
      slug: 'manufacturing-automation',
      excerpt: 'A manufacturing company increased production capacity by 35% with automated workflows.',
      client: 'ManufacturePro',
      industry: 'Manufacturing',
      results: ['35% production increase', 'Reduced errors by 80%', 'Lower operational costs'],
    },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute bottom-1/3 right-1/3 w-[500px] h-[500px] bg-accent-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">Case Studies</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Real </span>
              <span className="text-gradient">results</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              See how businesses are achieving measurable outcomes with TechOrbitHub solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover bordered className="h-full flex flex-col">
                  <div className="w-full h-40 bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-xl mb-4 border border-white/[0.04] flex items-center justify-center">
                    <span className="text-4xl font-extrabold text-gradient-static">{study.client.charAt(0)}</span>
                  </div>
                  <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider mb-2">
                    {study.industry}
                  </span>
                  <h3 className="text-lg font-semibold text-white mb-2 leading-snug">
                    {study.title}
                  </h3>
                  <p className="text-dark-400 text-sm mb-4 flex-grow leading-relaxed">{study.excerpt}</p>
                  <div className="mb-4">
                    <div className="flex items-center mb-2">
                      <TrendingUp className="w-3.5 h-3.5 text-primary-400 mr-1.5" />
                      <span className="text-xs font-semibold text-white">Key Results</span>
                    </div>
                    <ul className="space-y-1">
                      {study.results.map((result, idx) => (
                        <li key={idx} className="text-xs text-dark-400 flex items-center">
                          <span className="w-1 h-1 bg-primary-400 rounded-full mr-2" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-xs text-dark-500">{study.client}</span>
                    <Link
                      to={`/case-studies/${study.slug}`}
                      className="text-primary-400 hover:text-primary-300 text-xs font-medium flex items-center transition-colors"
                    >
                      Read More
                      <ArrowRight className="w-3 h-3 ml-1" />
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
