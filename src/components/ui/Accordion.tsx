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
    <div className={`space-y-2 ${className}`}>
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white/[0.03] border border-white/[0.06] rounded-xl overflow-hidden"
        >
          <button
            onClick={() => toggle(item.id)}
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors duration-200 group"
          >
            <span className="font-medium text-white text-[15px] group-hover:text-primary-400 transition-colors pr-4">
              {item.question}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-dark-500 transition-transform duration-200 flex-shrink-0 ${
                openId === item.id ? 'rotate-180 text-primary-400' : ''
              }`}
            />
          </button>
          <AnimatePresence>
            {openId === item.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-4 text-dark-400 text-sm leading-relaxed">
                  {typeof item.answer === 'string' ? <p>{item.answer}</p> : item.answer}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
