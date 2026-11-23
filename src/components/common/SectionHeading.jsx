import { motion } from 'framer-motion'
import { useReveal } from '../../hooks/useReveal'

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', light = false }) {
  const reveal = useReveal()
    return (
        <motion.div {...reveal} className={`mb-12 max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
              {eyebrow && <p className={`mb-3 text-sm font-semibold uppercase tracking-widest ${light ? 'text-orange' : 'text-blue'}`}>{eyebrow}</p>}
                    <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
                          {subtitle && <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/70' : 'text-muted'}`}>{subtitle}</p>}
                              </motion.div>
                                )
                                }