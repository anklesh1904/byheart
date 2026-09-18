import { motion } from 'framer-motion'

function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {[1, 2, 3].map((blob) => (
        <motion.span
          key={blob}
          className="absolute h-72 w-72 rounded-full bg-accent/20 blur-3xl"
          style={{ left: `${blob * 25}%`, top: `${blob * 18}%` }}
          animate={{ y: [0, -40, 0], x: [0, 25, 0], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 12 + blob * 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default AnimatedBackground
