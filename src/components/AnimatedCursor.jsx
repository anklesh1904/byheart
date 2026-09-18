import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function AnimatedCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <motion.span
      className="pointer-events-none fixed z-40 hidden h-5 w-5 rounded-full border border-accent/80 bg-accent/20 md:block"
      animate={{ x: pos.x - 10, y: pos.y - 10 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28, mass: 0.2 }}
    />
  )
}

export default AnimatedCursor
