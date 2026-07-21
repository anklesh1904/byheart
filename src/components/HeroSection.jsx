import { motion } from 'framer-motion'
import { FaArrowDown, FaInstagram, FaPhoneAlt, FaRegImage } from 'react-icons/fa'
import { HERO, BUSINESS } from '../constants/siteContent'

function HeroSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pb-10 pt-28 md:pt-36">
      <div className="luxury-card relative overflow-hidden p-8 md:p-14">
        <img src={HERO.image} alt="Luxury handcrafted memory gifts" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25" />
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative max-w-3xl text-white">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-accent">MeMoRizz</p>
          <h1 className="font-display text-4xl leading-tight md:text-6xl">{HERO.title}</h1>
          <p className="mt-4 max-w-2xl text-sm text-white/80 md:text-base">{HERO.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/products" className="premium-btn bg-accent text-ink">Explore Collection</a>
            <a href="/gallery" className="premium-btn border border-white/50 text-white"><FaRegImage className="mr-2" />View Gallery</a>
            <a href={`tel:${BUSINESS.phone.replace(/\s/g, '')}`} className="premium-btn border border-white/50 text-white"><FaPhoneAlt className="mr-2" />Call Now</a>
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="premium-btn border border-white/50 text-white"><FaInstagram className="mr-2" />Instagram</a>
          </div>
        </motion.div>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} className="absolute bottom-6 right-6 text-white/80">
          <FaArrowDown />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
