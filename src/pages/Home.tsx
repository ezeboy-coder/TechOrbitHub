import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Cpu, Globe, Shield, Zap,
  Sparkles, TrendingUp, Users, Layers,
  BarChart3, CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export const Home = () => {
  const features = [
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'AI-Powered Solutions',
      description: 'Leverage machine learning and AI to automate workflows and unlock insights.',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Cloud Infrastructure',
      description: 'Scalable, secure cloud architecture built for enterprise performance.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Enterprise Security',
      description: 'SOC 2 compliant with end-to-end encryption and zero-trust architecture.',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Rapid Deployment',
      description: 'Go from concept to production in weeks, not months.',
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Seamless Integration',
      description: 'Connect with 200+ tools and platforms through our open API.',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Real-Time Analytics',
      description: 'Data-driven dashboards with predictive insights and custom reports.',
    },
  ]

  const steps = [
    {
      number: '01',
      title: 'Discover',
      description: 'Tell us about your business goals and technical requirements.',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      number: '02',
      title: 'Design',
      description: 'We architect a tailored solution using our proven frameworks.',
      icon: <Layers className="w-5 h-5" />,
    },
    {
      number: '03',
      title: 'Build',
      description: 'Our engineers deliver production-ready code with full testing.',
      icon: <Users className="w-5 h-5" />,
    },
    {
      number: '04',
      title: 'Scale',
      description: 'Launch with confidence and scale seamlessly as you grow.',
      icon: <TrendingUp className="w-5 h-5" />,
    },
  ]

  const stats = [
    { value: '500+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '50+', label: 'Countries Served' },
    { value: '24/7', label: 'Support Available' },
  ]

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-500/10 rounded-full blur-[128px]" />

        <div className="container-custom relative z-10 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary-400" />
              <span className="text-xs font-semibold text-primary-400 uppercase tracking-wider">Trusted by 500+ Companies</span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-[1.1] tracking-tight">
              <span className="text-white">Technology that</span>
              <br />
              <span className="text-gradient">powers growth</span>
            </h1>

            <p className="text-lg md:text-xl text-dark-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              We build cutting-edge software, AI solutions, and cloud infrastructure
              that help businesses innovate faster and scale without limits.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/register">
                <Button size="lg" variant="gradient" className="group">
                  Start Building
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-16 border-y border-white/[0.04]">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-gradient-static mb-1">{stat.value}</div>
                <div className="text-sm text-dark-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-3">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything you need to build the future
            </h2>
            <p className="text-dark-400 max-w-xl mx-auto">
              From AI to cloud infrastructure, we provide end-to-end technology solutions
              that move at the speed of your ambition.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <Card hover bordered className="h-full group">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mb-5 text-primary-400 group-hover:bg-primary-500/20 transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-dark-400 text-[15px] leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="container-custom relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-3">Process</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How we work
            </h2>
            <p className="text-dark-400 max-w-xl mx-auto">
              A proven four-step process that turns your vision into reality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <Card bordered className="text-center h-full">
                  <div className="text-xs font-bold text-primary-400 tracking-widest mb-4">{step.number}</div>
                  <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-white/[0.06] flex items-center justify-center text-primary-400">
                    {step.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-dark-400 text-sm">{step.description}</p>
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
            className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-accent-600/10 to-primary-600/20" />
            <div className="absolute inset-0 bg-dark-900/80 backdrop-blur-xl" />
            <div className="relative z-10 p-10 md:p-14 text-center border border-white/[0.08] rounded-3xl">
              <CheckCircle2 className="w-10 h-10 text-primary-400 mx-auto mb-5" />
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to transform your business?
              </h2>
              <p className="text-lg text-dark-300 mb-8 max-w-xl mx-auto">
                Join hundreds of forward-thinking companies using TechOrbitHub to build,
                scale, and innovate.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/register">
                  <Button size="lg" variant="gradient" className="group">
                    Get Started Free
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline">
                    Talk to Sales
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
