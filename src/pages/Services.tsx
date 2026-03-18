import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Code, Cloud, Shield, BarChart3, Users, Zap,
  Brain, Smartphone, Palette, GitBranch, Boxes, Wifi,
  ArrowRight
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const Services = () => {
  const services = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Custom Software Development',
      description: 'Full-stack engineering for web applications, APIs, microservices, and enterprise platforms.',
      features: ['React, Next.js, Node.js', 'RESTful & GraphQL APIs', 'Database Architecture', 'System Integration'],
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'AI & Machine Learning',
      description: 'Intelligent solutions powered by cutting-edge AI — from NLP to computer vision and predictive models.',
      features: ['Large Language Models', 'Computer Vision', 'Predictive Analytics', 'AI-Powered Automation'],
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: 'Cloud Solutions & DevOps',
      description: 'Design, migrate, and manage cloud infrastructure on AWS, Azure, and GCP with CI/CD automation.',
      features: ['Cloud Migration', 'Kubernetes & Docker', 'CI/CD Pipelines', 'Infrastructure as Code'],
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile apps with stunning UIs and seamless performance.',
      features: ['React Native & Flutter', 'iOS & Android Native', 'App Store Optimization', 'Push Notifications'],
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Cybersecurity',
      description: 'Protect your business with comprehensive security audits, penetration testing, and compliance.',
      features: ['Security Audits', 'Penetration Testing', 'SOC 2 & GDPR', 'Zero-Trust Architecture'],
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Data Engineering & Analytics',
      description: 'Build data pipelines, warehouses, and real-time dashboards for data-driven decision making.',
      features: ['ETL Pipelines', 'Data Warehousing', 'Real-Time Dashboards', 'Business Intelligence'],
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: 'UI/UX Design',
      description: 'Human-centered design that delights users and drives engagement and conversion.',
      features: ['User Research', 'Wireframing & Prototyping', 'Design Systems', 'Usability Testing'],
    },
    {
      icon: <Boxes className="w-6 h-6" />,
      title: 'Blockchain & Web3',
      description: 'Decentralized applications, smart contracts, and tokenization solutions for the new web.',
      features: ['Smart Contracts', 'DeFi Protocols', 'NFT Platforms', 'Token Engineering'],
    },
    {
      icon: <Wifi className="w-6 h-6" />,
      title: 'IoT Solutions',
      description: 'Connect devices, collect data, and automate processes with industrial IoT platforms.',
      features: ['Sensor Integration', 'Edge Computing', 'IoT Dashboards', 'Predictive Maintenance'],
    },
    {
      icon: <GitBranch className="w-6 h-6" />,
      title: 'DevOps & Automation',
      description: 'Streamline your development lifecycle with automated testing, deployment, and monitoring.',
      features: ['CI/CD Automation', 'Monitoring & Alerting', 'Release Management', 'Infrastructure Scaling'],
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Technology Consulting',
      description: 'Strategic guidance from seasoned experts to align technology investments with business goals.',
      features: ['Tech Strategy', 'Architecture Review', 'Vendor Selection', 'Team Augmentation'],
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Digital Transformation',
      description: 'End-to-end transformation of legacy systems, processes, and workflows for the digital age.',
      features: ['Legacy Modernization', 'Process Automation', 'Change Management', 'Innovation Workshops'],
    },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-accent-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">What We Do</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Services built for </span>
              <span className="text-gradient">the future</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              From AI and cloud to blockchain and IoT — we deliver comprehensive technology
              services that help your business lead, not follow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card hover bordered className="h-full group">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mb-5 text-primary-400 group-hover:bg-primary-500/20 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-dark-400 text-[15px] mb-5 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-dark-300">
                        <span className="w-1 h-1 bg-primary-400 rounded-full mr-2.5 flex-shrink-0" />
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

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Card gradient bordered className="p-10 md:p-14 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Need a custom solution?
              </h2>
              <p className="text-dark-400 mb-8 max-w-md mx-auto">
                Let&apos;s discuss how our services can accelerate your business goals.
              </p>
              <Link to="/contact">
                <Button variant="gradient" size="lg" className="group">
                  Talk to an Expert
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
