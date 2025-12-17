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
    
    // New card style with border and shadow
    const cardStyle = bordered
      ? 'bg-dark-900/90 backdrop-blur-xl border-2 border-dark-700/50 shadow-xl shadow-dark-900/50'
      : 'glass border border-dark-800/50'
    
    const hoverStyles = hover 
      ? 'transition-all duration-300 hover:scale-[1.02] hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/20' 
      : ''
    
    const glowStyles = glow 
      ? 'hover:shadow-glow hover:shadow-primary-500/30' 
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
        {/* Gradient overlay */}
        {gradient && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-accent-500/10 pointer-events-none rounded-2xl" />
        )}
        
        {/* Border gradient effect */}
        {bordered && (
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/20 via-transparent to-accent-500/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        )}
        
        {/* Content */}
        <div className="relative z-10">{children}</div>
        
        {/* Corner accent */}
        {bordered && (
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-500/10 to-transparent rounded-bl-full pointer-events-none" />
        )}
      </motion.div>
    )
  }
)

Card.displayName = 'Card'
