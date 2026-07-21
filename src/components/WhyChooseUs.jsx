import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import { BENEFITS } from '../constants/siteContent'

function WhyChooseUs() {
  return (
    <SectionWrapper title="Why Choose MeMoRizz" subtitle="Designed for people who seek emotional storytelling with refined craftsmanship.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map(({ title, icon: Icon }, idx) => (
          <motion.div key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="luxury-card p-6">
            <Icon className="text-2xl text-accent" />
            <h3 className="mt-3 font-semibold">{title}</h3>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default WhyChooseUs
