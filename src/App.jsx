import { lazy, Suspense, useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import LoadingScreen from './components/LoadingScreen'

const HomePage = lazy(() => import('./pages/HomePage'))
const ProductsPage = lazy(() => import('./pages/ProductsPage'))
const GalleryPage = lazy(() => import('./pages/GalleryPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'))
const FAQPage = lazy(() => import('./pages/FAQPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))

const routeMeta = {
  '/': { title: 'MeMoRizz | Crafting Memories Into Timeless Art', description: 'Premium customized frames, personalized gifts, resin art, and memory keepsakes.' },
  '/products': { title: 'Products | MeMoRizz', description: 'Explore premium handcrafted customized gifts, frames, and keepsakes.' },
  '/gallery': { title: 'Gallery | MeMoRizz', description: 'View our curated gallery of luxury handcrafted memory art.' },
  '/about': { title: 'About | MeMoRizz', description: 'Our story of crafting heartfelt luxury keepsakes.' },
  '/testimonials': { title: 'Testimonials | MeMoRizz', description: 'Read client stories and reviews of MeMoRizz handcrafted gifts.' },
  '/faq': { title: 'FAQ | MeMoRizz', description: 'Answers to common questions on customization, delivery, and orders.' },
  '/contact': { title: 'Contact | MeMoRizz', description: 'Connect with MeMoRizz to begin your custom gift journey.' },
}

function App() {
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const meta = useMemo(() => routeMeta[location.pathname] || routeMeta['/'], [location.pathname])

  document.title = meta.title
  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.setAttribute('content', meta.description)

  if (isLoading) return <LoadingScreen onComplete={() => setIsLoading(false)} />

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <Suspense fallback={<div className="mx-auto max-w-7xl px-6 py-24 text-center text-primary">Loading luxurious experience...</div>}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AnimatePresence>
    </MainLayout>
  )
}

export default App
