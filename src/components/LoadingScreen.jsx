import { useEffect } from 'react'
import { motion } from 'framer-motion'

function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 1900)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-ink">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-2xl border border-accent/50 px-12 py-8"
      >
        <h1 className="font-display text-4xl text-white">MeMoRizz</h1>
        <p className="mt-2 text-center text-xs uppercase tracking-[0.3em] text-accent">Crafting Memories Into Timeless Art</p>
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
      </motion.div>
    </div>
  )
}

export default LoadingScreen
