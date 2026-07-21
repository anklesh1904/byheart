import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaStar } from 'react-icons/fa'
import SectionWrapper from './SectionWrapper'
import { TESTIMONIALS } from '../constants/siteContent'

function TestimonialsSection() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((prev) => (prev + 1) % TESTIMONIALS.length), 3500)
    return () => clearInterval(id)
  }, [])

  return (
    <SectionWrapper title="Client Testimonials" subtitle="Trusted by families, couples, and gifting connoisseurs across India.">
      <div className="mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.article key={index} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} className="luxury-card p-8 text-center">
            <div className="mb-4 flex justify-center gap-1 text-accent">{[...Array(5)].map((_, i) => <FaStar key={i} />)}</div>
            <p className="text-lg italic">“{TESTIMONIALS[index].text}”</p>
            <p className="mt-5 font-display text-2xl text-primary dark:text-accent">{TESTIMONIALS[index].name}</p>
            <p className="text-xs uppercase tracking-wider">{TESTIMONIALS[index].role}</p>
          </motion.article>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  )
}

export default TestimonialsSection
