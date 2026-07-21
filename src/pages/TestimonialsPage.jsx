import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import TestimonialsSection from '../components/TestimonialsSection'

function TestimonialsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroSection />
      <TestimonialsSection />
    </motion.div>
  )
}

export default TestimonialsPage
