import { useEffect, useState } from 'react'

function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handle = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', handle)
    return () => window.removeEventListener('scroll', handle)
  }, [])

  if (!show) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-20 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-luxury"
      aria-label="Back to top"
    >
      Top
    </button>
  )
}

export default BackToTop
