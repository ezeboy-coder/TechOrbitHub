import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Building2, ShoppingCart, Briefcase, Heart,
  GraduationCap, Factory, Plane, Car,
  Banknote, Wheat, ArrowRight
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const Industries = () => {
  const industries = [
    {
      icon: <Banknote className="w-6 h-6" />,
      title: 'Financial Services',
      description: 'Digital banking, payment platforms, risk management, and regulatory compliance solutions.',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Healthcare',
      description: 'Telemedicine, EHR systems, patient portals, and HIPAA-compliant health platforms.',
    },
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: 'Retail & E-Commerce',
      description: 'Omnichannel commerce, inventory management, and AI-powered personalization.',
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: 'Education',
      description: 'LMS platforms, virtual classrooms, assessment tools, and educational analytics.',
    },
    {
      icon: <Factory className="w-6 h-6" />,
      title: 'Manufacturing',
      description: 'Smart factory solutions, IoT integration, quality control, and supply chain optimization.',
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'Real Estate',
      description: 'Property management, virtual tours, tenant portals, and real estate marketplaces.',
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: 'Professional Services',
      description: 'Project management, time tracking, client portals, and resource planning tools.',
    },
    {
      icon: <Plane className="w-6 h-6" />,
      title: 'Travel & Hospitality',
      description: 'Booking engines, property management, loyalty programs, and guest experience platforms.',
    },
    {
      icon: <Car className="w-6 h-6" />,
      title: 'Transportation & Logistics',
      description: 'Fleet management, route optimization, warehouse systems, and delivery tracking.',
    },
    {
      icon: <Wheat className="w-6 h-6" />,
      title: 'Agriculture',
      description: 'Precision farming, crop monitoring, supply chain traceability, and market analytics.',
    },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">Industries</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Industries </span>
              <span className="text-gradient">we serve</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              Deep domain expertise across diverse industries, delivering solutions
              that understand your unique challenges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
              >
                <Card hover bordered className="h-full text-center group">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mx-auto mb-4 text-primary-400 group-hover:bg-primary-500/20 transition-colors">
                    {industry.icon}
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-dark-400 text-sm leading-relaxed">{industry.description}</p>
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
                Your industry, our expertise
              </h2>
              <p className="text-dark-400 mb-8 max-w-md mx-auto">
                Let&apos;s discuss how we can build the perfect technology solution for your sector.
              </p>
              <Link to="/contact">
                <Button variant="gradient" size="lg" className="group">
                  Get in Touch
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
