import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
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
      description: 'Perfect for small businesses getting started',
      features: [
        'Up to 5 team members',
        'Basic marketplace access',
        'Email support',
        '5GB storage',
        'Basic analytics',
      ],
      popular: false,
      cta: 'Get Started',
      gradient: 'from-dark-800/50 to-dark-900/50',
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
      gradient: 'from-primary-500/20 to-accent-500/20',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 299,
      period: 'monthly',
      description: 'For large organizations with advanced needs',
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
      gradient: 'from-dark-800/50 to-dark-900/50',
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
              <span className="text-sm text-primary-400 font-medium">Pricing Plans</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="text-gradient">Pricing</span>
            </h1>
            <p className="text-xl text-dark-300 max-w-2xl mx-auto leading-relaxed">
              Choose the plan that's right for your business. All plans include a 14-day free trial.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                  gradient={plan.popular}
                  bordered
                  className={`h-full flex flex-col ${
                    plan.popular ? 'border-2 border-primary-500/50 shadow-glow' : ''
                  }`}
                >
                  {plan.popular && (
                    <span className="inline-block px-3 py-1 bg-gradient-primary text-white text-sm font-semibold rounded-full mb-4 w-fit">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-dark-400 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-white">
                      {formatCurrency(plan.price)}
                    </span>
                    <span className="text-dark-400">/{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <Check className="w-5 h-5 text-primary-400 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-dark-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.popular ? 'gradient' : 'outline'}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-b from-transparent via-dark-900/50 to-transparent">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              <Card gradient>
                <h3 className="font-semibold text-white mb-2">
                  Can I change plans later?
                </h3>
                <p className="text-dark-300">
                  Yes, you can upgrade or downgrade your plan at any time. Changes will be
                  reflected in your next billing cycle.
                </p>
              </Card>
              <Card gradient>
                <h3 className="font-semibold text-white mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-dark-300">
                  We accept all major credit cards, PayPal, and wire transfers for
                  enterprise plans.
                </p>
              </Card>
              <Card gradient>
                <h3 className="font-semibold text-white mb-2">
                  Is there a free trial?
                </h3>
                <p className="text-dark-300">
                  Yes, all plans include a 14-day free trial. No credit card required to
                  start.
                </p>
              </Card>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
