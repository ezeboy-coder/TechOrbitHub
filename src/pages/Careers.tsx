import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Clock, Briefcase, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const Careers = () => {
  const jobs = [
    { id: '1', title: 'Senior Frontend Developer', department: 'Engineering', location: 'Remote', type: 'Full-time', description: 'Build the next generation of our platform with React, TypeScript, and modern tooling.' },
    { id: '2', title: 'Product Manager', department: 'Product', location: 'San Francisco, CA', type: 'Full-time', description: 'Lead product strategy and work closely with engineering and design to ship great products.' },
    { id: '3', title: 'UX Designer', department: 'Design', location: 'Remote', type: 'Full-time', description: 'Design intuitive and beautiful experiences for our enterprise-grade platform.' },
    { id: '4', title: 'ML Engineer', department: 'AI/ML', location: 'Remote', type: 'Full-time', description: 'Build and deploy machine learning models that power our AI-driven features.' },
    { id: '5', title: 'DevOps Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', description: 'Architect and manage cloud infrastructure, CI/CD pipelines, and platform reliability.' },
    { id: '6', title: 'Sales Engineer', department: 'Sales', location: 'New York, NY', type: 'Full-time', description: 'Help enterprise clients understand how TechOrbitHub can transform their business.' },
    { id: '7', title: 'Customer Success Manager', department: 'Customer Success', location: 'Remote', type: 'Full-time', description: 'Ensure clients achieve their goals and maximize the value of our platform.' },
    { id: '8', title: 'Backend Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', description: 'Design and build scalable APIs and microservices using Node.js, Go, or Python.' },
  ]

  const perks = [
    { title: 'Competitive Compensation', description: 'Top-tier salary, equity, and comprehensive benefits package.' },
    { title: 'Remote-First', description: 'Work from anywhere with flexible hours and async-friendly culture.' },
    { title: 'Growth & Learning', description: '$3,000/yr learning budget, conference stipends, and mentorship.' },
    { title: 'Impactful Work', description: 'Build technology that powers businesses across 50+ countries.' },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-accent-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">Careers</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Join the </span>
              <span className="text-gradient">team</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              Help us build technology that transforms how businesses operate worldwide.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 border-y border-white/[0.04]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {perks.map((perk, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card bordered className="h-full">
                  <h3 className="text-base font-semibold text-white mb-1.5">{perk.title}</h3>
                  <p className="text-dark-400 text-sm leading-relaxed">{perk.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Positions */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-2xl font-bold text-white mb-2">Open positions</h2>
            <p className="text-dark-400">Find the role that's right for you.</p>
          </motion.div>

          <div className="space-y-3">
            {jobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
              >
                <Card hover bordered>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">{job.title}</h3>
                      <p className="text-dark-400 text-sm mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-3 text-xs text-dark-500">
                        <div className="flex items-center"><Briefcase className="w-3 h-3 mr-1" />{job.department}</div>
                        <div className="flex items-center"><MapPin className="w-3 h-3 mr-1" />{job.location}</div>
                        <div className="flex items-center"><Clock className="w-3 h-3 mr-1" />{job.type}</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="flex-shrink-0">
                      Apply
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Button>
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
            className="max-w-2xl mx-auto text-center"
          >
            <Card gradient bordered className="p-10">
              <h2 className="text-2xl font-bold text-white mb-3">Don&apos;t see your role?</h2>
              <p className="text-dark-400 text-sm mb-6">
                We&apos;re always looking for exceptional talent. Send us your resume.
              </p>
              <Link to="/contact">
                <Button variant="gradient" className="group">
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
