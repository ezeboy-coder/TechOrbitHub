import { motion } from 'framer-motion'
import { Building2, ShoppingCart, Briefcase, Heart, GraduationCap, Factory, Plane, Car } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export const Industries = () => {
  const industries = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: 'Real Estate',
      description:
        'Solutions for property management, real estate agencies, and construction companies.',
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: 'Retail & E-Commerce',
      description:
        'Complete retail solutions from point-of-sale to online marketplaces.',
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: 'Professional Services',
      description:
        'Tools for consulting firms, legal practices, and professional service providers.',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Healthcare',
      description:
        'Healthcare technology solutions for hospitals, clinics, and medical practices.',
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: 'Education',
      description:
        'Educational technology for schools, universities, and training organizations.',
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: 'Manufacturing',
      description:
        'Industrial solutions for manufacturing, production, and supply chain management.',
    },
    {
      icon: <Plane className="w-8 h-8" />,
      title: 'Travel & Hospitality',
      description:
        'Solutions for hotels, travel agencies, and hospitality businesses.',
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Transportation & Logistics',
      description:
        'Fleet management and logistics solutions for transportation companies.',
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Industries We Serve</h1>
            <p className="text-xl text-primary-100">
              Tailored solutions for businesses across diverse industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card hover className="h-full text-center">
                  <div className="text-primary-600 mb-4 flex justify-center">
                    {industry.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{industry.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

