import { motion } from 'framer-motion'
import { Code, Cloud, Shield, BarChart, Users, Zap, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const Services = () => {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Custom Development',
      description:
        'Tailored software solutions built to meet your specific business requirements.',
      features: ['Web Applications', 'Mobile Apps', 'API Development', 'System Integration'],
      gradient: 'from-primary-500/20 to-primary-600/10',
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'Cloud Solutions',
      description:
        'Scalable cloud infrastructure and migration services for modern businesses.',
      features: ['Cloud Migration', 'Infrastructure Setup', 'DevOps', 'Monitoring'],
      gradient: 'from-accent-500/20 to-accent-600/10',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Security & Compliance',
      description:
        'Enterprise-grade security solutions to protect your business and data.',
      features: ['Security Audits', 'Compliance', 'Data Protection', 'Risk Assessment'],
      gradient: 'from-primary-500/20 to-accent-500/20',
    },
    {
      icon: <BarChart className="w-8 h-8" />,
      title: 'Business Intelligence',
      description:
        'Data analytics and insights to drive informed business decisions.',
      features: ['Data Analytics', 'Reporting', 'Dashboards', 'Predictive Analytics'],
      gradient: 'from-accent-500/20 to-primary-500/20',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Consulting Services',
      description:
        'Expert guidance to help you navigate complex business challenges.',
      features: ['Strategy Consulting', 'Process Optimization', 'Training', 'Support'],
      gradient: 'from-primary-500/20 to-primary-600/10',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Digital Transformation',
      description:
        'Transform your business with modern technology and digital solutions.',
      features: ['Digital Strategy', 'Automation', 'Workflow Optimization', 'Innovation'],
      gradient: 'from-accent-500/20 to-accent-600/10',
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
              <Sparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-primary-400 font-medium">Our Services</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
              Comprehensive solutions designed to help your business thrive in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover glow gradient bordered className="h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 text-primary-400`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-dark-400 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-dark-300">
                        <span className="w-1.5 h-1.5 bg-gradient-primary rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-dark-900/50 to-transparent">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Card gradient glow className="p-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-dark-300 mb-8">
                Contact us today to learn how our services can help transform your business.
              </p>
              <a href="/contact">
                <Button variant="gradient" size="lg">
                  Contact Us
                </Button>
              </a>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
