import { MotionConfig } from 'motion/react'
import { Kit } from '@/kit/Kit'

// TEMPORARY: /?kit shows the component kit. Remove with src/kit/.
const showKit = typeof window !== 'undefined' && window.location.search.includes('kit')

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main>{showKit && <Kit />}</main>
    </MotionConfig>
  )
}
