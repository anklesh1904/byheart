import { motion } from 'framer-motion'

function SectionWrapper({ title, subtitle, children }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      {(title || subtitle) && (
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 text-center">
          {title && <h2 className="font-display text-4xl text-primary dark:text-accent md:text-5xl">{title}</h2>}
          {subtitle && <p className="mx-auto mt-3 max-w-2xl text-sm text-body/70 dark:text-secondary/80">{subtitle}</p>}
        </motion.div>
      )}
      {children}
    </section>
  )
}

export default SectionWrapper
