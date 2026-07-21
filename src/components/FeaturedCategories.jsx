import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import { CATEGORIES } from '../constants/siteContent'

function FeaturedCategories() {
  return (
    <SectionWrapper title="Featured Categories" subtitle="Curated premium collections designed for life’s most cherished occasions.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((cat, index) => (
          <motion.article key={cat.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} transition={{ delay: index * 0.05 }} className="luxury-card overflow-hidden">
            <img src={cat.image} alt={cat.name} className="h-52 w-full object-cover transition duration-500 hover:scale-110" loading="lazy" />
            <div className="p-4">
              <h3 className="font-display text-2xl text-primary dark:text-accent">{cat.name}</h3>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default FeaturedCategories
