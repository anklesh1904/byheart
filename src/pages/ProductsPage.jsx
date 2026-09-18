import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import FeaturedCategories from '../components/FeaturedCategories'
import BestSellers from '../components/BestSellers'
import WhyChooseUs from '../components/WhyChooseUs'

function ProductsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroSection />
      <FeaturedCategories />
      <BestSellers />
      <WhyChooseUs />
    </motion.div>
  )
}

export default ProductsPage
