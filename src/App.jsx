import { MotionConfig } from 'framer-motion'
import { usePointerTracking } from './lib/pointer'
import { EASE_SMOOTH } from './lib/motion'
import SmoothScroll from './components/SmoothScroll'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MatrixTransition from './components/MatrixTransition'
import Services from './components/Services/Services'
import Tools from './components/Tools/Tools'
import Work from './components/Work/Work'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

export default function App() {
  usePointerTracking()

  return (
    <MotionConfig transition={{ duration: 0.8, ease: EASE_SMOOTH }}>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[70] focus:rounded-full focus:bg-mint focus:px-5 focus:py-3 focus:text-[12px] focus:font-bold focus:uppercase focus:tracking-[0.16em] focus:text-onyx"
      >
        Skip to content
      </a>

      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main id="top" className="relative">
        <Hero />
        <MatrixTransition />
        <Services />
        <Tools />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
