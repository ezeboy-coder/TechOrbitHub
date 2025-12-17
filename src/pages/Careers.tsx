import { motion } from 'framer-motion'
import { MapPin, Clock, Briefcase } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const Careers = () => {
  const jobs = [
    {
      id: '1',
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description:
        'We are looking for an experienced frontend developer to join our team and help build the next generation of our platform.',
    },
    {
      id: '2',
      title: 'Product Manager',
      department: 'Product',
      location: 'San Francisco, CA',
      type: 'Full-time',
      description:
        'Lead product strategy and work closely with engineering and design teams to deliver exceptional user experiences.',
    },
    {
      id: '3',
      title: 'UX Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      description:
        'Create beautiful and intuitive user experiences for our enterprise platform.',
    },
    {
      id: '4',
      title: 'Sales Engineer',
      department: 'Sales',
      location: 'New York, NY',
      type: 'Full-time',
      description:
        'Help potential customers understand how our solutions can solve their business challenges.',
    },
    {
      id: '5',
      title: 'DevOps Engineer',
      department: 'Engineering',
      location: 'Remote',
      type: 'Full-time',
      description:
        'Build and maintain our cloud infrastructure and deployment pipelines.',
    },
    {
      id: '6',
      title: 'Customer Success Manager',
      department: 'Customer Success',
      location: 'Remote',
      type: 'Full-time',
      description:
        'Ensure our customers achieve their goals and get maximum value from our platform.',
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h1>
            <p className="text-xl text-primary-100">
              Help us build the future of enterprise collaboration and business connectivity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-20 bg-slate-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Why Work at FirmBridge?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Competitive Benefits
                </h3>
                <p className="text-slate-600">
                  Comprehensive health insurance, retirement plans, and flexible PTO.
                </p>
              </Card>
              <Card>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Remote-Friendly
                </h3>
                <p className="text-slate-600">
                  Work from anywhere with flexible schedules and remote-first culture.
                </p>
              </Card>
              <Card>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Growth Opportunities
                </h3>
                <p className="text-slate-600">
                  Continuous learning, career development, and advancement opportunities.
                </p>
              </Card>
              <Card>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Impactful Work
                </h3>
                <p className="text-slate-600">
                  Build products that help thousands of businesses succeed and grow.
                </p>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Open Positions</h2>
            <p className="text-lg text-slate-600">
              Explore our current openings and find the perfect role for you.
            </p>
          </motion.div>

          <div className="space-y-4">
            {jobs.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card hover>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1 mb-4 md:mb-0">
                      <h3 className="text-xl font-semibold text-slate-900 mb-2">
                        {job.title}
                      </h3>
                      <p className="text-slate-600 mb-3">{job.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                        <div className="flex items-center">
                          <Briefcase className="w-4 h-4 mr-1" />
                          {job.department}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {job.type}
                        </div>
                      </div>
                    </div>
                    <div className="md:ml-6">
                      <Button variant="primary">Apply Now</Button>
                    </div>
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

