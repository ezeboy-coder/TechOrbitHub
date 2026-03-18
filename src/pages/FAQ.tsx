import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Accordion } from '@/components/ui/Accordion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const FAQ = () => {
  const faqItems = [
    { id: '1', question: 'What is TechOrbitHub?', answer: 'TechOrbitHub is a full-service technology company that builds custom software, AI solutions, cloud infrastructure, and digital platforms for businesses worldwide. We help companies innovate, scale, and transform.' },
    { id: '2', question: 'How do I get started?', answer: 'Simply reach out through our contact page or sign up for a free account. We\'ll schedule a discovery call to understand your needs and propose a tailored solution.' },
    { id: '3', question: 'What industries do you serve?', answer: 'We serve businesses across financial services, healthcare, retail, education, manufacturing, logistics, and more. Our solutions are designed to be adaptable to any industry.' },
    { id: '4', question: 'Is there a free trial?', answer: 'Yes! All our plans include a 14-day free trial. You can explore all features without a credit card. After the trial, choose the plan that fits your needs.' },
    { id: '5', question: 'How secure is my data?', answer: 'Security is foundational to everything we build. We use enterprise-grade encryption, conduct regular security audits, and comply with SOC 2, GDPR, and HIPAA standards where applicable.' },
    { id: '6', question: 'Can I integrate TechOrbitHub with existing tools?', answer: 'Absolutely. We offer API access and pre-built integrations with 200+ popular business tools including CRMs, project management platforms, and accounting software.' },
    { id: '7', question: 'What support options are available?', answer: 'We offer email, live chat, and phone support depending on your plan. Enterprise clients get dedicated account managers and 24/7 priority support.' },
    { id: '8', question: 'Can I cancel my subscription anytime?', answer: 'Yes, you can cancel at any time with no long-term contracts or cancellation fees. Access continues until the end of your current billing period.' },
    { id: '9', question: 'Do you offer custom solutions?', answer: 'Yes! Custom solutions are our specialty. Contact our team and we\'ll design a tailored solution that fits your exact business requirements and budget.' },
    { id: '10', question: 'How do I become a partner?', answer: 'We welcome new partners! Apply through our partners page and our team will review your application within a few business days.' },
  ]

  return (
    <div className="relative min-h-screen">
      {/* Hero */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-[120px]" />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-sm font-semibold text-primary-400 uppercase tracking-wider mb-4">FAQ</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
              <span className="text-white">Frequently asked </span>
              <span className="text-gradient">questions</span>
            </h1>
            <p className="text-lg text-dark-400 max-w-xl mx-auto leading-relaxed">
              Everything you need to know about TechOrbitHub.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <Accordion items={faqItems} />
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
              <h2 className="text-2xl font-bold text-white mb-3">Still have questions?</h2>
              <p className="text-dark-400 text-sm mb-6">
                Our support team is ready to help you with anything you need.
              </p>
              <Link to="/contact">
                <Button variant="gradient" className="group">
                  Contact Support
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
