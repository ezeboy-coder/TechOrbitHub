import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Building2, ShoppingCart, Briefcase, Heart,
  GraduationCap, Factory, ArrowRight, Sparkles,
  Banknote, Truck
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const Solutions = () => {
  const solutions = [
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'Enterprise Solutions',
      description: 'Scalable, secure platforms for large organizations with complex workflows and compliance needs.',
      features: ['Scalable Infrastructure', 'Enterprise Security', 'Custom Integration', '24/7 Support'],
    },
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: 'E-Commerce Platform',
      description: 'End-to-end commerce solutions — from storefronts and payments to inventory and fulfillment.',
      features: ['Headless Commerce', 'Payment Processing', 'Inventory Management', 'AI Recommendations'],
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: 'Business Management',
      description: 'Unified platforms that streamline CRM, project management, HR, and operations.',
      features: ['CRM Integration', 'Project Management', 'Workflow Automation', 'Real-Time Reporting'],
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Healthcare Solutions',
      description: 'HIPAA-compliant platforms for telemedicine, patient management, and health records.',
      features: ['HIPAA Compliance', 'Telehealth Platform', 'EHR Integration', 'Patient Portal'],
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: 'EdTech Platform',
      description: 'Learning management systems, virtual classrooms, and assessment tools for modern education.',
      features: ['LMS Development', 'Virtual Classroom', 'AI-Powered Tutoring', 'Progress Analytics'],
    },
    {
      icon: <Factory className="w-6 h-6" />,
      title: 'Manufacturing & IoT',
      description: 'Smart factory solutions connecting sensors, machines, and analytics for operational excellence.',
      features: ['IoT Integration', 'Quality Control', 'Production Planning', 'Predictive Maintenance'],
    },
    {
      icon: <Banknote className="w-6 h-6" />,
      title: 'FinTech Solutions',
      description: 'Secure banking, payment, and financial management platforms with regulatory compliance.',
      features: ['Payment Gateway', 'Risk Assessment', 'Regulatory Compliance', 'Real-Time Transactions'],
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Logistics & Supply Chain',
      description: 'End-to-end visibility and optimization for supply chain, fleet, and warehouse management.',
      features: ['Route Optimization', 'Fleet Tracking', 'Warehouse Automation', 'Demand Forecasting'],
    },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">Solutions</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Industry-specific </span>
              <span className="text-gradient">solutions</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              Purpose-built technology platforms designed to address the unique challenges
              and opportunities in your industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <Card hover bordered className="h-full group">
                  <div className="flex items-start gap-5">
                    <div className="w-11 h-11 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400 flex-shrink-0 group-hover:bg-primary-500/20 transition-colors">
                      {solution.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {solution.title}
                      </h3>
                      <p className="text-dark-400 text-[15px] mb-4 leading-relaxed">{solution.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {solution.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 text-xs font-medium text-dark-300 bg-white/[0.04] border border-white/[0.06] rounded-md"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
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
              <Sparkles className="w-8 h-8 text-primary-400 mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Don&apos;t see your industry?
              </h2>
              <p className="text-dark-400 mb-8 max-w-md mx-auto">
                We build custom solutions for any industry. Tell us about your challenges
                and we&apos;ll design the perfect fit.
              </p>
              <Link to="/contact">
                <Button variant="gradient" size="lg" className="group">
                  Schedule a Consultation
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
