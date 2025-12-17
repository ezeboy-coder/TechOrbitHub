import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ReactNode } from 'react'

interface AccordionItem {
  id: string
  question: string
  answer: string | ReactNode
}

interface AccordionProps {
  items: AccordionItem[]
  className?: string
}

export const Accordion = ({ items, className = '' }: AccordionProps) => {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item) => (
        <div key={item.id} className="glass border border-dark-800/50 rounded-xl overflow-hidden">
          <button
            onClick={() => toggle(item.id)}
            className="w-full px-6 py-5 flex items-center justify-between text-left glass hover:bg-dark-800/30 transition-all duration-300 group"
          >
            <span className="font-semibold text-white group-hover:text-primary-400 transition-colors">
              {item.question}
            </span>
            <ChevronDown
              className={`w-5 h-5 text-dark-400 transition-all duration-300 ${
                openId === item.id ? 'rotate-180 text-primary-400' : 'group-hover:text-primary-400'
              }`}
            />
          </button>
          <AnimatePresence>
            {openId === item.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 py-5 bg-dark-900/50 text-dark-300 border-t border-dark-800/50">
                  {typeof item.answer === 'string' ? <p className="leading-relaxed">{item.answer}</p> : item.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
