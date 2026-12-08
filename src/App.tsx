import { MotionConfig } from 'motion/react'
import { Footer } from '@/components/layout/Footer'
import { Nav } from '@/components/layout/Nav'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { ToolStrip } from '@/sections/ToolStrip'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <Nav />
        <main>
          <Hero />
          <ToolStrip />
          <Projects />
          <About />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </MotionConfig>
  )
}
