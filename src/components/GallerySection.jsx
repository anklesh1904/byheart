import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import { GALLERY_IMAGES } from '../constants/siteContent'

function GallerySection() {
  const [active, setActive] = useState(null)
  const [loaded, setLoaded] = useState({})

  return (
    <SectionWrapper title="Luxury Gallery" subtitle="A curated showcase of handcrafted visual stories.">
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-4">
        {GALLERY_IMAGES.map((img, idx) => (
          <motion.button key={img} whileHover={{ scale: 1.01 }} className="relative mb-4 block w-full overflow-hidden rounded-2xl" onClick={() => setActive(img)}>
            {!loaded[idx] && <span className="absolute inset-0 animate-pulse bg-secondary dark:bg-white/10" />}
            <img src={img} alt={`MeMoRizz gallery ${idx + 1}`} loading="lazy" onLoad={() => setLoaded((s) => ({ ...s, [idx]: true }))} className="w-full object-cover transition duration-500 hover:scale-110" />
          </motion.button>
        ))}
      </div>
      {active && (
        <button className="fixed inset-0 z-[60] bg-black/85 p-8" onClick={() => setActive(null)} aria-label="Close lightbox">
          <img src={active} alt="Gallery preview" className="mx-auto h-full max-h-[90vh] rounded-2xl object-contain" />
        </button>
      )}
    </SectionWrapper>
  )
}

export default GallerySection
