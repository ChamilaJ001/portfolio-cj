import { motion } from 'motion/react'
import { Check, Copy, Mail } from 'lucide-react'
import { LinkedInIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { Pill } from '@/components/ui/Pill'
import { SplitHeadline } from '@/components/ui/SplitHeadline'
import { StatusDot } from '@/components/ui/StatusDot'
import { contact, profile } from '@/content/site'
import { fadeUp, inView } from '@/lib/motion'
import { useCopy } from '@/lib/useCopy'

const reveal = { variants: fadeUp, initial: 'hidden', whileInView: 'show', viewport: inView } as const

export function Contact() {
  const { copied, copy } = useCopy()

  return (
    <section id="contact" aria-labelledby="contact-title" className="pt-[100px] pb-[60px]">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-card border border-line bg-s1 px-6 py-10 md:px-14 md:py-16">
          <div className="relative z-10 flex max-w-[760px] flex-col gap-5">
            {profile.available && (
              <motion.div className="self-start" {...reveal}>
                <Pill>
                  <StatusDot />
                  {profile.availabilityNote}
                </Pill>
              </motion.div>
            )}
            <SplitHeadline
                id="contact-title"
                as="h2"
                lines={[contact.headline, contact.headlineMuted]}
                mutedLast
                inView
                className="text-display text-[clamp(40px,5.4vw,72px)]"
              />
            <motion.p className="text-lead" {...reveal} custom={0.2}>
              {contact.body}
            </motion.p>
            <motion.div className="mt-2 flex flex-wrap gap-2.5" {...reveal} custom={0.3}>
              <Button href={`mailto:${profile.email}`} icon={Mail}>
                {profile.email}
              </Button>
              <Button variant="secondary" icon={copied ? Check : Copy} onClick={() => void copy(profile.email)} aria-live="polite">
                {copied ? contact.copiedLabel : contact.copyLabel}
              </Button>
              <Button
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                icon={LinkedInIcon}
              >
                {contact.linkedinLabel}
              </Button>
            </motion.div>
          </div>
          {/* Decorative initials drawn by CSS (not page text), so screen readers and contrast checks skip them */}
          <span
            aria-hidden="true"
            data-initials={profile.initials}
            className="pointer-events-none absolute -right-5 -bottom-12 text-[260px] leading-none font-bold tracking-[-0.06em] text-s2 select-none before:content-[attr(data-initials)] max-md:hidden"
          />
        </div>
      </div>
    </section>
  )
}
