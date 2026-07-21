import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import GallerySection from '../components/GallerySection'
import InstagramFeed from '../components/InstagramFeed'

function GalleryPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <HeroSection />
      <GallerySection />
      <InstagramFeed />
    </motion.div>
  )
}

export default GalleryPage
