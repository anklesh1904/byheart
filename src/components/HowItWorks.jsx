import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import { TIMELINE } from '../constants/siteContent'

function HowItWorks() {
  return (
    <SectionWrapper title="How It Works" subtitle="From your story to your forever keepsake in five seamless steps.">
      <ol className="relative mx-auto max-w-3xl border-l border-accent/40 pl-8">
        {TIMELINE.map((step, index) => (
          <motion.li key={step} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }} className="mb-8">
            <span className="absolute -left-[9px] mt-1 h-4 w-4 rounded-full bg-accent" />
            <h3 className="font-display text-2xl text-primary dark:text-accent">0{index + 1}</h3>
            <p className="text-sm">{step}</p>
          </motion.li>
        ))}
      </ol>
    </SectionWrapper>
  )
}

export default HowItWorks
