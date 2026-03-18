import { motion } from 'framer-motion'
import { Target, Eye, Heart, Award, Users, Globe } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export const About = () => {
  const values = [
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Mission',
      description:
        'To empower businesses worldwide with transformative technology — making AI, cloud, and digital innovation accessible to every organization regardless of size.',
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Vision',
      description:
        'To be the most trusted technology partner for businesses navigating digital transformation, setting the standard for innovation, quality, and impact.',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Values',
      description:
        'Transparency, craftsmanship, relentless innovation, and genuine partnership. We succeed when our clients succeed.',
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Excellence',
      description:
        'We hold ourselves to the highest standard — from code quality and architecture to client communication and delivery timelines.',
    },
  ]

  const team = [
    { name: 'Alexandra Chen', role: 'CEO & Co-Founder', initials: 'AC' },
    { name: 'Marcus Williams', role: 'CTO & Co-Founder', initials: 'MW' },
    { name: 'Sarah Nakamura', role: 'VP of Engineering', initials: 'SN' },
    { name: 'David Okafor', role: 'Head of AI/ML', initials: 'DO' },
    { name: 'Elena Rodriguez', role: 'Head of Design', initials: 'ER' },
    { name: 'James Park', role: 'VP of Sales', initials: 'JP' },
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
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">About Us</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Building the </span>
              <span className="text-gradient">future of tech</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              TechOrbitHub is where innovation meets execution. We partner with ambitious
              companies to build technology that creates real impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card gradient bordered>
                <h2 className="text-2xl font-bold text-white mb-5">Our Story</h2>
                <div className="space-y-4 text-dark-300 leading-relaxed">
                  <p>
                    TechOrbitHub was born from a simple observation: most businesses struggle
                    to access the same caliber of technology that powers Silicon Valley&apos;s
                    biggest companies. We set out to change that.
                  </p>
                  <p>
                    Founded by a team of engineers, designers, and strategists from companies
                    like Google, AWS, and Stripe, we combined deep technical expertise with a
                    passion for making advanced technology accessible.
                  </p>
                  <p>
                    Today, TechOrbitHub serves over 500 businesses across 50+ countries — from
                    ambitious startups to Fortune 500 enterprises — helping them build, scale,
                    and transform with confidence.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/[0.04]">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Users className="w-5 h-5" />, value: '200+', label: 'Team Members' },
              { icon: <Globe className="w-5 h-5" />, value: '50+', label: 'Countries' },
              { icon: <Award className="w-5 h-5" />, value: '500+', label: 'Projects' },
              { icon: <Target className="w-5 h-5" />, value: '98%', label: 'Satisfaction' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mx-auto mb-3 text-primary-400">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
                <div className="text-sm text-dark-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-3">What Drives Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Mission, Vision & Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card hover bordered className="h-full">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mb-5 text-primary-400">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-dark-400 leading-relaxed text-[15px]">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="container-custom relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-3">Leadership</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Meet our team
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card hover bordered className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-white/[0.06] flex items-center justify-center mx-auto mb-4">
                    <span className="text-lg font-bold text-primary-400">{member.initials}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                  <p className="text-sm text-dark-400 mt-1">{member.role}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
