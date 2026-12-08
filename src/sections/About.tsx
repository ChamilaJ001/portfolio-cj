import { motion } from 'motion/react'
import { Download, LayoutTemplate, Server, Smartphone, Sparkles, type LucideIcon } from 'lucide-react'
import { GitHubIcon } from '@/components/ui/BrandIcons'
import { Button } from '@/components/ui/Button'
import { IconTile } from '@/components/ui/IconTile'
import { about, profile } from '@/content/site'
import { fadeUp, inView } from '@/lib/motion'

const icons: Record<string, LucideIcon> = {
  layout: LayoutTemplate,
  server: Server,
  sparkles: Sparkles,
  smartphone: Smartphone,
}

const reveal = { variants: fadeUp, initial: 'hidden', whileInView: 'show', viewport: inView } as const

function Avatar() {
  if (profile.photo) {
    return (
      <img
        src={profile.photo}
        alt={profile.name}
        width={64}
        height={64}
        loading="lazy"
        decoding="async"
        className="size-16 shrink-0 rounded-full object-cover"
      />
    )
  }
  return (
    <span
      aria-hidden="true"
      className="grid size-16 shrink-0 place-items-center rounded-full border border-dashed border-line-2 bg-s3 text-xl font-semibold"
    >
      {profile.initials}
    </span>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-[100px] pb-10">
      <div className="wrap">
        <motion.div className="mb-8 flex flex-col gap-2.5" {...reveal}>
          <span className="text-label">{about.eyebrow}</span>
          <h2 id="about-title" className="text-h2">
            {about.title}
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <motion.div className="flex flex-col gap-5 rounded-card border border-line bg-s1 p-7 md:p-9" {...reveal} custom={0.08}>
            <div className="flex items-center gap-4">
              <Avatar />
              <div className="flex min-w-0 flex-col">
                <span className="text-h3 text-xl">{profile.name}</span>
                <span className="text-sm text-tx-3">{about.role}</span>
              </div>
            </div>
            <p className="text-lead text-tx">{about.lead}</p>
            <p className="text-tx-2">{about.body}</p>
            <div className="mt-1.5 flex flex-wrap gap-2.5">
              <Button href={profile.links.cv} download variant="secondary" size="sm" icon={Download}>
                {about.cvLabel}
              </Button>
              <Button
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="sm"
                icon={GitHubIcon}
              >
                {about.githubLabel}
              </Button>
            </div>
          </motion.div>

          <motion.div className="flex flex-col gap-4 lg:self-start rounded-card border border-line bg-s1 p-7" {...reveal} custom={0.16}>
            <h3 className="text-label">{about.skillsTitle}</h3>
            <ul className="flex flex-col gap-3.5">
              {about.skills.map((skill) => (
                <li key={skill.title} className="flex items-start gap-3.5">
                  <IconTile icon={icons[skill.icon] ?? LayoutTemplate} accent={skill.accent} />
                  <div className="flex flex-col">
                    <span className="font-semibold">{skill.title}</span>
                    <span className="text-sm text-tx-3">{skill.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
