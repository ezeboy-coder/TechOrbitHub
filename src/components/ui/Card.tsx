import { forwardRef } from 'react'
import type { HTMLAttributes } from 'react'
import { motion } from 'framer-motion'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  gradient?: boolean
  glow?: boolean
  bordered?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className = '', hover = false, gradient = false, glow = false, bordered = false, children, ...props }, ref) => {
    const baseStyles = 'relative overflow-hidden rounded-2xl p-6'

    const cardStyle = bordered
      ? 'bg-dark-900/80 backdrop-blur-xl border border-white/[0.08] shadow-elevated'
      : 'bg-white/[0.03] backdrop-blur-xl border border-white/[0.06]'

    const hoverStyles = hover
      ? 'transition-all duration-300 hover:-translate-y-1 hover:border-primary-500/30 hover:shadow-glow'
      : ''

    const glowStyles = glow
      ? 'hover:shadow-glow'
      : ''

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className={`${baseStyles} ${cardStyle} ${hoverStyles} ${glowStyles} ${className}`}
        {...(props as any)}
      >
        {gradient && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/[0.05] via-transparent to-accent-500/[0.05] pointer-events-none rounded-2xl" />
        )}

        {bordered && (
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/10 via-transparent to-accent-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        )}

        <div className="relative z-10">{children}</div>
      </motion.div>
    )
  }
)

Card.displayName = 'Card'
