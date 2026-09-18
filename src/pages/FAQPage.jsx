import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import FAQSection from '../components/FAQSection'

function FAQPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroSection />
      <FAQSection />
    </motion.div>
  )
}

export default FAQPage
