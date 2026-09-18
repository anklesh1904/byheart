import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import BackToTop from '../components/BackToTop'
import AnimatedCursor from '../components/AnimatedCursor'
import AnimatedBackground from '../components/AnimatedBackground'
import { useDarkMode } from '../hooks/useDarkMode'

function MainLayout({ children }) {
  const [isDark, setIsDark] = useDarkMode()

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <AnimatedCursor />
      <AnimatedBackground />
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <main className="relative z-10 pt-20">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default MainLayout
