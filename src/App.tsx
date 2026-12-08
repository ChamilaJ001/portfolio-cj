import { MotionConfig } from 'motion/react'
import { Footer } from '@/components/layout/Footer'
import { Nav } from '@/components/layout/Nav'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { Kit } from '@/kit/Kit'
import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { ToolStrip } from '@/sections/ToolStrip'

// TEMPORARY: /?kit shows the component kit. Remove with src/kit/.
const showKit = typeof window !== 'undefined' && window.location.search.includes('kit')

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Nav />
        <main>
          {showKit ? (
            <Kit />
          ) : (
            <>
              <Hero />
              <ToolStrip />
              <Projects />
              <About />
              <Contact />
            </>
          )}
        </main>
        <Footer />
      </SmoothScroll>
    </MotionConfig>
  )
}
