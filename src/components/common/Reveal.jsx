import { motion, useReducedMotion } from 'framer-motion'

/**
* Reveal animation wrapper.
* Use inside .map() loops instead of calling useReveal() directly.
*/
export default function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const MotionComponent = motion[as] || motion.div

  if (reduce) {
    return <MotionComponent className={className}>{children}</MotionComponent>
  }

  return (
    <MotionComponent
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </MotionComponent>
  )
}