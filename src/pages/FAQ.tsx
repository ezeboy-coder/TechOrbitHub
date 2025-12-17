import { motion } from 'framer-motion'
import { Accordion } from '@/components/ui/Accordion'

export const FAQ = () => {
  const faqItems = [
    {
      id: '1',
      question: 'What is FirmBridge?',
      answer:
        'FirmBridge is a B2B platform that connects businesses, vendors, and partners. We provide tools and services to help companies find the right partners, manage relationships, and grow their business.',
    },
    {
      id: '2',
      question: 'How do I get started?',
      answer:
        'Getting started is easy! Simply create an account, complete your business profile, and start exploring our marketplace. You can browse vendors, connect with partners, and access our suite of business tools.',
    },
    {
      id: '3',
      question: 'What industries do you serve?',
      answer:
        'We serve businesses across various industries including retail, healthcare, manufacturing, professional services, education, and more. Our platform is designed to be flexible and adaptable to different business needs.',
    },
    {
      id: '4',
      question: 'Is there a free trial?',
      answer:
        'Yes! All our plans include a 14-day free trial. You can explore all features without providing a credit card. After the trial period, you can choose a plan that fits your needs.',
    },
    {
      id: '5',
      question: 'How secure is my data?',
      answer:
        'Security is our top priority. We use enterprise-grade encryption, regular security audits, and comply with industry standards including SOC 2, GDPR, and HIPAA where applicable. Your data is protected and secure.',
    },
    {
      id: '6',
      question: 'Can I integrate FirmBridge with my existing tools?',
      answer:
        'Yes! FirmBridge offers API access and integrations with popular business tools including CRM systems, project management platforms, and accounting software. Check our documentation for a full list of available integrations.',
    },
    {
      id: '7',
      question: 'What kind of support do you offer?',
      answer:
        'We offer multiple support channels including email support, live chat, and phone support (depending on your plan). Enterprise customers also get dedicated account managers and priority support.',
    },
    {
      id: '8',
      question: 'Can I cancel my subscription anytime?',
      answer:
        'Yes, you can cancel your subscription at any time. There are no long-term contracts or cancellation fees. Your access will continue until the end of your current billing period.',
    },
    {
      id: '9',
      question: 'Do you offer custom solutions?',
      answer:
        'Yes! We offer custom solutions for enterprise customers with specific requirements. Contact our sales team to discuss your needs and we can create a tailored solution for your business.',
    },
    {
      id: '10',
      question: 'How do I become a vendor or partner?',
      answer:
        'We welcome new vendors and partners! You can apply through our partner program page. Our team will review your application and get back to you within a few business days.',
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-primary-100">
              Find answers to common questions about FirmBridge.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-20 bg-slate-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <a href="/contact">
              <button className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium">
                Contact Support
              </button>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

