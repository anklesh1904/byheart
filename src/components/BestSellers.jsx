import { motion } from 'framer-motion'
import { FaHeart, FaRegEye } from 'react-icons/fa'
import SectionWrapper from './SectionWrapper'
import { BEST_SELLERS } from '../constants/siteContent'

function BestSellers() {
  return (
    <SectionWrapper title="Best Sellers" subtitle="Signature pieces loved for their premium craftsmanship and emotional detail.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {BEST_SELLERS.map((item) => (
          <motion.article key={item.name} whileHover={{ y: -8 }} className="luxury-card overflow-hidden">
            <img src={item.image} alt={item.name} className="h-60 w-full object-cover transition duration-500 hover:scale-110" loading="lazy" />
            <div className="p-4">
              <h3 className="font-display text-2xl text-primary dark:text-accent">{item.name}</h3>
              <p className="mt-1 text-sm">{item.price}</p>
              <div className="mt-4 flex gap-2">
                <button className="premium-btn flex-1 bg-primary text-white">Order Now</button>
                <button className="premium-btn border border-primary/40 text-primary dark:text-accent" aria-label="Quick view"><FaRegEye /></button>
                <button className="premium-btn border border-primary/40 text-primary dark:text-accent" aria-label="Add to wishlist"><FaHeart /></button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default BestSellers
