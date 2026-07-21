import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import ContactSection from '../components/ContactSection'

function ContactPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroSection />
      <ContactSection />
    </motion.div>
  )
}

export default ContactPage
