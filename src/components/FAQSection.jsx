import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import { FAQS } from '../constants/siteContent'

function FAQSection() {
  const [open, setOpen] = useState(0)

  return (
    <SectionWrapper title="Frequently Asked Questions" subtitle="Everything you need to know before placing your custom order.">
      <div className="mx-auto max-w-3xl space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = open === idx
          return (
            <div key={item.q} className="luxury-card p-5">
              <button className="flex w-full items-center justify-between text-left" onClick={() => setOpen(isOpen ? -1 : idx)}>
                <span className="font-semibold">{item.q}</span>
                <span>{isOpen ? '−' : '+'}</span>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="pt-3 text-sm text-body/80 dark:text-secondary/80">
                    {item.a}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </SectionWrapper>
  )
}

export default FAQSection
