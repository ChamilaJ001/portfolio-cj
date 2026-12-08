// TEMPORARY: component check page, shown at /?kit. Delete this folder once the sections are built.
import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Check, Copy, Download, Layout, Mail, Server, Smartphone, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { FilterTab } from '@/components/ui/FilterTab'
import { IconTile } from '@/components/ui/IconTile'
import { Marquee } from '@/components/ui/Marquee'
import { Pill } from '@/components/ui/Pill'
import { SplitHeadline } from '@/components/ui/SplitHeadline'
import { StatusDot } from '@/components/ui/StatusDot'
import { Tag } from '@/components/ui/Tag'
import { contact, countFor, filters, hero, profile, tools } from '@/content/site'
import { useCopy } from '@/lib/useCopy'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="text-label mb-6">{title}</h2>
      {children}
    </section>
  )
}

export function Kit() {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all')
  const [replay, setReplay] = useState(0)
  const { copied, copy } = useCopy()

  return (
    <div className="mx-auto max-w-[1240px] px-5 py-16 md:px-8">
      <p className="text-label">/?kit · temporary</p>
      <h1 className="text-h2 mt-2 mb-10">UI kit</h1>

      <Section title="Button">
        <div className="flex flex-wrap items-center gap-3">
          <Button arrow>Let’s talk</Button>
          <Button variant="secondary">Get in touch</Button>
          <Button arrow={ArrowDown}>View projects</Button>
          <Button size="sm" arrow>Small primary</Button>
          <Button size="sm" variant="secondary" icon={Download}>Download CV</Button>
          <Button href={`mailto:${profile.email}`} icon={Mail}>{profile.email}</Button>
          <Button href="https://altriolabs.com" target="_blank" rel="noopener noreferrer" variant="secondary" arrow={ArrowUpRight}>
            Link (renders &lt;a&gt;)
          </Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button variant="secondary" icon={copied ? Check : Copy} onClick={() => void copy(profile.email)} aria-live="polite">
            {copied ? 'Copied' : 'Copy email'}
          </Button>
          <span className="text-sm text-tx-3">useCopy: copied = {String(copied)}</span>
        </div>
      </Section>

      <Section title="Pill · StatusDot">
        <div className="flex flex-wrap items-center gap-3">
          <Pill>
            <StatusDot />
            {hero.pills[0]}
          </Pill>
          <Pill>{hero.pills[1]}</Pill>
          <StatusDot />
        </div>
      </Section>

      <Section title="Tag">
        <div className="flex flex-wrap gap-2">
          {['Dashboard', 'AI assistant', '14 screens'].map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </Section>

      <Section title="FilterTab">
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <FilterTab
              key={f.id}
              label={f.label}
              count={countFor(f.id)}
              active={filter === f.id}
              onClick={() => setFilter(f.id)}
            />
          ))}
        </div>
      </Section>

      <Section title="IconTile">
        <div className="flex gap-3">
          <IconTile icon={Layout} />
          <IconTile icon={Server} />
          <IconTile icon={Sparkles} accent />
          <IconTile icon={Smartphone} />
        </div>
      </Section>

      <Section title="SplitHeadline">
        <Button size="sm" variant="secondary" onClick={() => setReplay((n) => n + 1)} className="mb-6">
          Replay
        </Button>
        <div key={replay} className="flex flex-col gap-10">
          <SplitHeadline as="p" lines={hero.headline} mutedLast className="text-display max-w-[1040px]" />
          <SplitHeadline as="p" lines={[contact.headline, contact.headlineMuted]} mutedLast inView className="text-h2" />
        </div>
      </Section>

      <Section title="Marquee (hover to pause)">
        <Marquee label="Tools I use" className="border-y border-line py-5">
          {tools.map((t) => (
            <span key={t} className="flex items-center gap-12 whitespace-nowrap font-mono text-sm text-tx-3">
              {t}
              <span aria-hidden="true" className="text-line-2">✦</span>
            </span>
          ))}
        </Marquee>
      </Section>
    </div>
  )
}
