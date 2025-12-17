import { motion } from 'framer-motion'
import { Building2, ShoppingCart, Briefcase, Heart, GraduationCap, Factory } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export const Solutions = () => {
  const solutions = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Enterprise Solutions',
      description:
        'Comprehensive enterprise-grade solutions for large organizations with complex needs.',
      features: ['Scalable Infrastructure', 'Enterprise Security', 'Custom Integration', '24/7 Support'],
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: 'E-Commerce Platform',
      description:
        'Complete e-commerce solutions to help you sell online and grow your business.',
      features: ['Online Store', 'Payment Processing', 'Inventory Management', 'Analytics'],
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: 'Business Management',
      description:
        'Streamline your operations with integrated business management tools.',
      features: ['CRM Integration', 'Project Management', 'Task Tracking', 'Reporting'],
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Healthcare Solutions',
      description:
        'Specialized solutions for healthcare providers and medical organizations.',
      features: ['HIPAA Compliance', 'Patient Management', 'Telemedicine', 'Records Management'],
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: 'Education Platform',
      description:
        'Learning management systems and educational technology solutions.',
      features: ['Course Management', 'Student Portal', 'Assessment Tools', 'Analytics'],
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: 'Manufacturing Solutions',
      description:
        'Industry-specific solutions for manufacturing and production companies.',
      features: ['Supply Chain', 'Quality Control', 'Production Planning', 'IoT Integration'],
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Solutions</h1>
            <p className="text-xl text-primary-100">
              Industry-specific solutions designed to address your unique business
              challenges.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="text-primary-600 mb-4">{solution.icon}</div>
                  <h3 className="text-2xl font-semibold text-slate-900 mb-3">
                    {solution.title}
                  </h3>
                  <p className="text-slate-600 mb-4">{solution.description}</p>
                  <ul className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2" />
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
    </div>
  )
}

