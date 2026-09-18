import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper from './SectionWrapper'
import { COUNTERS } from '../constants/siteContent'

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let frame
    let start
    const duration = 1200
    const animate = (time) => {
      if (!start) start = time
      const progress = Math.min((time - start) / duration, 1)
      setCount(Math.floor(progress * value))
      if (progress < 1) frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return <span>{count}{suffix}</span>
}

function AboutSection() {
  return (
    <SectionWrapper title="About MeMoRizz" subtitle="Every product is created with emotion, precision, and timeless aesthetics.">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1000&q=80" alt="MeMoRizz handcrafting studio" className="luxury-card h-full max-h-[520px] w-full object-cover" loading="lazy" />
        <div>
          <p className="text-sm leading-7 text-body/80 dark:text-secondary/80">MeMoRizz blends artisanal craftsmanship with modern luxury aesthetics to preserve your milestones in handcrafted memory art. From bespoke frames to personalized keepsakes, each piece is intentionally designed to feel deeply personal and visually timeless.</p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {COUNTERS.map((item) => (
              <motion.div key={item.label} whileHover={{ y: -5 }} className="luxury-card p-5 text-center">
                <p className="font-display text-3xl text-primary dark:text-accent"><Counter value={item.value} suffix={item.suffix} /></p>
                <p className="mt-1 text-xs uppercase tracking-wider">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default AboutSection
