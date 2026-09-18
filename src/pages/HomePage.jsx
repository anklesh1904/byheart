import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import FeaturedCategories from '../components/FeaturedCategories'
import AboutSection from '../components/AboutSection'
import BestSellers from '../components/BestSellers'
import WhyChooseUs from '../components/WhyChooseUs'
import GallerySection from '../components/GallerySection'
import HowItWorks from '../components/HowItWorks'
import TestimonialsSection from '../components/TestimonialsSection'
import InstagramFeed from '../components/InstagramFeed'
import FAQSection from '../components/FAQSection'
import ContactSection from '../components/ContactSection'

function HomePage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroSection />
      <FeaturedCategories />
      <AboutSection />
      <BestSellers />
      <WhyChooseUs />
      <GallerySection />
      <HowItWorks />
      <TestimonialsSection />
      <InstagramFeed />
      <FAQSection />
      <ContactSection />
    </motion.div>
  )
}

export default HomePage
