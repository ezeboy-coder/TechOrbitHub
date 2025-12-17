import { motion } from 'framer-motion'
import { Target, Eye, Heart, Award, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export const About = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Mission',
      description:
        'To empower businesses by creating seamless connections between companies, vendors, and partners, fostering innovation and driving sustainable growth in the enterprise ecosystem.',
      gradient: 'from-primary-500/20 to-primary-600/10',
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Vision',
      description:
        'To become the leading global platform for enterprise collaboration, where every business can find the right partners and solutions to achieve their goals.',
      gradient: 'from-accent-500/20 to-accent-600/10',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Values',
      description:
        'We believe in transparency, integrity, innovation, and customer success. These core values guide everything we do and every decision we make.',
      gradient: 'from-primary-500/20 to-accent-500/20',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Excellence',
      description:
        'We are committed to delivering exceptional service and continuously improving our platform to meet the evolving needs of our customers.',
      gradient: 'from-accent-500/20 to-primary-500/20',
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
              <span className="text-sm text-primary-400 font-medium">About FirmBridge</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="text-gradient">About</span>{' '}
              <span className="text-white">FirmBridge</span>
            </h1>
            <p className="text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
              Connecting businesses, vendors, and partners to drive innovation and growth
              in the modern enterprise ecosystem.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card gradient bordered className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
                <div className="prose prose-lg max-w-none text-dark-300 space-y-4 leading-relaxed">
                  <p>
                    FirmBridge was founded with a simple yet powerful vision: to break down
                    the barriers that prevent businesses from finding the right partners and
                    solutions. In today's fast-paced business environment, companies need
                    reliable, efficient ways to connect with vendors, partners, and service
                    providers.
                  </p>
                  <p>
                    We recognized that the traditional methods of business networking and
                    vendor discovery were fragmented, time-consuming, and often inefficient.
                    That's why we built FirmBridge—a comprehensive platform that brings
                    together businesses, vendors, and partners in one unified ecosystem.
                  </p>
                  <p>
                    Today, FirmBridge serves thousands of businesses across various
                    industries, helping them streamline their operations, discover new
                    opportunities, and build lasting partnerships that drive growth and
                    innovation.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-dark-900/50 to-transparent">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Mission, Vision &{' '}
              <span className="text-gradient">Values</span>
            </h2>
            <p className="text-lg text-dark-400 max-w-2xl mx-auto">
              The principles that guide us and define who we are as a company.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card hover glow gradient bordered className="h-full">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6 text-primary-400`}>
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-dark-400 leading-relaxed">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-lg text-dark-400 max-w-2xl mx-auto">
              A diverse group of passionate professionals dedicated to your success.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <Card gradient bordered>
              <p className="text-center text-dark-300 leading-relaxed text-lg">
                Our team consists of experienced professionals from various backgrounds,
                including enterprise software, business development, and technology. We're
                united by our commitment to helping businesses succeed and our passion for
                innovation.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
