import { MotionConfig } from 'motion/react'
import { Footer } from '@/components/layout/Footer'
import { Nav } from '@/components/layout/Nav'
import { SmoothScroll } from '@/components/layout/SmoothScroll'
import { Kit } from '@/kit/Kit'

// TEMPORARY: /?kit shows the component kit. Remove with src/kit/.
const showKit = typeof window !== 'undefined' && window.location.search.includes('kit')

// TEMPORARY: empty sections so the nav's scroll and highlight can be checked. Replaced by sections/.
const placeholders = ['projects', 'about', 'contact']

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
              <div className="wrap flex min-h-[80vh] items-center">
                <p className="text-label">Hero goes here</p>
              </div>
              {placeholders.map((id) => (
                <section key={id} id={id} className="wrap min-h-screen border-t border-line pt-24">
                  <p className="text-label">#{id}</p>
                </section>
              ))}
            </>
          )}
        </main>
        <Footer />
      </SmoothScroll>
    </MotionConfig>
  )
}
