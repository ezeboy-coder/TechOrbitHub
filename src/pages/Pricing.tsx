import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/utils/format'

export const Pricing = () => {
  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 29,
      period: 'monthly',
      description: 'Perfect for small teams getting started',
      features: [
        'Up to 5 team members',
        'Basic marketplace access',
        'Email support',
        '5GB storage',
        'Basic analytics',
      ],
      popular: false,
      cta: 'Get Started',
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 99,
      period: 'monthly',
      description: 'Ideal for growing businesses',
      features: [
        'Up to 25 team members',
        'Full marketplace access',
        'Priority support',
        '100GB storage',
        'Advanced analytics',
        'API access',
        'Custom integrations',
      ],
      popular: true,
      cta: 'Get Started',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 299,
      period: 'monthly',
      description: 'For organizations with advanced needs',
      features: [
        'Unlimited team members',
        'Full marketplace access',
        '24/7 dedicated support',
        'Unlimited storage',
        'Advanced analytics & reporting',
        'Full API access',
        'Custom integrations',
        'Dedicated account manager',
        'SLA guarantee',
      ],
      popular: false,
      cta: 'Contact Sales',
    },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-500/8 rounded-full blur-[128px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">Pricing</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Simple, transparent </span>
              <span className="text-gradient">pricing</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              Choose the plan that fits your business. All plans include a 14-day free trial.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={plan.popular ? 'md:-mt-4' : ''}
              >
                <Card
                  hover={false}
                  glow={plan.popular}
                  bordered
                  className={`h-full flex flex-col ${
                    plan.popular ? 'border-primary-500/40 shadow-glow ring-1 ring-primary-500/20' : ''
                  }`}
                >
                  {plan.popular && (
                    <span className="inline-block px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full mb-4 w-fit">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-dark-400 text-sm mb-5">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-extrabold text-white">
                      {formatCurrency(plan.price)}
                    </span>
                    <span className="text-dark-400 text-sm">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-4 h-4 text-primary-400 mr-2.5 flex-shrink-0 mt-0.5" />
                        <span className="text-dark-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {plan.id === 'enterprise' ? (
                    <Link to="/contact">
                      <Button variant="outline" className="w-full">
                        {plan.cta}
                      </Button>
                    </Link>
                  ) : (
                    <Link to="/register">
                      <Button
                        variant={plan.popular ? 'gradient' : 'outline'}
                        className="w-full"
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/[0.02] to-transparent" />
        <div className="container-custom relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-white mb-8 text-center">
              Common questions
            </h2>
            <div className="space-y-4">
              {[
                { q: 'Can I change plans later?', a: 'Yes, you can upgrade or downgrade at any time. Changes apply to your next billing cycle.' },
                { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and wire transfers for enterprise plans.' },
                { q: 'Is there a free trial?', a: 'Yes, all plans include a 14-day free trial. No credit card required.' },
              ].map((faq, i) => (
                <Card key={i} bordered>
                  <h3 className="font-semibold text-white mb-1.5 text-[15px]">{faq.q}</h3>
                  <p className="text-dark-400 text-sm leading-relaxed">{faq.a}</p>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link to="/faq" className="text-primary-400 hover:text-primary-300 text-sm font-medium inline-flex items-center transition-colors">
                View all FAQs
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
