import { motion } from 'framer-motion'
import { useScrollProgress } from '../hooks/useScrollProgress'

function ScrollProgress() {
  const progress = useScrollProgress()

  return <motion.div className="fixed left-0 top-0 z-50 h-1 bg-gradient-to-r from-accent to-primary" style={{ width: `${progress}%` }} />
}

export default ScrollProgress
